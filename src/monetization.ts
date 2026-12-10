/**
 * Monetization for the store apps (iOS + Android): AdMob + Milionario Pro.
 *
 * - App open video at launch (interstitial as fallback) and when the player comes back after 20 s.
 * - Interstitial video after every 2 answers, at least 45 s apart (AdMob forbids one after every action).
 * - Adaptive banner at the bottom; rewarded video for the extra 50:50 and the revive.
 * - Milionario Pro = one-time NON_CONSUMABLE purchase (PRO_PRODUCT_ID): removes every ad and unlocks
 *   the Pro extras (see usePro in App.tsx).
 * - Consent: UMP (GDPR) first, then ATT on iOS (waits 10 s at most so a missing prompt never blocks ads).
 * - Real AdMob ids come from VITE_ADMOB_* (.env.production / Codemagic); without them Google's test ids
 *   are used. 7 taps on the logo toggle test ads on a release build (then restart the app).
 * The web portal builds use monetization-portal.ts instead (same exports).
 */
import { useSyncExternalStore } from 'react'
import { Capacitor } from '@capacitor/core'
import { App as CapApp } from '@capacitor/app'
import {
  AdMob,
  AdmobConsentStatus,
  AppOpenAdPluginEvents,
  BannerAdPluginEvents,
  BannerAdPosition,
  BannerAdSize,
  InterstitialAdPluginEvents,
  RewardAdPluginEvents,
} from '@capacitor-community/admob'
import { NativePurchases, PURCHASE_TYPE } from '@capgo/native-purchases'
import { attachAdMobListeners, initReferral, trackPurchase } from './services/referral'

export const PRO_PRODUCT_ID = 'milionario_pro'

const native = Capacitor.isNativePlatform()
const platform = Capacitor.getPlatform()
const env = import.meta.env

// Google's official test ids (https://developers.google.com/admob/android/test-ads)
const TEST_IDS = {
  android: {
    banner: 'ca-app-pub-3940256099942544/9214589741',
    appOpen: 'ca-app-pub-3940256099942544/9257395921',
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
    rewarded: 'ca-app-pub-3940256099942544/5224354917',
  },
  ios: {
    banner: 'ca-app-pub-3940256099942544/2435281174',
    appOpen: 'ca-app-pub-3940256099942544/5575463023',
    interstitial: 'ca-app-pub-3940256099942544/4411468910',
    rewarded: 'ca-app-pub-3940256099942544/1712485313',
  },
}

const P = platform === 'ios' ? 'IOS' : 'ANDROID'
const REAL_IDS = {
  banner: env[`VITE_ADMOB_${P}_BANNER`] as string | undefined,
  appOpen: env[`VITE_ADMOB_${P}_APP_OPEN`] as string | undefined,
  interstitial: env[`VITE_ADMOB_${P}_INTERSTITIAL`] as string | undefined,
  rewarded: env[`VITE_ADMOB_${P}_REWARDED`] as string | undefined,
}

const INTERSTITIAL_EVERY_N_ANSWERS = 2
const MIN_GAP_BETWEEN_FULLSCREEN_MS = 45 * 1000
const APP_OPEN_MIN_BACKGROUND_MS = 20 * 1000
const APP_OPEN_LOAD_TIMEOUT_MS = 8000

const PRO_KEY = 'milionario.pro'
const TEST_ADS_KEY = 'milionario.testAds'

function readStorage<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback
  } catch {
    return fallback
  }
}
function writeStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage unavailable
  }
}

// Always test ads in development: clicking your own real ads breaks the AdMob rules
const USE_TEST_ADS = Boolean(env.DEV) || !REAL_IDS.banner || readStorage(TEST_ADS_KEY, false)
const AD_IDS = USE_TEST_ADS ? (platform === 'ios' ? TEST_IDS.ios : TEST_IDS.android) : (REAL_IDS as Record<keyof typeof TEST_IDS.ios, string>)

// Dev only: ?storeshot shows the native purchase UI for the store screenshots
const previewNative = Boolean(env.DEV) && typeof location !== 'undefined' && location.search.includes('storeshot')
// Dev only: ?pro previews the Pro extras in the browser
const previewPro = Boolean(env.DEV) && typeof location !== 'undefined' && location.search.includes('pro')

export interface MonetizationState {
  native: boolean
  isPro: boolean
  proPrice: string | null
  adsReady: boolean
  bannerHeight: number
  testAds: boolean
}

