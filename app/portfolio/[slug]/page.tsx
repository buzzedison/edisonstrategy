import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { groq } from 'next-sanity';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';
import { PortableText } from '@portabletext/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Globe } from 'lucide-react';
import { Reveal } from '@/app/components/MotionPrimitives';

const ptComponents = {
  types: {
    image: ({ value }: any) => {
      if (!value?.asset?._ref) return null;
      return (
        <figure className="my-10 overflow-hidden rounded-[1.25rem] border border-black/10 bg-white">
          <div className="relative h-96 w-full">
            <Image
              src={urlFor(value).url()}
              alt={value.alt || ' '}
              fill
              sizes="(max-width: 768px) 100vw, 900px"
              className="object-cover"
            />
          </div>
          {value.caption && (
            <figcaption className="border-t border-black/10 px-5 py-3 text-sm text-black/55">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    callout: ({ value }: any) => (
      <div className="my-8 rounded-2xl border-l-2 border-black/25 bg-[#ece8df]/55 p-6 text-[#111111]">
        <p className="m-0 leading-7 text-black/75">{value.content}</p>
      </div>
    ),
  },
};

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const { slug } = params;

  try {
    const portfolio = await client.fetch(
      groq`*[_type == "portfolio" && slug.current == $slug][0]{
        title,
        excerpt,
        "mainImageUrl": mainImage.asset->url
      }`,
      { slug }
    );

    if (!portfolio) {
      return { title: 'Not Found', description: 'The page you are looking for does not exist.' };
    }

    return {
      title: `${portfolio.title} · Work`,
      description: portfolio.excerpt,
      openGraph: portfolio.mainImageUrl ? { images: [{ url: portfolio.mainImageUrl }] } : undefined,
    };
  } catch (error) {
    console.error('Error fetching portfolio metadata:', error);
    return { title: 'Work' };
  }
}

async function getPortfolio(slug: string) {
  try {
    return await client.fetch(
      groq`*[_type == "portfolio" && slug.current == $slug][0]{
        _id,
        title,
        client,
        excerpt,
        body,
        mainImage,
        gallery,
        "categories": categories[]->{ _id, title, slug, color },
        projectDate,
        projectURL,
        technologies,
        services,
        results,
        testimonial
      }`,
      { slug }
    );
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    return null;
  }
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
  });
}

export default async function PortfolioItem({ params }: { params: { slug: string } }) {
  const portfolio = await getPortfolio(params.slug);

  if (!portfolio) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#111111] selection:bg-[#111110] selection:text-[#faf9f6]">
      <main className="px-5 pb-24 pt-32 sm:px-8 lg:px-12 lg:pb-36 lg:pt-40">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-black/60 transition-colors hover:text-[#111111]"
          >
            <ArrowLeft className="h-4 w-4 text-black/55 transition-transform group-hover:-translate-x-0.5" />
            Back to selected work
          </Link>

          <Reveal className="mt-10 border-b border-black/15 pb-12 lg:pb-16">
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-black/55">
              {portfolio.client && <span>{portfolio.client}</span>}
              {portfolio.projectDate && (
                <>
                  <span className="text-black/25">·</span>
                  <span className="text-black/50">{formatDate(portfolio.projectDate)}</span>
                </>
              )}
              {portfolio.categories?.map((category: any) => (
                <span key={category._id} className="rounded-full border border-black/10 bg-white px-3 py-1 text-[10px] text-black/65">
                  {category.title}
                </span>
              ))}
            </div>
            <h1 className="page-display mt-6 max-w-5xl">{portfolio.title}</h1>
            {portfolio.excerpt && (
              <p className="mt-7 max-w-3xl text-lg leading-8 text-black/65 sm:text-xl sm:leading-9">{portfolio.excerpt}</p>
            )}
          </Reveal>

          {portfolio.mainImage && (
            <Reveal delay={0.08} className="mt-12">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1.5rem] border border-black/10 bg-[#111111] shadow-[0_28px_70px_-32px_rgba(20,20,18,0.32)] lg:rounded-[2rem]">
                <Image
                  src={urlFor(portfolio.mainImage).url()}
                  alt={portfolio.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 90vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          )}

          <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_24rem] lg:gap-20">
            <div>
              {portfolio.results && portfolio.results.length > 0 && (
                <Reveal className="mb-16">
                  <p className="eyebrow text-black/50">Measured outcomes</p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {portfolio.results.map((result: any, index: number) => (
                      <div key={index} className="surface-card rounded-[1.25rem] p-6">
                        <div className="text-4xl font-medium tracking-[-0.04em] text-[#111111]">{result.value}</div>
                        <div className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-black/55">{result.metric}</div>
                        {result.description && <p className="mt-3 text-sm leading-6 text-black/60">{result.description}</p>}
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}

              {portfolio.body && (
                <div className="prose prose-lg max-w-none prose-headings:font-medium prose-headings:tracking-[-0.03em] prose-headings:text-[#111111] prose-p:leading-8 prose-p:text-black/75 prose-a:text-black/55 prose-strong:text-[#111111]">
                  <PortableText value={portfolio.body} components={ptComponents} />
                </div>
              )}

              {portfolio.testimonial && portfolio.testimonial.quote && (
                <Reveal className="surface-obsidian my-16 rounded-[1.5rem] p-8 text-white sm:p-12">
                  <p className="eyebrow text-white/55">Client perspective</p>
                  <blockquote className="editorial-serif mt-6 text-2xl leading-relaxed text-[#f4f2ec] sm:text-3xl">
                    &ldquo;{portfolio.testimonial.quote}&rdquo;
                  </blockquote>
                  <div className="mt-6 text-sm font-medium text-white/75">
                    <span className="font-semibold text-white">{portfolio.testimonial.name}</span>
                    {portfolio.testimonial.role && (
                      <span>
                        {' '}— {portfolio.testimonial.role}
                        {portfolio.testimonial.company && `, ${portfolio.testimonial.company}`}
                      </span>
                    )}
                  </div>
                </Reveal>
              )}

              {portfolio.gallery && portfolio.gallery.length > 0 && (
                <div className="mt-16">
                  <p className="eyebrow text-black/50">Visual archive</p>
                  <h2 className="section-display mt-4">Project gallery</h2>
                  <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {portfolio.gallery.map((image: any, index: number) => (
                      <div key={index} className="relative h-80 overflow-hidden rounded-[1.25rem] border border-black/10 bg-white">
                        <Image
                          src={urlFor(image).url()}
                          alt={image.alt || `Gallery image ${index + 1}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                        {image.caption && (
                          <div className="absolute inset-x-0 bottom-0 bg-[#111111]/75 px-4 py-3 text-sm text-white backdrop-blur-sm">
                            {image.caption}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside>
              <div className="surface-card sticky top-28 rounded-[1.5rem] p-7 sm:p-8">
                <p className="eyebrow text-black/50">Dossier</p>
                <div className="mt-6 space-y-6 divide-y divide-black/10">
                  {portfolio.projectDate && (
                    <div className="pt-1">
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-black/45">
                        <Calendar className="h-3.5 w-3.5 text-black/55" /> Completed
                      </p>
                      <p className="mt-2 font-medium text-[#111111]">{formatDate(portfolio.projectDate)}</p>
                    </div>
                  )}

                  {portfolio.projectURL && (
                    <div className="pt-6">
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-black/45">
                        <Globe className="h-3.5 w-3.5 text-black/55" /> Live site
                      </p>
                      <a
                        href={portfolio.projectURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 break-all font-medium text-[#111111] underline decoration-black/35/60 underline-offset-4 hover:text-black/55"
                      >
                        {portfolio.projectURL.replace(/^https?:\/\//, '')}
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-black/55" />
                      </a>
                    </div>
                  )}

                  {portfolio.services && portfolio.services.length > 0 && (
                    <div className="pt-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-black/45">Services</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {portfolio.services.map((service: string, index: number) => (
                          <span key={index} className="rounded-full border border-black/10 bg-[#f4f2ec] px-3 py-1 text-xs font-medium text-[#111111]">
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {portfolio.technologies && portfolio.technologies.length > 0 && (
                    <div className="pt-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-black/45">Stack</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {portfolio.technologies.map((tech: string, index: number) => (
                          <span key={index} className="rounded-full border border-black/25/30 bg-white px-3 py-1 text-xs font-medium text-black/55">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-6">
                    <p className="text-sm leading-6 text-black/62">Facing a similar inflection point in your company?</p>
                    <Link
                      href="/contact"
                      className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-sm font-semibold text-[#f4f2ec] transition-all hover:bg-[#232320] active:scale-[0.98]"
                    >
                      Bring me the problem
                      <ArrowRight className="h-4 w-4 text-white transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
