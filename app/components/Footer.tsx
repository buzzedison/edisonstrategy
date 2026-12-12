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
    <footer className="border-t border-[#1C1917]/15 bg-[#FAFAF9] px-5 py-16 text-[#1C1917] sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="text-sm font-semibold uppercase tracking-[0.22em] text-[#1C1917]"
            >
              Edison Ade
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#57534E]">
              Founder strategist, operator and Christian thinker. Helping
              founders build companies that can carry themselves.
            </p>
            <a
              href="mailto:ask@buzzedison.com"
              className="mt-6 inline-flex items-center gap-1.5 border-b border-[#A16207] pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917] transition-colors hover:text-[#A16207]"
            >
              ask@buzzedison.com
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:col-span-7"
          >
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#78716C]">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.path}
                        className="text-sm text-[#44403C] transition-colors hover:text-[#1C1917]"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#1C1917]/10 pt-6 text-xs text-[#78716C] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Edison Ade. All rights reserved.</p>
          <div className="flex gap-6 uppercase tracking-[0.16em]">
            <a
              href="https://linkedin.com/in/buzzedison"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#1C1917]"
            >
              LinkedIn
            </a>
            <a
              href="https://twitter.com/buzzedison"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#1C1917]"
            >
              X
            </a>
            <Link
              href="/privacy"
              className="transition-colors hover:text-[#1C1917]"
            >
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
