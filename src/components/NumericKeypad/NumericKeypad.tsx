import { DeleteBackIcon } from '@/components/icons';
import { useDigitKeys } from '@/hooks/useDigitKeys';
import styles from './NumericKeypad.module.css';

/** Digits and letters of the iOS number pad (1–9). */
export const KEYPAD_KEYS: Array<[digit: string, letters: string]> = [
  ['1', ''],
  ['2', 'ABC'],
  ['3', 'DEF'],
  ['4', 'GHI'],
  ['5', 'JKL'],
  ['6', 'MNO'],
  ['7', 'PQRS'],
  ['8', 'TUV'],
  ['9', 'WXYZ'],
];

interface NumericKeypadProps {
  onDigit: (digit: string) => void;
  onDelete: () => void;
}

/** iOS number pad. Also accepts input from a physical keyboard. */
export function NumericKeypad({ onDigit, onDelete }: NumericKeypadProps) {
  useDigitKeys(onDigit, onDelete);

  return (
    <div className={styles.panel}>
      <div className={styles.grid}>
        {KEYPAD_KEYS.map(([digit, letters]) => (
          <button key={digit} type="button" className={styles.key} onClick={() => onDigit(digit)}>
            <span className={styles.digit}>{digit}</span>
            {letters && <span className={styles.letters}>{letters}</span>}
          </button>
        ))}
        <span aria-hidden="true" />
        <button type="button" className={styles.key} onClick={() => onDigit('0')}>
          <span className={`${styles.digit} ${styles.zero}`}>0</span>
        </button>
        <button type="button" className={styles.delete} onClick={onDelete} aria-label="Delete">
          <DeleteBackIcon className={styles.deleteIcon} />
        </button>
      </div>
    </div>
  );
}
