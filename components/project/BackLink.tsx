import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import RevealSection from "./RevealSection";

export default function BackLink({ label }: { label: string }) {
  return <RevealSection className="!mt-0"><Link href="/" className="inline-flex items-center gap-2 text-[14px] text-[#5f6775] outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d]"> <ArrowLeft aria-hidden size={16} />{label}</Link></RevealSection>;
}
