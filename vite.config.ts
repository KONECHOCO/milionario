import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { fileURLToPath } from 'node:url'

// Web portal builds: VITE_PORTAL=crazygames|gamemonetize|itch (npm run build:<portal>) use
// src/monetization-portal.ts instead of src/monetization.ts (AdMob + Pro in the store apps).

// GameMonetize: SDK_OPTIONS must exist before sdk.js loads; its events reach the app as 'gm-sdk'.
// One ad at launch (preroll) once the SDK is ready: GameMonetize also uses it to verify the integration.
const gameMonetizeSdk = (gameId: string) => `window.SDK_OPTIONS = { gameId: '${gameId}', onEvent: e => { window.dispatchEvent(new CustomEvent('gm-sdk', { detail: e.name })); if (e.name === 'SDK_READY' && !window.gmPreroll) { window.gmPreroll = true; window.sdk.showBanner(); } } };
(function (d, s, id) { const f = d.getElementsByTagName(s)[0]; if (d.getElementById(id)) return; const j = d.createElement(s); j.id = id; j.src = 'https://api.gamemonetize.com/sdk.js'; f.parentNode.insertBefore(j, f); })(document, 'script', 'gamemonetize-sdk');`

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const portal = env.VITE_PORTAL
  return {
    base: portal ? './' : '/',
    build: portal ? { outDir: `dist-${portal}` } : {},
    plugins: [
      react(),
      ...(portal ? [{
        name: 'portal-html',
        transformIndexHtml: (html: string) => ({
          html: html.replace(/<title>.*<\/title>/, '<title>Million Climb Quiz</title>'),
          tags: portal === 'crazygames'
            ? [{ tag: 'script', attrs: { src: 'https://sdk.crazygames.com/crazygames-sdk-v3.js' }, injectTo: 'head-prepend' as const }]
            : portal === 'gamemonetize'
              ? [{ tag: 'script', children: gameMonetizeSdk(env.VITE_GM_GAME_ID), injectTo: 'head-prepend' as const }]
              : [],
        }),
      }] : []),
    ],
    resolve: portal ? {
      alias: [{ find: /^(\.{1,2}\/)+monetization$/, replacement: fileURLToPath(new URL('./src/monetization-portal.ts', import.meta.url)) }],
    } : {},
  }
})
