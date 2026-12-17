"use client";

import { useState } from "react";
import {
  categories,
  projects,
  type CategoryFilter,
} from "@/content/projects";
import { ProjectRow } from "./ProjectRow";

export function WorkExplorer() {
  const [active, setActive] = useState<CategoryFilter>("All");

  const visible =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <div className="work-explorer">
      <div className="work-tools">
        <div className="filter-group" role="group" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className="filter-btn"
              aria-pressed={active === category}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="work-count" aria-live="polite">
          {visible.length} {visible.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {visible.length > 0 ? (
        <ol className="project-list">
          {visible.map((project) => (
            <ProjectRow
              key={project.slug}
              project={project}
              index={projects.indexOf(project)}
            />
          ))}
        </ol>
      ) : (
        <p className="work-empty">No projects in this category yet.</p>
      )}
    </div>
  );
}
