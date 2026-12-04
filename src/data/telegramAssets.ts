/**
 * Telegram artwork used by the prototype: animated stickers and emoji (.tgs),
 * the chat wallpaper, the avatar and the emoji status, in `src/assets/telegram/`.
 * The material belongs to Telegram; see “Assets” in the README.
 * Each consumer has a neutral fallback in case a file is removed.
 */
const files = import.meta.glob<string>('../assets/telegram/*.{png,svg,tgs}', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** URL of a Telegram asset, or `undefined` when the file is absent. */
export function telegramAsset(fileName: string): string | undefined {
  return files[`../assets/telegram/${fileName}`];
}
