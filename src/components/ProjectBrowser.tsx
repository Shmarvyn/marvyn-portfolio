"use client";

import { useMemo, useState } from "react";
import { PROJECTS, PROJECT_CATEGORIES, type ProjectCategory } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";
import { Chip } from "./ui";

export function ProjectBrowser() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const visible = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((project) => project.category === filter)),
    [filter],
  );

  return (
    <>
      <div className="page-x pb-10 md:pb-14">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {(["All", ...PROJECT_CATEGORIES] as const).map((category) => (
            <Chip key={category} active={filter === category} onClick={() => setFilter(category)}>
              {category}
            </Chip>
          ))}
        </div>
      </div>

      <section aria-label="Projects" className="page-x pb-24 md:pb-40">
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        </p>
        <ul className="grid grid-cols-1 gap-x-[var(--gutter)] gap-y-14 md:grid-cols-2 md:gap-y-16">
          {visible.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
