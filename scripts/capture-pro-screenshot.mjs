// IAP review screenshot: the Milionario PRO screen (dev server with ?storeshot, iPhone 6.9").
import { chromium } from 'playwright'
const out = process.argv[2] ?? 'store-assets/pro-paywall.png'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 3 })
await page.goto('http://localhost:5179/?storeshot')
await page.getByRole('button', { name: /PRO/ }).first().click()
await page.waitForTimeout(800)
await page.screenshot({ path: out })
await browser.close()
console.log('saved', out)
