import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { display, body } from '@/app/homeTheme';

export const metadata = {
  title: 'For Organisations',
  alternates: { canonical: '/organisations' },
};

const clients = ['UNFPA', 'Yalda', 'AIESEC', 'Enactus', 'GhanaTechLab', 'USIU'];

const programmes = [
  'AI for Career Professionals',
  'AI for Business Owners',
  'Leadership Lab',
  'Applied AI & Workflow Sprint',
];

export default function OrganisationsPage() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-white font-body text-[#1C1917] antialiased selection:bg-[#141413] selection:text-white`}
    >
      <main>
        {/* HERO — Swiss-Editorial Split */}
        <section className="relative w-full border-b border-[#1C1917]/15 pt-14 lg:pt-16">
          <div className="grid min-h-[600px] w-full lg:min-h-[calc(100svh-4rem)] lg:max-h-[820px] lg:grid-cols-[54%_46%]">
            <div className="relative z-20 flex flex-col justify-between bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
              <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                  02 / For Organisations
                </span>
                <span className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-[#A16207] sm:inline">
                  Advisory · Training · Builds
                </span>
              </div>

              <div className="relative my-10 lg:my-0 lg:-mr-24 lg:bg-white lg:py-10 lg:pr-12">
                <h1 className="font-body text-[clamp(2.6rem,4.9vw,4.5rem)] leading-[1.03] tracking-[-0.035em] text-[#1C1917]">
                  <span className="block font-light">Fractional leadership,</span>
                  <span className="block font-light">team training and</span>
                  <span className="block font-semibold">product builds.</span>
                </h1>
                <p className="mt-7 max-w-lg text-sm leading-7 text-[#57534E] sm:text-base">
                  Edison partners with founders, leaders, and organizations to
                  transform ambitious ideas into scalable, profitable ventures.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <Link
                    href="/contact"
                    className="group inline-flex min-h-[48px] items-center gap-3 bg-[#141413] px-7 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#A16207] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
                  >
                    Start the conversation
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/portfolio"
                    className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] underline decoration-[#A16207] decoration-2 underline-offset-[6px] transition-colors hover:text-[#A16207]"
                  >
                    See selected work
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#1C1917]/10 pt-5 text-[11px] text-[#78716C]">
                <span className="uppercase tracking-[0.18em]">
                  Founder strategist · Operator · Christian thinker
                </span>
                <span className="hidden uppercase tracking-[0.18em] sm:inline">
                  03 Tracks
                </span>
              </div>
            </div>

            <div className="relative z-10 min-h-[440px] overflow-hidden bg-[#141413] lg:min-h-0">
              <Image
                src="/image/edisonnewb.jpg"
                alt="Edison Ade"
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover object-[50%_15%] grayscale contrast-[1.06] brightness-[0.95]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/70 via-transparent to-black/10"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white sm:p-8">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
                    Advisory
                  </p>
                  <p className="mt-1 text-xs text-white/85">
                    Edison Ade · Fractional COO &amp; Strategic Advisor
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 — FRACTIONAL LEADERSHIP */}
        <section className="bg-[#141413] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
                01 · Fractional Leadership
              </p>
              <h2 className="font-body mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.06] tracking-[-0.03em] text-white">
                Fractional COO &amp;{' '}
                <span className="font-semibold">Strategic Advisor</span>
              </h2>
            </div>
            <div className="border-t border-white/15 pt-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
              <p className="text-base leading-8 text-white/80">
                A six-week strategy and operating-system phase, then an optional
                retainer of about two days a week.
              </p>
              <blockquote className="mt-9 border-l-2 border-[#E0B04A] pl-6 font-body text-2xl font-light leading-snug tracking-[-0.02em] text-white sm:text-3xl">
                Leaders are not meant to be the answer to every question. They
                are meant to <span className="font-semibold">multiply.</span>
              </blockquote>
              <Link
                href="/contact"
                className="group mt-10 inline-flex min-h-[48px] items-center gap-3 border border-white/25 bg-white px-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#141413] transition-colors duration-200 hover:border-[#E0B04A] hover:bg-[#E0B04A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0B04A]"
              >
                Start the conversation
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        {/* 02 — TEAM TRAINING (TASKWIT) */}
        <section className="border-b border-[#1C1917]/15 bg-white px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                02 · Team Training
              </p>
              <h2 className="font-body mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                Taskwit
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#57534E] sm:text-base">
                Bridging the gap between leadership and digital proficiency
                through targeted skills training and professional development.
              </p>
              <ul className="mt-8 divide-y divide-[#1C1917]/12 border-y border-[#1C1917]/12">
                {programmes.map((p, index) => (
                  <li
                    key={p}
                    className="flex items-baseline gap-4 py-4 text-sm font-medium text-[#1C1917]"
                  >
                    <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#A16207]">
                      0{index + 1}
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <a
                href="https://taskwit.co"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-9 inline-flex min-h-[48px] items-center gap-3 bg-[#141413] px-7 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#A16207]"
              >
                taskwit.co
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
            <div className="lg:col-span-7">
              <div className="border border-[#1C1917]/15 bg-[#141413] p-4 sm:p-6">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src="/image/work/taskwit-platform.png"
                    alt="The Taskwit learning platform"
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover object-left-top grayscale-[25%] transition-all duration-700 hover:grayscale-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 — PRODUCT BUILDS (BLOOP GLOBAL) */}
        <section className="border-b border-[#1C1917]/15 bg-[#FAFAF9] px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="border border-[#1C1917]/15 bg-white p-4 sm:p-6">
                <div className="relative aspect-[2/1] overflow-hidden">
                  <Image
                    src="/image/work/bloop-mycentreoffice.png"
                    alt="A website built by Bloop Global"
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover object-top grayscale-[25%] transition-all duration-700 hover:grayscale-0"
                  />
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                03 · Product Builds
              </p>
              <h2 className="font-body mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                Bloop Global
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#57534E] sm:text-base">
                A digital agency building websites and mobile apps that are
                fast, useful, and built to grow.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="https://bloopglobal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[48px] items-center gap-3 bg-[#141413] px-7 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#A16207]"
                >
                  bloopglobal.com
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <Link
                  href="/portfolio"
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] underline decoration-[#A16207] decoration-2 underline-offset-[6px] transition-colors hover:text-[#A16207]"
                >
                  See selected work
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CLIENTS */}
        <section className="bg-white px-5 py-24 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="border-b border-[#1C1917]/15 pb-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                Selected Organisations
              </p>
              <h2 className="font-body mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                Past Clients &amp; <span className="font-semibold">Partners</span>
              </h2>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-px border border-[#1C1917]/15 bg-[#1C1917]/15 md:grid-cols-3 lg:grid-cols-6">
              {clients.map((c) => (
                <li
                  key={c}
                  className="flex min-h-[112px] items-center justify-center bg-[#FAFAF9] px-4 text-center font-body text-sm font-semibold uppercase tracking-[0.18em] text-[#1C1917] transition-colors hover:bg-white"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CLOSE */}
        <section className="bg-[#141413] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
              Direct Conversation
            </p>
            <h2 className="font-body mt-4 max-w-4xl text-[clamp(2.25rem,4.5vw,4rem)] font-light leading-[1.04] tracking-[-0.03em]">
              Bring me the decision that keeps{' '}
              <span className="font-semibold">following you home.</span>
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75">
              You don&rsquo;t need a perfect brief. Tell me what is changing and
              what feels stuck. You leave with the next move named.
            </p>
            <Link
              href="/contact"
              className="group mt-10 inline-flex min-h-[48px] items-center gap-3 border border-white/25 bg-white px-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#141413] transition-colors duration-200 hover:border-[#E0B04A] hover:bg-[#E0B04A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0B04A]"
            >
              Start the conversation
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
