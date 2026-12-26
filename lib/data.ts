// Edit everything here. Put images in /public and set `image: "/name.png"`.  
export const me = { name: "Nihal Machhi", role: "Open-Source Contributor", company: "@Juspay Neurolink ", years: "~1 year",
  email: "nihalmachhi11@gmail.com", linkedin: "https://www.linkedin.com/in/nihalmachhi/", github: "https://github.com/nihalmachhi", resume: "/NihalMachhi-SWE-Intern.pdf", avatar: "/nihalmachhi.webp",
  intro: "Software Engineer passionate about building things that matter. I enjoy exploring systems, solving challenging problems, and turning ideas into reliable products through code",
  about: "I’m a product designer who works from research through launch. I’m most useful when a product has a lot of data, several user roles and a messy workflow that needs one clear path." };
export type WorkItem = { slug: string; title: string; role: string; year: string; image: string; icon: "lock" | "progress" | null };
type Card = { title: string; meta: string; text?: string; image?: string };
export const work: WorkItem[] = [
  { slug: "meshcompute", title: "MeshCompute", role: "Software Engineer", year: "2024", image: "/work/meshcompute-sky-stall.webp", icon: null },
  { slug: "routemesh", title: "RouteMesh", role: "Software Engineer", year: "2025", image: "/work/routemesh-sakura-crossing.webp", icon: null },
  { slug: "syncmesh", title: "SyncMesh", role: "Software Engineer", year: "2026", image: "/work/syncmesh-kyoto-in-sync.webp", icon: null },
];
export const journey: Card[] = [
  { meta: "2023 – Present", title: "Company One", text: "Led design for a data dashboard." },
  { meta: "2022 – 2023", title: "Company Two", text: "Owned the cross-platform design system." },
  { meta: "2021 – 2022", title: "Company Three", text: "Research, journeys and interfaces." }];
export const art: Card[] = ["Not you", "Embrace chaos", "Breathe", "Imperfection"].map(title => ({ title, meta: "" }));
export const tools = ["Figma", "Framer", "Blender", "After Effects"];
export const writing = [["Design · Systems","Your article title","13 Nov 2026"],["Talk · AI","Your talk title","23 Oct 2026"]];
