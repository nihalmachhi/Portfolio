import type { Project } from "@/lib/projects";
import RevealSection from "./RevealSection";
export default function DesignSystem({ content }: { content: Project["designSystem"] }) {
  return <RevealSection><h2 className="mb-6 text-[26px] font-medium leading-8">{content.heading}</h2><div className="space-y-6">{content.subsections.slice(0, 2).map((section, index) => <article key={index}><h3 className="text-[18px] font-medium leading-6">{section.heading}</h3><p className="mt-2">{section.body}</p></article>)}</div></RevealSection>;
}
