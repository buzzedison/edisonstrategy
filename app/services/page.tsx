import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Minus } from 'lucide-react';
import type { Metadata } from 'next';
import { display, body } from '@/app/homeTheme';

const title = 'Services · The Carry System';
const description =
  'Accelerator Sprint, MVP Builder and Strategy Partner for founders whose companies still wait on them.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    'founder strategy sprint',
    '90-day execution plan',
    'MVP builder',
    'strategy partner',
    'founder dependency',
  ],
  alternates: { canonical: '/services' },
  openGraph: { title, description, url: '/services', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

const sprintDeliverables = [
  'Business and growth diagnostic',
  'Constraint analysis',
  'Positioning and opportunity review',
  'Strategic trade-off decisions',
  'One 90-day growth priority',
  'Execution roadmap',
  'Team alignment session',
];

const pathways = [
  {
    name: 'MVP Builder',
    number: '02',
    problem: 'founders who know what must be built but need it shipped.',
    timing: 'Typically eight weeks',
    promise:
      'a focused product real customers can use, test and pay for, built from the business case, not a feature wish list.',
    cta: 'Discuss a build',
    service: 'mvp-builder',
    deliverables: [
      'Business-case validation',
      'Customer and product assumptions',
      'MVP scope',
      'User journey and product requirements',
      'Product design and development',
      'Working launch',
      'Initial customer-learning plan',
    ],
    fit: [
      'A clear business problem',
      'Access to target customers',
      'A decision-maker available each week',
      'Budget for product delivery',
    ],
    notIncluded:
      'Brand identity, ongoing maintenance, paid software, or complex integrations outside the agreed MVP scope.',
    evidence: {
      title: 'Crowdpen · From concept to 1,500 beta users',
      body: 'The constraint was a fragmented creator workflow. The decision was to unify writing, engagement, and monetisation in one focused platform, then learn from real users.',
      href: '/portfolio',
    },
  },
  {
    name: 'Strategy Partner',
    number: '03',
    problem:
      'established founders whose company returns to them for every hard decision.',
    timing: 'Selective · 12 weeks',
    promise:
      'decision-making judgment transferred into your team, operating rhythms that hold, and a calendar with room in it.',
    cta: 'Apply for a partnership',
    service: 'strategy-partner',
    deliverables: [
      'Weekly founder strategy session',
      'Decision and priority support between sessions',
      'Monthly leadership and operating review',
      'Leadership and delegation systems',
      '90-day company priorities',
      'Founder-dependency reduction plan',
    ],
    fit: [
      'A functioning business',
      'A team responsible for execution',
      'Meaningful revenue or funding',
      'Cross-functional decisions',
      'A willingness to stop doing things',
    ],
    notIncluded:
      'Day-to-day management, project management, unlimited access, or taking execution ownership away from your leadership team.',
    evidence: {
      title: 'Operating experience that has had to scale',
      body: 'The approach comes from building seven companies and repeatable systems that have supported more than 7,400 founders and operators.',
      href: '/portfolio',
    },
  },
];

const decisionGuide = [
  ['Growth feels chaotic', 'Accelerator Sprint', 'Start here'],
  ['The product is clear but unbuilt', 'MVP Builder', 'Build after diagnosis'],
  [
    'The founder remains the operating system',
    'Strategy Partner',
    'Transfer decision-making',
  ],
];

export default function ServicesPage() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-white font-body text-[#1C1917] antialiased selection:bg-[#141413] selection:text-white`}
    >
      <main>
        {/* HEADER */}
        <section className="border-b border-[#1C1917]/15 bg-white px-5 pb-16 pt-28 sm:px-8 lg:pb-24 lg:pt-36">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                Services · The Carry System
              </p>
              <h1 className="font-body mt-5 text-[clamp(2.6rem,5vw,4.6rem)] font-light leading-[1.03] tracking-[-0.035em] text-[#1C1917]">
                Every engagement runs on{' '}
                <span className="font-semibold">The Carry System.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-lg text-sm leading-7 text-[#57534E] sm:text-base">
                Find the constraint. Make the trade-off. Build the system. Stay
                until it holds. The offer you choose depends on where your
                constraint sits.
              </p>
              <Link
                href="/contact?service=accelerator-sprint"
                className="group mt-8 inline-flex min-h-[48px] items-center gap-3 bg-[#141413] px-7 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#A16207]"
              >
                Bring me the problem
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        {/* 01 — FLAGSHIP SPRINT */}
        <section className="bg-[#141413] px-5 py-20 text-white sm:px-8 lg:py-28">
          <div className="mx-auto grid max-w-7xl border border-white/15 lg:grid-cols-12">
            <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-5 lg:p-14">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E0B04A]">
                  <span className="tabular-nums">01</span>
                  <span>·</span>
                  <span>Flagship</span>
                  <span>·</span>
                  <span>Four weeks</span>
                </div>
                <h2 className="font-body mt-5 text-3xl font-light tracking-[-0.03em] sm:text-4xl">
                  Accelerator <span className="font-semibold">Sprint</span>
                </h2>
                <p className="mt-7 text-base leading-7 text-white/85">
                  <span className="text-white/45">For:</span> founders with
                  traction, too many priorities, and no clear answer to
                  &ldquo;what now?&rdquo;
                </p>
                <p className="mt-4 text-sm leading-7 text-white/65">
                  <span className="text-white/45">You leave with:</span> the one
                  constraint holding the business back, named and agreed, plus a
                  focused 90-day execution plan your team can run.
                </p>
              </div>
              <div className="mt-10 border-t border-white/15 pt-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
                  How the Sprint is scoped
                </p>
                <p className="mt-3 text-sm leading-6 text-white/60">
                  We agree the right scope after our first conversation, based on
                  the constraint and the work actually required.
                </p>
                <Link
                  href="/contact?service=accelerator-sprint"
                  className="group mt-8 inline-flex min-h-[48px] items-center gap-3 border border-white/25 bg-white px-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#141413] transition-colors duration-200 hover:border-[#E0B04A] hover:bg-[#E0B04A]"
                >
                  Start with a Sprint
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="border-t border-white/15 bg-[#1A1917] p-8 sm:p-12 lg:col-span-7 lg:border-l lg:border-t-0 lg:p-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E0B04A]">
                You leave with
              </p>
              <div className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {sprintDeliverables.map((item) => (
                  <p
                    key={item}
                    className="flex items-start gap-3 border-t border-white/12 pt-4 text-sm leading-6 text-white/80"
                  >
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#E0B04A]" />
                    {item}
                  </p>
                ))}
              </div>
              <div className="mt-10 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
                    Best for
                  </p>
                  <p className="mt-3 text-sm leading-6 text-white/70">
                    Founders with traction, too many priorities, and no clean
                    answer to &ldquo;what now?&rdquo;
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
                    Outside the scope
                  </p>
                  <p className="mt-3 text-sm leading-6 text-white/70">
                    Product development, campaign execution, and becoming your
                    team&rsquo;s project manager.
                  </p>
                </div>
              </div>
              <div className="mt-8 border border-white/15 bg-[#141413] p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E0B04A]">
                  The experience behind the diagnosis
                </p>
                <p className="mt-2 text-sm font-medium text-white/90 sm:text-base">
                  Seven companies built · 7,400+ founders trained · 15 countries
                  reached
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* DECISION GUIDE */}
        <section className="border-b border-[#1C1917]/15 bg-white px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                Which Engagement Is Right?
              </p>
              <h2 className="font-body mt-4 text-[clamp(1.9rem,3.2vw,2.75rem)] font-light leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                The problem determines{' '}
                <span className="font-semibold">the path.</span>
              </h2>
            </div>
            <div className="border-t border-[#1C1917]/15 lg:col-span-8">
              {decisionGuide.map(([problem, offer, role], index) => (
                <div
                  key={offer}
                  className="grid gap-3 border-b border-[#1C1917]/15 py-6 transition-colors hover:bg-[#FAFAF9] sm:grid-cols-[3rem_1.2fr_.8fr_.8fr] sm:items-baseline sm:gap-6 sm:px-3"
                >
                  <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#A16207]">
                    0{index + 1}
                  </span>
                  <p className="text-sm font-medium text-[#1C1917]">{problem}</p>
                  <p className="text-sm font-semibold text-[#1C1917]">{offer}</p>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#78716C]">
                    {role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 & 03 PATHWAYS */}
        {pathways.map((offer, index) => (
          <section
            key={offer.name}
            className={`border-b border-[#1C1917]/15 px-5 py-20 sm:px-8 lg:py-28 ${
              index % 2 === 0 ? 'bg-[#FAFAF9]' : 'bg-white'
            }`}
          >
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#78716C]">
                  <span className="tabular-nums text-[#A16207]">
                    {offer.number}
                  </span>
                  <span>·</span>
                  <span>{offer.timing}</span>
                </div>
                <h2 className="font-body mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                  {offer.name}
                </h2>
                <p className="mt-6 text-base font-medium leading-7 text-[#1C1917]">
                  <span className="text-[#78716C]">For:</span> {offer.problem}
                </p>
                <p className="mt-4 text-sm leading-7 text-[#57534E]">
                  <span className="font-semibold text-[#1C1917]">
                    You leave with:
                  </span>{' '}
                  {offer.promise}
                </p>
                <Link
                  href={`/contact?service=${offer.service}`}
                  className="group mt-9 inline-flex min-h-[48px] items-center gap-3 bg-[#141413] px-7 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#A16207]"
                >
                  {offer.cta}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="lg:col-span-7">
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#78716C]">
                      What you receive
                    </p>
                    <ul className="mt-5 border-t border-[#1C1917]/15">
                      {offer.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 border-b border-[#1C1917]/10 py-3.5 text-sm leading-6 text-[#44403C]"
                        >
                          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#A16207]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#78716C]">
                      A strong fit has
                    </p>
                    <ul className="mt-5 border-t border-[#1C1917]/15">
                      {offer.fit.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 border-b border-[#1C1917]/10 py-3.5 text-sm leading-6 text-[#44403C]"
                        >
                          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#A16207]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 grid gap-px border border-[#1C1917]/15 bg-[#1C1917]/15 md:grid-cols-[1.15fr_.85fr]">
                  <Link
                    href={offer.evidence.href}
                    className="group bg-[#141413] p-7 text-white transition-colors hover:bg-[#1B1A18]"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E0B04A]">
                      Relevant evidence
                    </p>
                    <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em]">
                      {offer.evidence.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-white/70">
                      {offer.evidence.body}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white group-hover:text-[#E0B04A]">
                      See selected work
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                  <div className="bg-white p-7">
                    <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#78716C]">
                      <Minus className="h-3 w-3" /> Not included
                    </p>
                    <p className="mt-3 text-sm leading-6 text-[#57534E]">
                      {offer.notIncluded}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* JOINED-UP ECOSYSTEM */}
        <section className="bg-[#141413] px-5 py-24 text-white sm:px-8 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
                A Joined-Up Service
              </p>
              <h2 className="font-body mt-4 text-[clamp(2rem,3.4vw,2.9rem)] font-light leading-[1.06] tracking-[-0.03em]">
                Each brand has one{' '}
                <span className="font-semibold">clear job.</span>
              </h2>
            </div>
            <div className="border-t border-white/15 lg:col-span-7">
              {[
                [
                  'BuzzEdison',
                  'Diagnoses the opportunity, defines the product, and leads the strategy.',
                ],
                [
                  'Bloop Global',
                  'Provides the product design and engineering team when something needs to be shipped.',
                ],
                [
                  'Latitude 5',
                  'Builds and invests where there is deeper venture-level conviction.',
                ],
              ].map(([brand, role], index) => (
                <div
                  key={brand}
                  className="grid gap-3 border-b border-white/15 py-6 sm:grid-cols-[3rem_.55fr_1fr] sm:items-baseline sm:gap-8"
                >
                  <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#E0B04A]">
                    0{index + 1}
                  </span>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                    {brand}
                  </h3>
                  <p className="text-sm leading-6 text-white/70">{role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SCORECARD CTA */}
        <section className="bg-white px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 border-t border-[#1C1917]/15 pt-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                Not Sure Which?
              </p>
              <h2 className="font-body mt-4 max-w-3xl text-[clamp(1.9rem,3.4vw,3rem)] font-light leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                Start with the free 4-minute{' '}
                <span className="font-semibold">
                  Founder Bottleneck Scorecard.
                </span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[#57534E]">
                It shows where your constraint sits and gives you three moves
                for the next seven days.
              </p>
              <p className="mt-3 max-w-2xl text-xs leading-6 text-[#78716C]">
                If you are still searching for an idea, I may not be the right
                partner yet. If you have momentum but the old way of operating
                is breaking, we should talk.
              </p>
            </div>
            <Link
              href="/founder-scorecard"
              className="group inline-flex min-h-[48px] w-fit shrink-0 items-center gap-3 bg-[#141413] px-7 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#A16207]"
            >
              Take the Scorecard
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
