'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from '@/app/practice.module.css';

export type ShelfItem = {
  id: string;
  name: string;
  type: string;
  year?: string;
  link: string;
  image?: { src: string; alt: string };
};

type ProjectShelfProps = {
  items: ShelfItem[];
  blurb?: string;
};

type Mode = 'orbit' | 'grid';

// Deterministic 0..1 from an integer — so server and client scatter match.
function rand(n: number) {
  let t = (n + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export function ProjectShelf({
  items,
  blurb = 'Every piece of work as a cover. Toss them around, line them up, open one.',
}: ProjectShelfProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [mode, setMode] = useState<Mode>('orbit');
  const [seed, setSeed] = useState(1);

  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) { setActive(true); return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setActive(true); return; }
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setActive(true), { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Golden-ratio low-discrepancy spread → cards cover the whole width
  // without clustering or forming obvious rows; jitter keeps it organic.
  const positions = useMemo(
    () => items.map((_, i) => {
      const base = seed * 1013 + i * 7;
      const lx = (i * 0.6180339887 + rand(base) * 0.1) % 1;
      const ly = (i * 0.3819660113 + rand(base + 1) * 0.16) % 1;
      const scale = 0.86 + rand(base + 3) * 0.28;
      return {
        left: 1 + lx * 78,
        top: 2 + ly * 50,
        rotate: (rand(base + 2) - 0.5) * 30,
        scale,
        z: Math.round(scale * 100),
      };
    }),
    [items, seed],
  );

  return (
    <div ref={ref} className={`${styles.shelf} ${active ? styles.shelfPlaying : ''}`}>
      <div className={styles.shelfBar}>
        <p>{blurb}</p>
        <div className={styles.shelfTools}>
          <span className={styles.shelfCount}>{items.length} works</span>
          <button type="button" data-mode data-on={mode === 'orbit'} onClick={() => setMode('orbit')}>Orbit</button>
          <button type="button" data-mode data-on={mode === 'grid'} onClick={() => setMode('grid')}>Grid</button>
          <button type="button" onClick={() => setSeed(s => s + 1)} disabled={mode === 'grid'}>Shuffle ↻</button>
        </div>
      </div>

      <div className={`${styles.shelfStage} ${mode === 'grid' ? styles.grid : ''}`}>
        {items.map((item, index) => {
          const p = positions[index];
          return (
            <Link
              key={item.id}
              href={item.link}
              className={styles.cover}
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                zIndex: p.z,
                '--r': `${p.rotate}deg`,
                '--s': p.scale,
                transitionDelay: active ? `${Math.min(index * 0.04, 0.5)}s` : '0s',
              } as CSSProperties}
            >
              <div className={styles.coverArt}>
                {item.image
                  ? <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 800px) 40vw, 15vw" unoptimized />
                  : <span className={styles.coverFallback}>{item.name}</span>}
                <span className={styles.coverCta} aria-hidden="true">View ↗</span>
              </div>
              <div className={styles.coverMeta}><b>{item.name}</b><span>{item.year ?? '—'}</span></div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
