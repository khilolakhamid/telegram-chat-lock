import type { SVGProps } from 'react';

/** “New story”: plus in a partly dashed circle. */
export function NewStoryIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <path d="M10 1a9 9 0 0 0 0 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M10 1a9 9 0 0 1 0 18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="3.2 3.6"
      />
      <path d="M10 6v8M6 10h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
