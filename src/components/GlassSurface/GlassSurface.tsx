import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { cn } from '@/utils/classNames';
import styles from './GlassSurface.module.css';

type GlassSurfaceProps<T extends ElementType> = {
  as?: T;
  shape?: 'circle' | 'pill';
  children?: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>;

/** iOS 26 “Liquid Glass” surface: backdrop blur, translucent fill and an edge highlight. */
export function GlassSurface<T extends ElementType = 'div'>({
  as,
  shape = 'pill',
  className,
  children,
  ...rest
}: GlassSurfaceProps<T>) {
  const Component = (as ?? 'div') as ElementType;
  return (
    <Component className={cn(styles.glass, styles[shape], className)} {...rest}>
      {children}
    </Component>
  );
}
