import type { ProjectMedia as ProjectMediaType } from "@/lib/projects";
import ProjectMedia from "./ProjectMedia";
import RevealSection from "./RevealSection";
export default function HeroMedia({ media }: { media: ProjectMediaType }) {
  return <RevealSection className="!mt-12"><ProjectMedia media={media} /></RevealSection>;
}
