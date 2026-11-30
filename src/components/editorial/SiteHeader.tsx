'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { primaryContactHref } from '@/lib/contact';
import s from './editorial.module.css';

const items = [
  { href: '/', label: 'Practice', match: (p: string) => p === '/' || p.startsWith('/projects') },
  { href: '/portfolio', label: 'Digital projects', match: (p: string) => p.startsWith('/portfolio') },
  { href: '/about', label: 'About', match: (p: string) => p.startsWith('/about') },
  { href: '/logbook', label: 'Logbook', match: (p: string) => p.startsWith('/logbook') },
];

export function SiteHeader() {
  const pathname = usePathname() ?? '/';
  if (pathname === '/') return (
    <header className={s.exhibitionHeader}>
      <a href="#home" className={s.brand}>LF.</a>
      <details className={s.exhibitionMenu}>
        <summary>Menu <span aria-hidden="true">+</span></summary>
        <nav aria-label="Chapters">
          {['Home', 'Some Songs', 'Technology of Art', 'Art of Technology', 'Archive', 'Contact'].map((label, i) => (
            <a href={`#${['home','sound','space','selected','archive','contact'][i]}`} key={label} onClick={event => event.currentTarget.closest('details')?.removeAttribute('open')}><span>0{i}</span>{label}</a>
          ))}
        </nav>
      </details>
    </header>
  );
  return (
    <header className={s.header}>
      <Link href="/" className={s.brand}>Lucas Feliciano</Link>
      <nav className={s.nav} aria-label="Main">
        {items.map((i) => {
          const active = i.match(pathname);
          return (
            <Link key={i.href} href={i.href} className={`${s.navLink} ${active ? s.navActive : ''}`} aria-current={active ? 'page' : undefined}>{i.label}</Link>
          );
        })}
        <a href={primaryContactHref} className={s.navLink}>Contact</a>
      </nav>
    </header>
  );
}
