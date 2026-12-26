import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/lib/projects";
import RevealSection from "./RevealSection";
export default function NextProject({ next, label }: { next: Project["next"]; label: string }) {
  return <RevealSection><p className="text-[13px] text-[#5f6775]">{label}</p><Link href={`/work/${next.slug}`} className="mt-2 inline-flex items-center gap-3 text-[26px] font-medium leading-8 outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d]">{next.title}<ArrowRight aria-hidden size={20} /></Link></RevealSection>;
}
