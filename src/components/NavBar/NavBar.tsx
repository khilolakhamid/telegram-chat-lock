import { GlassSurface } from '@/components/GlassSurface/GlassSurface';
import { BackIcon } from '@/components/icons';
import styles from './NavBar.module.css';

/** Settings-style nav bar: glass back button and a centred title. */
export function NavBar({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <header className={styles.nav}>
      <GlassSurface as="button" type="button" shape="circle" className={styles.back} onClick={onBack} aria-label="Back">
        <BackIcon className={styles.backIcon} />
      </GlassSurface>
      <h1 className={styles.title}>{title}</h1>
    </header>
  );
}
