import Image from 'next/image';
import Link from 'next/link';
import NewsletterInline from '@/app/components/NewsletterInline';
import EditorialHero from '@/app/components/EditorialHero';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { display, body } from '@/app/homeTheme';

const ventures = [
  {
    title: 'Crowdpen',
    role: 'Co-Founder',
    description: 'A platform that helps founders and creators build, grow, and earn from their ideas.',
    link: 'https://crowdpen.co',
  },
  {
    title: 'Bloop Global',
    role: 'Lead Strategist',
    description: 'A digital agency building websites and mobile apps that are fast, useful, and built to grow.',
    link: 'https://bloopglobal.com',
  },
  {
    title: 'Taskwit',
    role: 'Executive Director',
    description: 'Bridging the gap between leadership and digital proficiency through targeted skills training and professional development.',
    link: 'https://taskwit.co',
  },
  {
    title: 'African Recovery',
    role: 'Executive Director',
    description: 'Supporting leaders through mentorship, leadership development, and practical growth programs.',
    link: 'https://africanrecovery.org',
  },
  {
    title: 'AgriPro',
    role: 'Lead',
    description: "Africa's leading agribusiness platform for knowledge, networking, trading, and growth.",
    link: 'https://agriprohub.com',
  },
  {
    title: 'Latitude 5 Studio',
    role: 'Managing Partner',
    description: 'A venture studio creating and investing in category-defining African companies, starting in Ghana and Nigeria',
    link: 'https://latitude5.studio',
  },
  {
    title: 'Souled Out',
    role: 'Convener',
    description: 'A community focused on purpose, growth, and leadership.',
  },
];

