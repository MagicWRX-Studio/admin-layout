'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { AdminLayoutProps } from '../types';
import { cn } from '../lib/cn';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export function AdminLayout({
  brand,
  navItems,
  activeHref,
  isActive,
  collapsed,
  defaultCollapsed,
  onCollapsedChange,
  persistCollapsed = false,
  persistKey = 'admin-layout-collapsed',
  persistSectionCollapse = false,
  persistSectionKey = 'admin-layout-collapsed-sections',
  defaultCollapsedSections,
  linkComponent,
  topbar,
  children,
  className,
  sidebarClassName,
  contentClassName
}: Readonly<AdminLayoutProps>) {
  const isControlled = typeof collapsed === 'boolean';
  
  // Initialize from localStorage if persistence is enabled
  const [internalCollapsed, setInternalCollapsed] = useState<boolean>(() => {
    if (persistCollapsed && globalThis.window !== undefined) {
      const stored = localStorage.getItem(persistKey);
      if (stored !== null) {
        return stored === 'true';
      }
    }
    return defaultCollapsed ?? false;
  });

  const effectiveCollapsed = isControlled ? collapsed : internalCollapsed;

  // Persist to localStorage when collapsed state changes
  useEffect(() => {
    if (persistCollapsed && !isControlled && globalThis.window !== undefined) {
      localStorage.setItem(persistKey, String(internalCollapsed));
    }
  }, [internalCollapsed, persistCollapsed, persistKey, isControlled]);

  const toggle = useCallback(() => {
    const next = !effectiveCollapsed;
    if (!isControlled) setInternalCollapsed(next);
    onCollapsedChange?.(next);
  }, [effectiveCollapsed, isControlled, onCollapsedChange]);

  const sidebar = useMemo(
    () => (
      <Sidebar
        brand={brand}
        navItems={navItems}
        activeHref={activeHref}
        isActive={isActive}
        collapsed={effectiveCollapsed}
        onToggleCollapsed={toggle}
        persistSectionCollapse={persistSectionCollapse}
        persistSectionKey={persistSectionKey}
        defaultCollapsedSections={defaultCollapsedSections}
        linkComponent={linkComponent}
        className={sidebarClassName}
      />
    ),
    [brand, navItems, activeHref, isActive, effectiveCollapsed, toggle, linkComponent, sidebarClassName]
  );

  return (
    <div className={cn('flex min-h-screen w-full bg-gray-50', className)}>
      {sidebar}
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar>{topbar}</Topbar>
        <main className={cn('min-w-0 flex-1 p-4', contentClassName)}>{children}</main>
      </div>
    </div>
  );
}
