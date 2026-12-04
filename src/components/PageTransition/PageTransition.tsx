import { useLayoutEffect, useRef, useState, type AnimationEvent, type ReactNode } from 'react';
import { cn } from '@/utils/classNames';
import styles from './PageTransition.module.css';

/** push — deeper screen slides in from the right, pop — back, slides out to the right, fade — same level */
export type TransitionKind = 'push' | 'pop' | 'fade';

interface PageTransitionProps {
  /** Unique screen key (route) */
  pageKey: string;
  /** Depth in the navigation stack; decides the animation direction */
  depth: number;
  children: ReactNode;
}

interface Outgoing {
  key: string;
  node: ReactNode;
  kind: TransitionKind;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Animated screen changes in the style of iOS navigation: during the transition
 * the previous screen stays mounted and animates together with the new one.
 */
export function PageTransition({ pageKey, depth, children }: PageTransitionProps) {
  const [current, setCurrent] = useState({ key: pageKey, depth });
  const [outgoing, setOutgoing] = useState<Outgoing | null>(null);
  /** Last rendered content of the current screen; becomes the outgoing layer */
  const lastNode = useRef<ReactNode>(children);

  if (pageKey !== current.key) {
    const kind: TransitionKind = depth > current.depth ? 'push' : depth < current.depth ? 'pop' : 'fade';
    setCurrent({ key: pageKey, depth });
    setOutgoing(prefersReducedMotion() ? null : { key: current.key, node: lastNode.current, kind });
  }

  useLayoutEffect(() => {
    lastNode.current = children;
  });

  const finish = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) setOutgoing(null);
  };

  const kind = outgoing?.kind;
  const layers = [];
  if (outgoing) {
    layers.push(
      <div
        key={outgoing.key}
        className={cn(styles.layer, styles.exit, styles[`${outgoing.kind}Exit`])}
        aria-hidden
      >
        {outgoing.node}
      </div>,
    );
  }
  layers.push(
    <div
      key={current.key}
      className={cn(styles.layer, kind && styles[`${kind}Enter`])}
      onAnimationEnd={kind ? finish : undefined}
    >
      {children}
    </div>,
  );

  return <>{layers}</>;
}
