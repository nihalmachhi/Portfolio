import Image from "next/image";
import { about } from "@/lib/about";
import Reveal from "./Reveal";
export default function Profile() {
  const p = about.profile;
  return <Reveal className="!mt-10"><div className="flex items-start gap-5"><Image src={p.image} alt={p.name} width={64} height={64} className="size-16 shrink-0 rounded-2xl object-cover" /><div><h1 className="text-[26px] font-medium leading-8">{p.name}</h1><p className="mt-1 text-[14px] text-[#5f6775]">{p.roleAndExperience}</p><p className="mt-4">{p.bio}</p><p className="mt-3">{p.current}</p></div></div></Reveal>;
}
