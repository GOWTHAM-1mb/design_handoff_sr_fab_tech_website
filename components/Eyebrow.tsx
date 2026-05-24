import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
};

export function Eyebrow({ children, className = '' }: Props) {
  return <div className={`eyebrow ${className}`.trim()}>{children}</div>;
}
