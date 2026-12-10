// Monetization for web game portals, used instead of ./monetization.ts by vite.config.ts.
// - crazygames: CrazyGames SDK v3 ads (rewarded video for the extra lifeline and the revive,
//   a midgame ad between games at most every 3 minutes), gameplay and loading events.
// - gamemonetize: sdk.showBanner() at the same points (one format only); it ends with SDK_GAME_START.
// - itch: no ads; rewards are always granted.
// Same exports as monetization.ts, so App.tsx does not change between builds.

type CrazySDK = {
  init(): Promise<void>
  game: { gameplayStart(): void; gameplayStop(): void; loadingStop(): void }
  ad: { requestAd(type: 'midgame' | 'rewarded', cb: { adStarted?: () => void; adFinished?: () => void; adError?: (e: unknown) => void }): void }
}

const PORTAL = import.meta.env.VITE_PORTAL as string | undefined
const sdk = (): CrazySDK | undefined =>
  PORTAL === 'crazygames' ? (window as unknown as { CrazyGames?: { SDK?: CrazySDK } }).CrazyGames?.SDK : undefined

const HAS_ADS = PORTAL === 'crazygames' || PORTAL === 'gamemonetize'
const MIN_GAP_BETWEEN_MIDGAME_MS = 3 * 60 * 1000
let ready = false
let initPromise: Promise<boolean> | null = null
let playing = false
let lastMidgameAt = Date.now()
export let lastAdError = ''

export async function getAdDiagnostics(): Promise<string> {
  return `portal=${PORTAL} ready=${ready} lastError=${lastAdError || '-'}`
}

/** On the portals the ad path is always the real one: never the simulated preview modal. */
export const isNativeAdsAvailable = () => true

export function initializeMonetization(): Promise<boolean> {
  if (PORTAL === 'gamemonetize') {
    ready = true
    return Promise.resolve(true)
  }
  const s = sdk()
  if (!s) return Promise.resolve(false)
  if (!initPromise) {
    initPromise = s.init().then(() => {
      ready = true
      s.game.loadingStop()
      if (playing) s.game.gameplayStart()
      return true
    }).catch((error) => {
      lastAdError = String(error)
      return false
    })
  }
  return initPromise
}

/** The app reports when a game is running: the portal pauses its own features meanwhile. */
export function setGameplayActive(active: boolean) {
  if (active === playing) return
  playing = active
  const s = sdk()
  if (!s || !ready) return
  try {
    if (active) s.game.gameplayStart()
    else s.game.gameplayStop()
  } catch {
    // ignore SDK errors
  }
}

/** GameMonetize: without an ad within 5 s the game goes on (rewards still count); a stuck ad is released after 90 s. */
function requestGameMonetizeAd(type: 'midgame' | 'rewarded'): Promise<boolean> {
  const gm = (window as unknown as { sdk?: { showBanner?: () => void } }).sdk
  const showBanner = gm?.showBanner?.bind(gm)
  if (typeof showBanner !== 'function') return Promise.resolve(type === 'rewarded')
  return new Promise((resolve) => {
    let paused = false
    const onEvent = (e: Event) => {
      const name = (e as CustomEvent<string>).detail
      if (name === 'SDK_GAME_PAUSE') paused = true
      if (name === 'SDK_GAME_START') done(true)
    }
    const timer = setTimeout(() => { if (!paused) done(type === 'rewarded') }, 5000)
    const cap = setTimeout(() => done(true), 90000)
    function done(ok: boolean) {
      window.removeEventListener('gm-sdk', onEvent)
      clearTimeout(timer)
      clearTimeout(cap)
      resolve(ok)
    }
    window.addEventListener('gm-sdk', onEvent)
    try {
      showBanner()
    } catch {
      done(type === 'rewarded')
    }
  })
}

function requestAd(type: 'midgame' | 'rewarded'): Promise<boolean> {
  if (PORTAL === 'gamemonetize') return requestGameMonetizeAd(type)
  const s = sdk()
  if (!s || !ready) return Promise.resolve(false)
  return new Promise((resolve) => {
    s.ad.requestAd(type, {
      adFinished: () => resolve(true),
      adError: (error) => {
        lastAdError = `${type}: ${String((error as { code?: string })?.code ?? error)}`
        // No video available (Basic launch with ads disabled, no fill): the reward still counts,
        // a reward button that does nothing is a rejection reason on CrazyGames
        resolve(type === 'rewarded')
      },
    })
  })
}

export async function showInterstitialAd(): Promise<boolean> {
  if (!HAS_ADS || playing) return false
  if (Date.now() - lastMidgameAt < MIN_GAP_BETWEEN_MIDGAME_MS) return false
  lastMidgameAt = Date.now()
  return requestAd('midgame')
}

/** Resolves true when the reward is earned: always on itch.io, after the ad (or when none is available) on CrazyGames and GameMonetize. */
export async function showRewardedAd(): Promise<boolean> {
  if (!HAS_ADS) return true
  if (!(await initializeMonetization())) return true
  return requestAd('rewarded')
}

/** Between answers the portal is in gameplay, so a midgame ad only runs at the end of a game. */
export async function trackAdAction(): Promise<void> {
  await showInterstitialAd()
}

// Milionario Pro exists only in the store apps: the portals never show it.
const PORTAL_STATE = { native: false, isPro: false, proPrice: null as string | null, adsReady: ready, bannerHeight: 0, testAds: false }
export const useMonetization = () => PORTAL_STATE
export const isProNow = () => false
export const buyPro = async () => false
export const restorePro = async () => false
export const refreshProStatus = async () => undefined
export const showPrivacyOptions = async () => undefined
export const toggleTestAds = () => false
