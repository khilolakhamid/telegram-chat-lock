import type { ReactNode } from 'react';
import { ChevronRightIcon } from '@/components/icons';
import { Toggle } from '@/components/Toggle/Toggle';
import styles from './SettingsGroup.module.css';

export type SettingsRowModel =
  | { kind: 'action'; id: string; label: string; onPress?: () => void }
  | { kind: 'link'; id: string; label: string; value?: string; onPress?: () => void }
  | { kind: 'toggle'; id: string; label: string; checked: boolean; onChange: (checked: boolean) => void };

interface SettingsGroupProps {
  header?: string;
  rows: SettingsRowModel[];
  /** Footer paragraphs below the group */
  footer?: string[];
}

function Row(row: SettingsRowModel) {
  switch (row.kind) {
    case 'action':
      return (
        <button type="button" className={`${styles.row} ${styles.action}`} onClick={row.onPress}>
          {row.label}
        </button>
      );
    case 'link':
      return (
        <button type="button" className={styles.row} onClick={row.onPress}>
          <span className={styles.label}>{row.label}</span>
          {row.value && <span className={styles.value}>{row.value}</span>}
          <ChevronRightIcon className={styles.chevron} />
        </button>
      );
    case 'toggle':
      return (
        <div className={styles.row}>
          <span className={styles.label}>{row.label}</span>
          <Toggle checked={row.checked} onChange={row.onChange} label={row.label} />
        </div>
      );
  }
}

/** iOS inset-grouped settings section: header, card with rows, footer. */
export function SettingsGroup({ header, rows, footer }: SettingsGroupProps): ReactNode {
  return (
    <section className={styles.group}>
      {header && <h2 className={styles.header}>{header}</h2>}
      <div className={styles.card}>
        {rows.map((row) => (
          <Row key={row.id} {...row} />
        ))}
      </div>
      {footer?.map((paragraph) => (
        <p key={paragraph} className={styles.footer}>
          {paragraph}
        </p>
      ))}
    </section>
  );
}
