import React from 'react';
import type { AdminLinkComponent, NavItemProps } from '../types';
import { cn } from '../lib/cn';

const DefaultLink: AdminLinkComponent = ({ href, className, children, onClick }) => (
  <a href={href} className={className} onClick={onClick}>
    {children}
  </a>
);

export function NavItem({ item, active, collapsed, linkComponent }: Readonly<NavItemProps>) {
  const LinkComponent = linkComponent ?? DefaultLink;

  return (
    <li>
      <LinkComponent
        href={item.href}
        className={cn(
          'group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
          item.disabled ? 'pointer-events-none opacity-50' : 'hover:bg-gray-100',
          active ? 'bg-gray-100 text-gray-900' : 'text-gray-700'
        )}
      >
        {item.icon ? (
          <span className={cn('shrink-0 text-gray-500', active && 'text-gray-700')} aria-hidden>
            {item.icon}
          </span>
        ) : null}
        <span className={cn('truncate', collapsed && 'sr-only')}>{item.label}</span>
      </LinkComponent>
    </li>
  );
}
