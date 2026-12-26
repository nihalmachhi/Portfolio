import RevealSection from "./RevealSection";
export default function ProjectTitle({ title }: { title: string }) {
  return <RevealSection><h1 className="max-w-[500px] text-[44px] font-medium leading-[1.08] tracking-[-0.04em] text-[#24272d]">{title}</h1></RevealSection>;
}
