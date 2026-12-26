import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Reveal from "./Reveal";
export default function Bookshelf() { return <Reveal><p className="text-[13px] text-[#5f6775]">Reading · Manga</p><Link href="/manga" className="mt-2 inline-flex items-center gap-1 text-[20px] hover:underline">Manga <ArrowUpRight size={16} /></Link></Reveal>; }
