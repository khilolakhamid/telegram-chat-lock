# telegram-chat-lock

An interactive web prototype of a **Chat Passcode** feature for Telegram on iPhone: one conversation is protected
with its own 6-digit code, and its last message is hidden in the chat list until the chat is unlocked.

> **This is a demonstration interface, not the official Telegram app.** It is not affiliated with or endorsed by
> Telegram. It imitates the look of Telegram for iOS 26 (Liquid Glass) so the feature can be judged in a realistic
> setting. Some materials (stickers, wallpaper, avatar) are taken from the real Telegram app — see [Assets](#assets).

The screens are built at 1 : 1 scale from @3x reference screenshots: 393 × 852 pt, where 1 CSS px = 1 pt.

## Run it locally

You need Node.js 20.19 or newer.

```bash
npm install
npm run dev          # http://localhost:5173 — reloads on every change
npm run build        # type check + production build → dist/
npm run preview      # serve the production build
npm test             # unit tests (Vitest)
npm run typecheck    # TypeScript check
```

**Display modes**
- **Frame** (desktop): the 393 × 852 pt screen in an iPhone frame, scaled to fit the window.
- **Device** (phone): full screen.

The mode is chosen automatically from the window size.

**Try the feature:** tap **BOSS** → the name in the chat header → **more** → **Chat Passcode** →
**Turn Chat Passcode On**, enter a code twice, then go back to the chat list and open the chat again.

## Screens

| Screen | Route | What it shows |
|---|---|---|
| **Chats** | *(none)* | Chat list with a glass tab bar. With a passcode set, the last message is covered by an animated spoiler. |
| **Chat** | `#chat` | Wallpaper, grouped message bubbles with animated emoji, a PDF attachment, progressive blur under the header and the composer. |
| **Profile** | `#profile` | Avatar, name with emoji status, level badge, action buttons, the **Files** tab and the **more** menu. |
| **Chat Passcode** | `#passcode` | Intro screen with an animated sticker and **Turn Chat Passcode On**. |
| **Passcode setup** | `#passcode-setup` | Enter the code, re-enter it; a match confirms automatically, a mismatch shakes the dots and starts over. |
| **Passcode settings** | `#passcode-settings` | Turn Chat Passcode Off, Change Passcode, the **Lock Chat** section (Auto-Lock, Unlock with Face ID). |
| **Chat Locked** | `#chat-lock` | Animated sticker, title, dots and the number pad. The right code opens the chat. |

Navigation is a small hash router (`src/hooks/useHashRoute.ts`). Screens slide like iOS navigation: a deeper
screen slides in from the right, going back slides it out, and screens on the same level cross-fade
(`src/components/PageTransition`).

## Chat Passcode

- **Setup.** The code has 6 digits. It is checked automatically after the last digit, with a short pause so the
  last filled dot is visible. Re-entering a different code shakes the dots and returns to the first step.
- **Lock.** While a passcode is set, every way into the chat or the profile — the chat list, the Back and Forward
  buttons, a direct `#chat` link — shows **Chat Locked** first. Returning to the chat list locks the chat again.
- **Wrong code.** The dots shake and the input resets.
- **Input.** On-screen number pad (taps) or a physical keyboard: 0–9 and Backspace.
- **Storage.** The passcode is kept in memory only and disappears on reload. This is a UI prototype, not a
  security product.

One hook drives both the setup and the lock screen: `usePasscodeInput` (fixed-length entry, auto-submit, shake),
with `usePasscodeSetup` adding the two-step flow on top.

## Spoiler

The hidden preview in the chat list (`src/components/Spoiler`) copies Telegram's spoiler effect:

- The real text stays in the page, invisible, and sets the size of the spoiler.
- A `<canvas>` on top draws grey particles that drift in random directions and fade in and out.
- Density, speed, particle size and lifetime were tuned against a screen recording of Telegram.
- The canvas follows the device pixel ratio and the desktop frame scale, so the particles stay sharp.
- `prefers-reduced-motion` draws one still frame.

## Project layout

```text
telegram-chat-lock/
├── src/
│   ├── App.tsx                 routes, passcode state, lock guard
│   ├── main.tsx                start-up
│   ├── pages/                  Chats, Chat, Profile, Chat Passcode, setup, settings, Chat Locked
│   ├── components/             bubbles, header, composer, glass surfaces, number pad, spoiler, transitions, …
│   │   └── icons/              SVG icons as React components
│   ├── hooks/                  routing, passcode input, Lottie playback, layout helpers
│   ├── data/                   demo contact and messages, menu items, screen texts, Telegram assets
│   ├── utils/                  formatting, message grouping, emoji tokens, middle truncation
│   ├── styles/                 design tokens and global styles
│   ├── types/                  shared types and asset module declarations
│   └── assets/                 demo PDF and its preview, composer icon; telegram/ for Telegram artwork
├── tests/                      Vitest unit tests for src/utils
├── public/                     favicon
├── .github/workflows/ci.yml    type check, tests and build on every push
└── index.html, vite.config.ts, tsconfig*.json
```

## Assets

- `src/assets/telegram/`: material taken from the real Telegram app — the animated stickers and emoji
  (`sticker-passcode.tgs`, `sticker-locked.tgs`, `emoji-hey.tgs`, `emoji-shush.tgs`), the chat wallpaper
  (`wallpaper.svg`), the avatar (`avatar.png`) and the emoji status (`emoji-status.svg`). These files belong to
  Telegram and their authors and are used here only to demonstrate the feature. If a file is removed, the app
  falls back to a neutral placeholder (an initial on a gradient, a green gradient, a Unicode emoji).
- `src/assets/documents/VERY_SECRET_WORK_DOCUMENT.pdf` and `src/assets/images/document-preview.png`: the owner's
  own demo document.
- `src/components/icons/*`: vectors from the owner's Figma mock-up.

Animated stickers are TGS files (gzip-compressed Lottie JSON). They are unpacked in the browser with
`DecompressionStream` (`src/utils/loadTgs.ts`) and played by `lottie-web` (light SVG player, loaded as a
separate chunk).

## Tests

`npm test` runs the unit tests in `tests/`: file size and date formatting, message grouping, emoji token parsing,
middle truncation. GitHub Actions runs the type check, the tests and the production build on every push to `main`.

## License

The source code is released under the [MIT License](LICENSE).
