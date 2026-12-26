import type { Project } from "@/lib/projects";
import RevealSection from "./RevealSection";
export default function ProjectTLDR({ lines }: { lines: Project["tldr"] }) {
  return <RevealSection className="!mt-8"><div className="border-l-2 border-[#24272d] pl-5"><h2 className="mb-2 text-[16px] font-medium">TL;DR</h2><p>{lines[0]}<br />{lines[1]}</p></div></RevealSection>;
}
