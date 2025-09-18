# Applaa AI Meme Generator

Expo (SDK 54) + React Native app for generating and editing memes with mock/dummy data. Works on Expo Go and on the web via Expo Router.

## Requirements
- Node.js 18+
- npm 9+ (or Yarn/PNPM)
- Expo CLI (use via `npx`)

## Setup
1) Install dependencies
```bash
npm install
```

2) Start the development server
```bash
npm run start
# or
npx expo start
```

3) Open the app
- Expo Go: Scan the QR from the CLI output
- Web: Press `w` in the CLI or open the shown local URL

## Scripts
- `npm run start`: Start Expo dev server
- `npm run web`: Start Expo dev server for web
- `npm run android`: Run on Android (prebuild/dev client required)
- `npm run ios`: Run on iOS (macOS only)

## Tech
- Expo SDK 54
- React 19.1
- React Native 0.81.4
- Expo Router
- Zustand for state

## Data & APIs
Only mock/dummy data is used. External calls replaced with mocks:
- `services/aiService.ts`
- `services/apiService.ts`

## Troubleshooting
Align dependencies with SDK 54:
```bash
npx expo install --fix
npx expo doctor --fix-dependencies
```
Clean install if needed:
```bash
rm -rf node_modules package-lock.json
npm install
```
Clear Metro cache & restart:
```bash
npx expo start -c
```

## Structure
```
app/       # Screens (Expo Router)
services/  # Mocked services
store/     # Zustand store
mocks/     # Mock data
```

## Environment
- No custom env required; previous "rork" usage removed.
- Do not commit secrets. `.gitignore` includes common exclusions.

## License
MIT
