import Image from 'next/image';
import Link from 'next/link';
import NewsletterInline from '@/app/components/NewsletterInline';
import BottleneckGraphic from '@/app/components/graphics/BottleneckGraphic';
import JethroTree from '@/app/components/graphics/JethroTree';
import MethodRail from '@/app/components/graphics/MethodRail';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getLandingPageContent } from '@/lib/landingPage';
import { display, body, btnPrimary, btnGold, textLink, kicker, kickerDark, h2 } from '@/app/homeTheme';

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

export const metadata = {
  title: 'Startup Services',
  alternates: { canonical: '/startups' },
};

export default async function StartupsPage() {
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
    <div className={`${display.variable} ${body.variable} min-h-screen bg-[#FAFAF9] font-body text-[#1C1917] antialiased selection:bg-[#A16207] selection:text-white`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main>
        {/* CHAPTER 1 — HERO */}
        <section className="px-5 pb-16 pt-28 sm:px-8 lg:pb-24 lg:pt-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <p className={kicker}>Founder Strategist &amp; Operator</p>
                <h1 className="font-display mt-6 text-[clamp(3.1rem,7vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.025em]">
                  Your business has outgrown guesswork.
                </h1>
                <p className="mt-8 max-w-xl text-lg leading-8 text-[#44403C]">
                  I work with founders who have traction to build companies that can think, sell, and move without waiting on them.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <Link href="/founder-scorecard" className={btnPrimary}>
                    Find your bottleneck (4 min)
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <Link href="/services" className={textLink}>
                    See how I work
                  </Link>
                </div>

                <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6">
                  {stats.map((stat) => (
                    <div key={stat.label} className="border-l-2 border-[#A16207] pl-4">
                      <dt className="font-display text-4xl font-semibold tabular-nums leading-none sm:text-5xl">{stat.value}</dt>
                      <dd className="mt-2 text-sm text-[#44403C]">{stat.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <figure className="lg:col-span-5">
                <div className="relative">
                  <div aria-hidden className="absolute -right-4 -top-4 h-full w-full rounded-[28px] bg-[#A16207] sm:-right-5 sm:-top-5" />
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-[#E7E5E4]">
                    <Image
                      src={portraitSrc}
                      alt="Edison Ade, founder, operator and strategy partner"
                      fill
                      priority
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover object-[55%_18%]"
                    />
                  </div>
                </div>
                <figcaption className="mt-6 flex items-center justify-between text-sm">
                  <span className="font-semibold">Edison Ade</span>
                  <span className="text-[#44403C]">The Carry System</span>
                </figcaption>
              </figure>
            </div>

            {/* WHERE TO BEGIN */}
            <div className="mt-20 lg:mt-28">
              <div className="mb-6 flex items-baseline justify-between">
                <p className={kicker}>Where to begin</p>
                <span className="hidden text-sm text-[#44403C] sm:inline">Four starting points</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {goals.map((goal) => (
                  <Link
                    key={goal.title}
                    href={goal.href}
                    className="group flex min-h-[176px] flex-col justify-between rounded-2xl bg-white p-6 ring-1 ring-[#E7E5E4] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-22px_rgba(28,25,23,0.45)] hover:ring-[#A16207]/50"
                  >
                    <div>
                      <span className="font-display text-2xl font-semibold text-[#A16207]">{goal.number}</span>
                      <h2 className="mt-3 text-lg font-semibold leading-snug">{goal.title}</h2>
                    </div>
                    <div className="mt-6 flex items-center justify-between gap-3 text-sm text-[#44403C]">
                      <span>{goal.meta}</span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F5F4] transition-colors duration-200 group-hover:bg-[#1C1917] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 2 — THE PROBLEM */}
        <section className="bg-[#161614] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className={kickerDark}>When momentum becomes complicated</p>
              <h2 className={`${h2} mt-6`}>Your business is growing. Your way of running it is not.</h2>
              <div className="mt-8 space-y-5 text-lg leading-8 text-white/80">
                <p>You have customers, a team and more opportunities than you can chase. You also have a queue of decisions waiting on you.</p>
                <p>The team is busy, but progress feels uneven.</p>
                <p className="font-display text-2xl font-semibold italic leading-snug text-[#E0B04A]">The problem is rarely effort. It is the system underneath the effort.</p>
              </div>
              <Link href="/founder-scorecard" className={`${btnGold} mt-10`}>
                Find the real constraint in four minutes
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
            <BottleneckGraphic />
          </div>
        </section>

        {/* CHAPTER 3 — WHO THIS IS FOR */}
        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <p className={kicker}>Who this is for</p>
              <h2 className={`${h2} mt-6`}>For founders who have traction, but need a better way to carry it.</h2>
              <p className="mt-6 text-base leading-7 text-[#44403C]">
                If you are still searching for an idea, I may not be the right partner yet. If you have momentum and the old way of operating is starting to break, we should talk.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {audiences.map((item) => (
                <article key={item.title} className="flex gap-6 rounded-2xl bg-white p-7 ring-1 ring-[#E7E5E4] sm:p-9">
                  <span className="font-display text-4xl font-semibold leading-none text-[#A16207]">{item.number}</span>
                  <div>
                    <h3 className="font-display text-3xl font-semibold leading-tight">{item.title}</h3>
                    <p className="mt-2 text-base leading-7 text-[#44403C]">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 4 — ENGAGEMENTS */}
        <section className="bg-[#F5F5F4] px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-20">
              <div className="lg:col-span-6">
                <p className={kicker}>Engagements</p>
                <h2 className={`${h2} mt-6`}>Start by finding the constraint.</h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-base leading-7 text-[#44403C]">
                  Most founders begin with the Accelerator Sprint. The diagnosis determines whether the next move is a product build, an operating partnership, or execution by your own team.
                </p>
                <Link href="/services" className={`${textLink} mt-3`}>
                  Compare full scope and fit
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {offers.map((offer, i) => (
                <Link
                  key={offer.name}
                  href={offer.href}
                  className={`group flex flex-col rounded-3xl p-8 transition-all duration-200 hover:-translate-y-1 sm:p-10 ${
                    i === 0
                      ? 'bg-[#1C1917] text-white hover:shadow-[0_24px_50px_-24px_rgba(28,25,23,0.7)] lg:row-span-1'
                      : 'bg-white ring-1 ring-[#E7E5E4] hover:shadow-[0_18px_40px_-22px_rgba(28,25,23,0.45)] hover:ring-[#A16207]/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className={`font-display text-3xl font-semibold ${i === 0 ? 'text-[#E0B04A]' : 'text-[#A16207]'}`}>{offer.number}</span>
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 ${
                        i === 0 ? 'bg-white/10 group-hover:bg-[#CA8A04] group-hover:text-[#1C1917]' : 'bg-[#F5F5F4] group-hover:bg-[#1C1917] group-hover:text-white'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className={`mt-8 text-sm font-semibold ${i === 0 ? 'text-[#E0B04A]' : 'text-[#A16207]'}`}>{offer.timing}</p>
                  <h3 className="font-display mt-2 text-4xl font-semibold leading-tight">{offer.name}</h3>
                  <p className={`mt-5 text-base font-medium leading-7 ${i === 0 ? 'text-white' : ''}`}>{offer.forWhom}</p>
                  <p className={`mt-3 text-base leading-7 ${i === 0 ? 'text-white/75' : 'text-[#44403C]'}`}>{offer.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 5 — THE CARRY SYSTEM */}
        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className={kicker}>The method</p>
              <h2 className={`${h2} mt-6`}>The Carry System</h2>
              <p className="mt-6 text-lg leading-8 text-[#44403C]">
                A company you can step away from for a week is not an accident. It is built. This is how.
              </p>
            </div>
            <MethodRail steps={method.length} />
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {method.map((step) => (
                <article key={step.title} className="rounded-2xl bg-white p-7 ring-1 ring-[#E7E5E4]">
                  <p className="font-display text-5xl font-semibold leading-none text-[#A16207]">{step.number}</p>
                  <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-base leading-7 text-[#44403C]">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 6 — THE JETHRO PRINCIPLE */}
        <section className="bg-[#161614] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className={kickerDark}>What I believe</p>
              <h2 className={`${h2} mt-6`}>The founder bottleneck is 3,000 years old.</h2>
              <div className="mt-8 space-y-5 text-lg leading-8 text-white/80">
                <p>In Exodus 18, Moses sat from morning to evening settling every dispute himself. His father-in-law, Jethro, told him plainly: what you are doing is not good. Raise capable leaders and share the load.</p>
                <p>I call it the Jethro Principle, and it sits under all my work. Leaders are not meant to be the answer to every question. They are meant to multiply.</p>
              </div>
              <blockquote className="font-display mt-10 border-l-4 border-[#CA8A04] pl-6 text-3xl font-medium italic leading-snug text-white">
                A founder should remain important without remaining the bottleneck.
              </blockquote>
              <Link href="/faith#jethro-principle" className={`${btnGold} mt-10`}>
                Read the Jethro Principle
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="flex justify-center"><JethroTree /></div>
          </div>
        </section>

        {/* CHAPTER 7 — SELECTED WORK */}
        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className={kicker}>Built in the real world</p>
              <h2 className={`${h2} mt-6`}>The work is the argument.</h2>
              <p className="mt-6 text-lg leading-8 text-[#44403C]">
                Crowdpen is a platform where writers publish, grow a readership and take part in paid challenges. I took it from idea to a working product with real users.
              </p>

              <div className="mt-10 rounded-2xl bg-[#F5F5F4] p-7">
                <p className="font-display text-7xl font-semibold leading-none tracking-[-0.02em] text-[#A16207]">1,500</p>
                <p className="mt-3 text-base font-medium">Beta users from a standing start</p>
              </div>

              <Link href="/portfolio" className={`${btnPrimary} mt-10`}>
                See selected work
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <Link href="/portfolio" aria-label="See the Crowdpen case study" className="group block rounded-[28px] bg-[#1C1917] p-4 sm:p-6">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-white">
                  <Image
                    src="/image/crowdpen-ui.jpg"
                    alt="The Crowdpen reading feed, with stories by Edison and other writers"
                    fill
                    sizes="(min-width: 1024px) 52vw, 100vw"
                    className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 flex items-center justify-between px-1 pb-1 text-sm text-white/75">
                  <span>Crowdpen — Creator publishing platform</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#E0B04A]">
                    Case study <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* CHAPTER 8 — START WITH SOMETHING USEFUL */}
        <section className="bg-[#F5F5F4] px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <p className={kicker}>Start with something useful</p>
            <h2 className={`${h2} mt-6 max-w-3xl`}>You do not need to become a client to leave with more clarity.</h2>

            <div className="mt-14 grid gap-5 lg:grid-cols-2">
              <Link
                href="/founder-scorecard"
                className="group flex flex-col justify-between rounded-3xl bg-[#A16207] p-9 text-white transition-all duration-200 hover:-translate-y-1 hover:bg-[#8A5306] sm:p-12"
              >
                <div>
                  <p className="text-sm font-semibold text-white/85">Free · Four minutes</p>
                  <h3 className="font-display mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Founder Bottleneck Scorecard</h3>
                  <p className="mt-4 max-w-md text-base leading-7 text-white/90">
                    Find the operating constraint keeping important decisions on your desk and get three moves for the next seven days.
                  </p>
                </div>
                <span className="mt-10 inline-flex items-center gap-2 text-base font-semibold">
                  Take the scorecard <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>

              <Link
                href="/master-the-system"
                className="group flex flex-col justify-between rounded-3xl bg-white p-9 ring-1 ring-[#E7E5E4] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-22px_rgba(28,25,23,0.45)] sm:p-12"
              >
                <div>
                  <p className="text-sm font-semibold text-[#A16207]">Free · Every Thursday</p>
                  <h3 className="font-display mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Master the System</h3>
                  <p className="mt-4 max-w-md text-base leading-7 text-[#44403C]">
                    One precise idea each week for building a company that can think, sell, and move without waiting for you.
                  </p>
                </div>
                <span className="mt-10 inline-flex items-center gap-2 text-base font-semibold">
                  Read about the letter <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* CHAPTER 9 — CLOSING INVITATION & NEWSLETTER */}
        <section className="bg-[#161614] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-4xl">
              <p className={kickerDark}>Next step</p>
              <h2 className="font-display mt-6 text-[clamp(2.6rem,5.5vw,5rem)] font-semibold leading-[1] tracking-[-0.02em]">
                Bring me the decision that keeps following you home.
              </h2>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-white/80">
                You don&rsquo;t need a perfect brief. Tell me what is changing and what feels stuck. You leave with the next move named.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link href="/contact" className={btnGold}>
                  Start the conversation
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link href="/founder-scorecard" className={`${textLink} text-white decoration-[#E0B04A]/60 hover:decoration-[#E0B04A]`}>
                  Or take the four-minute Scorecard first
                </Link>
              </div>
            </div>

            <div className="mt-20 grid gap-8 rounded-3xl bg-white p-8 text-[#1C1917] sm:p-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <h2 className="font-display text-4xl font-semibold">One idea every Thursday.</h2>
                <p className="mt-3 text-base leading-7 text-[#44403C]">
                  Master the System: one precise idea each week for building a company that can think, sell and move without waiting for you.
                </p>
              </div>
              <div className="lg:col-span-7">
                <NewsletterInline />
                <p className="mt-3 text-sm text-[#44403C]">Free. One email a week. Unsubscribe any time.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