let state: MonetizationState = {
  native: native || previewNative,
  isPro: previewPro || readStorage(PRO_KEY, false),
  proPrice: null,
  adsReady: false,
  bannerHeight: 0,
  testAds: USE_TEST_ADS,
}
const listeners = new Set<() => void>()
function setState(patch: Partial<MonetizationState>) {
  state = { ...state, ...patch }
  listeners.forEach((l) => l())
}
export function useMonetization() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => state,
  )
}
export const isProNow = () => state.isPro

// ---------- Diagnostics (5 taps on the logo) ----------
const diagnosticLog: string[] = []
export let lastAdError = ''
const errorText = (error: unknown) => (error instanceof Error ? error.message : String((error as { message?: string })?.message ?? error))
function diag(message: string) {
  diagnosticLog.push(`${new Date().toISOString().slice(11, 19)} ${message}`)
  if (diagnosticLog.length > 40) diagnosticLog.shift()
  console.info('[ads]', message)
}

export async function getAdDiagnostics(): Promise<string> {
  let att = 'n/a'
  if (platform === 'ios') {
    try {
      att = (await AdMob.trackingAuthorizationStatus()).status
    } catch (error) {
      att = 'error: ' + errorText(error)
    }
  }
  return [
    `platform: ${platform} native: ${native} adsReady: ${state.adsReady}`,
    `testAds: ${USE_TEST_ADS} pro: ${state.isPro} price: ${state.proPrice ?? '-'}`,
    `ATT: ${att}`,
    `last error: ${lastAdError || '-'}`,
    '--- log ---',
    ...diagnosticLog,
  ].join('\n')
}

/** True when real native ads can run (the web preview shows a simulated modal instead). */
export const isNativeAdsAvailable = () => native

// ---------- Ads ----------
let lastFullscreenAt = 0
let answerCount = 0
let backgroundedAt = 0
let interstitialLoaded = false
let appOpenLoaded = false
let rewardedLoaded = false
let fullscreenShowing = false
let rewardEarned = false

const adsAllowed = () => native && state.adsReady && !state.isPro
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function prepareInterstitial() {
  try {
    await AdMob.prepareInterstitial({ adId: AD_IDS.interstitial, isTesting: USE_TEST_ADS })
    interstitialLoaded = true
    diag('interstitial loaded')
  } catch (error) {
    interstitialLoaded = false
    lastAdError = 'interstitial: ' + errorText(error)
    diag(lastAdError)
  }
}

async function prepareRewarded() {
  try {
    await AdMob.prepareRewardVideoAd({ adId: AD_IDS.rewarded, isTesting: USE_TEST_ADS })
    rewardedLoaded = true
    diag('rewarded loaded')
  } catch (error) {
    rewardedLoaded = false
    lastAdError = 'rewarded: ' + errorText(error)
    diag(lastAdError)
  }
}

async function loadAppOpen() {
  try {
    await AdMob.loadAppOpen({ adId: AD_IDS.appOpen })
    appOpenLoaded = true
    diag('app open loaded')
  } catch (error) {
    appOpenLoaded = false
    diag('app open: ' + errorText(error))
  }
}

async function showAppOpen() {
  if (!adsAllowed() || fullscreenShowing) return
  if (!appOpenLoaded) {
    // At launch wait a few seconds at most: better to lose the ad than to block the player
    await Promise.race([loadAppOpen(), sleep(APP_OPEN_LOAD_TIMEOUT_MS)])
  }
  if (!appOpenLoaded) return
  try {
    fullscreenShowing = true
    appOpenLoaded = false
    await AdMob.showAppOpen()
    lastFullscreenAt = Date.now()
  } catch {
    fullscreenShowing = false
  }
}

async function showInterstitialNow(): Promise<boolean> {
  if (!interstitialLoaded) {
    prepareInterstitial()
    return false
  }
  try {
    fullscreenShowing = true
    interstitialLoaded = false
    await AdMob.showInterstitial()
    lastFullscreenAt = Date.now()
    return true
  } catch (error) {
    lastAdError = 'interstitial show: ' + errorText(error)
    return false
  } finally {
    fullscreenShowing = false
    prepareInterstitial()
  }
}

async function showBanner() {
  if (!adsAllowed()) return
  try {
    await AdMob.showBanner({
      adId: AD_IDS.banner,
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: USE_TEST_ADS,
    })
  } catch (error) {
    diag('banner: ' + errorText(error))
  }
}

async function removeAllAds() {
  if (!native) return
  try {
    await AdMob.removeBanner()
  } catch {
    // no banner on screen
  }
  setState({ bannerHeight: 0 })
}

