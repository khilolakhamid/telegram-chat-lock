<div align="center">

# 🔒 ChatLock

**A pixel-perfect iOS 26 messenger prototype with a per-chat passcode lock.**

Built with React 19, TypeScript and Vite: Liquid Glass surfaces, native-feeling navigation and a Telegram-style spoiler that hides locked conversations.

[![CI](https://github.com/khilolakhamid/telegram-chat-lock/actions/workflows/ci.yml/badge.svg)](https://github.com/khilolakhamid/telegram-chat-lock/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

<p align="center">
  <img src="docs/screenshots/chat-list.png" width="200" alt="Chat list" />
  <img src="docs/screenshots/chat.png" width="200" alt="Chat" />
  <img src="docs/screenshots/profile.png" width="200" alt="Profile" />
  <img src="docs/screenshots/chat-locked.png" width="200" alt="Chat Locked screen" />
</p>

## Overview

ChatLock is a design prototype of a **Chat Passcode** feature for an iOS messenger: protect one conversation with its own 6-digit code. It recreates the iOS 26 interface at 1:1 scale (393 × 852 pt, 1 CSS px = 1 pt), measured from @3x reference screenshots, and runs in any modern browser — full screen on phones and inside a device frame on desktop.

## Features

- **Chat Passcode flow:** intro screen → enter code → re-enter code → settings. A mismatch shakes the dots and restarts the setup.
- **Chat lock screen:** the protected chat opens only after the correct code. Every route into the chat, including browser history, goes through the lock.
- **Hidden previews:** while a passcode is set, the last message in the chat list is covered by an animated particle spoiler (canvas).
- **iOS 26 Liquid Glass:** translucent, blurred controls, progressive blur under the header and the composer, and an inset-grouped settings list.
- **Native-style navigation:** push and pop slide transitions with parallax and dimming, plus a cross-fade between screens at the same level.
- **Rich messages:** grouped bubbles with tails, animated Lottie (TGS) emoji, a PDF attachment and middle-truncated file names.
- **Custom number pad:** works with taps and with a physical keyboard (0–9, Backspace).
- **Respects `prefers-reduced-motion`.**

## Screenshots

| Chat list | Chat | Profile | Chat Passcode |
| :---: | :---: | :---: | :---: |
| <img src="docs/screenshots/chat-list.png" width="180" /> | <img src="docs/screenshots/chat.png" width="180" /> | <img src="docs/screenshots/profile.png" width="180" /> | <img src="docs/screenshots/chat-passcode.png" width="180" /> |

| Passcode settings | Locked chat list | Chat Locked |
| :---: | :---: | :---: |
| <img src="docs/screenshots/passcode-settings.png" width="180" /> | <img src="docs/screenshots/chat-list-locked.png" width="180" /> | <img src="docs/screenshots/chat-locked.png" width="180" /> |

> Screenshots show the repository as-is, with placeholder artwork. See [Optional artwork](#optional-artwork) to use your own stickers, wallpaper and avatar.

## Getting started

**Requirements:** Node.js 20.19+ (22 recommended) and npm.

```bash
git clone https://github.com/khilolakhamid/telegram-chat-lock.git
cd telegram-chat-lock
npm install
npm run dev
```

Open http://localhost:5173. Try it out: tap **BOSS** → the name in the header → **more** → **Chat Passcode** → **Turn Chat Passcode On**.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Run the TypeScript compiler |
| `npm test` | Run unit tests with Vitest |
| `npm run format` | Format the code with Prettier |

## Project structure

```
chatlock/
├── .github/workflows/ci.yml   # Type-check, test and build on every push
├── docs/screenshots/          # Images used in this README
├── public/                    # Static files served as-is (favicon)
├── src/
│   ├── assets/                # Images, icons, the demo PDF; local/ holds optional artwork
│   ├── components/            # Reusable UI, one folder per component (TSX + CSS Module)
│   │   └── icons/             # SVG icons as React components
│   ├── data/                  # Demo content: contact, messages, menu items, screen copy
│   ├── hooks/                 # Routing, passcode input, Lottie playback, layout helpers
│   ├── pages/                 # Screens: chat list, chat, profile, passcode flow, lock screen
│   ├── styles/                # Design tokens and global styles
│   ├── types/                 # Shared TypeScript types and asset module declarations
│   ├── utils/                 # Pure helpers: formatting, grouping, text parsing
│   ├── App.tsx                # Routing, passcode state and screen composition
│   └── main.tsx               # Entry point
├── tests/                     # Vitest unit tests for src/utils
├── index.html
├── vite.config.ts
└── tsconfig*.json
```

## How it works

| Area | Implementation |
| --- | --- |
| Routing | `useHashRoute`: hash-based routes (`#chat`, `#profile`, `#passcode-settings`, …) with history support and no router dependency. |
| Transitions | `PageTransition` keeps the outgoing screen mounted for the length of the animation; the direction comes from each route's depth in the navigation stack. |
| Passcode | `usePasscodeInput` handles fixed-length entry, auto-submit and the shake animation. It powers both the setup flow (`usePasscodeSetup`) and the lock screen. The passcode lives in memory only — this is a UI prototype, not a security product. |
| Spoiler | `Spoiler` keeps the hidden text in the DOM for sizing and draws twinkling particles on a `<canvas>` sized for the device pixel ratio. |
| Animated emoji | TGS files are gzip-compressed Lottie JSON. `loadTgs` decompresses them with `DecompressionStream`, and `lottie-web` (light SVG player, lazy-loaded) plays them. |
| Styling | CSS Modules plus design tokens in `src/styles/tokens.css`. Liquid Glass is built from `backdrop-filter` with layered translucent fills. |

## Optional artwork

The original design uses Telegram artwork — animated stickers, the chat wallpaper and the contact avatar. These belong to their authors and **are not included** in this repository. The app picks them up automatically if you place files in [`src/assets/local/`](src/assets/local/README.md); without them it uses neutral fallbacks (initials avatar, gradient wallpaper, Unicode emoji).

## Testing

```bash
npm test
```

Unit tests cover the formatting, grouping, emoji-parsing and truncation helpers in `src/utils`. CI runs the type-check, the tests and the production build on every push.

## Disclaimer

ChatLock is an independent design study. It is not affiliated with, endorsed by or connected to Telegram or Apple. Product names and visual references belong to their respective owners.

## License

The source code is released under the [MIT License](LICENSE).
