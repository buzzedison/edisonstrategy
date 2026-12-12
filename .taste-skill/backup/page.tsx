import Image from 'next/image';
import Link from 'next/link';
import NewsletterInline from '@/app/components/NewsletterInline';
import BottleneckGraphic from '@/app/components/graphics/BottleneckGraphic';
import JethroTree from '@/app/components/graphics/JethroTree';
import MethodRail from '@/app/components/graphics/MethodRail';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getLandingPageContent } from '@/lib/landingPage';

const goals = [
  { number: '01', title: 'Stop being the bottleneck', meta: 'Founder Scorecard · 4 min, free', href: '/founder-scorecard' },
  { number: '02', title: 'Know what to do next', meta: 'Accelerator Sprint · 4 weeks', href: '/services' },
  { number: '03', title: 'Build the right product', meta: 'MVP Builder · 8 weeks', href: '/services' },
  { number: '04', title: 'Let your team decide', meta: 'Strategy Partner · 12 weeks', href: '/services' },
];

const audiences = [
  {
    number: '01',
    title: 'The founder bottleneck',
    description: 'Your company cannot move quickly without you approving every hard call.',
  },
  {
    number: '02',
    title: 'The growth question',
    description: 'You have several possible opportunities but no clear 90-day priority.',
  },
  {
    number: '03',
    title: 'The product decision',
    description: 'You need to build the right product before spending on the wrong one.',
  },
];

const offers = [
  {
    number: '01',
    name: 'Accelerator Sprint',
    timing: 'Flagship · Four weeks',
    forWhom: 'For founders with traction, too many priorities, and no clear answer to “what now?”',
    description: 'We identify the constraint holding the business back and turn it into one focused 90-day execution plan.',
    href: '/contact?service=accelerator-sprint',
  },
  {
    number: '02',
    name: 'MVP Builder',
    timing: 'Typically eight weeks',
    forWhom: 'For founders who know what must be built but need help shipping it.',
    description: 'We turn the business case into a focused product real customers can use, test, and pay for.',
    href: '/contact?service=mvp-builder',
  },
  {
    number: '03',
    name: 'Strategy Partner',
    timing: 'Selective · Twelve weeks',
    forWhom: 'For established founders whose company returns to them for every hard decision.',
    description: 'An operating partnership that transfers judgment into the team and reduces founder dependency.',
    href: '/contact?service=strategy-partner',
  },
];

const method = [
  {
    number: '01',
    title: 'Find the constraint',
    description: 'The one issue making everything else harder.',
  },
  {
    number: '02',
    title: 'Make the trade-off',
    description: 'What matters now, and what deliberately waits.',
  },
  {
    number: '03',
    title: 'Build the system',
    description: 'Strategy, product, workflow or rhythm your team can run.',
  },
  {
    number: '04',
    title: 'Stay close to reality',
    description: 'We keep going until the system holds under pressure.',
  },
];

