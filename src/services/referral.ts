// Ikonet ambassador programme (partner.ikonetsolutions.com): configuration for Milionario.
// Common logic in referral-core.js. The key identifies the app, it is not a secret.
import { Capacitor } from '@capacitor/core'
import { configureReferral, getReferralState, canEnterCode } from './referral-core.js'

configureReferral({
  api: 'https://partner.ikonetsolutions.com',
  key: 'VJ3onuHxb44La01Yyp7ZAxrxeM4TETnt',
  appId: 'milionario',
  appVersion: '1.1.0',
})

export * from './referral-core.js'

/** The invitation-code field shows only in the store apps, in the first 7 days, until a code is used. */
export const showReferralField = () => Capacitor.isNativePlatform() && canEnterCode(getReferralState())
