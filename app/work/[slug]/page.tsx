import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import BackLink from "@/components/project/BackLink";
import DesignSystem from "@/components/project/DesignSystem";
import HeroMedia from "@/components/project/HeroMedia";
import NextProject from "@/components/project/NextProject";
import PageMotion from "@/components/project/PageMotion";
import ProjectFacts from "@/components/project/ProjectFacts";
import ProjectGoal from "@/components/project/ProjectGoal";
import ProjectIdea from "@/components/project/ProjectIdea";
import ProjectIntro from "@/components/project/ProjectIntro";
import ProjectJourney from "@/components/project/ProjectJourney";
import ProjectLearnings from "@/components/project/ProjectLearnings";
import ProjectSolution from "@/components/project/ProjectSolution";
import ProjectSubtitle from "@/components/project/ProjectSubtitle";
import ProjectTitle from "@/components/project/ProjectTitle";
import ProjectTLDR from "@/components/project/ProjectTLDR";
import UsersAndRoles from "@/components/project/UsersAndRoles";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <PageMotion>
      <BackLink label="Back to selected work" />
      <ProjectTitle title={project.title} />
      <ProjectSubtitle subtitle={project.subtitle} />
      <ProjectTLDR lines={project.tldr} />
      <HeroMedia media={project.heroMedia} />
      <ProjectFacts facts={project.facts} />
      <ProjectIntro intro={project.intro} />
      <ProjectGoal goal={project.goal} />
      <ProjectSolution media={project.solution} />
      <ProjectIdea idea={project.idea} />
      <UsersAndRoles content={project.usersAndRoles} />
      <ProjectJourney steps={project.journey} />
      <DesignSystem content={project.designSystem} />
      <ProjectLearnings learnings={project.learnings} />
      <NextProject next={project.next} label="Next" />
    </PageMotion>
  );
}
