import type { SVGProps } from 'react';

/** Delete key of the iOS number pad (delete.left). */
export function DeleteBackIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <path
        d="M8.1 1.2h12.2c1.4 0 2.5 1.1 2.5 2.5v12.6c0 1.4-1.1 2.5-2.5 2.5H8.1c-.7 0-1.3-.3-1.8-.8L1.4 11.4a2 2 0 0 1 0-2.8l4.9-6.6c.5-.5 1.1-.8 1.8-.8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="m11.2 6.4 7.2 7.2m0-7.2-7.2 7.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
