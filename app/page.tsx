import Image from 'next/image';
import Link from 'next/link';
import NewsletterInline from '@/app/components/NewsletterInline';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { display, body, btnPrimary, btnGold, textLink, kicker, kickerDark, h2 } from '@/app/homeTheme';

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

const doorBase =
  'group relative flex overflow-hidden rounded-3xl transition-all duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A16207]';
const doorArrow =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-200';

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
        {/* WHO */}
        <section className="px-5 pb-16 pt-28 sm:px-8 lg:pb-20 lg:pt-32">
          <div className="mx-auto grid max-w-7xl items-end gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <p className={kicker}>Founder strategist · Operator · Christian thinker</p>
              <h1 className="font-display mt-5 text-[clamp(4.5rem,13vw,12rem)] font-semibold leading-[0.82] tracking-[-0.035em]">
                Edison Ade
              </h1>
              <p className="mt-10 max-w-2xl text-xl leading-9 text-[#44403C]">
                Edison Ade helps founders and leaders stop being the bottleneck, so what they build can carry itself.
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="relative">
                <div aria-hidden className="absolute -right-3 -top-3 h-full w-full rounded-[28px] bg-[#A16207] sm:-right-4 sm:-top-4" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#E7E5E4]">
                  <Image
                    src="/image/edisonmain.jpg"
                    alt="Edison Ade"
                    fill
                    priority
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover object-[50%_12%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THE DOORS */}
        <section id="doors" className="px-5 pb-24 sm:px-8 lg:pb-32">
          <div className="mx-auto max-w-7xl">
            <h2 className={h2}>What brings you here?</h2>

            <div className="mt-10 grid gap-5 lg:grid-cols-3 lg:grid-rows-[repeat(2,minmax(260px,auto))]">
              {/* Door 1 — founders (largest) */}
              <Link href="/startups" className={`${doorBase} min-h-[460px] flex-col justify-end bg-[#161614] text-white lg:col-span-2 lg:row-span-2`}>
                <Image
                  src="/image/crowdpen-tee.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover object-[70%_20%] opacity-55 transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#161614] via-[#161614]/70 to-transparent" />
                <div className="relative p-8 sm:p-12">
                  <p className={kickerDark}>Startup services</p>
                  <h3 className="font-display mt-3 text-[clamp(2.75rem,5vw,4.5rem)] font-semibold leading-[0.95]">I&rsquo;m a founder</h3>
                  <p className="mt-5 max-w-xl text-lg leading-8 text-white/85">
                    I work with founders who have traction to build companies that can think, sell, and move without waiting on them.
                  </p>
                  <span className="mt-8 inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#CA8A04] px-7 text-sm font-semibold text-[#1C1917] transition-colors duration-200 group-hover:bg-[#EAB308]">
                    See how I work
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>

              {/* Door 2 — organisations */}
              <Link href="/organisations" className={`${doorBase} items-stretch bg-white ring-1 ring-[#E7E5E4] hover:shadow-[0_18px_40px_-22px_rgba(28,25,23,0.45)] hover:ring-[#A16207]/50`}>
                <div className="flex flex-1 flex-col justify-between p-8">
                  <div>
                    <h3 className="font-display text-4xl font-semibold leading-none">I lead an organisation</h3>
                    <p className="mt-4 text-base leading-7 text-[#44403C]">Fractional leadership, team training and product builds.</p>
                  </div>
                  <span className={`${doorArrow} mt-6 bg-[#F5F5F4] group-hover:bg-[#1C1917] group-hover:text-white`}><ArrowUpRight className="h-4 w-4" /></span>
                </div>
                <div className="relative hidden w-2/5 sm:block">
                  <Image src="/image/edisonnewb.jpg" alt="" fill sizes="20vw" className="object-cover object-[50%_15%] transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
              </Link>

              {/* Door 3 — faith */}
              <Link href="/faith" className={`${doorBase} items-stretch bg-[#A16207] text-white hover:bg-[#8A5306]`}>
                <div className="flex flex-1 flex-col justify-between p-8">
                  <div>
                    <h3 className="font-display text-4xl font-semibold leading-none">Faith and leadership</h3>
                    <p className="mt-4 text-base leading-7 text-white/90">Faith that thinks. Leadership that multiplies.</p>
                  </div>
                  <span className={`${doorArrow} mt-6 bg-white/15 group-hover:bg-white group-hover:text-[#1C1917]`}><ArrowUpRight className="h-4 w-4" /></span>
                </div>
                <div className="relative hidden w-2/5 sm:block">
                  <Image src="/image/archive/jethro-advising-moses.jpg" alt="" fill sizes="20vw" className="object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
              </Link>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-3">
              {/* Door 4 — speaking and podcast */}
              <Link href="/speaking" className={`${doorBase} min-h-[280px] items-stretch bg-white ring-1 ring-[#E7E5E4] hover:shadow-[0_18px_40px_-22px_rgba(28,25,23,0.45)] hover:ring-[#A16207]/50`}>
                <div className="flex flex-1 flex-col justify-between p-8">
                  <div>
                    <h3 className="font-display text-4xl font-semibold leading-none">Speaking and podcast</h3>
                    <p className="mt-4 text-base leading-7 text-[#44403C]">Planning a speaking, podcast, or live audio session?</p>
                  </div>
                  <span className={`${doorArrow} mt-6 bg-[#F5F5F4] group-hover:bg-[#1C1917] group-hover:text-white`}><ArrowUpRight className="h-4 w-4" /></span>
                </div>
                <div className="relative hidden w-2/5 sm:block">
                  <Image src="/image/edisonabout.jpg" alt="" fill sizes="20vw" className="object-cover object-[50%_10%] transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
              </Link>

              {/* Door 5 — the work */}
              <Link href="/portfolio" className={`${doorBase} min-h-[280px] flex-col items-stretch bg-[#F5F5F4] ring-1 ring-[#E7E5E4] hover:shadow-[0_18px_40px_-22px_rgba(28,25,23,0.45)] hover:ring-[#A16207]/50 sm:flex-row lg:col-span-2`}>
                <div className="flex flex-1 flex-col justify-between p-8">
                  <div>
                    <h3 className="font-display text-4xl font-semibold leading-none">See what I&rsquo;ve built</h3>
                    <p className="mt-4 text-base leading-7 text-[#44403C]">The work is the argument.</p>
                  </div>
                  <span className={`${doorArrow} mt-6 bg-white group-hover:bg-[#1C1917] group-hover:text-white`}><ArrowUpRight className="h-4 w-4" /></span>
                </div>
                <div className="relative m-4 hidden flex-[1.3] overflow-hidden rounded-2xl sm:block">
                  <Image src="/image/crowdpen-ui.jpg" alt="" fill sizes="40vw" className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* VENTURES */}
        <section className="bg-[#161614] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <h2 className={h2}>What I&rsquo;m building</h2>
            <ul className="mt-12">
              {ventures.map((v) => {
                const row = (
                  <div className="grid items-baseline gap-x-8 gap-y-2 border-t border-white/15 py-7 transition-colors duration-200 group-hover:border-[#E0B04A] lg:grid-cols-12">
                    <h3 className="font-display text-4xl font-semibold leading-none transition-colors duration-200 group-hover:text-[#E0B04A] lg:col-span-4">{v.title}</h3>
                    <p className={`${kickerDark} lg:col-span-2`}>{v.role}</p>
                    <p className="text-base leading-7 text-white/80 lg:col-span-5">{v.description}</p>
                    <span className="hidden justify-self-end lg:col-span-1 lg:block">
                      {v.link ? <ArrowUpRight className="h-5 w-5 text-white/60 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E0B04A]" /> : null}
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
            <Link href="/portfolio" className={`${btnGold} mt-10`}>
              See selected work
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </section>

        {/* LETTER + CONTACT */}
        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 rounded-3xl bg-white p-8 ring-1 ring-[#E7E5E4] sm:p-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <h2 className="font-display text-5xl font-semibold leading-none">One idea every Thursday.</h2>
                <p className="mt-4 text-base leading-7 text-[#44403C]">
                  Master the System: one precise idea each week for building a company that can think, sell and move without waiting for you.
                </p>
              </div>
              <div className="lg:col-span-7">
                <NewsletterInline />
                <p className="mt-3 text-sm text-[#44403C]">Free. One email a week. Unsubscribe any time.</p>
              </div>
            </div>

            <div className="mt-16 flex flex-wrap items-center justify-between gap-6">
              <p className="font-display text-4xl font-semibold leading-tight">Not sure which door is yours?</p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link href="/contact" className={btnPrimary}>
                  Start the conversation
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link href="/about" className={textLink}>About</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
