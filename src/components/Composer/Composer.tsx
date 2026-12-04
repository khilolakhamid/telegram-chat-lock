import { useState, type FormEvent } from 'react';
import stickerIcon from '@/assets/icons/sticker.png';
import { GlassSurface } from '@/components/GlassSurface/GlassSurface';
import { AttachIcon, MicIcon } from '@/components/icons';
import styles from './Composer.module.css';

interface ComposerProps {
  onSend: (text: string) => void;
}

/** Composer: attach button, text field with sticker button, microphone. Enter sends. */
export function Composer({ onSend }: ComposerProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!value.trim()) return;
    onSend(value);
    setValue('');
  };

  return (
    <form className={styles.composer} onSubmit={handleSubmit}>
      <GlassSurface as="button" type="button" shape="circle" className={styles.iconButton} aria-label="Attach">
        <AttachIcon className={styles.icon} />
      </GlassSurface>

      <GlassSurface className={styles.field}>
        <input
          className={styles.input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Message"
          aria-label="Message"
          autoComplete="off"
        />
        <button type="button" className={styles.stickerButton} aria-label="Stickers">
          <img className={styles.stickerIcon} src={stickerIcon} alt="" />
        </button>
      </GlassSurface>

      <GlassSurface
        as="button"
        type={value.trim() ? 'submit' : 'button'}
        shape="circle"
        className={styles.iconButton}
        aria-label={value.trim() ? 'Send' : 'Record voice message'}
      >
        <MicIcon className={styles.icon} />
      </GlassSurface>
    </form>
  );
}
