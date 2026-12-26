import type { Project } from "@/lib/projects";
import RevealSection from "./RevealSection";
export default function UsersAndRoles({ content }: { content: Project["usersAndRoles"] }) {
  return <RevealSection><h2 className="mb-6 text-[26px] font-medium leading-8">Users and roles</h2><ul className="list-disc space-y-2 pl-6">{content.roles.map((role, index) => <li key={index}>{role}</li>)}</ul><p className="mt-6">{content.dataFlow}</p></RevealSection>;
}
