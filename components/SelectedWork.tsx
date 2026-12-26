"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowsHorizontal, DownloadSimple } from "@phosphor-icons/react";
import WorkCard from "@/components/WorkCard";
import { me, work } from "@/lib/data";

export default function SelectedWork() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", dragFree: true });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const wheelLocked = useRef(false);
  const wheelUnlockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const syncControls = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    syncControls();
    emblaApi.on("select", syncControls);
    emblaApi.on("reInit", syncControls);
    return () => {
      emblaApi.off("select", syncControls);
      emblaApi.off("reInit", syncControls);
    };
  }, [emblaApi, syncControls]);

  useEffect(() => {
    if (!emblaApi) return;
    const viewport = emblaApi.rootNode();
    const onWheel = (event: WheelEvent) => {
      const horizontalDelta = event.shiftKey
        ? event.deltaY
        : Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : 0;
      if (horizontalDelta === 0) return;

      event.preventDefault();
      if (!wheelLocked.current) {
        wheelLocked.current = true;
        if (horizontalDelta > 0 && emblaApi.canScrollNext()) emblaApi.scrollNext();
        if (horizontalDelta < 0 && emblaApi.canScrollPrev()) emblaApi.scrollPrev();
      }

      if (wheelUnlockTimer.current) clearTimeout(wheelUnlockTimer.current);
      wheelUnlockTimer.current = setTimeout(() => { wheelLocked.current = false; }, 160);
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      viewport.removeEventListener("wheel", onWheel);
      if (wheelUnlockTimer.current) clearTimeout(wheelUnlockTimer.current);
    };
  }, [emblaApi]);

  return (
    <section className="col relative pb-[40px] pt-[72px]" aria-labelledby="selected-work-title">
      <header className="mb-7 flex items-center justify-between">
        <h2 id="selected-work-title" className="text-[15px] font-medium leading-6 text-[#24272d]">Selected Work</h2>
        <a
          href={me.resume}
          download
          className="flex items-center gap-1 text-[15px] text-[#5f6775] outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d] focus-visible:ring-offset-4"
        >
          Resume <DownloadSimple aria-hidden size={16} />
        </a>
      </header>

      <div className="relative left-1/2 w-screen -translate-x-1/2">
        <div className="overflow-hidden pl-[max(20px,calc((100vw_-_520px)/2))]" ref={emblaRef}>
          <div className="flex flex-row flex-nowrap touch-pan-y gap-7">
            {work.map((project) => <WorkCard key={project.title} project={project} />)}
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#f9f9f7] to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#f9f9f7] to-transparent" />
      </div>

      <div className="mt-12 flex items-center gap-6 text-[14px] leading-5 text-[#5f6775]">
        <button
          type="button"
          aria-label="Drag or click to see more projects"
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canScrollNext}
          className="flex items-center gap-2 rounded-sm outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-[#24272d] focus-visible:ring-offset-4 disabled:opacity-35"
        ><ArrowsHorizontal aria-hidden size={16} />Drag</button>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous projects"
            disabled={!canScrollPrev}
            onClick={() => emblaApi?.scrollPrev()}
            className="rounded-sm outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-[#24272d] focus-visible:ring-offset-4 disabled:opacity-35"
          ><ArrowLeft aria-hidden size={16} /></button>
          <button
            type="button"
            aria-label="Next projects"
            disabled={!canScrollNext}
            onClick={() => emblaApi?.scrollNext()}
            className="rounded-sm outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-[#24272d] focus-visible:ring-offset-4 disabled:opacity-35"
          ><ArrowRight aria-hidden size={16} /></button>
        </div>
      </div>
    </section>
  );
}
