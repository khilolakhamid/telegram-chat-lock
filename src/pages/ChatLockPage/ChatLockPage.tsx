import { AnimatedSticker } from '@/components/AnimatedSticker/AnimatedSticker';
import { NavBar } from '@/components/NavBar/NavBar';
import { NumericKeypad } from '@/components/NumericKeypad/NumericKeypad';
import { PasscodeDots } from '@/components/PasscodeDots/PasscodeDots';
import { StatusBar } from '@/components/StatusBar/StatusBar';
import { chatLockedContent } from '@/data/passcode';
import { PASSCODE_LENGTH, usePasscodeInput } from '@/hooks/usePasscodeInput';
import styles from './ChatLockPage.module.css';

interface ChatLockPageProps {
  /** Passcode set on the Chat Passcode screen */
  passcode: string;
  onUnlock: () => void;
  onBack: () => void;
}

/**
 * “Chat Locked” screen shown before a protected chat opens.
 * The passcode is typed on the number pad and checked automatically after
 * the last digit: the right one opens the chat, a wrong one shakes the
 * dots and resets the input.
 */
export function ChatLockPage({ passcode, onUnlock, onBack }: ChatLockPageProps) {
  const { sticker, title, description } = chatLockedContent;
  const { filled, shake, append, remove } = usePasscodeInput((code, { fail }) =>
    code === passcode ? onUnlock() : fail(),
  );

  return (
    <main className={styles.page}>
      <StatusBar />
      <NavBar title="" onBack={onBack} />

      <section className={styles.content}>
        <AnimatedSticker src={sticker} size={184} />
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        <div className={styles.dots}>
          <PasscodeDots length={PASSCODE_LENGTH} filled={filled} shake={shake} />
        </div>
      </section>

      <NumericKeypad onDigit={append} onDelete={remove} />
    </main>
  );
}
