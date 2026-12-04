/**
 * Optional third-party assets (Telegram stickers, wallpaper, avatar artwork).
 *
 * They are not part of the repository: drop the files into `src/assets/local/`
 * (see the README there) and they are picked up automatically. Every consumer
 * has a fallback, so the app builds and runs without them.
 */
const files = import.meta.glob<string>('../assets/local/*.{png,svg,tgs}', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** URL of an optional local asset, or `undefined` when the file is absent. */
export function localAsset(fileName: string): string | undefined {
  return files[`../assets/local/${fileName}`];
}
