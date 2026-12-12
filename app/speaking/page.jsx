import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { display, body } from '@/app/homeTheme';

const title = 'Speaking · Edison Ade';
const description =
  'Talks on the founder bottleneck, the Jethro Principle, and faith that holds up under scrutiny.';

export const metadata = {
  title: { absolute: title },
  description,
  keywords: [
    'Edison Ade speaker',
    'founder bottleneck talk',
    'Christian leadership speaker',
    'apologetics speaker',
    'startup keynote speaker',
  ],
  alternates: { canonical: '/speaking' },
  openGraph: { title, description, url: '/speaking', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

const bookingEmail =
  'mailto:ask@buzzedison.com?subject=Speaking%20invitation';

const talks = [
  [
    'The Founder Bottleneck',
    'Founder events, accelerators',
    'Why your company still waits on you, and the system that frees it',
  ],
  [
    'The Jethro Principle',
    'Leadership retreats, churches',
    'Leaders are called to multiply, not to carry everything alone',
  ],
  [
    'Clarity Before Scale',
    'Startup and SME audiences',
    'How to pick the one priority that matters for the next 90 days',
  ],
  [
    'Faith That Thinks',
    'Campuses, churches, Q&A nights',
    'Honest answers to the hardest questions about God',
  ],
  [
    'Calling and Work',
    'Christian professionals',
    'Why business can be ministry, and what that demands of you',
  ],
];

const partners = ['UNFPA', 'YALDA', 'AIESEC', 'Enactus', 'GhanaTechLab', 'USIU'];

export default function SpeakingPage() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-white font-body text-[#1C1917] antialiased selection:bg-[#141413] selection:text-white`}
    >
      <main>
        {/* HERO — Swiss-Editorial Split */}
        <section className="relative w-full border-b border-[#1C1917]/15 pt-14 lg:pt-16">
          <div className="grid min-h-[580px] w-full lg:min-h-[calc(100svh-4rem)] lg:max-h-[800px] lg:grid-cols-[54%_46%]">
            <div className="relative z-20 flex flex-col justify-between bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
              <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                  04 / Speaking &amp; Podcast
                </span>
                <span className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-[#A16207] sm:inline">
                  Keynotes · Retreats · Q&amp;A
                </span>
              </div>

              <div className="relative my-10 lg:my-0 lg:-mr-24 lg:bg-white lg:py-10 lg:pr-12">
                <h1 className="font-body text-[clamp(2.55rem,4.7vw,4.3rem)] leading-[1.04] tracking-[-0.035em] text-[#1C1917]">
                  <span className="block font-light">Talks for leaders</span>
                  <span className="block font-light">tired of being the</span>
                  <span className="block font-semibold">
                    answer to everything.
                  </span>
                </h1>
                <p className="mt-7 max-w-lg text-sm leading-7 text-[#57534E] sm:text-base">
                  Edison speaks to founders, executives, churches and campuses
                  on building organisations that don&rsquo;t depend on one
                  person, and on faith that holds up under scrutiny.
                </p>
                <div className="mt-9">
                  <a
                    href={bookingEmail}
                    className="group inline-flex min-h-[48px] items-center gap-3 bg-[#141413] px-7 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#A16207]"
                  >
                    Book Edison
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

              <div className="border-t border-[#1C1917]/10 pt-5 text-[11px] uppercase tracking-[0.18em] text-[#78716C]">
                Founder strategist · Operator · Christian thinker
              </div>
            </div>

            <div className="relative z-10 min-h-[440px] overflow-hidden bg-[#141413] lg:min-h-0">
              <Image
                src="/image/edisonabout.jpg"
                alt="Edison Ade speaking"
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover object-[50%_12%] grayscale contrast-[1.08] brightness-[0.94]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/75 via-transparent to-black/15"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
                  Keynotes &amp; Live Sessions
                </p>
                <p className="mt-1 text-xs text-white/85">
                  7,400+ founders &amp; leaders trained across 15 countries
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SIGNATURE TALKS */}
        <section className="bg-white px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="border-b border-[#1C1917]/15 pb-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                Keynotes &amp; Sessions · 05
              </p>
              <h2 className="font-body mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                Signature <span className="font-semibold">talks</span>
              </h2>
            </div>

            <div className="mt-8 border-t border-[#1C1917]/15">
              <div className="hidden gap-8 border-b border-[#1C1917]/15 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#78716C] md:grid md:grid-cols-[3rem_1.1fr_1fr_1.4fr]">
                <span />
                <span>Talk</span>
                <span>Best for</span>
                <span>The takeaway</span>
              </div>
              {talks.map(([talk, bestFor, takeaway], index) => (
                <article
                  key={talk}
                  className="grid gap-2 border-b border-[#1C1917]/15 py-7 transition-colors hover:bg-[#FAFAF9] md:grid-cols-[3rem_1.1fr_1fr_1.4fr] md:items-baseline md:gap-8 md:px-2 lg:py-8"
                >
                  <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#A16207]">
                    0{index + 1}
                  </span>
                  <h3 className="font-body text-lg font-semibold tracking-[-0.02em] text-[#1C1917] sm:text-xl">
                    {talk}
                  </h3>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#78716C]">
                    {bestFor}
                  </p>
                  <p className="text-sm leading-7 text-[#57534E]">{takeaway}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SPEAKER BIO & PARTNERS */}
        <section className="bg-[#141413] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
                Introduction
              </p>
              <h2 className="font-body mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.06] tracking-[-0.03em] text-white">
                Speaker <span className="font-semibold">bio</span>
              </h2>
              <p className="mt-7 max-w-xl text-base leading-8 text-white/75">
                Edison Ade is a founder, operator and strategy partner who helps
                growing companies outgrow founder-dependent growth. He has built
                7 companies, trained more than 7,400 founders across 15
                countries. He also writes and speaks on Christian leadership and
                apologetics, making the case for faith to thinking
                professionals.
              </p>
              <a
                href={bookingEmail}
                className="group mt-9 inline-flex min-h-[48px] items-center gap-3 border border-white/25 bg-white px-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#141413] transition-colors duration-200 hover:border-[#E0B04A] hover:bg-[#E0B04A]"
              >
                Book Edison
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

            <div className="border-t border-white/15 pt-8 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/55">
                Selected Organisations
              </p>
              <div className="mt-8 grid grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
                {partners.map((partner) => (
                  <div
                    key={partner}
                    className="flex min-h-[104px] items-center justify-center bg-[#141413] px-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-white/80 transition-colors hover:bg-[#1D1C19] hover:text-[#E0B04A]"
                  >
                    {partner}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
