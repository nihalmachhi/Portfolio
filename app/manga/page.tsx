import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import MangaShelf from "@/components/MangaShelf";
import FooterClock from "@/components/FooterClock";

export const metadata = { title: "Manga · Nihal Machhi", description: "A few manga I've read and keep coming back to." };
export default function MangaPage() {
  return <main className="col pt-[38px] text-[#24272d]">
    <Link href="/about" className="inline-flex items-center gap-2 text-[14px] text-[#5f6775] outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d]"><ArrowLeft size={16} />Back</Link>
    <header className="mt-5"><h1 className="text-[19px] font-medium leading-6">Manga</h1><p className="mt-1 text-[15px] text-[#5f6775]">A few manga I&apos;ve read and keep coming back to.</p></header>
    <MangaShelf />
    <FooterClock />
  </main>;
}
