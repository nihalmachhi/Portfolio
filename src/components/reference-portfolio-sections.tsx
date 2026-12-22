import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  referenceExperience,
  referencePosts,
} from "@/data/reference-portfolio";
export function DotDivider() {
  return (
    <div className="ref-dots" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

function SectionLabel({ children }: Readonly<{ children: React.ReactNode }>) {
  return <h2 className="ref-label">{children}</h2>;
}

export function WritingRows() {
  return (
    <>
      {referencePosts.map((post) => (
        <Link
          className="ref-line ref-line-link"
          href={`/blogs/${post.slug}`}
          key={post.slug}
        >
          <span>
            <b>{post.title}</b>
          </span>
          <time className="ref-date">{post.date}</time>
        </Link>
      ))}
    </>
  );
}

const projects = [
  { name: "MeshShield", repo: "MeshShield", category: "AI", description: "Offline payment risk simulator using synthetic events.", icon: "site/public/favicon.png" },
  { name: "SentinelMesh", repo: "SentinelMesh", category: "AI", description: "Evidence-linked investigation for suspicious network activity." },
  { name: "TraceForge", repo: "TraceForge", category: "AI", description: "Agent traces, prompt evaluations, and regression checks." },
  { name: "CipherScope", repo: "CipherScope", category: "Backend", description: "Encrypted traffic metadata analysis from packet captures." },
  { name: "GhostNet", repo: "GhostNet", category: "Backend", description: "Contained decoy services for defensive security telemetry." },
  { name: "ProtoMind", repo: "ProtoMind", category: "Backend", description: "Protocol discovery and structure inference from captures." },
  { name: "ChangeShield", repo: "ChangeShield", category: "DevOps", description: "Network topology change and reachability review." },
  { name: "ReplayNet", repo: "ReplayNet", category: "DevOps", description: "Deterministic regression replay for network incidents." },
  { name: "RouteSentinel", repo: "RouteSentinel", category: "DevOps", description: "Offline BGP route checks against protected prefixes." },
  { name: "MeshCompute", repo: "MeshCompute", category: "ML", description: "Durable distributed jobs processed by independent workers." },
  { name: "RouteMesh", repo: "RouteMesh", category: "ML", description: "Observable reverse proxy with health-aware routing." },
  { name: "SyncMesh", repo: "SyncMesh", category: "ML", description: "Offline-first inventory replication across connected nodes." },
  { name: "AgentGate", repo: "AgentGate", category: "Software", description: "Policy checks and audit logs for AI agent payments." },
  { name: "DPI-Engine", repo: "Deep-Packet-Inspection-DPI-Engine", category: "Software", description: "Protocol metadata inspection and filtering for PCAP files." },
  { name: "MeshPay", repo: "MeshPay", category: "Software", description: "Encrypted offline payment packets relayed through a mesh." },
  { name: "OpenHunt", repo: "openhunt", category: "Software", description: "Public job listings filtered into a human-reviewed digest." },
  { name: "Relay", repo: "Relay", category: "Software", description: "Support case retrieval and auditable response recommendations." },
  { name: "TrackitNow", repo: "TrackitNow", category: "Software", description: "Task and habit tracking with streaks and progress views." },
] as const;

function ProjectShowcase() {
  return (
    <div className="ref-work-grid">
      {projects.map((project) => {
        const icon =
          "icon" in project ? project.icon : "assets/readme-icon.png";
        return (
          <a
            className="ref-work-card"
            href={`https://github.com/nihalmachhi/${project.repo}`}
            key={project.name}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.name} on GitHub`}
          >
            <span className="ref-project-icon-wrap" data-tooltip={project.name}>
              <Image
                className="ref-project-icon-image"
                src={`https://raw.githubusercontent.com/nihalmachhi/${project.repo}/main/${icon}`}
                alt=""
                width={76}
                height={76}
                sizes="(max-width: 520px) 64px, 76px"
              />
            </span>
            <b>{project.name}</b>
          </a>
        );
      })}
    </div>
  );
}

export function HomeTab() {
  return (
    <section className="ref-page" aria-label="Home">
      <div className="ref-copy">
        <p>
          I&apos;m a software engineer and third-year CSE (AI/ML) student at
          Parul University, Vadodara. I like building where machine learning,
          AI, networking and full-stack engineering meet, and I learn most by
          making the pieces work together end to end.
        </p>
        <p>
          That curiosity has produced 18 projects so far, including a
          multithreaded packet-inspection engine, an offline UPI payment
          protocol, an encrypted-traffic analyser and a honeypot lab.
        </p>
        <p>
          I also solve problems competitively. I&apos;m a LeetCode Knight
          (contest rating 2066, top 1.86%), a HackerRank 4★ problem solver with
          3★ in Java, and I&apos;ve solved 600+ problems across platforms. I was
          runner-up at KananHack 2026.
        </p>
        <p>
          Open to internships and interesting projects. {" "}
          <a href="mailto:nihalmachhi11@gmail.com">Say hello</a>, or find me on{" "}
          <a href="https://github.com/nihalmachhi">GitHub</a>{" "}
          <span className="ref-nowrap">
            or <a href="https://linkedin.com/in/nihalmachhi">LinkedIn</a>.
          </span>
        </p>
      </div>

      <DotDivider />
      <SectionLabel>Work</SectionLabel>
      <ProjectShowcase />

      <DotDivider />
      <SectionLabel>Experience</SectionLabel>
      {referenceExperience.map((item) => (
        <div className="ref-experience" key={item.title}>
          <div className="ref-line">
            <span>
              <b>{item.title}</b>
              <span className="ref-muted"> &nbsp;{item.org}</span>
            </span>
            <time className="ref-date">{item.period}</time>
          </div>
          <ul className="ref-experience-bullets">
            {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
        </div>
      ))}

      <DotDivider />
      <SectionLabel>Writing</SectionLabel>
      <WritingRows />
    </section>
  );
}

type ProjectCategory = "All" | "AI" | "Backend" | "DevOps" | "ML" | "Software";

const projectFilters: { label: string; category: ProjectCategory; count: number }[] = [
  { label: "All", category: "All", count: 18 },
  { label: "AI", category: "AI", count: 3 },
  { label: "Backend", category: "Backend", count: 3 },
  { label: "DevOps", category: "DevOps", count: 3 },
  { label: "ML", category: "ML", count: 3 },
  { label: "Software", category: "Software", count: 6 },
];

export function ProjectsTab() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const visibleProjects = activeCategory === "All"
    ? projects
    : projects.filter((project) => project.category === activeCategory);
  return (
    <section className="ref-page ref-projects-page" aria-label="Projects">
      <div className="ref-project-filters" role="group" aria-label="Filter projects by engineering area">
        {projectFilters.map((filter) => (
          <button
            className={activeCategory === filter.category ? "ref-project-filter is-active" : "ref-project-filter"}
            key={filter.category}
            type="button"
            aria-pressed={activeCategory === filter.category}
            onClick={() => setActiveCategory(filter.category)}
          >
            {filter.label}<span>{filter.count}</span>
          </button>
        ))}
      </div>

      <SectionLabel>Project details</SectionLabel>
      <div className="ref-project-overview-list">
        {visibleProjects.map((project) => {
          const icon = "icon" in project ? project.icon : "assets/readme-icon.png";
          return (
            <a
              className="ref-project-overview-row"
              href={`https://github.com/nihalmachhi/${project.repo}`}
              key={project.name}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.name} on GitHub`}
            >
              <span className="ref-project-icon-wrap">
                <Image
                  className="ref-project-overview-icon"
                  src={`https://raw.githubusercontent.com/nihalmachhi/${project.repo}/main/${icon}`}
                  alt=""
                  width={44}
                  height={44}
                  sizes="44px"
                />
              </span>
              <b>{project.name}</b>
              <span className="ref-slash">/</span>
              <span className="ref-project-overview-description">{project.description}</span>
              <span className="ref-project-overview-category">{project.category}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

export function WritingTab() {
  return (
    <section className="ref-page" aria-label="Writing">
      <p className="ref-intro">
        Notes on engineering, design, and learning in public.
      </p>
      <div className="ref-writing-list">
        <WritingRows />
      </div>
    </section>
  );
}
