import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { writingArticles } from "@/lib/writing";

export const metadata: Metadata = { title: "Writing & Speaking · Nihal Machhi", description: "Writing and articles by Nihal Machhi." };

export default function WritingIndexPage() {
  return <main className="mx-auto w-full max-w-[640px] px-5 pb-24 pt-10 text-[#24272d] sm:pt-14">
    <Link href="/" className="inline-flex items-center gap-2 text-[14px] text-[#5f6775] outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d]"><ArrowLeft aria-hidden size={16} />Back to home</Link>
    <h1 className="mt-10 text-[40px] font-medium leading-tight tracking-[-0.035em]">Writing &amp; Speaking</h1>
    <div className="mt-10 space-y-8">
      {writingArticles.map((article) => <Link key={article.slug} href={`/writing/${article.slug}`} className="group block outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d]">
        <p className="text-[11px] leading-4 text-[#5f6775]">{article.tag}</p>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-[20px] leading-7 group-hover:underline">{article.title}</h2>
          {article.date && <time className="shrink-0 text-[11px] text-[#5f6775]">{article.date}</time>}
        </div>
        <p className="mt-2 text-[14px] leading-6 text-[#5f6775]">{article.quote} <ArrowUpRight aria-hidden size={14} className="inline" /></p>
      </Link>)}
    </div>
  </main>;
}
