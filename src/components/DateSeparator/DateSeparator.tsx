import styles from './DateSeparator.module.css';

export function DateSeparator({ label }: { label: string }) {
  return (
    <div className={styles.wrapper} role="separator">
      <span className={styles.pill}>{label}</span>
    </div>
  );
}
