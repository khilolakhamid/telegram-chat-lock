import { NavBar } from '@/components/NavBar/NavBar';
import { NumericKeypad } from '@/components/NumericKeypad/NumericKeypad';
import { PasscodeDots } from '@/components/PasscodeDots/PasscodeDots';
import { StatusBar } from '@/components/StatusBar/StatusBar';
import { passcodeSetupContent } from '@/data/passcode';
import { PASSCODE_LENGTH } from '@/hooks/usePasscodeInput';
import { usePasscodeSetup } from '@/hooks/usePasscodeSetup';
import styles from './PasscodeSetupPage.module.css';

interface PasscodeSetupPageProps {
  onBack: () => void;
  onComplete: (code: string) => void;
}

/** Passcode setup: enter → re-enter → automatic confirmation. */
export function PasscodeSetupPage({ onBack, onComplete }: PasscodeSetupPageProps) {
  const { step, filled, shake, append, remove } = usePasscodeSetup(onComplete);
  const { title, enterPrompt, confirmPrompt, options } = passcodeSetupContent;

  return (
    <main className={styles.page}>
      <StatusBar />
      <NavBar title={title} onBack={onBack} />

      <p className={styles.prompt} aria-live="polite">
        {step === 'enter' ? enterPrompt : confirmPrompt}
      </p>
      <div className={styles.dots}>
        <PasscodeDots length={PASSCODE_LENGTH} filled={filled} shake={shake} />
      </div>

      {step === 'enter' && (
        <button type="button" className={styles.options}>
          {options}
        </button>
      )}

      <NumericKeypad onDigit={append} onDelete={remove} />
    </main>
  );
}
