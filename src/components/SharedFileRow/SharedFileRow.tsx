import { useMiddleEllipsis } from '@/hooks/useMiddleEllipsis';
import type { DocumentMessage } from '@/types/chat';
import { formatFileSize } from '@/utils/formatFileSize';
import { formatFileDate } from '@/utils/formatTime';
import styles from './SharedFileRow.module.css';

/** File row in the profile “Files” tab. Long names are truncated in the middle. */
export function SharedFileRow({ file }: { file: DocumentMessage }) {
  const { ref, display } = useMiddleEllipsis<HTMLSpanElement>(file.fileName);

  return (
    <a className={styles.row} href={file.fileUrl} target="_blank" rel="noreferrer noopener">
      <img className={styles.thumb} src={file.previewUrl} alt="" draggable={false} />
      <span className={styles.info}>
        <span ref={ref} className={styles.name} title={file.fileName}>
          {display}
        </span>
        <span className={styles.meta}>
          {formatFileSize(file.fileSizeBytes)} • {formatFileDate(file.sentAt)}
        </span>
      </span>
    </a>
  );
}
