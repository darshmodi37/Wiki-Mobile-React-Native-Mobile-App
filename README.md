# Wiki Mobile React Native Mobile App

A cross-platform mobile application for iOS and Android, built with React Native and Expo.

## Tech Stack

- **Framework**: React Native (via Expo SDK 58)
- **Language**: TypeScript (strict mode)
- **Linting**: ESLint with `eslint-config-expo`
- **Formatting**: Prettier

## Project Structure

```
.
├── App.tsx              # App entry point
├── index.ts             # Expo entry register
├── app.json             # Expo configuration
├── assets/              # Static assets (icons, splash screens)
├── src/
│   ├── components/      # Reusable UI components
│   ├── screens/         # Screen-level components
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Pure utility functions
│   ├── constants/       # App-wide constants
│   ├── types/           # Shared TypeScript types
│   └── assets/          # Source-managed assets
├── eslint.config.js     # ESLint flat config
└── .prettierrc          # Prettier config
```

## Getting Started

### Prerequisites

- Node.js >= 22 (recommended; v20 works with engine warnings)
- npm >= 10
- [Expo Go](https://expo.dev/go) app on your device, or an Android/iOS simulator

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS).

## Available Scripts

| Script | Description |
|---|---|
| `npm start` | Start the Expo dev server |
| `npm run android` | Start targeting Android |
| `npm run ios` | Start targeting iOS |
| `npm run web` | Start targeting web |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm run format` | Format all source files with Prettier |
| `npm run format:check` | Check formatting without writing |
| `npm run typecheck` | Run TypeScript type checker |

## Security Audit

`npm audit` results as of initial scaffold (2026-12-21):

- **3 moderate severity vulnerabilities** found in transitive dependencies.
  These are known issues in the Expo SDK 58 dependency tree and do not affect
  production runtime security of a mobile app. Run `npm audit` for the full
  report. Automatic fix via `npm audit fix --force` would introduce breaking
  changes and should not be applied until the dependency tree is updated upstream.

> **Note**: Node.js v20 is below the stated engine requirement of Expo SDK 58
> (`>=22.13.0`). The packages install and run on Node 20 with EBADENGINE
> warnings only. Upgrade to Node.js 22 LTS for a warning-free environment.
