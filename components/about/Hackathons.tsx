"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowsHorizontal } from "@phosphor-icons/react";
import { about } from "@/lib/about";
import Reveal from "./Reveal";

export default function Hackathons() {
  const [viewportRef, api] = useEmblaCarousel({ align: "start", dragFree: true });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const wheelLocked = useRef(false);
  const wheelUnlockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const syncControls = useCallback(() => {
    if (!api) return;
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, [api]);

  useEffect(() => {
    if (!api) return;
    syncControls();
    api.on("select", syncControls);
    api.on("reInit", syncControls);
    return () => {
      api.off("select", syncControls);
      api.off("reInit", syncControls);
    };
  }, [api, syncControls]);

  useEffect(() => {
    if (!api) return;
    const viewport = api.rootNode();
    const onWheel = (event: WheelEvent) => {
      const delta = event.shiftKey
        ? event.deltaY
        : Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : 0;
      if (delta === 0) return;
      const canScroll = delta > 0 ? api.canScrollNext() : api.canScrollPrev();
      if (!canScroll) return;

      event.preventDefault();
      if (!wheelLocked.current) {
        wheelLocked.current = true;
        if (delta > 0) api.scrollNext();
        else api.scrollPrev();
      }

      if (wheelUnlockTimer.current) clearTimeout(wheelUnlockTimer.current);
      wheelUnlockTimer.current = setTimeout(() => { wheelLocked.current = false; }, 160);
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      viewport.removeEventListener("wheel", onWheel);
      if (wheelUnlockTimer.current) clearTimeout(wheelUnlockTimer.current);
    };
  }, [api]);

  return (
    <Reveal>
      <section aria-labelledby="hackathons-heading" className="mt-[70px]">
        <p className="text-[13px] text-[#5f6775]">Beyond work</p>
        <h2 id="hackathons-heading" className="mt-2 text-[22px] leading-7 tracking-[-0.025em]">
          Hackathon
        </h2>

        <div className="relative left-1/2 w-screen -translate-x-1/2">
          <div
            ref={viewportRef}
            tabIndex={0}
            aria-label="Hackathons and campus drives. Drag or use the arrow keys to scroll."
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                api?.scrollPrev();
              } else if (event.key === "ArrowRight") {
                event.preventDefault();
                api?.scrollNext();
              }
            }}
            className="relative w-full overflow-hidden pl-[max(20px,calc((100vw_-_520px)/2))] outline-none focus-visible:ring-2 focus-visible:ring-[#24272d]"
          >
            <div className="flex touch-pan-y gap-[30px]">
              {about.hackathons.map((event, index) => (
                <article
                  key={event.title}
                  className="relative min-h-[214px] w-[455px] shrink-0 overflow-hidden rounded-[16px] border border-[#24272d]/[0.07] bg-white p-6 shadow-[0_14px_38px_rgba(30,35,40,0.08)] transition-shadow duration-300 hover:shadow-[0_20px_48px_rgba(30,35,40,0.13)] max-[600px]:w-[85vw]"
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-12 -top-16 size-48 rounded-full blur-3xl ${index === 2 ? "bg-amber-100/70" : "bg-slate-100/90"}`}
                  />
                  <div className="relative flex min-h-[166px] flex-col">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#5f6775]">
                      {event.category}
                    </p>
                    <h3 className="mt-3 text-[20px] leading-[26px] tracking-[-0.025em]">
                      {event.title}
                    </h3>
                    <p className="mt-2 max-w-[370px] text-[15px] leading-[22px] text-[#5f6775]">
                      {event.description}
                    </p>
                    {event.link && event.linkLabel && (
                      <a
                        href={event.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex w-fit items-center gap-1 pt-4 text-[13px] leading-5 text-[#5f6775] outline-none hover:text-[#24272d] focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d]"
                      >
                        {event.linkLabel}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#f9f9f7] to-transparent"
            />
          </div>
        </div>

        <div className="mt-[60px] flex items-center gap-5 text-[14px] text-[#5f6775]">
          <span className="inline-flex items-center gap-2">
            <ArrowsHorizontal size={16} aria-hidden="true" />
            Drag
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous hackathon or campus drive"
              disabled={!canScrollPrev}
              onClick={() => api?.scrollPrev()}
              className="rounded p-1 outline-none focus-visible:ring-2 focus-visible:ring-[#24272d] disabled:opacity-35"
            >
              <ArrowLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next hackathon or campus drive"
              disabled={!canScrollNext}
              onClick={() => api?.scrollNext()}
              className="rounded p-1 outline-none focus-visible:ring-2 focus-visible:ring-[#24272d] disabled:opacity-35"
            >
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
