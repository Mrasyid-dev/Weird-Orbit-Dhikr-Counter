# Dhikr Counter App

## Goal
Serve and maintain the Weird Orbit Dhikr Counter PWA — a mobile-first digital tasbih for daily zikir tracking.

## Architecture
Single-screen PWA (Progressive Web App) using vanilla HTML/CSS/JS.

### Files
| File | Purpose |
|------|---------|
| `app/index.html` | Page structure (counter, button, modal, history) |
| `app/style.css` | AMOLED black + emerald green design system |
| `app/app.js` | Counter logic, localStorage persistence, haptic feedback |
| `app/manifest.json` | PWA metadata for installability |
| `app/sw.js` | Service worker for offline caching |
| `app/icon-*.png` | App icons (192 & 512) |

## How to Run Locally
```bash
npx -y serve app
```
Opens at `http://localhost:3000`.

## How to Test on Mobile
1. Ensure phone and PC are on the same WiFi network
2. Run `npx -y serve app --listen 0.0.0.0`
3. Open `http://<PC_IP>:3000` on phone
4. Tap "Add to Home Screen" for native-like experience

## Key Behaviors
- **Tap counter**: increments by 1, vibrates 30ms, bump animation
- **Reset button**: shows confirmation modal → saves session to history → resets to 0
- **Persistence**: count + history stored in localStorage, survives app restart
- **Offline**: service worker caches all assets for offline use

## Edge Cases
- Reset button does nothing when count is 0 (no empty sessions saved)
- History is displayed newest-first
- iOS Safari has limited Vibration API support — haptic may not work on iOS

## Deployment Options
- **GitHub Pages**: push `app/` folder contents to a `gh-pages` branch
- **Vercel/Netlify**: point to `app/` as the build output directory
- **Native wrapper**: use Capacitor or TWA to publish to App Store / Play Store
