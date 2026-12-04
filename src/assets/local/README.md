# Optional local assets

This folder is ignored by Git. The demo uses Telegram artwork (animated stickers,
the chat wallpaper and the avatar) that cannot be redistributed, so it is kept out
of the repository. Every asset is optional — without it the UI falls back to a
neutral placeholder.

To get the full look, add files with these exact names:

| File | Used for | Fallback |
| --- | --- | --- |
| `avatar.png` | Contact avatar | Initials on a gradient |
| `wallpaper.svg` | Chat wallpaper | Solid green gradient |
| `emoji-status.svg` | Emoji status next to the name | Hidden |
| `emoji-hey.tgs` | `:emoji-hey:` animated emoji in the message | Unicode 👋 |
| `emoji-shush.tgs` | `:emoji-shush:` animated emoji in the message | Unicode 🤫 |
| `sticker-passcode.tgs` | Animated sticker on the **Chat Passcode** screen | Empty space |
| `sticker-locked.tgs` | Animated sticker on the **Chat Locked** screen | Empty space |

`.tgs` files are Telegram animated stickers (gzip-compressed Lottie JSON). You can
export them from Telegram Desktop (sticker → *Save As…*).
