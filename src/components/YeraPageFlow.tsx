import { type ReactNode } from 'react';

/** Page shell for consistent section rhythm (no duplicate nav — use the site header only). */
export function YeraPageFlow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`yera-page-flow ${className}`.trim()}>{children}</div>;
}
