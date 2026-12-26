"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy } from "@phosphor-icons/react";
import { me } from "@/lib/data";
export default function Intro() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard.writeText(me.email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); });
  return (<section className="col relative mt-10 pb-16 sm:mt-[65px]">
    <h1 className="relative flex h-7 items-center gap-1.5 text-xl">Hey, I am
      <button className="flex items-center gap-2" onPointerEnter={() => setOpen(true)} onPointerLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
        <Image src={me.avatar} alt="" width={24} height={24} className="size-6 rounded-md object-cover" />{me.name}</button>
      <AnimatePresence>{open && <motion.span initial={{ opacity: 0, y: 8, scale: .9, rotate: -6 }} animate={{ opacity: 1, y: 0, scale: 1, rotate: -2 }} exit={{ opacity: 0, y: 8 }}
        className="absolute bottom-full left-16 flex w-max items-center gap-3 rounded-xl bg-gradient-to-br from-white to-violet-100 p-2 pr-5 text-sm shadow-xl">
        <Image src={me.avatar} alt="" width={48} height={48} className="size-12 rounded-lg object-cover" /><span>{me.name}<br /><span className="muted text-xs">{me.role}</span></span></motion.span>}</AnimatePresence>
    </h1>
    <p className="muted mt-0.5 text-[15px] leading-[22px]">{me.role} <b>{me.company}</b> • {me.years}</p>
    <p className="mt-[13px] leading-[24.4px]">{me.intro}</p>
    <p className="muted mt-9 flex items-center gap-1.5 text-[15px] leading-[22px]">
      <button onClick={copy} aria-label="Copy email">{copied ? <Check /> : <Copy />}</button>
      <a href={`mailto:${me.email}`}>{me.email}</a> ·
      <a href={me.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1">LinkedIn <ArrowUpRight className="text-xs" /></a> ·
      <a href={me.github} target="_blank" rel="noreferrer" className="flex items-center gap-1">GitHub <ArrowUpRight className="text-xs" /></a></p>
  </section>);
}
