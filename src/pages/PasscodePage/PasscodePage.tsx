import { AnimatedSticker } from '@/components/AnimatedSticker/AnimatedSticker';
import { NavBar } from '@/components/NavBar/NavBar';
import { StatusBar } from '@/components/StatusBar/StatusBar';
import { chatPasscodeContent } from '@/data/passcode';
import styles from './PasscodePage.module.css';

interface PasscodePageProps {
  onBack: () => void;
  onTurnOn?: () => void;
}

/** “Chat Passcode” intro screen (modelled on Telegram’s Passcode Lock screen). */
export function PasscodePage({ onBack, onTurnOn }: PasscodePageProps) {
  const { sticker, title, heading, description, action } = chatPasscodeContent;

  return (
    <main className={styles.page}>
      <StatusBar />

      <NavBar title={title} onBack={onBack} />

      <AnimatedSticker className={styles.sticker} src={sticker} size={184} />

      <section className={styles.content}>
        <h2 className={styles.heading}>{heading}</h2>
        <p className={styles.description}>{description}</p>
        <button type="button" className={styles.action} onClick={onTurnOn}>
          {action}
        </button>
      </section>
    </main>
  );
}
