# @magicwrx/admin-layout

Shared admin shell (sidebar + chrome) used across ADMIN routes and SHARED Hub demos.

## Features

✨ **Core Features:**
- Collapsible sidebar with smooth transitions
- Active route highlighting (exact and prefix matching)
- Section-based navigation grouping
- Keyboard shortcuts (Ctrl/Cmd + B to toggle)
- localStorage persistence (opt-in)
- Responsive design with mobile support
- Accessibility-first (ARIA labels, keyboard navigation)
- Controlled and uncontrolled collapse modes

🎨 **Styling:**
- Tailwind CSS class names
- Clean, modern UI with gray palette
- Customizable via className props
- Icons support via ReactNode

## Installation

```bash
npm install @magicwrx/admin-layout lucide-react
```

## Styling
This package uses Tailwind class names in its markup.
- Your consuming app should have Tailwind configured.
- The components are otherwise dependency-light and backend-agnostic.

## Basic usage (Next.js App Router)
```tsx
'use client';

import { AdminLayout, type AdminNavItem } from '@magicwrx/admin-layout';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Home, FileText, Image, BarChart } from 'lucide-react';

const navItems: AdminNavItem[] = [
  { label: 'Dashboard', href: '/admin', icon: <Home size={18} />, section: 'General' },
  { label: 'Pages', href: '/admin/pages', icon: <FileText size={18} />, section: 'Content' },
  { label: 'Media', href: '/admin/media', icon: <Image size={18} />, section: 'Content' },
  { label: 'Analytics', href: '/admin/analytics', icon: <BarChart size={18} />, section: 'Insights' }
];

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AdminLayout
      brand={{ siteName: 'Admin Panel' }}
      navItems={navItems}
      activeHref={pathname}
      linkComponent={Link as any}
      persistCollapsed // Enable localStorage persistence
    >
      {children}
    </AdminLayout>
  );
}
```

## Advanced Features

### Persistent Collapsed State

Enable localStorage persistence to remember sidebar state across sessions:

```tsx
<AdminLayout
  navItems={navItems}
  persistCollapsed
  persistKey="my-app-sidebar" // Optional custom key
>
  {children}
</AdminLayout>
```

### Controlled Collapse

Manage collapse state externally:

```tsx
const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

<AdminLayout
  navItems={navItems}
  collapsed={sidebarCollapsed}
  onCollapsedChange={setSidebarCollapsed}
>
  {children}
</AdminLayout>
```

### Custom Active Matching

Override the default active route matching logic:

```tsx
<AdminLayout
  navItems={navItems}
  activeHref={pathname}
  isActive={(href, activeHref) => {
    // Custom logic, e.g., wildcard matching
    return activeHref?.startsWith(href) ?? false;
  }}
>
  {children}
</AdminLayout>
```

### Topbar Content

Add custom content to the topbar:

```tsx
<AdminLayout
  navItems={navItems}
  topbar={
    <div className="flex items-center justify-between w-full">
      <h1 className="text-lg font-semibold">Dashboard</h1>
      <button>Logout</button>
    </div>
  }
>
  {children}
</AdminLayout>
```

## Keyboard Shortcuts

- **Ctrl/Cmd + B**: Toggle sidebar collapse/expand

## Exports
- `AdminLayout` - Main layout component
- `Sidebar`, `Topbar`, `NavItem` - Individual components
- Types: `AdminNavItem`, `AdminLayoutProps`, `AdminLinkComponent`