export default async function Home() {
  const content = await getLandingPageContent();
  const portraitSrc = content.hero.portraitImageUrl || '/image/edisonaboutnew.jpg';
  const cmsStats = content.trustBarStats.filter((stat) => !/capital|raised/i.test(stat.label)).slice(0, 3);
  const stats = cmsStats.length
    ? cmsStats
    : [
        { value: '7', label: 'Companies built' },
        { value: '7,400+', label: 'Founders trained' },
        { value: '15', label: 'Countries reached' },
      ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: content.seo.personName,
    url: content.seo.websiteUrl,
    sameAs: content.seo.socialLinks,
    jobTitle: content.seo.jobTitle,
    worksFor: { '@type': 'Organization', name: content.seo.organizationName },
    description: content.seo.description,
  };

  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#111111] selection:bg-[#111111] selection:text-[#f7f5f0]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main>
        {/* LIGHT EDITORIAL HERO SPREAD */}
        <section className="px-5 pb-14 pt-28 sm:px-8 lg:px-8 lg:pb-20 lg:pt-32">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <p className="eyebrow">Founder Strategist &amp; Operator</p>
                <h1 className="page-display mt-5">
                  Your business has outgrown guesswork.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-7 text-black/65 sm:text-[17px] sm:leading-8">
                  I work with founders who have traction to build companies that can think, sell, and move without waiting on them.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link
                    href="/founder-scorecard"
                    className="group inline-flex items-center gap-2.5 rounded-[3px] bg-[#111111] px-6 py-3.5 text-sm font-medium text-[#f7f5f0] transition-colors hover:bg-black/80"
                  >
                    Find your bottleneck (4 min)
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/services"
                    className="border-b border-black/30 pb-0.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]"
                  >
                    See how I work
                  </Link>
                </div>

                <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-black/15 pt-7">
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <dt className="font-serif text-3xl tracking-[-0.02em] text-[#111111] tabular-nums sm:text-4xl">
                        {stat.value}
                      </dt>
                      <dd className="mt-1 text-xs text-black/55 sm:text-sm">{stat.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <figure className="lg:col-span-5">
                <div className="relative aspect-[4/4.7] w-full overflow-hidden rounded-[3px] bg-[#ece8df]">
                  <Image
                    src={portraitSrc}
                    alt="Edison Ade, founder, operator and strategy partner"
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover object-[55%_18%]"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between text-xs text-black/50">
                  <span>Edison Ade</span>
                  <span>The Carry System</span>
                </figcaption>
              </figure>
            </div>

            {/* 4-PATHWAY TYPOGRAPHIC DIRECTORY */}
            <div className="mt-16 border-t border-black/15 pt-8 lg:mt-20">
              <div className="mb-6 flex items-baseline justify-between">
                <p className="eyebrow">Where to begin</p>
                <span className="hidden text-xs text-black/45 sm:inline">Four starting points</span>
              </div>
              <div className="grid gap-y-6 border-t border-black/10 pt-6 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-black/10">
                {goals.map((goal) => (
                  <Link
                    key={goal.title}
                    href={goal.href}
                    className="group flex flex-col justify-between lg:px-6 lg:first:pl-0 lg:last:pr-0"
                  >
                    <div>
                      <span className="font-serif text-sm text-black/40">{goal.number}</span>
                      <h2 className="mt-2 text-base font-medium tracking-[-0.015em] text-[#111111] group-hover:underline group-hover:decoration-black/35 group-hover:underline-offset-4">
                        {goal.title}
                      </h2>
                    </div>
                    <div className="mt-5 flex items-center justify-between text-xs text-black/50">
                      <span>{goal.meta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-black/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#111111]" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* THE PROBLEM + BOTTLENECK DIAGRAM */}
        <section className="px-5 py-10 sm:px-8 lg:px-8 lg:py-14">
          <div className="mx-auto max-w-6xl rounded-[4px] bg-[#141413] p-8 text-[#f7f5f0] sm:p-12 lg:p-16">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
                  When momentum becomes complicated
                </p>
                <h2 className="section-display mt-5 text-[#f7f5f0]">
                  Your business is growing. Your way of running it is not.
                </h2>
                <div className="mt-6 space-y-4 text-[15.5px] leading-7 text-white/70">
                  <p>You have customers, a team and more opportunities than you can chase. You also have a queue of decisions waiting on you.</p>
                  <p>The team is busy, but progress feels uneven.</p>
                  <p className="font-medium text-white">The problem is rarely effort. It is the system underneath the effort.</p>
                </div>
                <Link
                  href="/founder-scorecard"
                  className="group mt-8 inline-flex items-center gap-2 border-b border-white/35 pb-1 text-sm font-medium text-white transition-colors hover:border-white"
                >
                  Find the real constraint in four minutes
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
              <BottleneckGraphic />
            </div>
          </div>
        </section>

        {/* WHO THIS IS FOR — ASYMMETRIC EDITORIAL LIST */}
        <section className="px-5 py-16 sm:px-8 lg:px-8 lg:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow">Who this is for</p>
              <h2 className="section-display mt-4">
                For founders who have traction, but need a better way to carry it.
              </h2>
              <p className="mt-5 text-sm leading-6 text-black/55">
                If you are still searching for an idea, I may not be the right partner yet. If you have momentum and the old way of operating is starting to break, we should talk.
              </p>
            </div>

            <div className="border-t border-black/15 lg:col-span-7">
              {audiences.map((item) => (
                <article key={item.title} className="grid gap-3 border-b border-black/15 py-6 sm:grid-cols-[3rem_1fr] sm:gap-6">
                  <span className="font-serif text-lg text-black/40">{item.number}</span>
                  <div>
                    <h3 className="text-lg font-medium tracking-[-0.015em] text-[#111111]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-black/62">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW WE WORK TOGETHER — EDITORIAL LEDGER */}
        <section className="border-y border-black/12 bg-[#ece8df]/60 px-5 py-16 sm:px-8 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="eyebrow">Engagements</p>
                <h2 className="section-display mt-4">Start by finding the constraint.</h2>
                <p className="mt-4 text-sm leading-6 text-black/62">
                  Most founders begin with the Accelerator Sprint. The diagnosis determines whether the next move is a product build, an operating partnership, or execution by your own team.
                </p>
                <Link
                  href="/services"
                  className="mt-6 inline-flex items-center gap-1.5 border-b border-black/30 pb-0.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]"
                >
                  Compare full scope and fit
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="lg:col-span-8">
                {/* Primary Starting Offer */}
                <Link
                  href={offers[0].href}
                  className="group block rounded-[3px] border border-black/15 bg-[#f7f5f0] p-7 transition-colors hover:border-black/40 sm:p-9"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.12em] text-black/45">{offers[0].timing}</p>
                      <h3 className="font-serif mt-2 text-3xl text-[#111111]">{offers[0].name}</h3>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-black/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#111111]" />
                  </div>
                  <p className="mt-5 text-[15.5px] font-medium leading-7 text-[#111111]">{offers[0].forWhom}</p>
                  <p className="mt-2 text-sm leading-6 text-black/62">{offers[0].description}</p>
                </Link>

                {/* Follow-on Pathways */}
                <div className="mt-8 border-t border-black/15">
                  {offers.slice(1).map((offer) => (
                    <Link
                      key={offer.name}
                      href={offer.href}
                      className="group grid gap-4 border-b border-black/15 py-6 sm:grid-cols-[2.5rem_11rem_1fr_auto] sm:items-baseline sm:gap-6"
                    >
                      <span className="font-serif text-base text-black/40">{offer.number}</span>
                      <div>
                        <h3 className="text-base font-medium text-[#111111] group-hover:underline group-hover:underline-offset-4">{offer.name}</h3>
                        <p className="mt-0.5 text-xs text-black/45">{offer.timing}</p>
                      </div>
                      <p className="text-sm leading-6 text-black/62">{offer.description}</p>
                      <ArrowUpRight className="hidden h-4 w-4 text-black/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#111111] sm:block" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THE CARRY SYSTEM */}
        <section className="px-5 py-16 sm:px-8 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <p className="eyebrow">The method</p>
            <h2 className="section-display mt-4">The Carry System</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-black/62">
              A company you can step away from for a week is not an accident. It is built. This is how.
            </p>
            <MethodRail steps={method.length} />
            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {method.map((step) => (
                <article key={step.title} className="border-t border-black/15 pt-5 lg:border-t-0 lg:pt-0">
                  <p className="font-serif text-2xl text-black/40">{step.number}</p>
                  <h3 className="mt-3 text-base font-semibold tracking-[-0.01em] text-[#111111]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-black/62">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* THE JETHRO PRINCIPLE */}
        <section className="px-5 py-6 sm:px-8 lg:px-8">
          <div className="mx-auto max-w-6xl rounded-[4px] bg-[#141413] p-8 text-[#f7f5f0] sm:p-12 lg:p-16">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">What I believe</p>
                <h2 className="section-display mt-5 text-[#f7f5f0]">
                  The founder bottleneck is 3,000 years old.
                </h2>
                <div className="mt-6 space-y-4 text-[15.5px] leading-7 text-white/70">
                  <p>In Exodus 18, Moses sat from morning to evening settling every dispute himself. His father-in-law, Jethro, told him plainly: what you are doing is not good. Raise capable leaders and share the load.</p>
                  <p>I call it the Jethro Principle, and it sits under all my work. Leaders are not meant to be the answer to every question. They are meant to multiply.</p>
                </div>
                <blockquote className="font-serif mt-6 border-l border-white/30 pl-4 text-xl italic text-white/95">
                  A founder should remain important without remaining the bottleneck.
                </blockquote>
                <Link
                  href="/faith#jethro-principle"
                  className="group mt-7 inline-flex items-center gap-2 border-b border-white/35 pb-1 text-sm font-medium text-white transition-colors hover:border-white"
                >
                  Read the Jethro Principle
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
              <div className="flex justify-center"><JethroTree /></div>
            </div>
          </div>
        </section>

        {/* SELECTED WORK — CROWDPEN */}
        <section className="px-5 py-16 sm:px-8 lg:px-8 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="eyebrow">Built in the real world</p>
              <h2 className="section-display mt-4">The work is the argument.</h2>
              <p className="mt-4 text-[15.5px] leading-7 text-black/65">
                Crowdpen is a platform where writers publish, grow a readership and take part in paid challenges. I took it from idea to a working product with real users.
              </p>

              <div className="mt-8 border-t border-black/15 pt-6">
                <p className="font-serif text-5xl tracking-[-0.02em] text-[#111111]">1,500</p>
                <p className="mt-1 text-sm text-black/55">Beta users from a standing start</p>
              </div>

              <Link
                href="/portfolio"
                className="group mt-8 inline-flex items-center gap-2 rounded-[3px] bg-[#111111] px-6 py-3.5 text-sm font-medium text-[#f7f5f0] transition-colors hover:bg-black/80"
              >
                See selected work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <Link href="/portfolio" aria-label="See the Crowdpen case study" className="group block bg-[#ece8df] p-5 sm:p-8">
                <div className="relative aspect-[16/10] overflow-hidden bg-white">
                  <Image
                    src="/image/crowdpen-ui.jpg"
                    alt="The Crowdpen reading feed, with stories by Edison and other writers"
                    fill
                    sizes="(min-width: 1024px) 52vw, 100vw"
                    className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.015]"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-black/55">
                  <span>Crowdpen — Creator publishing platform</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#111111]">
                    Case study <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* START WITH SOMETHING USEFUL */}
        <section className="border-t border-black/12 px-5 py-16 sm:px-8 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <p className="eyebrow">Start with something useful</p>
            <h2 className="section-display mt-4 max-w-2xl">
              You do not need to become a client to leave with more clarity.
            </h2>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <Link
                href="/founder-scorecard"
                className="group flex flex-col justify-between rounded-[3px] bg-[#141413] p-8 text-[#f7f5f0] transition-colors hover:bg-[#1c1c1a] sm:p-10"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-white/45">Free · Four minutes</p>
                  <h3 className="font-serif mt-4 text-3xl text-[#f7f5f0]">Founder Bottleneck Scorecard</h3>
                  <p className="mt-3 text-sm leading-6 text-white/65">
                    Find the operating constraint keeping important decisions on your desk and get three moves for the next seven days.
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white">
                  Take the scorecard <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              <Link
                href="/master-the-system"
                className="group flex flex-col justify-between rounded-[3px] border border-black/15 bg-white p-8 transition-colors hover:border-black/40 sm:p-10"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-black/45">Free · Every Thursday</p>
                  <h3 className="font-serif mt-4 text-3xl text-[#111111]">Master the System</h3>
                  <p className="mt-3 text-sm leading-6 text-black/62">
                    One precise idea each week for building a company that can think, sell, and move without waiting for you.
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#111111]">
                  Read about the letter <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* CLOSING INVITATION & NEWSLETTER */}
        <section className="border-t border-black/12 bg-[#ece8df]/55 px-5 py-16 sm:px-8 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="eyebrow">Next step</p>
              <h2 className="closing-display mt-4">
                Bring me the decision that keeps following you home.
              </h2>
              <p className="mt-4 text-base leading-7 text-black/65">
                You don&rsquo;t need a perfect brief. Tell me what is changing and what feels stuck. You leave with the next move named.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-[3px] bg-[#111111] px-6 py-3.5 text-sm font-medium text-[#f7f5f0] transition-colors hover:bg-black/80"
                >
                  Start the conversation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/founder-scorecard"
                  className="border-b border-black/30 pb-0.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]"
                >
                  Or take the four-minute Scorecard first
                </Link>
              </div>
            </div>

            <div className="mt-16 grid gap-8 border-t border-black/15 pt-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <h2 className="font-serif text-3xl text-[#111111]">One idea every Thursday.</h2>
                <p className="mt-2 text-sm leading-6 text-black/60">
                  Master the System: one precise idea each week for building a company that can think, sell and move without waiting for you.
                </p>
              </div>
              <div className="lg:col-span-7">
                <NewsletterInline />
                <p className="mt-2.5 text-xs text-black/45">Free. One email a week. Unsubscribe any time.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
