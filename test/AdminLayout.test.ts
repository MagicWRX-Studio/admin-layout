import React from 'react';
import { render, screen } from '@testing-library/react';
import { AdminLayout } from '../src/components/AdminLayout';

describe('AdminLayout', () => {
  test('renders expanded and collapsed widths based on prop', () => {
    const navItems = [{ label: 'Dash', href: '/dash' }];

    const { container, rerender } = render(
      React.createElement(
        AdminLayout,
        { navItems, activeHref: '/dash', collapsed: false },
        React.createElement('div', null, 'content')
      )
    );

    let aside = container.querySelector('aside');
    expect(aside?.className).toContain('w-64');

    rerender(
      React.createElement(
        AdminLayout,
        { navItems, activeHref: '/dash', collapsed: true },
        React.createElement('div', null, 'content')
      )
    );

    aside = container.querySelector('aside');
    expect(aside?.className).toContain('w-16');
  });

  test('highlights active nav item based on activeHref', () => {
    const navItems = [
      { label: 'Dashboard', href: '/tools/admin-layout' },
      { label: 'Media', href: '/tools/media-library' }
    ];

    render(
      React.createElement(
        AdminLayout,
        { navItems, activeHref: '/tools/admin-layout' },
        React.createElement('div', null, 'content')
      )
    );

    const active = screen.getByRole('link', { name: 'Dashboard' });
    expect(active.className).toContain('bg-gray-100');
  });
});
