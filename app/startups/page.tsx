import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import NewsletterInline from '@/app/components/NewsletterInline';
import { getLandingPageContent } from '@/lib/landingPage';
import { display, body } from '@/app/homeTheme';
import CarryLedger from './CarryLedger';

const offers = [
  {
    number: '01',
    nameLight: 'Accelerator',
    nameBold: 'Sprint',
    timing: '4 weeks',
    forWhom: 'When you’re torn between ideas or priorities and need one clear direction.',
    description:
      'We pressure-test the opportunity, pick the one bet worth making first, and map the next 90 days around it so your team stops circling.',
    outcome: 'One agreed constraint and a 90-day plan your team can execute.',
    cta: 'Start with a Sprint',
    href: '/contact?service=accelerator-sprint',
    featured: false,
  },
  {
    number: '02',
    nameLight: 'MVP',
    nameBold: 'Builder',
    timing: 'Usually 8 weeks',
    forWhom: 'When you know what must be built and need it shipped without burning runway.',
    description:
      'We design and build the smallest version of your website or app that a real customer can use, test, and pay for—scoped from the business case, not a feature wish list.',
    outcome: 'A working product in customers’ hands, ready to learn from.',
    cta: 'Discuss a build',
    href: '/contact?service=mvp-builder',
    featured: true,
  },
  {
    number: '03',
    nameLight: 'Strategy',
    nameBold: 'Partner',
    timing: '12 weeks · Selective',
    forWhom: 'When traction is real, but every hard decision still lands back on your desk.',
    description:
      'We meet every week to work through live trade-offs, decide which calls your team can own without you, and build operating rhythms that hold.',
    outcome: 'Decision-making transferred to your team and room back on your calendar.',
    cta: 'Apply for partnership',
    href: '/contact?service=strategy-partner',
    featured: false,
  },
];

const credentials = [
  { index: '01', value: '7', label: 'Companies built' },
  { index: '02', value: '1,500', label: 'Writers in the Crowdpen beta' },
  { index: '03', value: '7,400+', label: 'Founders & operators trained' },
  { index: '04', value: '15', label: 'Countries reached' },
];

const selectedWork = [
  {
    number: '02',
    title: 'My Centre Office',
    tag: 'Bloop Global · Web product',
    description:
      'A fast, conversion-focused workspace platform built to turn enquiries into bookings.',
    src: '/image/work/bloop-mycentreoffice.png',
    alt: 'My Centre Office website built by Bloop Global',
    href: 'https://bloopglobal.com',
    linkLabel: 'bloopglobal.com',
  },
  {
    number: '03',
    title: 'Taskwit',
    tag: 'Executive Director · Learning platform',
    description:
      'Leadership and applied digital-skills training built for teams that need practical capability, not theory.',
    src: '/image/work/taskwit-platform.png',
    alt: 'Taskwit leadership training platform',
    href: 'https://taskwit.co',
    linkLabel: 'taskwit.co',
  },
];

export const metadata = {
  title: 'Startup Services',
  description:
    'Strategy, product builds, and operating systems for founders who want to ship what matters and stop being the bottleneck.',
  alternates: { canonical: '/startups' },
};

