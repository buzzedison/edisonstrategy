'use client';

import { useState } from 'react';

interface LedgerRow {
  area: string;
  before: string;
  after: string;
  owner: string;
}

const rows: LedgerRow[] = [
  {
    area: 'Customer refunds',
    before: 'Support pings you mid-meeting to ask whether they can approve a refund.',
    after: 'Support resolves refunds up to a clear threshold and logs exceptions weekly.',
    owner: 'Support lead',
  },
  {
    area: 'Shipping a fix',
    before: 'A developer holds a straightforward release overnight waiting for your sign-off.',
    after: 'Engineers ship routine fixes against an agreed checklist; only major changes escalate.',
    owner: 'Product & eng',
  },
  {
    area: 'Pricing exceptions',
    before: 'Sales pulls you onto a call to decide whether to grant a discount or custom term.',
    after: 'Sales negotiates inside a defined floor and standard terms without waiting on you.',
    owner: 'Sales lead',
  },
  {
    area: 'Weekly priorities',
    before: 'Monday morning starts with every department asking what matters most this week.',
    after: 'One 90-day company priority sets the pace; leads run their own weekly rhythm.',
    owner: 'Leadership team',
  },
];

export default function CarryLedger() {
  const [mode, setMode] = useState<'before' | 'after'>('before');
  const isCarried = mode === 'after';

  return (
    <div className="border border-white/15 bg-[#1A1917]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 px-6 py-5 sm:px-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E0B04A]">
            The Carry System · Live Ledger
          </p>
          <p className="mt-1.5 text-xs text-white/60">
            {isCarried
              ? 'Decisions move inside clear guardrails.'
              : 'Every everyday call queues at your desk.'}
          </p>
        </div>

        <div
          className="inline-flex border border-white/20 bg-[#141413]"
          role="group"
          aria-label="Compare decision flow"
        >
          <button
            type="button"
            aria-pressed={!isCarried}
            onClick={() => setMode('before')}
            className={`min-h-[44px] px-4 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B04A] ${
              !isCarried
                ? 'bg-white text-[#141413]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Through you
          </button>
          <button
            type="button"
            aria-pressed={isCarried}
            onClick={() => setMode('after')}
            className={`min-h-[44px] border-l border-white/20 px-4 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B04A] ${
              isCarried
                ? 'bg-[#E0B04A] text-[#141413]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Through the team
          </button>
        </div>
      </div>

      <ol className="divide-y divide-white/10 px-6 sm:px-8" aria-live="polite">
        {rows.map((row, index) => (
          <li
            key={row.area}
            className="grid gap-3 py-5 sm:grid-cols-[2rem_9.5rem_1fr_auto] sm:items-baseline sm:gap-5"
          >
            <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-white/35">
              0{index + 1}
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
              {row.area}
            </p>
            <p className="text-sm leading-6 text-white/75">
              {isCarried ? row.after : row.before}
            </p>
            <span
              className={`w-fit border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${
                isCarried
                  ? 'border-[#E0B04A]/40 bg-[#E0B04A]/10 text-[#E0B04A]'
                  : 'border-white/15 bg-white/[0.04] text-white/55'
              }`}
            >
              {isCarried ? row.owner : 'Founder'}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
