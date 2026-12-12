'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import styles from './startups.module.css';

const projects = [
  {
    src: '/image/crowdpen-ui.jpg',
    alt: 'Stories and reader comments in the Crowdpen feed',
    caption: 'Inside Crowdpen',
    href: 'https://crowdpen.co',
  },
  {
    src: '/image/work/bloop-mycentreoffice.png',
    alt: 'My Centre Office website by Bloop Global',
    caption: 'My Centre Office, by Bloop Global',
    href: 'https://bloopglobal.com',
  },
  {
    src: '/image/work/taskwit-platform.png',
    alt: 'Taskwit leadership training website',
    caption: 'Taskwit, leadership training',
    href: 'https://taskwit.co',
  },
];

type Slide = typeof projects[number];

export default function WorkGallery({ portrait }: { portrait: Slide }) {
  const slides = [portrait, ...projects];
  const [selected, setSelected] = useState(0);
  const current = slides[selected];

  return (
    <figure className={styles.gallery} aria-label="My work">
      <div className={styles.frame}>
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          sizes="(min-width: 1160px) 500px, (min-width: 800px) 44vw, 95vw"
          priority={selected === 0}
          className={selected === 0 ? styles.portrait : styles.project}
        />
      </div>
      <figcaption>
        <div className={styles.thumbnails} role="group" aria-label="Choose a photograph or project">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={slide.caption}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <Image src={slide.src} fill sizes="44px" alt="" />
            </button>
          ))}
        </div>
        <span aria-live="polite">
          <Link href={current.href}>{current.caption}</Link>
        </span>
      </figcaption>
    </figure>
  );
}
