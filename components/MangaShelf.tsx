"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { manga } from "@/lib/manga";
import mangaColors from "@/lib/manga-colors.json";

export default function MangaShelf() {
  const colors: Record<string, string> = mangaColors;
  const [selected, setSelected] = useState(0);
  const reduce = useReducedMotion();
  const shelfRef = useRef<HTMLDivElement>(null);
  const downX = useRef<number | null>(null);
  const dragged = useRef(false);
  const wheelLocked = useRef(false);
  const wheelTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const go = useCallback((step: number) => setSelected(i => Math.max(0, Math.min(manga.length - 1, i + step))), []);
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 220, damping: 24 };

  useEffect(() => {
    const node = shelfRef.current;
    if (!node) return;
    const onWheel = (event: WheelEvent) => {
      const delta = event.shiftKey ? event.deltaY : Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : 0;
      if (!delta) return;
      const atEnd = delta < 0 ? selected === 0 : selected === manga.length - 1;
      if (atEnd) return;
      event.preventDefault();
      if (!wheelLocked.current) { wheelLocked.current = true; go(delta > 0 ? 1 : -1); }
      if (wheelTimer.current) clearTimeout(wheelTimer.current);
      wheelTimer.current = setTimeout(() => { wheelLocked.current = false; }, 180);
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => { node.removeEventListener("wheel", onWheel); if (wheelTimer.current) clearTimeout(wheelTimer.current); };
  }, [go, selected]);

  return <section className="mt-[62px]" aria-label="Manga shelf">
    <div className="relative left-1/2 h-[410px] w-screen -translate-x-1/2 overflow-hidden outline-none" ref={shelfRef}
      onPointerDown={e => { downX.current = e.clientX; dragged.current = false; }}
      onPointerUp={e => { if (downX.current !== null) { const dx=e.clientX-downX.current; if (Math.abs(dx)>42) { dragged.current=true; go(dx<0?1:-1); } downX.current=null; } }}
      onPointerCancel={() => { downX.current=null; }}
      onKeyDown={e => { if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } if (e.key === "ArrowRight") { e.preventDefault(); go(1); } }}
      tabIndex={0}>
      <motion.div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[290px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[85px]"
        style={{ backgroundColor: colors[manga[selected].slug] ?? "#b7b7b2" }} animate={{ opacity: reduce ? .13 : .24 }} transition={spring} />
      {manga.map((book, index) => {
        const offset = index - selected;
        const side = offset < 0 ? "spine" : "pages";
        const visible = Math.abs(offset) <= 3;
        return <motion.button key={book.slug} type="button" aria-label={`Select ${book.title}, volume 1`} aria-pressed={index === selected}
          onClick={() => { if (!dragged.current) setSelected(index); dragged.current=false; }}
          className="absolute left-[calc(50%-116px)] top-[22px] h-[347px] w-[232px] rounded-[3px] outline-none focus-visible:ring-2 focus-visible:ring-[#24272d] focus-visible:ring-offset-4"
          style={{ transformStyle: "preserve-3d", zIndex: manga.length - Math.abs(offset) }}
          animate={{ x: offset * 244, y: index === selected ? -16 : 0, rotateY: offset === 0 ? 0 : offset < 0 ? 8 : -8, scale: 1, opacity: visible ? 1 : 0 }}
          whileHover={index === selected && !reduce ? { rotateY: -4, rotateX: 2 } : undefined} transition={spring}>
          <span aria-hidden className="absolute inset-0 overflow-hidden bg-[#f3ead7] shadow-[0_17px_24px_rgba(0,0,0,.22)]" style={{ transform: "translateZ(8px)" }}>
            <Image src={`/manga/${book.slug}.webp`} alt={`${book.title}, volume 1 cover`} fill sizes="232px" className="object-cover" priority={index < 2} unoptimized />
          </span>
          <span aria-hidden className={`absolute inset-y-0 left-0 w-[18px] bg-[#332b24] ${side === "spine" ? "opacity-100" : "opacity-40"}`} style={{ transform: "rotateY(-90deg) translateZ(9px)" }} />
          <span aria-hidden className={`absolute inset-y-0 right-0 w-[18px] bg-[repeating-linear-gradient(0deg,#f4eddd_0px,#f4eddd_2px,#d9d0bd_3px)] ${side === "pages" ? "opacity-100" : "opacity-70"}`} style={{ transform: "rotateY(90deg) translateZ(9px)" }} />
          <span aria-hidden className="absolute -bottom-5 left-[10%] h-4 w-[80%] rounded-[50%] bg-black/20 blur-md" />
        </motion.button>;
      })}
    </div>
    <div aria-live="polite" className="text-center">
      <p className="font-mono text-[11px] text-[#5f6775]">{String(selected+1).padStart(2,"0")} / {String(manga.length).padStart(2,"0")}</p>
      <h2 className="mt-2 text-[24px] font-medium leading-8">{manga[selected].title}</h2>
      <p className="mt-1 text-[15px] text-[#5f6775]">{manga[selected].author}</p>
      <p className="text-[15px] text-[#5f6775]">{manga[selected].genre}</p>
      <div className="mt-3 flex justify-center gap-3">
        <button aria-label="Previous manga" disabled={selected===0} onClick={()=>go(-1)} className="rounded p-1 text-[#5f6775] outline-none focus-visible:ring-2 focus-visible:ring-[#24272d] disabled:opacity-30"><ArrowLeft size={16}/></button>
        <button aria-label="Next manga" disabled={selected===manga.length-1} onClick={()=>go(1)} className="rounded p-1 text-[#5f6775] outline-none focus-visible:ring-2 focus-visible:ring-[#24272d] disabled:opacity-30"><ArrowRight size={16}/></button>
      </div>
    </div>
  </section>;
}
