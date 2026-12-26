"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowsHorizontal } from "@phosphor-icons/react";
import { about } from "@/lib/about";
import Reveal from "./Reveal";

export default function WorkJourney() {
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
      <h2 className="mb-10 text-[15px] font-medium leading-5">Work Journey</h2>

      <div className="relative left-1/2 w-screen -translate-x-1/2">
        <div
          ref={viewportRef}
          tabIndex={0}
          aria-label="Work journey, drag to scroll"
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
            {about.journey.map((job) => (
              <article key={job.name} className="w-[455px] shrink-0 max-[600px]:w-[85vw]">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#5f6775]">
                  {job.date}
                </p>
                {job.link ? (
                  <a
                    href={job.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-[17px] leading-[22px] outline-none hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d]"
                  >
                    {job.name}
                  </a>
                ) : (
                  <p className="mt-3 text-[17px] leading-[22px]">{job.name}</p>
                )}
                <p className="mt-1 text-[15px] leading-[22px] text-[#5f6775]">{job.role}</p>
                <p className="mt-[14px] text-[15px] leading-[22px]">{job.description}</p>
                {job.link && job.linkLabel && (
                  <a
                    href={job.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-[13px] leading-5 text-[#5f6775] outline-none hover:text-[#24272d] focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d]"
                  >
                    {job.linkLabel}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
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
            aria-label="Previous work journey item"
            disabled={!canScrollPrev}
            onClick={() => api?.scrollPrev()}
            className="rounded p-1 outline-none focus-visible:ring-2 focus-visible:ring-[#24272d] disabled:opacity-35"
          >
            <ArrowLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next work journey item"
            disabled={!canScrollNext}
            onClick={() => api?.scrollNext()}
            className="rounded p-1 outline-none focus-visible:ring-2 focus-visible:ring-[#24272d] disabled:opacity-35"
          >
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </Reveal>
  );
}
