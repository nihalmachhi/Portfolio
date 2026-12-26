"use client";
import { useEffect, useRef } from "react";
import { useCallback, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowsHorizontal } from "@phosphor-icons/react";
import { about } from "@/lib/about";

function ArtCanvas({ variant, label }: { variant: number; label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current; const ctx = canvas?.getContext("2d"); if (!canvas || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = false, frame = 0, start = performance.now();
    const resize = () => { const dpr = Math.min(devicePixelRatio || 1, 3); const size = canvas.clientWidth; canvas.width = size*dpr; canvas.height = size*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); };
    resize(); const obs = new ResizeObserver(resize); obs.observe(canvas);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible && !reduce && !frame) frame = requestAnimationFrame(draw); }); io.observe(canvas);
    const draw = (now: number) => {
      frame = 0; if (!visible) return;
      const s=canvas.clientWidth, c=s/2, t=(now-start)/1000; ctx.clearRect(0,0,s,s); ctx.fillStyle="#080808"; ctx.fillRect(0,0,s,s);
      if (variant===0) { for(let y=20;y<s;y+=24) for(let x=20;x<s;x+=24) { const r=3+4*(.5+.5*Math.sin(x*.045+y*.035+t*1.2)); ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fillStyle="#f2f2ef"; ctx.fill(); } }
      if (variant===1) { for(let i=0;i<160;i++) { const a=i/160*Math.PI*2, n=Math.sin(a*3+t*.6)*8+Math.cos(a*5-t*.4)*5, r=s*.31+n; ctx.beginPath(); ctx.arc(c+Math.cos(a)*r,c+Math.sin(a)*r,1.5,0,Math.PI*2); ctx.fillStyle="#e8e8e4"; ctx.fill(); } }
      if (variant===2) { const r=s*(.28+.045*(.5+.5*Math.sin(t*Math.PI/3))); ctx.shadowBlur=18;ctx.shadowColor="#fff";ctx.beginPath();ctx.arc(c,c,r,0,Math.PI*2);ctx.strokeStyle="#f3f3ed";ctx.lineWidth=3;ctx.stroke();ctx.shadowBlur=0; }
      if (variant===3) { const a=t*.9, r=s*.28*(1+.025*Math.sin(a*3)); ctx.beginPath();ctx.arc(c+Math.cos(a)*r,c+Math.sin(a)*r,5,0,Math.PI*2);ctx.fillStyle="#f3f3ed";ctx.fill(); }
      if (!reduce && visible) frame=requestAnimationFrame(draw);
    };
    if (reduce) draw(start);
    return () => { cancelAnimationFrame(frame); io.disconnect(); obs.disconnect(); };
  }, [variant]);
  return <canvas ref={canvasRef} aria-label={label} role="img" className="aspect-square w-[220px] rounded-xl" />;
}

export default function MotionArt() {
  const [ref, api] = useEmblaCarousel({ align: "start", dragFree: true });
  const [prev, setPrev] = useState(false); const [next, setNext] = useState(false);
  const sync = useCallback(() => { if (api) { setPrev(api.canScrollPrev()); setNext(api.canScrollNext()); } }, [api]);
  useEffect(() => { if (!api) return; sync(); api.on("select", sync); api.on("reInit", sync); return () => { api.off("select", sync); api.off("reInit", sync); }; }, [api, sync]);
  return <section className="mt-6"><div className="relative left-1/2 w-screen -translate-x-1/2"><div ref={ref} className="overflow-hidden pl-[max(20px,calc((100vw_-_520px)/2))]"><div className="flex flex-nowrap gap-6">{about.art.map((name,i)=><figure key={name} className="w-[220px] shrink-0"><ArtCanvas variant={i} label={name} /><figcaption className="mt-3 text-[14px]">{name}</figcaption></figure>)}</div></div></div><div className="mt-5 flex items-center gap-6 text-[14px] text-[#5f6775]"><span className="flex items-center gap-2"><ArrowsHorizontal size={16}/>Drag</span><div className="flex gap-3"><button aria-label="Previous art" disabled={!prev} onClick={() => api?.scrollPrev()} className="disabled:opacity-35"><ArrowLeft size={16}/></button><button aria-label="Next art" disabled={!next} onClick={() => api?.scrollNext()} className="disabled:opacity-35"><ArrowRight size={16}/></button></div></div></section>;
}
