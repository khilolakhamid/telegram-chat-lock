import { telegramAsset } from '@/data/telegramAssets';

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
  'emoji-hey': { src: telegramAsset('emoji-hey.tgs'), label: '👋' },
  'emoji-shush': { src: telegramAsset('emoji-shush.tgs'), label: '🤫' },
};
