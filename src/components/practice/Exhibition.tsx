'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import styles from '@/app/practice.module.css';

export function Exhibition({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const sheets = Array.from(root.current?.querySelectorAll<HTMLElement>('[data-sheet]') ?? []);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const rects = sheets.map(sheet => sheet.getBoundingClientRect());
      sheets.forEach((sheet, index) => {
        const next = rects[index + 1];
        const progress = reduced.matches || !next ? 0 : Math.max(0, Math.min(1, (height - next.top) / height));
        sheet.style.setProperty('--recede', String(progress));
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = () => {
      sheets.forEach(sheet => sheet.style.setProperty('--sheet-top', `${Math.min(0, window.innerHeight - sheet.offsetHeight)}px`));
      schedule();
    };
    const jump = (id: string, smooth: boolean) => {
      const target = sheets.find(sheet => sheet.id === id);
      if (!target || !root.current) return false;
      const index = sheets.indexOf(target);
      const start = root.current.getBoundingClientRect().top + window.scrollY;
      const top = start + sheets.slice(0, index).reduce((sum, sheet) => sum + sheet.offsetHeight, 0);
      window.scrollTo({ top, behavior: smooth && !reduced.matches ? 'smooth' : 'instant' });
      return true;
    };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || !jump(link.hash.slice(1), true)) return;
      event.preventDefault();
      if (window.location.hash !== link.hash) history.pushState(null, '', link.hash);
    };
    const onHashChange = () => { jump(location.hash.slice(1) || 'home', false); };
    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onHashChange);
    const observer = new ResizeObserver(resize);
    sheets.forEach(sheet => observer.observe(sheet));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', resize);
    reduced.addEventListener('change', schedule);
    resize();
    if (location.hash) onHashChange();
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onHashChange);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', resize);
      reduced.removeEventListener('change', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <main data-exhibition ref={root} className={styles.exhibition}>{children}</main>;
}
