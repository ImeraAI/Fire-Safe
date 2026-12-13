'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { pilot } from '@/content/landing';
import { serviceGroups } from '@/content/services';
import { Icon } from './icon';

const resourceLinks = [
  ['Cost Guides', '/resources/cost-guides'],
  ['Safety Guides', '/resources/safety-guides'],
  ['FAQs', '/resources/faqs'],
  ['Blog', '/resources/blog'],
];
const categoryLabels: Record<string, string> = {
  'fire-safety': 'Fire safety',
  'electrical-safety': 'Electrical safety',
  'gas-safety': 'Gas safety',
  'property-surveys': 'Property surveys',
};
const serviceLabels: Record<string, string> = {
  'fire-alarm-installation-testing': 'Fire alarm installation & testing',
  'emergency-lighting': 'Emergency lighting & testing',
  'gas-safety-check': 'Gas safety checks',
  'carbon-monoxide-alarms': 'Carbon monoxide alarms',
};
const serviceHref = (category: string, slug: string) =>
  `/${category}/${slug === 'gas-safety-check' ? 'gas-safety-checks' : slug}`;

type MenuName = 'Services' | 'Resources';
type OpenMenu = { name: MenuName; source: 'hover' | 'button' } | null;

function ResourceLinks({ close }: { close: () => void }) {
  return resourceLinks.map(([label, href]) => <a href={href} key={href} onClick={close}>{label}</a>);
}

function NavDropdown({ name, menu, setMenu, children }: {
  name: MenuName;
  menu: OpenMenu;
  setMenu: (menu: OpenMenu) => void;
  children: ReactNode;
}) {
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const open = menu?.name === name;
  const id = `header-${name.toLowerCase()}`;

  return (
    <div className={name === 'Resources' ? 'nav-resources' : 'nav-services'}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse' && !open && menu?.source !== 'button') setMenu({ name, source: 'hover' });
      }}
      onPointerLeave={() => {
        if (open && menu.source === 'hover' && !panel.current?.contains(document.activeElement)) setMenu(null);
      }}
      onBlur={event => {
        if (open && !event.currentTarget.contains(event.relatedTarget as Node | null)) setMenu(null);
      }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setMenu(null);
          trigger.current?.focus();
        }
      }}>
      <button className="nav-services-trigger" type="button" ref={trigger} aria-expanded={open} aria-controls={id}
        onClick={() => setMenu(open && menu.source === 'button' ? null : { name, source: 'button' })}
        onKeyDown={event => {
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            setMenu({ name, source: 'button' });
            requestAnimationFrame(() => panel.current?.querySelector('a')?.focus());
          }
        }}>
        {name} <span className="nav-chevron" aria-hidden="true" />
      </button>
      <div id={id} className={name === 'Resources' ? 'resource-menu' : 'mega-menu'} ref={panel} hidden={!open}>
        {children}
      </div>
    </div>
  );
}

export function SiteHeader({ quoteHref = '/contact#request' }: { quoteHref?: string } = {}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopMenu, setDesktopMenu] = useState<OpenMenu>(null);
  const nav = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);

  const closeAll = () => {
    setDesktopMenu(null);
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!desktopMenu) return;
    const dismissOutside = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setDesktopMenu(null);
    };
    document.addEventListener('pointerdown', dismissOutside);
    return () => document.removeEventListener('pointerdown', dismissOutside);
  }, [desktopMenu]);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a href="/#home" className="nav-brand" aria-label="London Fire Safety Group home" onClick={closeAll}>
          <span className="brand-logo"><Image src="/images/london-fire-safety-navbar.svg" width={1551} height={702} alt="London Fire Safety Group" unoptimized preload /></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation" ref={nav}>
          <a href="/#home" onClick={closeAll}>Home</a>
          <NavDropdown name="Services" menu={desktopMenu} setMenu={setDesktopMenu}>
            {serviceGroups.map(group => (
              <div className="mega-category" key={group.id}>
                <a className="mega-category-title" href={'/' + group.id} onClick={closeAll}>{categoryLabels[group.id]}</a>
                <ul>{group.services.map(service => (
                  <li key={service.slug}><a href={serviceHref(group.id, service.slug)} onClick={closeAll}>{serviceLabels[service.slug] ?? service.name}</a></li>
                ))}</ul>
              </div>
            ))}
          </NavDropdown>
          <a href="/about" onClick={closeAll}>About us</a>
          <NavDropdown name="Resources" menu={desktopMenu} setMenu={setDesktopMenu}>
            <ResourceLinks close={closeAll} />
          </NavDropdown>
          <a href="/contact" onClick={closeAll}>Contact us</a>
        </nav>
        <div className="nav-contacts">
          {pilot.phone && <a className="nav-phone" href={`tel:${pilot.phone}`}><Icon name="phone" /><span>{pilot.phoneLabel}</span></a>}
          <a className="button button-dark nav-quote" href={quoteHref} onClick={closeAll}>Get a Quote</a>
        </div>
        <button ref={mobileToggle} className="nav-mobile-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => { setDesktopMenu(null); setMenuOpen(!menuOpen); }}>{menuOpen ? '×' : '☰'}</button>
      </div>
      <nav id="mobile-navigation" className="nav-mobile" aria-label="Mobile navigation" hidden={!menuOpen}
        onKeyDown={event => { if (event.key === 'Escape') { closeAll(); mobileToggle.current?.focus(); } }}>
        {menuOpen && <>
          <a href="/#home" onClick={closeAll}>Home</a>
          <details className="mobile-service-group mobile-nav-dropdown">
            <summary>Services<span aria-hidden="true">+</span></summary>
            {serviceGroups.map(group => (
              <details className="mobile-service-group mobile-nav-category" key={group.id}>
                <summary><Icon name={group.icon} />{categoryLabels[group.id]}<span aria-hidden="true">+</span></summary>
                <a href={'/' + group.id} onClick={closeAll}>All {categoryLabels[group.id].toLowerCase()} services <Icon name="arrow" /></a>
                {group.services.map(service => <a key={service.slug} href={serviceHref(group.id, service.slug)} onClick={closeAll}>{serviceLabels[service.slug] ?? service.name}<Icon name="arrow" /></a>)}
              </details>
            ))}
          </details>
          <a href="/about" onClick={closeAll}>About us</a>
          <details className="mobile-service-group mobile-nav-dropdown">
            <summary>Resources<span aria-hidden="true">+</span></summary>
            <ResourceLinks close={closeAll} />
          </details>
          <a href="/contact" onClick={closeAll}>Contact us</a>
          {pilot.phone && <a href={`tel:${pilot.phone}`} onClick={closeAll}><Icon name="phone" />{pilot.phoneLabel}</a>}
        </>}
      </nav>
    </header>
  );
}
