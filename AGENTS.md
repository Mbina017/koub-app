This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

## KOUB rules

- This app is the phone client for the KOUB store. Its API lives in `Mbina017/koub-site` → `wp-content/plugins/koub-tap/app-api.php` (docs: `docs/app/api.md` there). Any change that needs new data starts with a PR in koub-site.
- Every change goes through a branch and a PR with a test method. Claude reviews each PR. Changes affecting payments, orders, WhatsApp messages or Meta events need Mohammed's explicit approval before merge.
- Never put customer names, phone numbers, addresses or other customer data in code, fixtures, screenshots or PRs. Demo data (`src/lib/demo.ts`) must stay invented.
- Never commit Application Passwords, tokens or keys. On phones the sign-in lives only in the device keychain (expo-secure-store). The web preview keeps a real sign-in in memory only; never write it to sessionStorage, localStorage or cookies.
- Arabic first (RTL), English second. Numbers follow `src/lib/format.ts`, which mirrors the dashboard's `koub_ui_num()`.
- Before a PR: `npm run typecheck` and `npm test`.

## Motion graphics (marketing videos)

- Videos for KOUB (Reels, Stories, explainers) are Remotion projects in `motion/`, separate from the app (own `package.json`, excluded from the app's `tsconfig`). Follow the `koub-motion` skill: `.claude/skills/koub-motion/SKILL.md`.
- The privacy rules above apply on screen too: invented customers only, no real orders placed to get footage.
- Finished videos go in `docs/marketing/`.
