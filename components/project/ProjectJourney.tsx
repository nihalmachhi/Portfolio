import type { Project } from "@/lib/projects";
import ProjectMedia from "./ProjectMedia";
import RevealSection from "./RevealSection";
export default function ProjectJourney({ steps }: { steps: Project["journey"] }) {
  return <RevealSection><h2 className="mb-6 text-[26px] font-medium leading-8">Journey</h2><div className="space-y-10">{steps.map((step, index) => <article key={index} className="space-y-5"><div><h3 className="text-[18px] font-medium leading-6">{step.heading}</h3><p className="mt-3">{step.body}</p></div><ProjectMedia media={step.media} /></article>)}</div></RevealSection>;
}