async function waitUntilActive() {
  const { isActive } = await CapApp.getState()
  if (isActive) return
  await new Promise<void>((resolve) => {
    const handle = CapApp.addListener('appStateChange', ({ isActive: active }) => {
      if (!active) return
      handle.then((h) => h.remove())
      resolve()
    })
  })
}

// ATT: the native SceneDelegate asks as soon as the app is active; the plugin asks again after 3 s.
// 10 s at most: if iOS never shows the prompt, ads load untracked instead of never loading.
async function requestTrackingPermission() {
  if (platform !== 'ios') return
  try {
    await waitUntilActive()
    for (let waited = 0; waited <= 10000; waited += 1000) {
      const { status } = await AdMob.trackingAuthorizationStatus()
      if (status !== 'notDetermined') {
        diag(`ATT: ${status}`)
        return
      }
      if (waited === 3000) AdMob.requestTrackingAuthorization().catch(() => undefined)
      await sleep(1000)
    }
    diag('ATT: no answer in 10 s, continuing')
  } catch (error) {
    diag('ATT error: ' + errorText(error))
  }
}

// GDPR consent (UMP) before ATT, as Google requires. An error must never block the app.
async function gatherConsent() {
  let canRequestAds = true
  try {
    let info = await Promise.race([
      AdMob.requestConsentInfo(),
      sleep(10000).then(() => {
        throw new Error('UMP timeout')
      }),
    ])
    diag(`UMP: status=${info.status} form=${info.isConsentFormAvailable} canRequestAds=${info.canRequestAds}`)
    if (info.isConsentFormAvailable && info.status === AdmobConsentStatus.REQUIRED) {
      info = await AdMob.showConsentForm()
      diag(`UMP after form: status=${info.status} canRequestAds=${info.canRequestAds}`)
    }
    canRequestAds = info.canRequestAds !== false
  } catch (error) {
    diag('UMP error: ' + errorText(error))
  }
  await requestTrackingPermission()
  return canRequestAds
}

/** Privacy options (GDPR): required entry point in the settings for EU players. */
export async function showPrivacyOptions() {
  if (!native) return
  try {
    await AdMob.showPrivacyOptionsForm()
  } catch (error) {
    diag('privacy form: ' + errorText(error))
  }
}

let initPromise: Promise<boolean> | null = null

/** Called once at launch from main.tsx. */
export function initializeMonetization(): Promise<boolean> {
  if (!native) return Promise.resolve(false)
  if (!initPromise) initPromise = init()
  return initPromise
}

async function init(): Promise<boolean> {
  initReferral().catch(() => undefined)
  // StoreKit may never answer (e.g. product not approved yet): never block the consent flow on it
  await Promise.race([refreshProStatus(), sleep(4000)])
  if (state.isPro) return false

  diag(`start: test=${USE_TEST_ADS} platform=${platform}`)
  const canRequestAds = await gatherConsent()
  // Without consent Google serves no real ads; test ads still show for testing
  if (!canRequestAds && !USE_TEST_ADS) {
    diag('ads not allowed (GDPR consent missing)')
    return false
  }
  try {
    await AdMob.initialize({ initializeForTesting: USE_TEST_ADS })
  } catch (error) {
    lastAdError = 'initialize: ' + errorText(error)
    diag(lastAdError)
    return false
  }
  setState({ adsReady: true })
  diag('AdMob ready')

  attachAdMobListeners(AdMob, { BannerAdPluginEvents, AppOpenAdPluginEvents, InterstitialAdPluginEvents })
  AdMob.addListener(BannerAdPluginEvents.SizeChanged, (size) => setState({ bannerHeight: size.height || 0 }))
  AdMob.addListener(BannerAdPluginEvents.FailedToLoad, (error) => diag('banner failed: ' + (error?.message ?? error?.code)))
  AdMob.addListener(AppOpenAdPluginEvents.Closed, () => {
    fullscreenShowing = false
    lastFullscreenAt = Date.now()
    loadAppOpen()
  })
  AdMob.addListener(AppOpenAdPluginEvents.FailedToShow, () => {
    fullscreenShowing = false
    loadAppOpen()
  })
  // The reward counts only when AdMob confirms the video was watched to the end
  AdMob.addListener(RewardAdPluginEvents.Rewarded, () => {
    rewardEarned = true
  })

  // 1) full-screen video at launch (app open, else interstitial) 2) banner 3) preload the others
  showBanner()
  await prepareInterstitial()
  prepareRewarded()
  await showAppOpen()
  if (!fullscreenShowing && lastFullscreenAt === 0) await showInterstitialNow()

  CapApp.addListener('appStateChange', ({ isActive }) => {
    if (!isActive) {
      backgroundedAt = Date.now()
      return
    }
    const away = backgroundedAt ? Date.now() - backgroundedAt : 0
    if (away >= APP_OPEN_MIN_BACKGROUND_MS && Date.now() - lastFullscreenAt >= MIN_GAP_BETWEEN_FULLSCREEN_MS) showAppOpen()
  })
  return true
}

