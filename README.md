# Turbopack Hydration Regression in Cross-Origin WebView

React fails to hydrate when running `next dev` (Turbopack) inside a cross-origin Android WebView.

**Works on:** Next.js 16.0.10
**Broken on:** Next.js 16.2.6

## Reproduce

1. `pnpm install`
2. `TAURI_DEV_HOST=<your-lan-ip> pnpm dev`
3. Open `http://<your-lan-ip>:3000` in an Android WebView (via Tauri v2 `android dev`)
4. Observe: red text stays ("Waiting for hydration..."), button is dead
5. Downgrade: `pnpm add next@16.0.10`, repeat — green text, button works

## What happens

- Server-rendered HTML appears ✅
- React runtime chunk loads (DevTools message in logcat) ✅
- `useEffect` never fires ❌
- `onClick` never attaches ❌
- No JS errors in console — failure is silent

## Root cause hypothesis

Turbopack's dev-mode module loader in 16.2.6 appears to block on the HMR WebSocket connection. In a cross-origin WebView, the WebSocket cannot connect, so React's client code never executes.

In 16.0.10, the module loader degrades gracefully when the WebSocket fails — React still hydrates.
