import { Clock } from 'lucide-react';
import type { Metadata } from 'next';
import ApplicationForm from './ApplicationForm';
import { display, body } from '@/app/homeTheme';

const title = 'Bring the Problem: Apply to Work With Edison Ade';
const description =
  'Share the business constraint, the decision you are facing, and what must change in the next 90 days. Qualified founders can book a focused fit call.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/contact' },
  openGraph: { title, description, url: '/contact', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

const validServices = [
  'accelerator-sprint',
  'mvp-builder',
  'strategy-partner',
  'not-sure',
];

export default function ContactPage({
  searchParams,
}: {
  searchParams?: { service?: string };
}) {
  const requestedService = searchParams?.service || 'not-sure';
  const defaultService = validServices.includes(requestedService)
    ? requestedService
    : 'not-sure';

  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-white font-body text-[#1C1917] antialiased selection:bg-[#141413] selection:text-white`}
    >
      <main>
        <section className="border-b border-[#1C1917]/15 bg-white px-5 pb-14 pt-28 sm:px-8 lg:pb-20 lg:pt-36">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                Direct Conversation · Start Here
              </p>
              <h1 className="font-body mt-5 text-[clamp(2.6rem,5vw,4.6rem)] font-light leading-[1.03] tracking-[-0.035em] text-[#1C1917]">
                Bring me the <span className="font-semibold">problem.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-lg text-sm leading-7 text-[#57534E] sm:text-base">
                You do not need a polished brief. Give me the honest context:
                what is working, what feels stuck, and which decision can no
                longer wait.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#FAFAF9] px-5 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
            <aside className="border-t border-[#1C1917]/15 pt-7 lg:sticky lg:top-24 lg:col-span-4 lg:h-fit">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78716C]">
                What Happens Next
              </p>
              <div className="mt-8 space-y-6 text-sm leading-6 text-[#57534E]">
                <div className="border-b border-[#1C1917]/10 pb-6">
                  <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#A16207]">
                    01
                  </span>
                  <p className="mt-2 font-semibold text-[#1C1917]">
                    Share the real situation.
                  </p>
                  <p className="mt-1">
                    The detail helps me understand the constraint before we
                    spend time on a call.
                  </p>
                </div>
                <div className="border-b border-[#1C1917]/10 pb-6">
                  <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#A16207]">
                    02
                  </span>
                  <p className="mt-2 font-semibold text-[#1C1917]">
                    The form recommends a next step.
                  </p>
                  <p className="mt-1">
                    Strong-fit applications can book immediately. Earlier-stage
                    founders receive a useful diagnostic.
                  </p>
                </div>
                <div className="pb-2">
                  <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#A16207]">
                    03
                  </span>
                  <p className="mt-2 font-semibold text-[#1C1917]">
                    Test the fit.
                  </p>
                  <p className="mt-1">
                    The call is for deciding whether we should work together—not
                    for performing a sales ritual.
                  </p>
                </div>
                <div className="border border-[#1C1917]/15 bg-white p-4">
                  <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1C1917]">
                    <Clock className="h-4 w-4 text-[#A16207]" />
                    Fit call · 30 minutes · Google Meet
                  </p>
                </div>
              </div>
            </aside>
            <div className="lg:col-span-8">
              <ApplicationForm defaultService={defaultService} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
