import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import { display, body } from '@/app/homeTheme';

const title = 'Faith & Leadership · Edison Ade';
const description =
  'Apologetics and Christian leadership: faith that thinks, leadership that multiplies.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    'Christian apologetics',
    'Christian leadership',
    'faith and work',
    'Jethro Principle',
    'Edison Ade',
  ],
  alternates: { canonical: '/faith' },
  openGraph: { title, description, url: '/faith', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

const speakingEmail =
  'mailto:ask@buzzedison.com?subject=Speaking%20invitation';

const tracks = [
  {
    number: '01',
    label: 'Apologetics',
    titleLight: 'Faith that',
    titleBold: 'thinks',
    body: 'For skeptics, seekers and believers who want reasons, not slogans. Is there evidence for God? Can a scientist believe? Why does God allow suffering? Did the resurrection happen? I take the questions seriously and answer them with respect.',
    href: '/insights?tag=apologetics',
    cta: 'Read apologetics',
  },
  {
    number: '02',
    label: 'Christian leadership',
    titleLight: 'Leadership that',
    titleBold: 'multiplies',
    body: 'For pastors, founders and professionals who lead people. Stewardship, calling, delegation, integrity under pressure, and building teams that outlast you, starting with the Jethro Principle.',
    href: '#jethro-principle',
    cta: 'Start with the Jethro Principle',
  },
];

const startHere = [
  {
    title: 'The Jethro Principle',
    note: 'Moses and the first founder bottleneck',
    href: '#jethro-principle',
  },
  {
    title: 'Where Did Christian Doctrine Come From?',
    note: 'A clear-eyed look at how the church found its beliefs',
    href: '/insights/where-did-christian-doctrine-come-from-a-clear-eyed-look-at-how-the-church-found-its-beliefs',
  },
  {
    title: '9th Century Archaeology and the Bible',
    note: 'What the stones say about the biblical record',
    href: '/insights/9th-century-archaeology-and-the-bible-the-stones-do-not-lie',
  },
];

export default function FaithPage() {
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
                  03 / Faith &amp; Leadership
                </span>
                <span className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-[#A16207] sm:inline">
                  Apologetics · Calling
                </span>
              </div>

              <div className="relative my-10 lg:my-0 lg:-mr-24 lg:bg-white lg:py-10 lg:pr-12">
                <h1 className="font-body text-[clamp(2.7rem,5vw,4.6rem)] leading-[1.03] tracking-[-0.035em] text-[#1C1917]">
                  <span className="block font-light">Faith that thinks.</span>
                  <span className="block font-light">Leadership that</span>
                  <span className="block font-semibold">multiplies.</span>
                </h1>
                <p className="mt-7 max-w-lg text-sm leading-7 text-[#57534E] sm:text-base">
                  Honest answers to hard questions about God, and practical
                  wisdom for leaders who believe their work is a calling.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <a
                    href={speakingEmail}
                    className="group inline-flex min-h-[48px] items-center gap-3 bg-[#141413] px-7 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#A16207]"
                  >
                    Invite Edison to speak
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                  <a
                    href="#jethro-principle"
                    className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] underline decoration-[#A16207] decoration-2 underline-offset-[6px] transition-colors hover:text-[#A16207]"
                  >
                    The Jethro Principle
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#1C1917]/10 pt-5 text-[11px] text-[#78716C]">
                <span className="uppercase tracking-[0.18em]">
                  Founder strategist · Operator · Christian thinker
                </span>
              </div>
            </div>

            <div className="relative z-10 min-h-[420px] overflow-hidden bg-[#141413] lg:min-h-0">
              <Image
                src="/image/archive/jethro-advising-moses.jpg"
                alt="Jethro advising Moses"
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover object-[50%_25%] grayscale contrast-[1.08] brightness-[0.88]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/80 via-transparent to-black/15"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
                  Exodus 18
                </p>
                <p className="mt-1 text-xs text-white/80">
                  The founder bottleneck is 3,000 years old.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHY THIS IS HERE */}
        <section className="border-b border-[#1C1917]/15 bg-[#FAFAF9] px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                Why This Is Here
              </p>
            </div>
            <div className="max-w-2xl space-y-5 text-base leading-8 text-[#57534E] lg:col-span-8">
              <p>
                Most of my week is spent with founders, systems and strategy.
                But the reason I do this work is older than any business
                framework. I believe people are made to create, to lead and to
                serve, and that faith in Christ can stand up to the toughest
                questions a thinking person can ask.
              </p>
              <p className="font-semibold text-[#1C1917]">
                This is where I write and teach about both.
              </p>
            </div>
          </div>
        </section>

        {/* TWO TRACKS */}
        <section className="bg-white px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="border-b border-[#1C1917]/15 pb-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                Two Tracks · 02
              </p>
              <h2 className="font-body mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                What I write and <span className="font-semibold">teach.</span>
              </h2>
            </div>

            <div className="mt-10 grid gap-px border border-[#1C1917]/15 bg-[#1C1917]/15 lg:grid-cols-2">
              {tracks.map((track, index) => {
                const dark = index === 0;
                return (
                  <Link
                    key={track.label}
                    href={track.href}
                    className={`group flex min-h-[380px] flex-col justify-between p-8 transition-colors duration-200 sm:p-12 ${
                      dark
                        ? 'bg-[#141413] text-white hover:bg-[#1B1A18]'
                        : 'bg-white text-[#1C1917] hover:bg-[#FAFAF9]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-semibold tabular-nums tracking-[0.2em] ${
                            dark ? 'text-[#E0B04A]' : 'text-[#78716C]'
                          }`}
                        >
                          {track.number} / 02
                        </span>
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
                            dark ? 'text-white/60' : 'text-[#78716C]'
                          }`}
                        >
                          {track.label}
                        </span>
                      </div>
                      <h3 className="font-body mt-8 text-3xl font-light tracking-[-0.03em] sm:text-4xl">
                        {track.titleLight}{' '}
                        <span className="font-semibold">{track.titleBold}</span>
                      </h3>
                      <p
                        className={`mt-5 max-w-xl text-sm leading-7 sm:text-base ${
                          dark ? 'text-white/70' : 'text-[#57534E]'
                        }`}
                      >
                        {track.body}
                      </p>
                    </div>
                    <span
                      className={`mt-10 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] ${
                        dark
                          ? 'text-white group-hover:text-[#E0B04A]'
                          : 'text-[#1C1917] group-hover:text-[#A16207]'
                      }`}
                    >
                      {track.cta}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* THE JETHRO PRINCIPLE */}
        <section
          id="jethro-principle"
          className="scroll-mt-20 bg-[#141413] px-5 py-24 text-white sm:px-8 lg:py-32"
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
                The Jethro Principle
              </p>
              <h2 className="font-body mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.06] tracking-[-0.03em] text-white">
                The founder bottleneck is{' '}
                <span className="font-semibold">3,000 years old.</span>
              </h2>
            </div>
            <div className="space-y-6 border-t border-white/15 pt-8 text-base leading-8 text-white/75 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
              <p>
                In Exodus 18, Moses sat from morning to evening settling every
                dispute himself. His father-in-law, Jethro, told him plainly:
                what you are doing is not good. You will wear yourself out, and
                the people with you. Raise capable leaders and share the load.
              </p>
              <p>
                I call it the Jethro Principle, and it sits under all my work.
                Leaders are not meant to be the answer to every question. They
                are meant to multiply.
              </p>
              <p className="border-l-2 border-[#E0B04A] pl-5 font-semibold text-white">
                A founder should remain important without remaining the
                bottleneck.
              </p>
            </div>
          </div>
        </section>

        {/* READING LIST */}
        <section className="bg-white px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                Reading List
              </p>
              <h2 className="font-body mt-4 text-[clamp(2rem,3.4vw,2.9rem)] font-light leading-[1.06] tracking-[-0.03em] text-[#1C1917]">
                Start <span className="font-semibold">here</span>
              </h2>
            </div>
            <div className="mt-10 border-t border-[#1C1917]/15 lg:col-span-8 lg:mt-0">
              {startHere.map((item, index) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group grid gap-3 border-b border-[#1C1917]/15 py-7 transition-colors hover:bg-[#FAFAF9] sm:grid-cols-[3rem_1fr_auto] sm:items-center sm:gap-8 sm:px-3"
                >
                  <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#A16207]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-body text-lg font-semibold tracking-[-0.02em] text-[#1C1917] transition-colors group-hover:text-[#A16207] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#57534E]">{item.note}</p>
                  </div>
                  <span className="hidden h-9 w-9 items-center justify-center border border-[#1C1917]/15 text-[#1C1917] transition-colors group-hover:border-[#141413] group-hover:bg-[#141413] group-hover:text-white sm:flex">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SPEAKING INVITATION */}
        <section className="bg-[#141413] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
                Speaking
              </p>
              <h2 className="font-body mt-4 text-[clamp(2.25rem,4.5vw,4rem)] font-light leading-[1.04] tracking-[-0.03em]">
                Invite <span className="font-semibold">me</span>
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/75">
                I speak to churches, campus fellowships, leadership retreats and
                business audiences on faith, calling and leadership.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-6">
              <a
                href={speakingEmail}
                className="group inline-flex min-h-[48px] items-center gap-3 border border-white/25 bg-white px-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#141413] transition-colors duration-200 hover:border-[#E0B04A] hover:bg-[#E0B04A]"
              >
                Invite Edison to speak
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <Link
                href="/speaking"
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 underline decoration-[#E0B04A] decoration-2 underline-offset-[6px] transition-colors hover:text-white"
              >
                See all talks
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
