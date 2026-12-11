'use client';

import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function NewsletterInline({ source = 'home_closing' }: { source?: string }) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === 'sending') return;
    setState('sending');
    setError('');
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'We could not subscribe you.');
      setState('sent');
    } catch (err) {
      setState('idle');
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  if (state === 'sent') {
    return (
      <div role="status" className="flex items-center gap-4 border border-black/15 bg-white p-5">
        <Check className="h-5 w-5 flex-none text-[#111111]" />
        <div>
          <p className="text-sm font-semibold text-[#111111]">You&rsquo;re in.</p>
          <p className="text-sm text-black/60">Check your inbox to confirm. The first letter lands this Thursday.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          id="newsletter-email"
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          aria-describedby={error ? 'newsletter-error' : undefined}
          className="h-12 min-w-0 flex-1 rounded-[3px] border border-black/20 bg-white px-4 text-sm text-[#111111] outline-none transition-colors placeholder:text-black/40 focus:border-[#111111]"
        />
        <button
          type="submit"
          disabled={state === 'sending'}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-[3px] bg-[#111111] px-6 text-sm font-medium text-[#f7f5f0] transition-colors hover:bg-black/80 disabled:opacity-70"
        >
          {state === 'sending' ? 'Joining…' : 'Subscribe'}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
      {error && (
        <p id="newsletter-error" role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </form>
  );
}
