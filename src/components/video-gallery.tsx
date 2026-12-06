import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { VIDEOS, YOUTUBE_CHANNEL } from "@/lib/videos";

const still = (id: string, size: "maxresdefault" | "hqdefault") => `https://i.ytimg.com/vi/${id}/${size}.jpg`;

/**
 * Click-to-play videos: an upright player on the left that fills its frame, and a wall of upright cards to choose from.
 * The YouTube player only loads once a video is chosen. Upright (phone-shaped) videos are cropped from their 16:9 still;
 * widescreen ones still show in full.
 */
export function VideoGallery({ dark = false }: { dark?: boolean }) {
  const [active, setActive] = useState(VIDEOS[0].id);
  const current = VIDEOS.find((v) => v.id === active) ?? VIDEOS[0];
  const [playing, setPlaying] = useState(false);
  const upright = current.vertical;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[auto_1fr]">
      <Reveal>
        <div
          className={`relative mx-auto overflow-hidden bg-black shadow-2xl shadow-navy/25 ring-1 ring-[#dcc08a]/50 ${
            upright ? "aspect-[9/16] w-full max-w-[20rem] lg:h-[40rem] lg:w-auto lg:max-w-none" : "aspect-video w-full lg:w-[44rem]"
          }`}
        >
          {playing ? (
            <iframe
              key={current.id}
              className="absolute inset-0 size-full"
              src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
              title={current.title}
              allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play video: ${current.title}`}
              className="group absolute inset-0 size-full"
            >
              <img
                key={current.id}
                // The full-size (1280 × 720) still keeps the picture sharp; older videos without one fall back to the standard still.
                src={still(current.id, "maxresdefault")}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (!img.src.endsWith("/hqdefault.jpg")) img.src = still(current.id, "hqdefault");
                }}
                alt=""
                className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-navy/20" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="relative flex size-20 items-center justify-center rounded-full bg-ivory text-navy shadow-xl transition-transform duration-500 group-hover:scale-110">
                  <span className="absolute inset-0 animate-ping rounded-full bg-ivory/50 motion-reduce:hidden" />
                  <Play className="relative size-7 translate-x-0.5" fill="currentColor" />
                </span>
              </span>
              <span className="absolute bottom-0 left-0 right-0 p-6 text-left text-ivory">
                <span className="mb-2 flex items-center gap-3 text-[11.5px] uppercase tracking-[0.3em] text-[#e6cf9f]">
                  <span aria-hidden className="h-px w-8 bg-[#dcc08a]" />
                  {current.tag}
                </span>
                <span className="block font-display text-2xl leading-tight md:text-3xl">{current.title}</span>
              </span>
            </button>
          )}
        </div>
      </Reveal>

      <div className="flex min-w-0 flex-col gap-5 lg:h-[40rem]">
        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-rows-2">
          {VIDEOS.map((v, i) => {
            const on = v.id === active;
            return (
              <Reveal key={v.id} delay={i * 70} className="min-h-0">
                <button
                  type="button"
                  onClick={() => {
                    setActive(v.id);
                    setPlaying(true);
                  }}
                  aria-current={on}
                  aria-label={`Play ${v.title}`}
                  className={`group relative block aspect-[3/4] w-full overflow-hidden bg-navy text-left transition-all duration-500 lg:aspect-auto lg:h-full ${
                    on
                      ? "ring-2 ring-[#dcc08a] ring-offset-2 ring-offset-transparent"
                      : dark
                        ? "ring-1 ring-ivory/15 hover:-translate-y-1 hover:ring-[#dcc08a]/70"
                        : "ring-1 ring-navy/10 hover:-translate-y-1 hover:ring-[#dcc08a]/80"
                  }`}
                >
                  <img
                    src={still(v.id, "maxresdefault")}
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (!img.src.endsWith("/hqdefault.jpg")) img.src = still(v.id, "hqdefault");
                    }}
                    alt=""
                    loading="lazy"
                    // Upright videos sit in the middle of their wide still, so the cards show just that middle part.
                    className={`size-full object-cover transition-transform duration-700 ${
                      v.vertical ? "scale-[1.18] group-hover:scale-[1.26]" : "group-hover:scale-105"
                    }`}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-transparent" />
                  <span
                    className={`absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-ivory/95 text-navy shadow-lg transition-all duration-500 ${
                      on ? "scale-100 opacity-100" : "scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100"
                    }`}
                  >
                    <Play className="size-4 translate-x-px" fill="currentColor" />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-3.5 text-ivory">
                    <span className="mb-1 block text-[10.5px] uppercase tracking-[0.25em] text-[#e6cf9f]">
                      {on ? "Now selected" : v.tag}
                    </span>
                    <span className="block font-display text-lg leading-tight [text-shadow:0_1px_10px_rgba(12,20,32,0.6)]">{v.title}</span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
        <a
          href={YOUTUBE_CHANNEL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-[12.5px] uppercase tracking-[0.25em] transition-colors hover:text-sage"
        >
          More on our YouTube channel <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
