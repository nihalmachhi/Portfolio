import type { Project } from "@/lib/projects";
import RevealSection from "./RevealSection";
export default function ProjectIntro({ intro }: { intro: Project["intro"] }) {
  return <RevealSection className="space-y-6"><p className="max-w-[700px] text-[26px] leading-[1.3] tracking-[-0.02em]">{intro.statement}</p><p>{intro.responsibility}</p></RevealSection>;
}
