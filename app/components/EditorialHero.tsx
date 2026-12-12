'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';

interface HeroSlide {
  id: string;
  number: string;
  label: string;
  meta: string;
  line1: string;
  line2: string;
  boldLine: string;
  byline: string;
  href: string;
  image: string;
  imagePosition: string;
  alt: string;
}

const slides: HeroSlide[] = [
  {
    id: 'founders',
    number: '01',
    label: 'FOR FOUNDERS',
    meta: 'Strategy · MVP · Systems',
    line1: 'Systems',
    line2: 'Over Chaos',
    boldLine: 'Always.',
    byline: 'Founder strategist · Operator · Christian thinker',
    href: '/startups',
    image: '/image/edisonaboutnew.jpg',
    imagePosition: 'object-[52%_20%]',
    alt: 'Edison Ade portrait in front of bookshelves',
  },
  {
    id: 'organisations',
    number: '02',
    label: 'ORGANISATIONS',
    meta: 'Fractional COO · Training',
    line1: 'Teams That',
    line2: 'Carry',
    boldLine: 'Themselves.',
    byline: 'Fractional Leadership / Bloop & Taskwit',
    href: '/organisations',
    image: '/image/edisonnewb.jpg',
    imagePosition: 'object-[50%_15%]',
    alt: 'Edison Ade advising organisations',
  },
  {
    id: 'faith',
    number: '03',
    label: 'FAITH & LEADERSHIP',
    meta: 'The Jethro Principle',
    line1: 'Faith That',
    line2: 'Thinks &',
    boldLine: 'Multiplies.',
    byline: 'Apologetics / Christian Leadership',
    href: '/faith',
    image: '/image/edisonabout.jpg',
    imagePosition: 'object-[50%_10%]',
    alt: 'Edison Ade speaking on faith and leadership',
  },
  {
    id: 'work',
    number: '04',
    label: 'SELECTED WORK',
    meta: 'Crowdpen · 7 Ventures',
    line1: 'The Work',
    line2: 'Is The',
    boldLine: 'Argument.',
    byline: 'Products & Ventures / buzzedison.com',
    href: '/portfolio',
    image: '/image/edisonnew.png',
    imagePosition: 'object-[50%_15%]',
    alt: 'Edison Ade working at his desk',
  },
];

