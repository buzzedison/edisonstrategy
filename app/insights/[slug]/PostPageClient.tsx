'use client';

import { createClient } from '@supabase/supabase-js';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, Copy, Facebook, Linkedin, Twitter } from 'lucide-react';
import Script from 'next/script';
import { useState, useEffect } from 'react';
import ReadingProgress from '../components/ReadingProgress';
import BookmarkButton from '../components/BookmarkButton';
import Comments from '../components/Comments';
import { useAuth } from '../../../lib/authContext';

interface Post {
    id: number;
    title: string;
    slug: string;
    cover_image: string;
    content: string;
    tags: string[];
    created_at: string;
    meta_description: string;
    author?: string;
    views?: number;
}

const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const shareButtonClass =
    'inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-black/60 transition-colors hover:border-black/40 hover:text-black';

// Social sharing component
const SocialShare = ({ title, url }: { title: string; url: string }) => {
    const [copied, setCopied] = useState(false);
    const encodedTitle = encodeURIComponent(title);
    const encodedUrl = encodeURIComponent(url);

    const shareLinks = {
        twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    };

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy: ', err);
        }
    };

    return (
        <div className="flex flex-wrap items-center gap-3">
            <span className="mr-1 text-xs font-semibold uppercase tracking-[0.18em] text-black/45">Share</span>
            <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Share on X" className={shareButtonClass}><Twitter className="h-4 w-4" /></a>
            <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" className={shareButtonClass}><Linkedin className="h-4 w-4" /></a>
            <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" className={shareButtonClass}><Facebook className="h-4 w-4" /></a>
            <button onClick={copyToClipboard} aria-label="Copy link" className={shareButtonClass}>
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
            {copied && <span className="text-xs text-black/45">Link copied</span>}
        </div>
    );
};

const FounderScorecardCta = () => (
    <aside
        aria-label="Founder Scorecard"
        className="mt-16 flex flex-col gap-5 border-y border-black/15 py-8 sm:flex-row sm:items-center sm:justify-between"
    >
        <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/45">Free · Four minutes</p>
            <p className="mt-2 text-base leading-7 text-black/70">
                Find the operating constraint keeping important decisions on your desk.
            </p>
        </div>
        <Link
            href="/founder-scorecard"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#1c1c1c] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-black"
        >
            Take the Founder Scorecard
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
    </aside>
);

const NewsletterCta = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;
        setStatus('loading');
        try {
            const response = await fetch('/api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, source: 'insights-article' }),
            });
            if (!response.ok) throw new Error('Subscription failed');
            setStatus('success');
            setEmail('');
        } catch {
            setStatus('error');
        }
    };

    return (
        <section className="rounded-[1.5rem] bg-[#1c1c1c] p-8 text-white sm:p-12 lg:grid lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-16 lg:rounded-[2rem] lg:p-16">
            <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">Weekly insights</p>
                <h2 className="section-display mt-6 max-w-2xl">Ideas for building beyond yourself.</h2>
                <p className="mt-6 max-w-xl text-base leading-7 text-white/55">
                    Founder decisions, business systems, product strategy and growth. One email a week.
                </p>
            </div>
            <div className="mt-10 lg:mt-0">
                {status === 'success' ? (
                    <p className="text-lg text-white/80">You&apos;re in. Check your inbox to confirm.</p>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
                        <label htmlFor="article-newsletter-email" className="sr-only">Email address</label>
                        <input
                            id="article-newsletter-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Your email"
                            className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-white/50"
                        />
                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="rounded-full bg-[#f4f2ec] px-6 py-3.5 text-sm font-semibold text-[#1c1c1c] transition-colors hover:bg-white disabled:opacity-60"
                        >
                            {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
                        </button>
                    </form>
                )}
                {status === 'error' && <p className="mt-3 text-sm text-red-300">Something went wrong. Please try again.</p>}
            </div>
        </section>
    );
};

