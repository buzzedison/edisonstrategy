import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { groq } from 'next-sanity';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';
import type { Metadata } from 'next';
import { display, body } from '@/app/homeTheme';

const title = 'Work · Edison Ade';
const description =
  'Companies, products and systems built around live business problems.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    'Edison Ade portfolio',
    'startup growth',
    'product strategy work',
    'venture building',
  ],
  alternates: { canonical: '/portfolio' },
  openGraph: { title, description, url: '/portfolio', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

interface PortfolioItem {
  _id: string;
  title: string;
  slug?: { current?: string };
  client?: string;
  excerpt?: string;
  mainImage?: any;
  categories?: Array<{ _id: string; title: string }>;
  projectDate?: string;
  featured?: boolean;
}

async function getProjects(): Promise<PortfolioItem[]> {
  try {
    return await client.fetch(groq`*[_type == "portfolio"] | order(featured desc, projectDate desc) {
      _id, title, slug, client, excerpt, mainImage,
      "categories": categories[]->{ _id, title }, projectDate, featured
    }`);
  } catch (error) {
    console.error('Unable to load portfolio projects:', error);
    return [];
  }
}

export default async function PortfolioPage() {
  const projects = await getProjects();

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
                05 / Selected Work
              </p>
              <h1 className="font-body mt-5 text-[clamp(2.75rem,5.2vw,4.75rem)] font-light leading-[1.02] tracking-[-0.035em] text-[#1C1917]">
                The work is the <span className="font-semibold">argument.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-md text-sm leading-7 text-[#57534E] sm:text-base">
                Companies, products, and systems I have helped shape. Each began
                with a live business problem—not a brief written to make the
                work look tidy.
              </p>
            </div>
          </div>
        </section>

        {/* ARCHIVE GRID */}
        <section className="bg-[#FAFAF9] px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            {projects.length === 0 ? (
              <div className="border border-[#1C1917]/15 bg-white p-10 sm:p-14">
                <p className="max-w-2xl text-xl font-light leading-9 tracking-[-0.02em] text-[#44403C]">
                  The case-study archive is being edited. In the meantime, ask
                  about CrowdPen, Bloop Global, Enterprise Village, FundDesk, or
                  TaskWit.
                </p>
                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] underline decoration-[#A16207] decoration-2 underline-offset-[6px] hover:text-[#A16207]"
                >
                  Ask about the work <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="grid gap-px border border-[#1C1917]/15 bg-[#1C1917]/15 md:grid-cols-2">
                {projects.map((project, index) => {
                  const href = project.slug?.current
                    ? `/portfolio/${project.slug.current}`
                    : '/contact';
                  const year = project.projectDate
                    ? new Date(project.projectDate).getFullYear()
                    : null;
                  const num = String(index + 1).padStart(2, '0');

                  return (
                    <Link
                      key={project._id}
                      href={href}
                      className="group flex flex-col bg-white transition-colors duration-200 hover:bg-[#F7F6F3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden border-b border-[#1C1917]/10 bg-[#141413]">
                        {project.mainImage && (
                          <Image
                            src={urlFor(project.mainImage).url()}
                            alt={project.title}
                            fill
                            sizes="(min-width: 768px) 48vw, 100vw"
                            className="object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                          />
                        )}
                        {project.featured && (
                          <span className="absolute left-5 top-5 border border-white/25 bg-[#141413]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E0B04A]">
                            Featured
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#78716C]">
                            <span className="tabular-nums text-[#A16207]">
                              {num}
                            </span>
                            <div className="flex flex-wrap gap-x-3 gap-y-1">
                              {year && <span>{year}</span>}
                              {project.client && <span>{project.client}</span>}
                              {project.categories?.slice(0, 2).map((category) => (
                                <span key={category._id}>{category.title}</span>
                              ))}
                            </div>
                          </div>
                          <h2 className="font-body mt-4 text-2xl font-semibold tracking-[-0.025em] text-[#1C1917] transition-colors group-hover:text-[#A16207] sm:text-3xl">
                            {project.title}
                          </h2>
                          {project.excerpt && (
                            <p className="mt-3 max-w-xl text-sm leading-7 text-[#57534E]">
                              {project.excerpt}
                            </p>
                          )}
                        </div>
                        <div className="mt-7 flex items-center justify-between border-t border-[#1C1917]/10 pt-5">
                          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917] group-hover:text-[#A16207]">
                            View case study
                          </span>
                          <span className="flex h-9 w-9 items-center justify-center border border-[#1C1917]/20 text-[#1C1917] transition-colors group-hover:border-[#141413] group-hover:bg-[#141413] group-hover:text-white">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="bg-[#141413] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E0B04A]">
                Start A Build
              </p>
              <h2 className="font-body mt-4 max-w-3xl text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.06] tracking-[-0.03em]">
                Have a problem worth{' '}
                <span className="font-semibold">building around?</span>
              </h2>
            </div>
            <Link
              href="/contact"
              className="group inline-flex min-h-[48px] w-fit shrink-0 items-center gap-3 border border-white/25 bg-white px-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#141413] transition-colors duration-200 hover:border-[#E0B04A] hover:bg-[#E0B04A]"
            >
              Let&apos;s examine it
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
