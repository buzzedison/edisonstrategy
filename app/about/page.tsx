import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import { display, body } from '@/app/homeTheme';

const title = 'About Edison Ade · Founder, Operator, Christian Thinker';
const description =
  "7 companies built, 7,400+ founders trained. The story and convictions behind Edison's work.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    'Edison Ade',
    'entrepreneur',
    'business strategist',
    'startup operator',
  ],
  alternates: { canonical: '/about' },
  openGraph: { title, description, url: '/about', type: 'profile' },
  twitter: { card: 'summary_large_image', title, description },
};

const record = [
  { index: '01', value: '7', label: 'Companies built' },
  { index: '02', value: '7,400+', label: 'Founders trained' },
  { index: '03', value: '15', label: 'Countries reached' },
];

export default function AboutPage() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-white font-body text-[#1C1917] antialiased selection:bg-[#141413] selection:text-white`}
    >
      <main>
        {/* HERO — Swiss-Editorial Split */}
        <section className="relative w-full border-b border-[#1C1917]/15 pt-14 lg:pt-16">
          <div className="grid min-h-[580px] w-full lg:min-h-[calc(100svh-4rem)] lg:max-h-[820px] lg:grid-cols-[54%_46%]">
            <div className="relative z-20 flex flex-col justify-between bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
              <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                  About · Edison Ade
                </span>
                <span className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-[#A16207] sm:inline">
                  Story &amp; Convictions
                </span>
              </div>

              <div className="relative my-10 lg:my-0 lg:-mr-24 lg:bg-white lg:py-10 lg:pr-12">
                <h1 className="font-body text-[clamp(2.55rem,4.7vw,4.3rem)] leading-[1.03] tracking-[-0.035em] text-[#1C1917]">
                  <span className="block font-light">I have spent my career</span>
                  <span className="block font-light">turning ideas into</span>
                  <span className="block font-semibold">
                    things that work.
                  </span>
                </h1>
                <p className="mt-7 max-w-lg text-sm leading-7 text-[#57534E] sm:text-base">
                  Companies. Products. Programmes. Teams. Work where a clever
                  answer is useless unless people can execute it on Monday.
                </p>
              </div>

              <div className="border-t border-[#1C1917]/10 pt-5 text-[11px] uppercase tracking-[0.18em] text-[#78716C]">
                Founder strategist · Operator · Christian thinker
              </div>
            </div>

            <div className="relative z-10 min-h-[440px] overflow-hidden bg-[#141413] lg:min-h-0">
              <Image
                src="/image/edisonnew.jpg"
                alt="Edison Ade"
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover object-center grayscale contrast-[1.08] brightness-[0.94]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/70 via-transparent to-black/10"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
                  Edison Ade
                </p>
                <p className="mt-1 text-xs text-white/85">
                  7 companies built · 7,400+ founders trained
                </p>
              </div>
            </div>
          </div>

          {/* Architectural Record Strip */}
          <dl className="grid grid-cols-1 gap-px border-t border-[#1C1917]/15 bg-[#1C1917]/15 sm:grid-cols-3">
            {record.map((item) => (
              <div key={item.label} className="bg-[#FAFAF9] px-6 py-8 sm:px-10">
                <span className="text-[10px] font-semibold tabular-nums tracking-[0.22em] text-[#A8A29E]">
                  {item.index}
                </span>
                <dt className="font-body mt-2 text-4xl font-semibold tracking-[-0.03em] text-[#1C1917]">
                  {item.value}
                </dt>
                <dd className="mt-1.5 text-xs uppercase tracking-[0.16em] text-[#57534E]">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* STORY */}
        <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl border-y border-[#1C1917]/15">
            <div className="grid gap-8 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
              <div className="lg:col-span-4">
                <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#A16207]">
                  01
                </span>
                <h2 className="font-body mt-3 text-3xl font-light tracking-[-0.03em] text-[#1C1917]">
                  Where it <span className="font-semibold">started</span>
                </h2>
              </div>
              <div className="max-w-2xl space-y-6 text-base leading-8 text-[#57534E] lg:col-span-8">
                <p>
                  Building my own ventures taught me what most advice leaves
                  out. Decisions are made with imperfect information. Systems
                  meet real people. Growth exposes every shortcut you took
                  earlier.
                </p>
              </div>
            </div>

            <div className="grid gap-8 border-t border-[#1C1917]/15 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
              <div className="lg:col-span-4">
                <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#A16207]">
                  02
                </span>
                <h2 className="font-body mt-3 text-3xl font-light tracking-[-0.03em] text-[#1C1917]">
                  What I do <span className="font-semibold">now</span>
                </h2>
              </div>
              <div className="max-w-2xl space-y-6 text-base leading-8 text-[#57534E] lg:col-span-8">
                <p>
                  I partner with founders who have momentum but whose companies
                  still wait on them for every hard call. Together we find the
                  decision underneath the noise, then turn it into a product,
                  operating system or plan the team can carry.
                </p>
                <p>
                  I have built 7 companies, trained more than 7,400 founders
                  across 15 countries. Recent work includes Crowdpen, a platform
                  for creators that grew from idea to 1,500 beta users.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT I BELIEVE */}
        <section className="bg-[#141413] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
                03 · What I Believe
              </p>
              <div className="mt-7 space-y-6 text-base leading-8 text-white/75">
                <p>
                  I am a follower of Jesus, and my faith shapes how I see this
                  work. Scripture is full of leaders who learned they could not
                  carry everything alone, from Moses taking Jethro&rsquo;s
                  advice to Paul entrusting the work to others who would teach
                  others. I believe leaders are called to multiply, not to
                  hoard.
                </p>
                <p>
                  That conviction also drives my work in apologetics and
                  Christian leadership. I write and speak for thinking people
                  who want honest answers on faith, work and calling.
                </p>
              </div>
              <h2 className="font-body mt-12 border-l-2 border-[#E0B04A] pl-6 text-2xl font-light leading-snug tracking-[-0.025em] text-white sm:text-4xl">
                A founder should remain important without remaining the{' '}
                <span className="font-semibold">bottleneck.</span>
              </h2>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-6">
              <Link
                href="/contact"
                className="group inline-flex min-h-[48px] items-center gap-3 border border-white/25 bg-white px-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#141413] transition-colors duration-200 hover:border-[#E0B04A] hover:bg-[#E0B04A]"
              >
                Bring me the problem
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/faith"
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 underline decoration-[#E0B04A] decoration-2 underline-offset-[6px] transition-colors hover:text-white"
              >
                Faith &amp; Leadership
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
