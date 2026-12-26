import type { ProjectMedia as ProjectMediaType } from "@/lib/projects";
import ProjectMedia from "./ProjectMedia";
import RevealSection from "./RevealSection";
export default function ProjectSolution({ media }: { media: ProjectMediaType }) {
  return <RevealSection><h2 className="mb-6 text-[26px] font-medium leading-8">The solution</h2>{media.description && <p className="mb-6">{media.description}</p>}<ProjectMedia media={media} wide /></RevealSection>;
}
