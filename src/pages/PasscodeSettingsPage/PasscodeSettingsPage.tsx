import { useState } from 'react';
import { NavBar } from '@/components/NavBar/NavBar';
import { SettingsGroup } from '@/components/SettingsGroup/SettingsGroup';
import { StatusBar } from '@/components/StatusBar/StatusBar';
import { passcodeSettingsContent as t } from '@/data/passcode';
import styles from './PasscodeSettingsPage.module.css';

interface PasscodeSettingsPageProps {
  onBack: () => void;
  onTurnOff: () => void;
  onChange: () => void;
}

/** Passcode settings, shown once a passcode is set. */
export function PasscodeSettingsPage({ onBack, onTurnOff, onChange }: PasscodeSettingsPageProps) {
  const [unlockWithFaceId, setUnlockWithFaceId] = useState(false);

  return (
    <main className={styles.page}>
      <StatusBar />
      <NavBar title={t.title} onBack={onBack} />

      <div className={styles.scroll}>
        <SettingsGroup
          rows={[
            { kind: 'action', id: 'off', label: t.turnOff, onPress: onTurnOff },
            { kind: 'action', id: 'change', label: t.change, onPress: onChange },
          ]}
          footer={t.footer}
        />
        <SettingsGroup
          header={t.lockChat.header}
          rows={[
            { kind: 'link', id: 'auto-lock', label: t.lockChat.autoLock, value: t.lockChat.autoLockValue },
            {
              kind: 'toggle',
              id: 'face-id',
              label: t.lockChat.faceId,
              checked: unlockWithFaceId,
              onChange: setUnlockWithFaceId,
            },
          ]}
        />
      </div>
    </main>
  );
}
