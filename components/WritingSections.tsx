import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { writingArticles } from "@/lib/writing";

export function HomeWritingSections() {
  return (
    <div className="col pt-[32px]">
      <section aria-labelledby="tools-heading">
        <h2 id="tools-heading" className="text-[15px] font-medium">Tools I've built</h2>
        <a href="https://github.com/nihalmachhi/Clarivo" target="_blank" rel="noreferrer" className="mt-5 inline-block outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d]">
          <p className="flex items-center gap-1 text-[20px] leading-7 hover:underline">Clarivo <ArrowUpRight aria-hidden size={16} /></p>
          <p className="text-[11px] leading-4 text-[#5f6775]">Claude skill</p>
        </a>
      </section>
      <section aria-labelledby="writing-heading" className="mt-[70px]">
        <h2 id="writing-heading" className="text-[15px] font-medium">Writing &amp; Speaking</h2>
        <div className="mt-6 space-y-[30px]">
          {writingArticles.map((article) => (
            <Link key={article.slug} href={`/writing/${article.slug}`} className="group flex items-start justify-between gap-4 outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d]">
              <div className="min-w-0 flex-1">
                <p className="text-[11px] leading-4 text-[#5f6775]">{article.tag}</p>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[20px] leading-7 group-hover:underline">{article.title}</p>
                  {article.date && <time className="shrink-0 text-[11px] leading-4 text-[#5f6775]">{article.date}</time>}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
