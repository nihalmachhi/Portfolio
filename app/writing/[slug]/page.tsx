import { readFile } from "node:fs/promises";
import { join } from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import ArticleMotion from "@/components/writing/ArticleMotion";
import ArticleMarkdown from "@/components/writing/ArticleMarkdown";
import { writingArticles } from "@/lib/writing";

type PageProps = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return writingArticles.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const article = writingArticles.find((item) => item.slug === slug);
  return article ? { title: `${article.title} · Nihal Machhi`, description: article.quote } : {};
}

export default async function WritingPage({ params }: PageProps) {
  const { slug } = await params;
  const article = writingArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  const next = writingArticles.find((item) => item.slug !== article.slug)!;
  const source = await readFile(join(process.cwd(), "content/writing", article.file), "utf8");
  const withoutTitleAndQuote = source.replace(/^# .+\n+\*[^\n]+\*\n*/m, "");
  const [body, references] = withoutTitleAndQuote.split(/^### References and further reading\s*$/m, 2);

  return <ArticleMotion>
    <Link href="/writing" className="inline-flex items-center gap-2 text-[14px] text-[#5f6775] outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d]"><ArrowLeft aria-hidden size={16} />All writing</Link>
    <header className="mt-10">
      <h1 className="max-w-[580px] text-[40px] font-medium leading-[1.12] tracking-[-0.035em]">{article.title}</h1>
      {article.date && <time className="mt-4 block text-[13px] text-[#5f6775]">{article.date}</time>}
      {article.quote && <p className="mt-6 text-[19px] italic leading-7 text-[#5f6775]">{article.quote}</p>}
    </header>
    <article className="mt-8"><ArticleMarkdown source={body} /></article>
    {references && <section className="mt-14"><h2 className="mb-4 text-[24px] font-medium leading-8">References</h2><ArticleMarkdown source={references} /></section>}
    <nav aria-label="Article navigation" className="mt-14 border-t border-[#e5e5e2] pt-6">
      <p className="text-[13px] text-[#5f6775]">Next</p>
      <Link href={`/writing/${next.slug}`} className="mt-2 inline-flex items-center gap-2 text-[20px] leading-7 outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d]">{next.title}<ArrowRight aria-hidden size={18} /></Link>
    </nav>
  </ArticleMotion>;
}
