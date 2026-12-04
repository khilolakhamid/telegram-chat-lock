import { telegramAsset } from '@/data/telegramAssets';

/** Chat Passcode intro screen copy. */
export const chatPasscodeContent = {
  /** Animated sticker above the heading (optional local asset) */
  sticker: telegramAsset('sticker-passcode.tgs'),
  title: 'Chat Passcode',
  heading: 'Chat Passcode',
  description:
    'Secure your private conversations with a passcode. Enter your secret code to access the chat and keep your messages private.',
  action: 'Turn Chat Passcode On',
};

/** Passcode setup screen copy. */
export const passcodeSetupContent = {
  title: 'Chat Passcode',
  enterPrompt: 'Enter a passcode',
  confirmPrompt: 'Re-enter your new passcode',
  options: 'Passcode Options',
};

/** Passcode settings screen copy. */
export const passcodeSettingsContent = {
  title: 'Chat Passcode',
  turnOff: 'Turn Chat Passcode Off',
  change: 'Change Passcode',
  footer: [
    'Note: If you set up a passcode for this chat, make sure to remember it. Your passcode cannot be recovered or reset if you forget it.',
  ],
  lockChat: {
    header: 'Lock Chat',
    autoLock: 'Auto-Lock',
    autoLockValue: 'If away for 5 min',
    faceId: 'Unlock with Face ID',
  },
};

/** Copy of the screen shown before a protected chat opens. */
export const chatLockedContent = {
  /** Animated sticker (optional local asset) */
  sticker: telegramAsset('sticker-locked.tgs'),
  title: 'Chat Locked',
  description: 'Please enter your passcode to unlock and access this chat.',
};
