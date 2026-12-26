import type { Project } from "@/lib/projects";
import RevealSection from "./RevealSection";
export default function ProjectLearnings({ learnings }: { learnings: Project["learnings"] }) {
  return <RevealSection><h2 className="mb-6 text-[26px] font-medium leading-8">Learnings</h2><ol className="space-y-6">{learnings.slice(0, 4).map((item, index) => <li key={index} className="flex gap-4"><span className="pt-0.5 text-[14px] text-[#5f6775]">0{index + 1}</span><div><h3 className="text-[18px] font-medium leading-6">{item.heading}</h3><p className="mt-2">{item.sentences[0]} {item.sentences[1]}</p></div></li>)}</ol></RevealSection>;
}
