import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { display, body, btnPrimary, btnGold, kicker, kickerDark, h2 } from '@/app/homeTheme';

export const metadata = {
  title: 'For Organisations',
  alternates: { canonical: '/organisations' },
};

const clients = ['UNFPA', 'Yalda', 'AIESEC', 'Enactus', 'GhanaTechLab', 'USIU'];

const programmes = ['AI for Career Professionals', 'AI for Business Owners', 'Leadership Lab', 'Applied AI & Workflow Sprint'];

export default function OrganisationsPage() {
  return (
    <div className={`${display.variable} ${body.variable} min-h-screen bg-[#FAFAF9] font-body text-[#1C1917] antialiased selection:bg-[#A16207] selection:text-white`}>
      <main>
        {/* HERO */}
        <section className="px-5 pb-20 pt-28 sm:px-8 lg:pb-28 lg:pt-36">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className={kicker}>I lead an organisation</p>
              <h1 className="font-display mt-6 text-[clamp(3rem,6.4vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.025em]">
                Fractional leadership, team training and product builds.
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-[#44403C]">
                Edison partners with founders, leaders, and organizations to transform ambitious ideas into scalable, profitable ventures.
              </p>
              <Link href="/contact" className={`${btnPrimary} mt-10`}>
                Start the conversation
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <div className="relative">
                <div aria-hidden className="absolute -right-4 -top-4 h-full w-full rounded-[28px] bg-[#A16207]" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#E7E5E4]">
                  <Image src="/image/edisonnewb.jpg" alt="Edison Ade" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_15%]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 1 — FRACTIONAL LEADERSHIP */}
        <section className="bg-[#161614] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-6">
              <p className={kickerDark}>Fractional leadership</p>
              <h2 className={`${h2} mt-6`}>Fractional COO &amp; Strategic Advisor</h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-lg leading-8 text-white/80">
                A six-week strategy and operating-system phase, then an optional retainer of about two days a week.
              </p>
              <blockquote className="font-display mt-10 border-l-4 border-[#CA8A04] pl-6 text-3xl font-medium italic leading-snug">
                Leaders are not meant to be the answer to every question. They are meant to multiply.
              </blockquote>
              <Link href="/contact" className={`${btnGold} mt-10`}>
                Start the conversation
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        {/* 2 — TEAM TRAINING */}
        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className={kicker}>Team training</p>
              <h2 className={`${h2} mt-6`}>Taskwit</h2>
              <p className="mt-6 text-lg leading-8 text-[#44403C]">
                Bridging the gap between leadership and digital proficiency through targeted skills training and professional development.
              </p>
              <ul className="mt-8 space-y-3">
                {programmes.map((p) => (
                  <li key={p} className="flex items-center gap-4 rounded-2xl bg-white px-6 py-4 text-base font-semibold ring-1 ring-[#E7E5E4]">
                    <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-[#A16207]" />
                    {p}
                  </li>
                ))}
              </ul>
              <a href="https://taskwit.co" target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-10`}>
                taskwit.co
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-[28px] bg-[#1C1917] p-4 sm:p-6">
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                  <Image src="/image/work/taskwit-platform.png" alt="The Taskwit learning platform" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-left-top" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 — PRODUCT BUILDS */}
        <section className="bg-[#F5F5F4] px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="rounded-[28px] bg-white p-4 ring-1 ring-[#E7E5E4] sm:p-6">
                <div className="relative aspect-[2/1] overflow-hidden rounded-2xl">
                  <Image src="/image/work/bloop-mycentreoffice.png" alt="A website built by Bloop Global" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-top" />
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-5">
              <p className={kicker}>Product builds</p>
              <h2 className={`${h2} mt-6`}>Bloop Global</h2>
              <p className="mt-6 text-lg leading-8 text-[#44403C]">
                A digital agency building websites and mobile apps that are fast, useful, and built to grow.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a href="https://bloopglobal.com" target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                  bloopglobal.com
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <Link href="/portfolio" className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold underline decoration-[#A16207]/50 decoration-2 underline-offset-[6px] transition-colors duration-200 hover:decoration-[#A16207]">
                  See selected work
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CLIENTS */}
        <section className="px-5 py-24 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <h2 className={h2}>Past Clients and Partners</h2>
            <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {clients.map((c) => (
                <li key={c} className="flex min-h-[112px] items-center justify-center rounded-2xl bg-white px-4 text-center font-display text-3xl font-semibold ring-1 ring-[#E7E5E4]">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CLOSE */}
        <section className="bg-[#161614] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display max-w-4xl text-[clamp(2.6rem,5.5vw,5rem)] font-semibold leading-[1] tracking-[-0.02em]">
              Bring me the decision that keeps following you home.
            </h2>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/80">
              You don&rsquo;t need a perfect brief. Tell me what is changing and what feels stuck. You leave with the next move named.
            </p>
            <Link href="/contact" className={`${btnGold} mt-10`}>
              Start the conversation
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
