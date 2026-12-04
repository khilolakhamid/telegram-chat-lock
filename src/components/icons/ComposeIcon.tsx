import type { SVGProps } from 'react';

/** “New message”: square with a pencil. */
export function ComposeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <path
        d="M9 2.6H4.6a2.8 2.8 0 0 0-2.8 2.8v10a2.8 2.8 0 0 0 2.8 2.8h10a2.8 2.8 0 0 0 2.8-2.8V11"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="m8.2 11.8.5-2.6 8.2-8.2a1.4 1.4 0 0 1 2 0l.1.1a1.4 1.4 0 0 1 0 2L10.8 11.3l-2.6.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