const doorArrow =
  'flex h-10 w-10 shrink-0 items-center justify-center border transition-colors duration-200';

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Edison Ade',
    url: 'https://www.buzzedison.com',
    jobTitle: 'Founder strategist, operator and Christian thinker',
  };

  return (
    <div className={`${display.variable} ${body.variable} min-h-screen bg-[#FAFAF9] font-body text-[#1C1917] antialiased selection:bg-[#A16207] selection:text-white`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main>
        {/* HERO — Editorial Triptych */}
        <EditorialHero />

        {/* THE DOORS */}
        <section id="doors" className="scroll-mt-16 border-t border-[#1C1917]/10 bg-white px-5 pb-24 pt-20 sm:px-8 lg:pb-32 lg:pt-28">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1C1917]/15 pb-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                  Index · Five Doors
                </p>
                <h2 className="font-body mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                  What brings you <span className="font-semibold">here?</span>
                </h2>
              </div>
              <p className="max-w-sm text-xs leading-6 text-[#57534E]">
                Choose the door that matches what you&rsquo;re building, leading, or thinking through right now.
              </p>
            </div>

            <div className="mt-10 grid gap-px bg-[#1C1917]/15 border border-[#1C1917]/15 lg:grid-cols-3 lg:grid-rows-[repeat(2,minmax(270px,auto))]">
              {/* Door 01 — founders (largest obsidian plate) */}
              <Link href="/startups" className="group relative flex min-h-[560px] flex-col justify-between overflow-hidden bg-[#141413] text-white sm:min-h-[480px] lg:col-span-2 lg:row-span-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0B04A]">
                <Image
                  src="/image/crowdpen-tee.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover object-[62%_0%] grayscale contrast-[1.08] opacity-45 sm:object-[70%_20%] transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-55"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#141413] via-[#141413]/70 to-transparent" />
                <div className="relative flex items-center justify-between p-8 sm:p-12">
                  <span className="text-xs font-semibold tabular-nums tracking-[0.2em] text-white/60">01 / 05</span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E0B04A]">Startup services</span>
                </div>
                <div className="relative p-8 sm:p-12">
                  <h3 className="font-body text-[clamp(2.4rem,4.4vw,3.9rem)] font-light leading-[1.02] tracking-[-0.03em]">
                    For <span className="font-semibold">founders</span>
                  </h3>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                    I work with founders who have traction to build companies that can think, sell, and move without waiting on them.
                  </p>
                  <span className="mt-8 inline-flex min-h-[46px] items-center gap-3 border border-white/25 bg-white px-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#141413] transition-colors duration-200 group-hover:border-[#E0B04A] group-hover:bg-[#E0B04A]">
                    See how I work
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>

              {/* Door 02 — organisations */}
              <Link href="/organisations" className="group relative flex items-stretch overflow-hidden bg-white transition-colors duration-200 hover:bg-[#FAFAF9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]">
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#78716C]">02</span>
                    <h3 className="font-body mt-4 text-2xl font-light leading-tight tracking-[-0.025em] text-[#1C1917] sm:text-3xl">
                      For <span className="font-semibold">organisations</span>
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#57534E]">Fractional leadership, team training and product builds.</p>
                  </div>
                  <span className={`${doorArrow} mt-6 border-[#1C1917]/20 text-[#1C1917] group-hover:border-[#141413] group-hover:bg-[#141413] group-hover:text-white`}>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="relative hidden w-2/5 overflow-hidden bg-[#262624] sm:block">
                  <Image src="/image/edisonnewb.jpg" alt="" fill sizes="20vw" className="object-cover object-[50%_15%] grayscale contrast-[1.06] transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
              </Link>

              {/* Door 03 — faith */}
              <Link href="/faith" className="group relative flex items-stretch overflow-hidden bg-[#1A1917] text-white transition-colors duration-200 hover:bg-[#141413] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0B04A]">
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#E0B04A]">03</span>
                    <h3 className="font-body mt-4 text-2xl font-light leading-tight tracking-[-0.025em] sm:text-3xl">
                      Faith &amp; <span className="font-semibold">leadership</span>
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-white/70">Faith that thinks. Leadership that multiplies.</p>
                  </div>
                  <span className={`${doorArrow} mt-6 border-white/20 text-white group-hover:border-[#E0B04A] group-hover:bg-[#E0B04A] group-hover:text-[#141413]`}>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="relative hidden w-2/5 overflow-hidden bg-[#262624] sm:block">
                  <Image src="/image/archive/jethro-advising-moses.jpg" alt="" fill sizes="20vw" className="object-cover object-[50%_30%] grayscale contrast-[1.08] opacity-80 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100" />
                </div>
              </Link>
            </div>

            <div className="grid gap-px bg-[#1C1917]/15 border-x border-b border-[#1C1917]/15 lg:grid-cols-3">
              {/* Door 04 — speaking and podcast */}
              <Link href="/speaking" className="group relative flex min-h-[260px] items-stretch overflow-hidden bg-white transition-colors duration-200 hover:bg-[#FAFAF9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]">
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#78716C]">04</span>
                    <h3 className="font-body mt-4 text-2xl font-light leading-tight tracking-[-0.025em] text-[#1C1917] sm:text-3xl">
                      Speaking &amp; <span className="font-semibold">podcast</span>
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#57534E]">Planning a speaking, podcast, or live audio session?</p>
                  </div>
                  <span className={`${doorArrow} mt-6 border-[#1C1917]/20 text-[#1C1917] group-hover:border-[#141413] group-hover:bg-[#141413] group-hover:text-white`}>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="relative hidden w-2/5 overflow-hidden bg-[#262624] sm:block">
                  <Image src="/image/edisonabout.jpg" alt="" fill sizes="20vw" className="object-cover object-[50%_10%] grayscale contrast-[1.06] transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
              </Link>

              {/* Door 05 — the work */}
              <Link href="/portfolio" className="group relative flex min-h-[260px] flex-col items-stretch overflow-hidden bg-[#F7F6F3] transition-colors duration-200 hover:bg-[#F2F0EB] sm:flex-row lg:col-span-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]">
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#78716C]">05</span>
                    <h3 className="font-body mt-4 text-2xl font-light leading-tight tracking-[-0.025em] text-[#1C1917] sm:text-3xl">
                      See what I&rsquo;ve <span className="font-semibold">built</span>
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#57534E]">The work is the argument.</p>
                  </div>
                  <span className={`${doorArrow} mt-6 border-[#1C1917]/20 bg-white text-[#1C1917] group-hover:border-[#141413] group-hover:bg-[#141413] group-hover:text-white`}>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="relative m-5 hidden flex-[1.35] overflow-hidden border border-[#1C1917]/10 bg-[#141413] sm:block">
                  <Image src="/image/crowdpen-ui.jpg" alt="" fill sizes="40vw" className="object-cover object-left-top grayscale-[35%] transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* VENTURES */}
        <section className="bg-[#141413] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
                  Portfolio · 07 Ventures
                </p>
                <h2 className="font-body mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.06] tracking-[-0.03em] text-white">
                  What I&rsquo;m <span className="font-semibold">building</span>
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="group inline-flex min-h-[46px] items-center gap-3 border border-white/25 bg-white px-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#141413] transition-colors duration-200 hover:border-[#E0B04A] hover:bg-[#E0B04A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0B04A]"
              >
                See selected work
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <ul className="divide-y divide-white/12 border-b border-white/12">
              {ventures.map((v, index) => {
                const row = (
                  <div className="grid items-baseline gap-x-8 gap-y-2 py-7 transition-colors duration-200 group-hover:bg-white/[0.02] lg:grid-cols-12">
                    <span className="hidden text-[11px] font-semibold tabular-nums tracking-[0.2em] text-white/35 lg:col-span-1 lg:block">
                      0{index + 1}
                    </span>
                    <h3 className="font-body text-2xl font-light tracking-[-0.02em] text-white transition-colors duration-200 group-hover:text-[#E0B04A] sm:text-3xl lg:col-span-3">
                      <span className="font-medium">{v.title}</span>
                    </h3>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E0B04A] lg:col-span-2">
                      {v.role}
                    </p>
                    <p className="text-sm leading-7 text-white/70 lg:col-span-5">
                      {v.description}
                    </p>
                    <span className="hidden justify-self-end lg:col-span-1 lg:block">
                      {v.link ? (
                        <span className="flex h-9 w-9 items-center justify-center border border-white/15 text-white/60 transition-colors duration-200 group-hover:border-[#E0B04A] group-hover:bg-[#E0B04A] group-hover:text-[#141413]">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      ) : null}
                    </span>
                  </div>
                );
                return (
                  <li key={v.title}>
                    {v.link ? (
                      <a href={v.link} target="_blank" rel="noopener noreferrer" className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0B04A]">
                        {row}
                      </a>
                    ) : (
                      <div className="group">{row}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* LETTER + CONTACT */}
        <section className="bg-white px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 border border-[#1C1917]/15 bg-[#FAFAF9] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                  Weekly Letter · Thursdays
                </p>
                <h2 className="font-body mt-3 text-[clamp(1.9rem,3.2vw,2.75rem)] font-light leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                  One idea every <span className="font-semibold">Thursday.</span>
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#57534E]">
                  Master the System: one precise idea each week for building a company that can think, sell and move without waiting for you.
                </p>
              </div>
              <div className="lg:col-span-7">
                <NewsletterInline />
                <p className="mt-3 text-xs tracking-[0.02em] text-[#78716C]">
                  Free. One email a week. Unsubscribe any time.
                </p>
              </div>
            </div>

            <div className="mt-16 flex flex-wrap items-end justify-between gap-8 border-t border-[#1C1917]/15 pt-12">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                  Direct Conversation
                </p>
                <p className="font-body mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-light leading-tight tracking-[-0.03em] text-[#1C1917]">
                  Not sure which door is <span className="font-semibold">yours?</span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-6">
                <Link
                  href="/contact"
                  className="group inline-flex min-h-[48px] items-center gap-3 bg-[#141413] px-7 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#A16207] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
                >
                  Start the conversation
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] underline decoration-[#A16207] decoration-2 underline-offset-[6px] transition-colors hover:text-[#A16207]"
                >
                  About Edison
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