/**
 * Called after every answer (and at the end of a game): shows an interstitial video every
 * INTERSTITIAL_EVERY_N_ANSWERS answers, at least 45 s apart. Resolves once the ad is closed,
 * so the next question (and its timer) starts only afterwards.
 */
export async function trackAdAction(): Promise<void> {
  if (!adsAllowed() || fullscreenShowing) return
  answerCount += 1
  if (answerCount % INTERSTITIAL_EVERY_N_ANSWERS !== 0) return
  if (Date.now() - lastFullscreenAt < MIN_GAP_BETWEEN_FULLSCREEN_MS) {
    answerCount -= 1 // try again at the next answer
    return
  }
  await showInterstitialNow()
}

/** Kept for compatibility with the portal builds. */
export async function showInterstitialAd(): Promise<boolean> {
  if (!adsAllowed() || fullscreenShowing) return false
  return showInterstitialNow()
}

/** Resolves true only when the player watched the rewarded video to the end (always true for Pro). */
export async function showRewardedAd(): Promise<boolean> {
  if (state.isPro) return true
  if (!(await initializeMonetization()) || !state.adsReady) {
    lastAdError = lastAdError || 'ads not ready'
    return false
  }
  try {
    if (!rewardedLoaded) await prepareRewarded()
    if (!rewardedLoaded) return false
    fullscreenShowing = true
    rewardEarned = false
    rewardedLoaded = false
    await AdMob.showRewardVideoAd()
    lastFullscreenAt = Date.now()
    if (!rewardEarned) lastAdError = 'rewarded: closed before the end'
    return rewardEarned
  } catch (error) {
    lastAdError = 'rewarded: ' + errorText(error)
    diag(lastAdError)
    return false
  } finally {
    fullscreenShowing = false
    prepareRewarded()
  }
}

/** Used only by the web portal builds; nothing to do in the store apps. */
export function setGameplayActive(_active: boolean) {}

// ---------- Milionario Pro ----------
function setPro(isPro: boolean) {
  writeStorage(PRO_KEY, isPro)
  setState({ isPro })
  if (isPro) removeAllAds()
}

type Purchase = { productIdentifier?: string; purchaseState?: string | number | null }
function ownsPro(purchases: Purchase[] | undefined) {
  return (purchases ?? []).some(
    (p) => p.productIdentifier === PRO_PRODUCT_ID && (platform !== 'android' || p.purchaseState == null || String(p.purchaseState) === '1'),
  )
}

export async function refreshProStatus() {
  if (!native) return
  try {
    const { purchases } = await NativePurchases.getPurchases({ productType: PURCHASE_TYPE.INAPP })
    setPro(ownsPro(purchases as Purchase[]))
  } catch (error) {
    diag('Pro check failed (offline?): ' + errorText(error)) // keep the last known state
  }
  NativePurchases.getProduct({ productIdentifier: PRO_PRODUCT_ID, productType: PURCHASE_TYPE.INAPP })
    .then(({ product }) => setState({ proPrice: product?.priceString ?? null }))
    .catch(() => undefined) // product not configured in the store yet
}

export async function buyPro(): Promise<boolean> {
  if (!native) throw new Error('Purchase available only in the app')
  const tx = await NativePurchases.purchaseProduct({
    productIdentifier: PRO_PRODUCT_ID,
    productType: PURCHASE_TYPE.INAPP,
    quantity: 1,
  })
  if (tx?.productIdentifier === PRO_PRODUCT_ID) {
    setPro(true)
    trackPurchase()
  }
  return state.isPro
}

export async function restorePro(): Promise<boolean> {
  if (!native) return false
  try {
    await NativePurchases.restorePurchases()
  } catch {
    // read the purchases anyway
  }
  await refreshProStatus()
  return state.isPro
}

/** Hidden switch for test builds (7 taps on the logo): test ads on/off, restart needed. */
export function toggleTestAds(): boolean {
  const next = !readStorage(TEST_ADS_KEY, false)
  writeStorage(TEST_ADS_KEY, next)
  return next
}
