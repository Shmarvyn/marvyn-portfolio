import { PUBLISHED_PROJECTS } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";

export function ProjectBrowser() {
  return (
    <section aria-label="Projects" className="page-x pb-24 md:pb-40">
      <ul className="grid grid-cols-1 gap-x-[var(--gutter)] gap-y-14 md:grid-cols-2 md:gap-y-16">
        {PUBLISHED_PROJECTS.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