export default function EditorialHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = slides[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      aria-label="Edison Ade introduction"
      className="relative w-full pt-14 lg:pt-16"
    >
      <div className="grid min-h-[640px] w-full lg:h-[calc(100svh-4rem)] lg:max-h-[860px] lg:grid-cols-[29%_42%_29%]">
        {/* LEFT COLUMN — Crisp white editorial panel with overlapping typography */}
        <div className="relative z-20 flex flex-col justify-between bg-white px-6 py-10 sm:px-10 lg:px-10 lg:py-12">
          {/* Top quiet mark */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1C1917]">
              Edison Ade
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#78716C] lg:hidden">
              {current.number} / 0{slides.length}
            </span>
          </div>

          {/* Center overlapping typographic block */}
          <div className="relative my-10 flex items-center gap-5 lg:my-0 lg:-mr-24 lg:bg-white lg:py-12 lg:pl-2 lg:pr-10">
            {/* Vertical pagination dots */}
            <div
              className="flex flex-col items-center gap-3.5"
              role="tablist"
              aria-label="Choose focus area"
            >
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${slide.label}`}
                    onClick={() => setActiveIndex(index)}
                    className="group flex h-5 w-5 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917]"
                  >
                    <span
                      className={`block rounded-full transition-all duration-200 ${
                        isActive
                          ? 'h-2 w-2 bg-[#1C1917]'
                          : 'h-1.5 w-1.5 bg-[#D6D3D1] group-hover:bg-[#78716C]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Editorial stacked headline */}
            <div className="min-w-0">
              <h1 className="font-body text-[clamp(2.55rem,4.3vw,3.9rem)] leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                <span className="block font-light">{current.line1}</span>
                <span className="block font-light">{current.line2}</span>
                <span className="block font-semibold">{current.boldLine}</span>
              </h1>
              <p className="mt-5 text-xs tracking-[0.04em] text-[#78716C]">
                {current.byline}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Link
                  href={current.href}
                  className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917] underline decoration-[#A16207] decoration-2 underline-offset-[6px] transition-colors hover:text-[#A16207]"
                >
                  Explore {current.label.toLowerCase()}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom slide counter & next trigger */}
          <div className="flex items-center justify-between border-t border-[#F5F5F4] pt-5 lg:border-0 lg:pt-0">
            <button
              type="button"
              onClick={handleNext}
              className="group inline-flex min-h-[44px] items-center gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]"
            >
              <span className="text-sm font-semibold tabular-nums text-[#1C1917]">
                {current.number}
              </span>
              <span className="text-xs tabular-nums text-[#A8A29E]">
                / 0{slides.length}
              </span>
              <span className="ml-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#57534E] transition-colors group-hover:text-[#1C1917]">
                {current.label}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#57534E] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#1C1917]" />
            </button>
          </div>
        </div>

        {/* CENTER COLUMN — Full-bleed monochrome editorial portrait */}
        <div className="relative z-10 min-h-[420px] overflow-hidden bg-[#262624] lg:min-h-0">
          <Image
            key={current.image}
            src={current.image}
            alt={current.alt}
            fill
            priority
            sizes="(min-width: 1024px) 44vw, 100vw"
            className={`object-cover ${current.imagePosition} grayscale contrast-[1.08] brightness-[0.94] transition-all duration-700`}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10"
          />
        </div>

        {/* RIGHT COLUMN — Deep obsidian panel with Abstract & vertical index */}
        <div className="relative z-20 flex flex-col justify-between bg-[#141413] px-6 py-10 text-white sm:px-10 lg:px-10 lg:py-12">
          {/* Top bar spacing */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
              Buzzedison
            </span>
            <Link
              href="/contact"
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E0B04A] transition-colors hover:text-white"
            >
              Let&rsquo;s talk
            </Link>
          </div>

          {/* Middle Abstract + Thumbnails List + Vertical Edge Label */}
          <div className="relative my-10 pr-6 lg:my-0 lg:pr-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white">
              Abstract
            </p>
            <p className="mt-4 max-w-xs text-xs leading-6 text-white/65">
              Founder strategist, operator, and Christian thinker helping founders
              and leaders stop being the bottleneck, so what they build can carry
              itself.
            </p>

            {/* Interactive index list */}
            <ul className="mt-8 space-y-2" aria-label="Featured areas">
              {slides.slice(0, 3).map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={slide.id}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={isActive}
                      className={`group flex w-full items-center gap-4 rounded-sm p-2.5 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B04A] ${
                        isActive
                          ? 'bg-white/[0.08]'
                          : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <span className="relative h-11 w-11 shrink-0 overflow-hidden bg-[#262624]">
                        <Image
                          src={slide.image}
                          alt=""
                          fill
                          sizes="44px"
                          className={`object-cover ${slide.imagePosition} grayscale transition-transform duration-500 group-hover:scale-105`}
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block truncate text-[11px] font-semibold uppercase tracking-[0.2em] ${
                            isActive ? 'text-white' : 'text-white/80'
                          }`}
                        >
                          {slide.label}
                        </span>
                        <span className="mt-1 block truncate text-[11px] text-white/45">
                          {slide.meta}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Vertical rotated edge text (desktop) */}
            <span
              aria-hidden
              className="pointer-events-none absolute -right-2 top-1/2 hidden -translate-y-1/2 select-none text-[9px] font-medium uppercase tracking-[0.24em] text-white/45 lg:block"
              style={{ writingMode: 'vertical-rl' }}
            >
              FOUNDER STRATEGIST · OPERATOR · CHRISTIAN THINKER
            </span>
          </div>

          {/* Bottom-right links & social */}
          <div className="flex items-center justify-between border-t border-white/10 pt-5 lg:border-0 lg:pt-0">
            <a
              href="#doors"
              className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/55 transition-colors hover:text-white"
            >
              Scroll to explore
            </a>
            <div className="flex items-center gap-4 text-white/65">
              <a
                href="https://twitter.com/buzzedison"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="text-xs font-semibold transition-colors hover:text-white"
              >
                X
              </a>
              <a
                href="https://linkedin.com/in/buzzedison"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-xs font-semibold transition-colors hover:text-white"
              >
                in
              </a>
              <a
                href="mailto:ask@buzzedison.com"
                aria-label="Email Edison Ade"
                className="transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
