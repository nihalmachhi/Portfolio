import type { Project } from "@/lib/projects";
import RevealSection from "./RevealSection";
export default function ProjectGoal({ goal }: { goal: Project["goal"] }) {
  return <RevealSection><h2 className="mb-6 text-[26px] font-medium leading-8">The goal</h2>
    <ol className="space-y-6">{goal.items.slice(0, 2).map((item, index) => <li key={index} className="flex gap-4"><span className="pt-0.5 text-[14px] text-[#5f6775]">0{index + 1}</span><div><h3 className="text-[18px] font-medium leading-6">{item.heading}</h3><p className="mt-2">{item.description}</p></div></li>)}</ol>
    <div className="mt-8 space-y-4">{goal.questions.slice(0, 2).map((question, index) => <p key={index} className="border-l border-[#d8d8d5] pl-4 text-[#5f6775]">{question.startsWith("How might we") ? question : `How might we: ${question}`}</p>)}</div>
  </RevealSection>;
}
