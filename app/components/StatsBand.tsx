'use client';

type Stat = { value: string; label: string };

export default function StatsBand({ stats, title }: { stats: Stat[]; title?: string }) {
  return (
    <section aria-label="Track record" className="px-5 py-12 sm:px-8 lg:px-8">
      <div className="mx-auto max-w-6xl border-y border-black/15 py-10">
        {title && <p className="eyebrow mb-8">{title}</p>}
        <dl className="grid gap-8 md:grid-cols-3 md:divide-x md:divide-black/10">
          {stats.map((stat) => (
            <div key={stat.label} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <dd className="font-serif text-4xl tracking-[-0.02em] text-[#111111] tabular-nums sm:text-5xl">
                {stat.value}
              </dd>
              <dt className="mt-2 text-sm text-black/55">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
