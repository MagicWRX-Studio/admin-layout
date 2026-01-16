import type { ComponentType, ReactNode } from 'react';

export type AdminLinkComponentProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: React.MouseEventHandler;
};

export type AdminLinkComponent = ComponentType<AdminLinkComponentProps>;

export interface AdminNavItem {
  label: string;
  href: string;
  icon?: ReactNode;
  section?: string;
  disabled?: boolean;
}

export interface AdminLayoutBrand {
  siteName?: string;
  logo?: ReactNode;
}

export interface AdminLayoutProps {
  brand?: AdminLayoutBrand;
  navItems: AdminNavItem[];

  /** Current active URL/path used for active highlighting (controlled by the app). */
  activeHref?: string;

  /** Override active matching logic. Defaults to exact match OR prefix match for nested routes. */
  isActive?: (href: string, activeHref?: string) => boolean;

  /** Collapsed sidebar state (controlled). */
  collapsed?: boolean;

  /** Initial collapsed state (uncontrolled). */
  defaultCollapsed?: boolean;

  /** Called whenever collapsed state changes (both controlled + uncontrolled). */
  onCollapsedChange?: (collapsed: boolean) => void;

  /** Enable localStorage persistence for collapsed state. Defaults to false. */
  persistCollapsed?: boolean;

  /** localStorage key for persisting collapsed state. Defaults to 'admin-layout-collapsed'. */
  persistKey?: string;

  /** Enable per-section collapse (fold up/down) in the sidebar. Defaults to false. */
  persistSectionCollapse?: boolean;

  /** localStorage key for persisting collapsed sections. Defaults to 'admin-layout-collapsed-sections'. */
  persistSectionKey?: string;

  /** Initial collapsed section names (uncontrolled). */
  defaultCollapsedSections?: string[];

  /** Custom link component (e.g., Next.js `Link`). Defaults to `<a />`. */
  linkComponent?: AdminLinkComponent;

  /** Optional topbar content rendered above main content. */
  topbar?: ReactNode;

  /** Main content. */
  children: ReactNode;

  /** Optional class overrides. */
  className?: string;
  sidebarClassName?: string;
  contentClassName?: string;
}

export interface SidebarProps {
  brand?: AdminLayoutBrand;
  navItems: AdminNavItem[];
  activeHref?: string;
  isActive?: (href: string, activeHref?: string) => boolean;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  persistSectionCollapse?: boolean;
  persistSectionKey?: string;
  defaultCollapsedSections?: string[];
  linkComponent?: AdminLinkComponent;
  className?: string;
}

export interface TopbarProps {
  children?: ReactNode;
  className?: string;
}

export interface NavItemProps {
  item: AdminNavItem;
  active: boolean;
  collapsed: boolean;
  linkComponent?: AdminLinkComponent;
}
