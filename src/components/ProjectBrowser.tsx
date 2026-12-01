"use client";

import { useMemo, useState } from "react";
import { PROJECTS, PROJECT_CATEGORIES, type Project, type ProjectCategory } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";
import { Chip } from "./ui";

function toRows(projects: Project[]) {
  const rows: Project[][] = [];
  for (let i = 0; i < projects.length; i += 2) rows.push(projects.slice(i, i + 2));
  return rows;
}

export function ProjectBrowser() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const visible = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  );
  const rows = useMemo(() => toRows(visible), [visible]);

  return (
    <>
      <div className="page-x pb-12 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 md:gap-x-[var(--gutter)]">
          <div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2 md:col-span-9 md:col-start-4"
          >
            {(["All", ...PROJECT_CATEGORIES] as const).map((category) => (
              <Chip key={category} active={filter === category} onClick={() => setFilter(category)}>
                {category}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <section aria-label="Projects" className="page-x flex flex-col gap-14 pb-24 md:gap-24 md:pb-40">
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        </p>
        {rows.map((row, r) => {
          const mirrored = r % 2 === 1;
          const [first, second] = row;
          const sizes: readonly ("large" | "small")[] = !second
            ? (["large"] as const)
            : mirrored
              ? (["small", "large"] as const)
              : (["large", "small"] as const);
          return (
            <div key={`${filter}-${r}`} className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-x-[var(--gutter)]">
              <div className={`${sizes[0] === "large" ? "md:col-span-7" : "md:col-span-5"}`}>
                <ProjectCard project={first} size={sizes[0]} />
              </div>
              {second && (
                <div
                  className={`md:mt-[120px] ${
                    sizes[1] === "large" ? "md:col-span-7" : "md:col-span-5"
                  }`}
                >
                  <ProjectCard project={second} size={sizes[1]} />
                </div>
              )}
            </div>
          );
        })}
      </section>
    </>
  );
}