// Related posts component
const RelatedPosts = ({ currentPostId, tags }: { currentPostId: number; tags: string[] }) => {
    const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);

    useEffect(() => {
        const fetchRelatedPosts = async () => {
            if (!tags || !tags.length) return;
            const freshSupabase = createClient(
                process.env.NEXT_PUBLIC_SUPABASE_URL!,
                process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
                {
                    auth: { persistSession: false },
                    global: { fetch: (url, options) => fetch(url, { ...options, cache: 'no-store' }) }
                }
            );
            const { data, error } = await freshSupabase
                .from('posts')
                .select('id, title, slug, cover_image, created_at, tags, meta_description')
                .eq('status', 'published')
                .neq('id', currentPostId)
                .overlaps('tags', tags)
                .order('created_at', { ascending: false })
                .limit(3);

            if (!error && data) setRelatedPosts(data as Post[]);
        };
        fetchRelatedPosts();
    }, [currentPostId, tags]);

    if (relatedPosts.length === 0) return null;

    return (
        <section className="px-5 pt-20 sm:px-8 lg:px-12 lg:pt-28">
            <div className="mx-auto max-w-[92rem] border-t border-black/15 pt-12 lg:pt-16">
                <div className="flex items-end justify-between gap-6">
                    <h2 className="section-display">Keep reading</h2>
                    <Link href="/insights" className="hidden shrink-0 items-center gap-2 text-sm font-semibold sm:inline-flex">
                        All insights <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
                <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
                    {relatedPosts.map((related) => (
                        <article key={related.id} className="group">
                            <Link href={`/insights/${related.slug}`} className="block">
                                {related.cover_image && (
                                    <div className="relative aspect-[3/2] overflow-hidden rounded-[1.25rem] bg-black/5">
                                        <Image
                                            src={related.cover_image}
                                            alt=""
                                            fill
                                            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                                            className="object-cover grayscale-[12%] transition-transform duration-700 group-hover:scale-[1.03]"
                                        />
                                    </div>
                                )}
                                <div className="mt-6">
                                    {related.tags?.[0] && (
                                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/45">{related.tags[0]}</p>
                                    )}
                                    <h3 className="mt-3 text-2xl font-medium leading-tight tracking-[-0.035em] text-balance group-hover:underline group-hover:decoration-black/25 group-hover:underline-offset-4">
                                        {related.title}
                                    </h3>
                                    <p className="mt-4 text-xs text-black/45">{formatDate(related.created_at)}</p>
                                </div>
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default function PostPageClient({ post: initialPost }: { post: Post }) {
    const [post, setPost] = useState<Post>(initialPost);
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    // Sync state when props change (crucial for router.refresh())
    useEffect(() => {
        setPost(initialPost);
    }, [initialPost]);

    const refreshPost = async () => {
        setLoading(true);
        const freshSupabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
            {
                auth: { persistSession: false },
                global: { fetch: (url, options) => fetch(url, { ...options, cache: 'no-store' }) }
            }
        );

        const { data, error } = await freshSupabase
            .from('posts')
            .select('*')
            .eq('slug', initialPost.slug)
            .single();

        if (!error && data) {
            setPost(data);
        }
        setLoading(false);
    };

    useEffect(() => {
        const handleStorageChange = () => {
            const updated = localStorage.getItem('post_updated');
            if (updated) {
                const [updatedSlug] = updated.split(':');
                if (updatedSlug === post.slug) {
                    refreshPost();
                    localStorage.removeItem('post_updated');
                }
            }
        };
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, [post.slug]);

    useEffect(() => {
        // Track view after 3 seconds
        const timer = setTimeout(async () => {
            try {
                await fetch(`/api/posts/${post.slug}/views`, { method: 'POST' });
            } catch (error) { console.warn('Failed to track view:', error); }
        }, 3000);
        return () => clearTimeout(timer);
    }, [post.slug]);

    const wordCount = post.content?.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length || 0;
    const readingTime = Math.max(1, Math.ceil(wordCount / 200));
    // Canonical URL keeps server and client markup identical (no hydration mismatch).
    const currentUrl = `https://www.buzzedison.com/insights/${post.slug}`;
    const primaryTag = post.tags?.[0];

    return (
        <div className="min-h-screen bg-[#f4f2ec] text-[#1c1c1c] selection:bg-[#1c1c1c] selection:text-white">
            <Script id="structured-data" type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "BlogPosting",
                    "headline": post.title || "",
                    "description": post.meta_description || "",
                    "image": post.cover_image || "",
                    "author": { "@type": "Person", "name": post.author || "Edison Ade" },
                    "publisher": { "@type": "Organization", "name": "BuzzEdison" },
                    "datePublished": post.created_at || "",
                })}
            </Script>

            <ReadingProgress />

            <main>
                <article>
                    {/* Header */}
                    <header className="px-5 pb-12 pt-28 sm:px-8 lg:px-12 lg:pb-16 lg:pt-36">
                        <div className="mx-auto max-w-[92rem]">
                            <div className="flex items-center justify-between gap-4">
                                <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-semibold text-black/60 transition-colors hover:text-black">
                                    <ArrowLeft className="h-4 w-4" /> All insights
                                </Link>
                                <div className="flex items-center gap-2">
                                    <BookmarkButton postId={post.id} />
                                    <Link
                                        href="/bookmarks"
                                        aria-label="Your saved articles"
                                        title="Your saved articles"
                                        className="rounded-full border border-black/15 px-4 py-2 text-xs font-semibold text-black/60 transition-colors hover:border-black/40 hover:text-black"
                                    >
                                        Saved
                                    </Link>
                                </div>
                            </div>

                            <div className="mt-14 max-w-5xl lg:mt-20">
                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
                                    Insights{primaryTag ? ` · ${primaryTag}` : ''}
                                </p>
                                <h1 className="mt-7 break-words text-[clamp(2.4rem,5.2vw,5rem)] font-medium leading-[1] tracking-[-0.05em] text-balance">
                                    {post.title}
                                </h1>
                                {post.meta_description && (
                                    <p className="mt-8 max-w-3xl text-lg leading-8 text-black/58 sm:text-xl sm:leading-9">
                                        {post.meta_description}
                                    </p>
                                )}
                            </div>

                            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-black/15 pt-6 text-sm text-black/50">
                                <div className="flex items-center gap-3">
                                    <div className="relative h-9 w-9 overflow-hidden rounded-full bg-black/5">
                                        <Image src="/image/edisonaboutnew.jpg" alt="" fill sizes="36px" className="object-cover grayscale-[12%]" />
                                    </div>
                                    <span className="font-semibold text-[#1c1c1c]">{post.author || "Edison Ade"}</span>
                                </div>
                                <span className="flex items-center gap-x-3">
                                    <time dateTime={post.created_at}>{post.created_at && formatDate(post.created_at)}</time>
                                    <span aria-hidden="true">·</span>
                                    <span>{readingTime} min read</span>
                                </span>
                            </div>
                        </div>
                    </header>

                    {/* Featured Image */}
                    {post.cover_image && (
                        <div className="px-5 sm:px-8 lg:px-12">
                            <div className="relative mx-auto aspect-[16/10] max-w-[92rem] overflow-hidden rounded-[1.5rem] bg-black/5 sm:aspect-[21/10] lg:rounded-[2rem]">
                                <Image
                                    src={post.cover_image}
                                    alt={post.title || ""}
                                    fill
                                    priority
                                    sizes="(min-width: 1536px) 92rem, 100vw"
                                    className="object-cover grayscale-[12%]"
                                />
                            </div>
                        </div>
                    )}

                    {/* Content */}
                    <div className="px-5 pt-16 sm:px-8 lg:px-12 lg:pt-24">
                        <div className="mx-auto max-w-[44rem]">
                            <div className="prose prose-lg max-w-none break-words text-[1.125rem]
                                prose-headings:font-medium prose-headings:tracking-[-0.035em] prose-headings:text-[#1c1c1c]
                                prose-h2:mt-16 prose-h2:text-[2rem] prose-h2:leading-tight prose-h3:mt-12 prose-h3:text-2xl
                                prose-p:leading-[1.85] prose-p:text-black/70
                                prose-a:font-medium prose-a:text-[#1c1c1c] prose-a:underline prose-a:decoration-black/25 prose-a:underline-offset-4 hover:prose-a:decoration-black
                                prose-strong:font-semibold prose-strong:text-[#1c1c1c]
                                prose-blockquote:my-12 prose-blockquote:border-l-2 prose-blockquote:border-[#1c1c1c] prose-blockquote:pl-6 prose-blockquote:text-[1.375rem] prose-blockquote:font-medium prose-blockquote:not-italic prose-blockquote:leading-snug prose-blockquote:tracking-[-0.02em] prose-blockquote:text-[#1c1c1c]
                                prose-li:text-black/70 prose-li:marker:text-black/35
                                prose-img:rounded-[1.25rem]
                                prose-hr:my-16 prose-hr:border-black/15
                                prose-code:text-[#1c1c1c] prose-pre:overflow-x-auto prose-pre:rounded-[1rem] prose-pre:bg-[#1c1c1c]
                                [&_iframe]:max-w-full [&_table]:block [&_table]:overflow-x-auto
                            ">
                                <div dangerouslySetInnerHTML={{ __html: post.content || "" }} />
                            </div>

                            {post.tags && post.tags.length > 0 && (
                                <div className="mt-14 flex flex-wrap gap-2">
                                    {post.tags.map((tag: string) => (
                                        <Link
                                            key={tag}
                                            href={`/insights?tag=${encodeURIComponent(tag)}`}
                                            className="rounded-full border border-black/15 px-4 py-2 text-xs font-semibold capitalize text-black/60 transition-colors hover:border-black/40 hover:text-black"
                                        >
                                            {tag}
                                        </Link>
                                    ))}
                                </div>
                            )}

                            <FounderScorecardCta />

                            <div className="mt-10">
                                <SocialShare title={post.title || ""} url={currentUrl} />
                            </div>

                            {/* Admin Controls */}
                            {user?.email === 'buzzedison@gmail.com' && post.id && (
                                <div className="mt-10 flex gap-3 rounded-[1.25rem] bg-white p-5">
                                    <button onClick={refreshPost} className="rounded-full border border-black/15 px-4 py-2 text-xs font-semibold hover:border-black/40">
                                        {loading ? 'Refreshing…' : 'Refresh data'}
                                    </button>
                                    <Link href={`/admin/insights/edit/${post.id}`} className="rounded-full bg-[#1c1c1c] px-4 py-2 text-xs font-semibold text-white hover:bg-black">
                                        Edit post
                                    </Link>
                                </div>
                            )}

                            {/* Author Bio */}
                            <div className="mt-16 flex flex-col gap-6 rounded-[1.5rem] bg-white p-7 sm:flex-row sm:items-center sm:p-9">
                                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-black/5">
                                    <Image src="/image/edisonaboutnew.jpg" alt="Edison Ade" fill sizes="80px" className="object-cover grayscale-[12%]" />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/45">Written by</p>
                                    <h2 className="mt-2 text-2xl font-medium tracking-[-0.035em]">Edison Ade</h2>
                                    <p className="mt-2 text-sm leading-6 text-black/58">
                                        I show founders how to use AI and better systems to grow faster, save time, and build something that lasts.
                                    </p>
                                    <Link href="/about" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                                        Full story <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>

                <RelatedPosts currentPostId={post.id || 0} tags={post.tags || []} />

                <div className="px-5 pt-20 sm:px-8 lg:px-12 lg:pt-28">
                    <div className="mx-auto max-w-[92rem]">
                        <NewsletterCta />
                    </div>
                </div>

                <section className="px-5 pb-24 pt-20 sm:px-8 lg:px-12 lg:pb-32 lg:pt-28">
                    <div className="mx-auto max-w-[44rem]">
                        <Comments postSlug={post.slug || ""} />
                    </div>
                </section>
            </main>
        </div>
    );
}
