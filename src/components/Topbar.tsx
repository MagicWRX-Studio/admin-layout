import React from 'react';
import type { TopbarProps } from '../types';
import { cn } from '../lib/cn';

export function Topbar({ children, className }: Readonly<TopbarProps>) {
  if (!children) return null;

  return (
    <header className={cn('border-b border-gray-200 bg-white', className)}>
      <div className="mx-auto flex min-h-14 w-full items-center px-4">
        {children}
      </div>
    </header>
  );
}
