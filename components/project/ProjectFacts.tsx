import type { Project } from "@/lib/projects";
import RevealSection from "./RevealSection";
export default function ProjectFacts({ facts }: { facts: Project["facts"] }) {
  return <RevealSection className="!mt-10"><dl className="grid grid-cols-1 gap-5 border-y border-[#e5e5e2] py-5 sm:grid-cols-3 sm:gap-8">
    {([ ["Role", facts.role], ["Scope", facts.scope], ["Timeline", facts.timeline] ] as const).map(([label, value]) => <div key={label}><dt className="text-[13px] text-[#5f6775]">{label}</dt><dd className="mt-1 text-[15px] leading-6">{value}</dd></div>)}
  </dl></RevealSection>;
}
