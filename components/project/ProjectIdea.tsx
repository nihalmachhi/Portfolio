import type { Project } from "@/lib/projects";
import ProjectMedia from "./ProjectMedia";
import RevealSection from "./RevealSection";
export default function ProjectIdea({ idea }: { idea: Project["idea"] }) {
  return <RevealSection className="space-y-6"><div><h2 className="text-[26px] font-medium leading-8">Idea</h2><h3 className="mt-6 text-[18px] font-medium leading-6">{idea.heading}</h3><p className="mt-3">{idea.body}</p></div><ProjectMedia media={idea.media} /></RevealSection>;
}
