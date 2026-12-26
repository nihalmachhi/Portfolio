import Image from "next/image";
import type { ProjectMedia as ProjectMediaType } from "@/lib/projects";

export default function ProjectMedia({ media, wide = false }: { media: ProjectMediaType; wide?: boolean }) {
  if (!media.src && media.showPlaceholder === false) return null;
  const frameClass = `relative w-full overflow-hidden rounded-[14px] bg-[#e9e9e7] ${wide ? "aspect-[16/8]" : "aspect-video"}`;
  return (
    <figure>
      {media.src ? (
        media.kind === "image" ? (
          <div className={frameClass}>
            <Image src={media.src} alt={media.alt} fill sizes="(max-width: 802px) calc(100vw - 40px), 762px" className="object-cover" loading="lazy" />
          </div>
        ) : (
          <video className={frameClass} aria-label={media.alt} src={media.src} controls preload="none" playsInline />
        )
      ) : (
        <div className={`${frameClass} flex items-center justify-center text-[16px] text-[#5f6775]`} role="img" aria-label={`${media.alt}: Coming soon`}>
          Coming soon
        </div>
      )}
      <figcaption className="mt-3 text-center text-[13px] leading-5 text-[#5f6775]">{media.caption}</figcaption>
    </figure>
  );
}
