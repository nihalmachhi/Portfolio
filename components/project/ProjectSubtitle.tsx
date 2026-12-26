import RevealSection from "./RevealSection";
export default function ProjectSubtitle({ subtitle }: { subtitle: string }) {
  return <RevealSection className="!mt-6"><p className="text-[19px] leading-[28px] text-[#5f6775]">{subtitle}</p></RevealSection>;
}
