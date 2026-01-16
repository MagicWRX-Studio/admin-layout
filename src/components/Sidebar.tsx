import React, { useMemo, useEffect, useState, useCallback } from 'react';
import type { AdminNavItem, SidebarProps } from '../types';
import { cn } from '../lib/cn';
import { NavItem } from './NavItem';

function defaultIsActive(href: string, activeHref?: string) {
  if (!activeHref) return false;
  if (href === activeHref) return true;
  if (href !== '/' && activeHref.startsWith(href + '/')) return true;
  return false;
}

type SectionGroup = { section: string; items: AdminNavItem[] };

function sectionDomId(section: string) {
  // Keep IDs stable + valid for aria-controls.
  return `admin-layout-section-${section.replaceAll(/[^a-z0-9_-]+/gi, '-')}`;
}

export function Sidebar({
  brand,
  navItems,
  activeHref,
  isActive,
  collapsed,
  onToggleCollapsed,
  persistSectionCollapse = false,
  persistSectionKey = 'admin-layout-collapsed-sections',
  defaultCollapsedSections,
  linkComponent,
  className
}: Readonly<SidebarProps>) {
  const isActiveFn = isActive ?? defaultIsActive;

  // IMPORTANT: do not read localStorage in the initial state initializer.
  // This component is SSR'd; reading localStorage here causes server/client mismatch and hydration errors.
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(
    () => new Set(defaultCollapsedSections ?? [])
  );

  // Hydrate collapsed sections from localStorage after mount (client-only).
  useEffect(() => {
    if (!persistSectionCollapse || globalThis.window === undefined) return;
    const raw = localStorage.getItem(persistSectionKey);
    if (!raw) return;

    try {
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) return;
      const next = new Set(parsed.filter((v) => typeof v === 'string'));
      setCollapsedSections(next);
    } catch {
      // ignore
    }
  }, [persistSectionCollapse, persistSectionKey]);

  useEffect(() => {
    if (!persistSectionCollapse || globalThis.window === undefined) return;
    localStorage.setItem(persistSectionKey, JSON.stringify(Array.from(collapsedSections)));
  }, [collapsedSections, persistSectionCollapse, persistSectionKey]);

  const toggleSection = useCallback((section: string) => {
    setCollapsedSections((prev) => {
      const next = new Set(prev);
      if (next.has(section)) next.delete(section);
      else next.add(section);
      return next;
    });
  }, []);

  // Add keyboard shortcut Ctrl/Cmd + B to toggle sidebar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        onToggleCollapsed();
      }
    };
    
    globalThis.addEventListener('keydown', handleKeyDown);
    return () => globalThis.removeEventListener('keydown', handleKeyDown);
  }, [onToggleCollapsed]);

  const sections = useMemo<SectionGroup[]>(() => {
    const groups = new Map<string, AdminNavItem[]>();
    const order: string[] = [];

    for (const item of navItems) {
      const section = item.section ?? 'Tools';
      if (!groups.has(section)) {
        groups.set(section, []);
        order.push(section);
      }
      groups.get(section)!.push(item);
    }

    return order.map((section) => ({ section, items: groups.get(section)! }));
  }, [navItems]);

  // Keep the currently-active section expanded so the active link is visible.
  useEffect(() => {
    if (!activeHref) return;
    if (collapsed) return;

    const activeGroup = sections.find((group) => group.items.some((item) => isActiveFn(item.href, activeHref)));
    if (!activeGroup) return;

    setCollapsedSections((prev) => {
      if (!prev.has(activeGroup.section)) return prev;
      const next = new Set(prev);
      next.delete(activeGroup.section);
      return next;
    });
  }, [activeHref, collapsed, isActiveFn, sections]);

  return (
    <aside
      className={cn(
        'flex h-screen flex-col border-r border-gray-200 bg-white',
        collapsed ? 'w-16' : 'w-64',
        className
      )}
    >
      <div className={cn('flex items-center gap-2 border-b border-gray-200 px-3 py-3', collapsed && 'justify-center')}>
        <button
          type="button"
          data-testid="admin-layout-toggle"
          onClick={onToggleCollapsed}
          className={cn(
            'inline-flex h-9 w-9 items-center justify-center rounded-md text-gray-700',
            'hover:bg-gray-100 transition-colors',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2'
          )}
          aria-label={collapsed ? 'Expand sidebar (Ctrl+B)' : 'Collapse sidebar (Ctrl+B)'}
          title={collapsed ? 'Expand sidebar (Ctrl+B)' : 'Collapse sidebar (Ctrl+B)'}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform"
            style={{ transform: collapsed ? 'rotate(180deg)' : 'none' }}
          >
            {collapsed ? (
              <>
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M9 3v18" />
                <path d="m14 9 3 3-3 3" />
              </>
            ) : (
              <>
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M9 3v18" />
                <path d="m16 15-3-3 3-3" />
              </>
            )}
          </svg>
        </button>

        <div className={cn('min-w-0 flex-1', collapsed && 'sr-only')}>
          <div className="flex items-center gap-2">
            {brand?.logo ? <span className="shrink-0">{brand.logo}</span> : null}
            <span className="truncate text-sm font-semibold text-gray-900">{brand?.siteName ?? 'Admin'}</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-3">
        {sections.map((group) => (
          <div key={group.section} className="mb-4">
            <button
              type="button"
              onClick={() => toggleSection(group.section)}
              className={cn(
                'w-full px-3 pb-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-500',
                'hover:text-gray-700',
                collapsed && 'sr-only'
              )}
              aria-expanded={!collapsedSections.has(group.section)}
              aria-controls={sectionDomId(group.section)}
            >
              <span className="inline-flex items-center gap-2">
                <span>{group.section}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={cn('transition-transform', collapsedSections.has(group.section) ? '-rotate-90' : 'rotate-0')}
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </span>
            </button>

            {!collapsedSections.has(group.section) ? (
              <ul id={sectionDomId(group.section)} className="space-y-1">
                {group.items.map((item) => (
                  <NavItem
                    key={item.href}
                    item={item}
                    active={isActiveFn(item.href, activeHref)}
                    collapsed={collapsed}
                    linkComponent={linkComponent}
                  />
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </nav>

      <div className={cn('border-t border-gray-200 p-3 text-xs text-gray-500', collapsed && 'sr-only')}>
        Shared Admin Layout
      </div>
    </aside>
  );
}
