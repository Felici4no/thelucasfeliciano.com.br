'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from '@/app/practice.module.css';

export type FeaturedCover = { src: string; alt: string; label: string };

type FeaturedProjectProps = {
  number: string;
  eyebrow: string;
  /** Rendered as a huge wordmark that wipes in letter by letter. */
  name: string;
  subtitle: string;
  caseHref: string;
  liveHref?: string;
  /** Exactly three covers read best; the first sits on top. */
  covers: FeaturedCover[];
};

const TILTS = ['-5deg', '3.5deg', '-3deg'];

export function FeaturedProject({ number, eyebrow, name, subtitle, caseHref, liveHref, covers }: FeaturedProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) { setActive(true); return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setActive(true); return; }
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setActive(true), { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const letters = Array.from(name);

  return (
    <div ref={ref} className={`${styles.featured} ${active ? styles.featuredPlaying : ''}`}>
      <div className={styles.featuredHead}>
        <span className={styles.featuredEyebrow}><span>/{number}</span>{eyebrow}</span>
        <h2 className={styles.featuredWord} aria-label={name}>
          {letters.map((char, index) => (
            <span key={index} aria-hidden="true" style={{ transitionDelay: `${index * 0.06}s` }}>{char}</span>
          ))}
        </h2>
        <div className={styles.featuredLede}>
          <p>{subtitle}</p>
          <nav aria-label={`${name} links`}>
            <Link href={caseHref}>Case study <span aria-hidden="true">↗</span></Link>
            {liveHref ? <a href={liveHref} target="_blank" rel="noreferrer">Live <span aria-hidden="true">↗</span></a> : null}
          </nav>
        </div>
      </div>

      <div className={styles.featuredCovers} aria-hidden="true">
        {covers.map((cover, index) => (
          <figure
            key={cover.src}
            className={styles.featuredCover}
            style={{ '--tilt': TILTS[index] ?? '0deg', transitionDelay: `${0.35 + index * 0.12}s` } as CSSProperties}
          >
            <figcaption>{cover.label}</figcaption>
            <Image src={cover.src} alt={cover.alt} width={780} height={902} sizes="(max-width: 800px) 42vw, 26vw" unoptimized />
          </figure>
        ))}
      </div>
    </div>
  );
}
