'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { usePathname } from 'next/navigation';

const columns = [
  {
    title: 'Work with me',
    links: [
      { name: 'Founders', path: '/startups' },
      { name: 'Organisations', path: '/organisations' },
      { name: 'Work', path: '/portfolio' },
      { name: 'Speaking', path: '/speaking' },
    ],
  },
  {
    title: 'Read',
    links: [
      { name: 'Insights', path: '/insights' },
      { name: 'Faith & Leadership', path: '/faith' },
      { name: 'Weekly letter', path: '/master-the-system' },
    ],
  },
  {
    title: 'Start here',
    links: [
      { name: 'Founder Scorecard', path: '/founder-scorecard' },
      { name: 'About', path: '/about' },
      { name: 'Contact', path: '/contact' },
    ],
  },
];

export default function Footer() {
  const pathname = usePathname();
  const isSpecializedPage =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/bookmarks') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/signin') ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/books') ||
    pathname.startsWith('/tools');

  if (isSpecializedPage) return null;

  return (
    <footer className="border-t border-black/15 bg-[#f7f5f0] px-5 py-16 text-[#111111] sm:px-8 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <Link href="/" className="font-serif text-2xl tracking-[-0.02em] text-[#111111]">
              Edison Ade
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-black/60">
              Founder strategist, operator and Christian thinker. Helping founders build companies that can carry themselves.
            </p>
            <a
              href="mailto:ask@buzzedison.com"
              className="mt-6 inline-flex items-center gap-1.5 border-b border-black/25 pb-0.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]"
            >
              ask@buzzedison.com
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-black/45">{col.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.path} className="text-sm text-black/75 transition-colors hover:text-[#111111]">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-black/10 pt-6 text-xs text-black/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Edison Ade. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="https://linkedin.com/in/buzzedison" className="transition-colors hover:text-[#111111]">LinkedIn</a>
            <a href="https://twitter.com/buzzedison" className="transition-colors hover:text-[#111111]">X</a>
            <Link href="/privacy" className="transition-colors hover:text-[#111111]">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