export default async function StartupsPage() {
  const { hero, seo } = await getLandingPageContent();
  const portraitSrc = hero.portraitImageUrl || '/image/edisonaboutnew.jpg';
  const portraitAlt = hero.portraitAlt || seo.personName;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: seo.personName,
    url: seo.websiteUrl,
    sameAs: seo.socialLinks,
    jobTitle: seo.jobTitle,
    worksFor: { '@type': 'Organization', name: seo.organizationName },
    description: seo.description,
  };

  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-white font-body text-[#1C1917] antialiased selection:bg-[#141413] selection:text-white`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <main>
        {/* HERO — Swiss-Editorial Split */}
        <section className="relative w-full border-b border-[#1C1917]/15 pt-14 lg:pt-16">
          <div className="grid min-h-[600px] w-full lg:min-h-[calc(100svh-4rem)] lg:max-h-[820px] lg:grid-cols-[54%_46%]">
            {/* Left crisp white editorial column */}
            <div className="relative z-20 flex flex-col justify-between bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
              <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                  01 / For Founders · Startup Services
                </span>
                <span className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-[#A16207] sm:inline">
                  The Carry System
                </span>
              </div>

              <div className="relative my-10 lg:my-0 lg:-mr-24 lg:bg-white lg:py-10 lg:pr-12">
                <h1 className="font-body text-[clamp(2.85rem,5.4vw,4.9rem)] leading-[1.02] tracking-[-0.035em] text-[#1C1917]">
                  <span className="block font-light">I build products</span>
                  <span className="block font-light">and systems</span>
                  <span className="block font-semibold">with founders.</span>
                </h1>

                <div className="mt-7 max-w-lg space-y-3.5 text-sm leading-7 text-[#57534E] sm:text-base">
                  <p>
                    I co-founded{' '}
                    <a
                      href="https://crowdpen.co"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1C1917] underline decoration-[#A16207] decoration-2 underline-offset-4 transition-colors hover:text-[#A16207]"
                    >
                      Crowdpen
                    </a>{' '}
                    so writers could publish and earn from their work—1,500 people
                    joined our beta.
                  </p>
                  <p>
                    Today I help founders decide what to build first, ship what
                    customers pay for, and hand real ownership to their team.
                  </p>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <Link
                    href="/contact"
                    className="group inline-flex min-h-[48px] items-center gap-3 bg-[#141413] px-7 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#A16207] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
                  >
                    Tell me what you&rsquo;re building
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <a
                    href="#services"
                    className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] underline decoration-[#A16207] decoration-2 underline-offset-[6px] transition-colors hover:text-[#A16207]"
                  >
                    Ways to work together
                    <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#1C1917]/10 pt-5 text-[11px] text-[#78716C]">
                <span className="uppercase tracking-[0.18em]">
                  Founder strategist · Operator · Christian thinker
                </span>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.16em] text-[#1C1917] transition-colors hover:text-[#A16207]"
                >
                  About
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>

            {/* Right full-bleed monochrome editorial portrait */}
            <div className="relative z-10 min-h-[440px] overflow-hidden bg-[#141413] lg:min-h-0">
              <Image
                src={portraitSrc}
                alt={portraitAlt}
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover object-[52%_20%] grayscale contrast-[1.08] brightness-[0.94]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/75 via-transparent to-black/15"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white sm:p-8">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
                    Portrait
                  </p>
                  <p className="mt-1 text-xs text-white/85">
                    {seo.personName}, co-founder of Crowdpen
                  </p>
                </div>
                <span
                  aria-hidden
                  className="hidden text-[10px] font-medium uppercase tracking-[0.24em] text-white/50 sm:block"
                >
                  ACCRA · GLOBAL
                </span>
              </div>
            </div>
          </div>

          {/* Architectural Proof Strip */}
          <dl className="grid grid-cols-2 gap-px border-t border-[#1C1917]/15 bg-[#1C1917]/15 sm:grid-cols-4">
            {credentials.map((item) => (
              <div key={item.label} className="bg-[#FAFAF9] px-6 py-7 sm:px-8">
                <span className="text-[10px] font-semibold tabular-nums tracking-[0.22em] text-[#A8A29E]">
                  {item.index}
                </span>
                <dt className="font-body mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1C1917] sm:text-4xl">
                  {item.value}
                </dt>
                <dd className="mt-1.5 text-xs text-[#57534E]">{item.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* WAYS TO WORK TOGETHER — 3-Column Architectural Dossier */}
        <section
          id="services"
          className="scroll-mt-16 bg-white px-5 py-24 sm:px-8 lg:py-32"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1C1917]/15 pb-8">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                  Engagements · 03 Tracks
                </p>
                <h2 className="font-body mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                  Three ways we <span className="font-semibold">work together.</span>
                </h2>
              </div>
              <Link
                href="/services"
                className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] underline decoration-[#A16207] decoration-2 underline-offset-[6px] transition-colors hover:text-[#A16207]"
              >
                Compare full scope
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>

            <div className="mt-10 grid gap-px border border-[#1C1917]/15 bg-[#1C1917]/15 lg:grid-cols-3">
              {offers.map((offer) => {
                const dark = offer.featured;
                return (
                  <article
                    key={offer.number}
                    className={`flex flex-col justify-between p-8 sm:p-10 ${
                      dark
                        ? 'bg-[#141413] text-white'
                        : 'bg-white text-[#1C1917]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-semibold tabular-nums tracking-[0.2em] ${
                            dark ? 'text-[#E0B04A]' : 'text-[#78716C]'
                          }`}
                        >
                          {offer.number} / 03
                        </span>
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                            dark ? 'text-white/60' : 'text-[#78716C]'
                          }`}
                        >
                          {offer.timing}
                        </span>
                      </div>

                      <h3 className="font-body mt-7 text-3xl font-light leading-tight tracking-[-0.03em]">
                        {offer.nameLight}{' '}
                        <span className="font-semibold">{offer.nameBold}</span>
                      </h3>

                      <p
                        className={`mt-5 text-sm font-medium leading-6 ${
                          dark ? 'text-white/90' : 'text-[#1C1917]'
                        }`}
                      >
                        {offer.forWhom}
                      </p>

                      <p
                        className={`mt-4 text-sm leading-7 ${
                          dark ? 'text-white/70' : 'text-[#57534E]'
                        }`}
                      >
                        {offer.description}
                      </p>

                      <div
                        className={`mt-7 border-t pt-5 ${
                          dark ? 'border-white/15' : 'border-[#1C1917]/12'
                        }`}
                      >
                        <p
                          className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                            dark ? 'text-[#E0B04A]' : 'text-[#A16207]'
                          }`}
                        >
                          You leave with
                        </p>
                        <p
                          className={`mt-2 text-sm leading-6 ${
                            dark ? 'text-white/85' : 'text-[#44403C]'
                          }`}
                        >
                          {offer.outcome}
                        </p>
                      </div>
                    </div>

                    <Link
                      href={offer.href}
                      className={`group mt-9 inline-flex min-h-[48px] w-full items-center justify-between border px-5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${
                        dark
                          ? 'border-white/25 bg-white text-[#141413] hover:border-[#E0B04A] hover:bg-[#E0B04A] focus-visible:outline-[#E0B04A]'
                          : 'border-[#1C1917]/20 bg-white text-[#1C1917] hover:border-[#141413] hover:bg-[#141413] hover:text-white focus-visible:outline-[#1C1917]'
                      }`}
                    >
                      {offer.cta}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SELECTED WORK — Sharp Editorial Grid */}
        <section className="border-t border-[#1C1917]/10 bg-[#FAFAF9] px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1C1917]/15 pb-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                  Selected Work · Proof
                </p>
                <h2 className="font-body mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                  The work is the <span className="font-semibold">argument.</span>
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] underline decoration-[#A16207] decoration-2 underline-offset-[6px] transition-colors hover:text-[#A16207]"
              >
                See all selected work
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>

            {/* Lead case: Crowdpen */}
            <a
              href="https://crowdpen.co"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 grid border border-[#1C1917]/15 bg-[#141413] text-white lg:grid-cols-12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#1D1C19] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
                <Image
                  src="/image/crowdpen-ui.jpg"
                  alt="Stories and reader comments in the Crowdpen feed"
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-left-top grayscale-[35%] transition-all duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
                />
              </div>
              <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-5 lg:p-12">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-white/45">
                      01
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E0B04A]">
                      Co-Founder · Product
                    </span>
                  </div>
                  <h3 className="font-body mt-6 text-3xl font-light tracking-[-0.03em] sm:text-4xl">
                    <span className="font-semibold">Crowdpen</span>
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/75">
                    Writers needed one place to publish, build a readership, and
                    earn directly from their work. We scoped the core loop,
                    shipped fast, and grew to 1,500 people in our beta.
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors group-hover:text-[#E0B04A]">
                  Visit crowdpen.co
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>

            {/* Two companion builds */}
            <div className="grid gap-px border-x border-b border-[#1C1917]/15 bg-[#1C1917]/15 lg:grid-cols-2">
              {selectedWork.map((project) => (
                <a
                  key={project.title}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col bg-white transition-colors duration-200 hover:bg-[#F7F6F3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-[#1C1917]/10 bg-[#ECEAE4]">
                    <Image
                      src={project.src}
                      alt={project.alt}
                      fill
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      className="object-cover object-top grayscale-[35%] transition-all duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#78716C]">
                          {project.number}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#78716C]">
                          {project.tag}
                        </span>
                      </div>
                      <h3 className="font-body mt-4 text-2xl font-semibold tracking-[-0.025em] text-[#1C1917]">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#57534E]">
                        {project.description}
                      </p>
                    </div>
                    <div className="mt-7 flex items-center justify-between border-t border-[#1C1917]/10 pt-5">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917] transition-colors group-hover:text-[#A16207]">
                        {project.linkLabel}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center border border-[#1C1917]/20 text-[#1C1917] transition-colors duration-200 group-hover:border-[#141413] group-hover:bg-[#141413] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* THE CARRY SYSTEM — Obsidian Band + Architectural Ledger */}
        <section className="bg-[#141413] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
                  The Carry System
                </p>
                <h2 className="font-body mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.06] tracking-[-0.03em] text-white">
                  What waits for you when you{' '}
                  <span className="font-semibold">take a day off?</span>
                </h2>
                <div className="mt-6 space-y-4 text-sm leading-7 text-white/75 sm:text-base">
                  <p>
                    Maybe a customer is waiting for a refund, or a developer
                    needs your approval to ship a straightforward fix.
                  </p>
                  <p>
                    That&rsquo;s where I start with the Carry System. We pick
                    one recurring decision, give someone on your team clear
                    authority to make it, and review how it held after they try
                    it.
                  </p>
                  <p className="text-white">
                    My free four-minute scorecard shows you where to start.
                  </p>
                </div>

                <Link
                  href="/founder-scorecard"
                  className="group mt-9 inline-flex min-h-[48px] items-center gap-3 border border-white/25 bg-white px-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#141413] transition-colors duration-200 hover:border-[#E0B04A] hover:bg-[#E0B04A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0B04A]"
                >
                  Take the founder scorecard
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="lg:col-span-7">
                <CarryLedger />
              </div>
            </div>
          </div>
        </section>

        {/* THE JETHRO PRINCIPLE — Archival Plate Essay */}
        <section className="border-b border-[#1C1917]/15 bg-white px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <figure className="lg:col-span-6">
              <div className="border border-[#1C1917]/15 bg-[#F4F2EC] p-5 sm:p-8">
                <Image
                  src="/image/archive/meeting-of-moses-and-jethro-plate-1.jpg"
                  width={843}
                  height={666}
                  sizes="(min-width: 1160px) 540px, (min-width: 1024px) 46vw, 95vw"
                  alt="An engraving of Moses meeting Jethro"
                  className="h-auto w-full mix-blend-multiply"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-[11px] text-[#78716C]">
                <span>
                  <cite>Meeting of Moses and Jethro</cite>, Willem van
                  Swanenburgh, 1606
                </span>
                <span className="uppercase tracking-[0.18em]">Plate 01</span>
              </figcaption>
            </figure>

            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                The Idea Underneath
              </p>
              <h2 className="font-body mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                The <span className="font-semibold">Jethro Principle</span>
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-7 text-[#57534E] sm:text-base">
                <p>
                  There&rsquo;s a story in Exodus 18 I come back to whenever I
                  work with founders. Moses was settling disputes from morning
                  to evening. People had to stand in line all day just to speak
                  to him.
                </p>
                <p>
                  His father-in-law, Jethro, told him plainly: let capable
                  leaders handle the everyday disputes, and reserve the hardest
                  cases for yourself.
                </p>
              </div>

              <blockquote className="mt-8 border-l-2 border-[#A16207] pl-6 font-body text-xl font-light leading-snug tracking-[-0.02em] text-[#1C1917] sm:text-2xl">
                Who&rsquo;s standing in line at your company{' '}
                <span className="font-semibold">right now?</span>
              </blockquote>

              <Link
                href="/faith#jethro-principle"
                className="group mt-8 inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] underline decoration-[#A16207] decoration-2 underline-offset-[6px] transition-colors hover:text-[#A16207]"
              >
                Read the full story
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        {/* NEWSLETTER & CLOSING INVITATION */}
        <section className="bg-white px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 border border-[#1C1917]/15 bg-[#FAFAF9] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                  Weekly Letter · Thursdays
                </p>
                <h2 className="font-body mt-3 text-[clamp(1.9rem,3.2vw,2.75rem)] font-light leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                  Master the <span className="font-semibold">System.</span>
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#57534E]">
                  Every Thursday I share one practical idea for running your
                  team in{' '}
                  <Link
                    href="/master-the-system"
                    className="font-semibold text-[#1C1917] underline decoration-[#A16207] underline-offset-4 hover:text-[#A16207]"
                  >
                    my free newsletter
                  </Link>
                  .
                </p>
              </div>
              <div className="lg:col-span-7">
                <NewsletterInline source="startups" />
                <p className="mt-3 text-xs tracking-[0.02em] text-[#78716C]">
                  One letter every Thursday. No filler. Unsubscribe anytime.
                </p>
              </div>
            </div>

            <div className="mt-16 flex flex-wrap items-end justify-between gap-8 border-t border-[#1C1917]/15 pt-12">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                  Direct Conversation
                </p>
                <h2 className="font-body mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-light leading-tight tracking-[-0.03em] text-[#1C1917]">
                  Bring me the <span className="font-semibold">messy version.</span>
                </h2>
                <p className="mt-2 text-sm text-[#57534E]">
                  You don&rsquo;t need a finished brief. Tell me what
                  you&rsquo;re building and where it feels stuck.
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex min-h-[48px] items-center gap-3 bg-[#141413] px-7 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#A16207] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
              >
                Start the conversation
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
