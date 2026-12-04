import { localAsset } from '@/data/localAssets';

export interface CustomEmoji {
  /** URL of the `.tgs` animation; without it the Unicode label is shown instead */
  src?: string;
  /** Plain Unicode equivalent (screen readers, chat list preview, fallback) */
  label: string;
}

/**
 * Animated custom emoji. In message text they are referenced by `:id:` tokens,
 * e.g. `Hey! :emoji-hey:`.
 */
export const customEmoji: Record<string, CustomEmoji> = {
  'emoji-hey': { src: localAsset('emoji-hey.tgs'), label: '👋' },
  'emoji-shush': { src: localAsset('emoji-shush.tgs'), label: '🤫' },
};
