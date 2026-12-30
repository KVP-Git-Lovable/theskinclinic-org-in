import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";
import { BlogVideoCard } from "@/components/blog-video-card";
import { CoastalDay } from "@/components/coastal-day";
import { TopicRows } from "@/components/topic-rows";
import { formatPostDate, type BlogPost } from "@/lib/blog";
import { allPosts, fetchPublishedRows } from "@/lib/published";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Skin Journal — Articles | The Skin Clinic Mangaluru" },
      { name: "description", content: "Skin care advice and treatment explainers from the dermatologists at The Skin Clinic, Mangaluru." },
      { property: "og:title", content: "Skin Journal | The Skin Clinic Mangaluru" },
      { property: "og:description", content: "Skin care advice and treatment explainers from our dermatologists." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: async () => ({ rows: await fetchPublishedRows() }),
  component: BlogIndex,
});

/** Cover photo for a post, or its gradient and icon when it has no photo. */
function PostCover({ post, className = "", eager = false }: { post: BlogPost; className?: string; eager?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${post.cover} ${className}`}>
      {post.image ? (
        <img
          src={post.image}
          alt=""
          loading={eager ? "eager" : "lazy"}
          style={{ objectPosition: post.imagePosition }}
          className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center">
          <post.icon className="size-24 text-sage-dark/30 group-hover:scale-125 transition-transform duration-1000" strokeWidth={0.6} />
        </span>
      )}
    </div>
  );
}

function BlogIndex() {
  const posts = allPosts(Route.useLoaderData().rows);
  const videoPosts = posts.filter((p) => p.video);
  const [featured, ...rest] = posts.filter((p) => !p.video);
  return (
    <div className="min-h-screen bg-ivory text-navy overflow-x-hidden">
      <SiteHeader />

      {/* Hero */}
      <section className="relative max-w-7xl mx-auto px-6 pt-28 pb-20 xl:min-h-[41rem]">
        <div aria-hidden className="pointer-events-none absolute -top-10 right-0 size-[28rem] rounded-full bg-sage/20 blur-3xl animate-pulse motion-reduce:animate-none" />
        <p className="relative text-[12.5px] uppercase tracking-[0.4em] opacity-50 mb-8 animate-fade-up">The journal</p>
        {/* Something that is not repeated further down the page: a small interactive daily-routine card. */}
        <div className="hidden xl:block absolute right-6 top-8">
          <CoastalDay />
        </div>
        <h1 className="relative font-display text-5xl sm:text-6xl md:text-8xl xl:text-7xl leading-[0.95] max-w-4xl animate-fade-up">
          Skin, <em className="text-sage">understood.</em>
        </h1>
        <div className="relative h-px w-24 bg-sage mt-10 origin-left animate-line-draw" style={{ animationDelay: "0.5s" }} />
        <p className="relative mt-8 max-w-xl text-lg leading-relaxed opacity-75 animate-fade-up" style={{ animationDelay: "0.3s" }}>
          Practical skin care advice and honest treatment guides from our dermatologists, written for how skin really behaves on the coast.
        </p>
        <div className="relative mt-8 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <a href="#read" className="group inline-flex items-center gap-3 bg-navy px-8 py-4 text-[12.5px] uppercase tracking-[0.25em] text-ivory transition-colors hover:bg-sage-dark">
            Read the articles <ArrowRight className="size-3 rotate-90 transition-transform group-hover:translate-y-1" />
          </a>
          {videoPosts.length > 0 && (
            <a href="#watch" className="group inline-flex items-center gap-3 border border-navy/25 px-8 py-4 text-[12.5px] uppercase tracking-[0.25em] transition-colors hover:bg-navy hover:text-ivory">
              Watch the stories <ArrowRight className="size-3 rotate-90 transition-transform group-hover:translate-y-1" />
            </a>
          )}
        </div>
        <TopicRows className="relative mt-14 xl:max-w-[44rem] animate-fade-up" />
      </section>

      {/* Video stories: vertical clips that play on their own while on screen */}
      {videoPosts.length > 0 && (
        <section id="watch" className="relative overflow-hidden bg-navy text-ivory py-24 scroll-mt-24">
          <div aria-hidden className="pointer-events-none absolute -left-24 top-10 size-[28rem] rounded-full bg-sage/15 blur-3xl" />
          <div className="relative max-w-7xl mx-auto px-6">
            <Reveal>
              <p className="text-[12.5px] uppercase tracking-[0.4em] opacity-50 mb-5">Watch</p>
              <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
                <h2 className="font-display text-5xl md:text-[4.25rem] leading-[1.05] max-w-2xl">
                  Treatments, <em className="text-sage">in motion.</em>
                </h2>
                <p className="max-w-sm text-sm leading-relaxed opacity-65">
                  Short clips from our clinic. Tap one to watch it with sound and read the full guide beside it.
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {videoPosts.map((p, i) => (
                <Reveal key={p.slug} delay={i * 110}>
                  <BlogVideoCard post={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Posts: one large featured story beside two compact ones, then a grid for any more */}
      <section id="read" className="max-w-7xl mx-auto px-6 pt-24 pb-28 scroll-mt-24">
        <Reveal>
          <p className="text-[12.5px] uppercase tracking-[0.4em] opacity-50 mb-10">Read</p>
        </Reveal>
        <div className="grid lg:grid-cols-12 gap-8">
          <Reveal className="lg:col-span-7">
            <Link
              to="/blog/$slug"
              params={{ slug: featured.slug }}
              className="group flex h-full flex-col border border-navy/10 bg-ivory hover:border-navy/30 transition-colors overflow-hidden"
            >
              <PostCover post={featured} className="aspect-[16/10]" eager />
              <div className="flex flex-1 flex-col justify-center p-8 md:p-10">
                <p className="text-[11.5px] uppercase tracking-[0.3em] text-sage-dark mb-4">Featured · {featured.category}</p>
                <h2 className="font-display text-3xl md:text-[2.5rem] leading-[1.1] group-hover:text-sage-dark transition-colors">{featured.title}</h2>
                <p className="mt-4 opacity-70 leading-relaxed">{featured.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-3 text-[12.5px] uppercase tracking-[0.25em]">
                  Read article <ArrowRight className="size-3 group-hover:translate-x-2 transition-transform" />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="lg:col-span-5 flex flex-col gap-8">
            {rest.slice(0, 2).map((p, i) => (
              <Reveal key={p.slug} delay={(i + 1) * 120} className="flex-1">
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group grid h-full grid-cols-5 border border-navy/10 bg-ivory hover:border-navy/30 transition-colors overflow-hidden"
                >
                  <PostCover post={p} className="col-span-2 min-h-[11rem]" />
                  <div className="col-span-3 flex flex-col justify-center p-6">
                    <p className="text-[11.5px] uppercase tracking-[0.3em] text-sage-dark mb-2">{p.category}</p>
                    <h3 className="font-display text-xl leading-tight group-hover:text-sage-dark transition-colors">{p.title}</h3>
                    <p className="mt-3 flex items-center gap-2 text-xs opacity-50">
                      <Clock className="size-3" /> {p.readingMinutes} min read
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        {rest.length > 2 && (
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.slice(2).map((p, i) => (
              <Reveal key={p.slug} delay={i * 120}>
                <Link to="/blog/$slug" params={{ slug: p.slug }} className="group block h-full">
                  <PostCover post={p} className="aspect-[16/10] mb-6" />
                  <p className="text-[11.5px] uppercase tracking-[0.3em] text-sage-dark mb-3">{p.category}</p>
                  <h3 className="font-display text-2xl leading-tight group-hover:text-sage-dark transition-colors">{p.title}</h3>
                  <p className="mt-3 text-sm opacity-65 leading-relaxed line-clamp-3">{p.excerpt}</p>
                  <p className="mt-4 flex items-center gap-2 text-xs opacity-50">
                    {formatPostDate(p.date)} · <Clock className="size-3" /> {p.readingMinutes} min read
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <SiteFooter />
    </div>
  );
}
