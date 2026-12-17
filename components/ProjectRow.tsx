import Link from "next/link";
import type { Project } from "@/content/projects";

type ProjectRowProps = {
  project: Project;
  index: number;
};

export function ProjectRow({ project, index }: ProjectRowProps) {
  const caseHref = project.caseStudy ? `/work/${project.slug}` : undefined;

  return (
    <li className={`project-row${project.featured ? " project-row--featured" : ""}`}>
      <div className="project-index" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="project-main">
        <div className="project-meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
          {project.caseStudy && <span className="tag tag--case">Case study</span>}
        </div>

        <h2 className="project-title">
          {caseHref ? (
            <Link href={caseHref}>{project.title}</Link>
          ) : project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} repository (opens in a new tab)`}
            >
              {project.title} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            project.title
          )}
        </h2>

        <p className="project-summary">{project.summary}</p>

        {project.contribution && (
          <p className="project-contribution">
            <span>My part</span>
            {project.contribution}
          </p>
        )}

        {project.note && <p className="project-note">{project.note}</p>}
      </div>

      <div className="project-side">
        <div className="project-stack" aria-label="Stack">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <p className="project-team">{project.team}</p>
        <p className="project-role">{project.role}</p>

        <div className="project-links">
          {caseHref && <Link href={caseHref}>Case study →</Link>}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} repository (opens in a new tab)`}
            >
              Repository ↗
            </a>
          )}
          {!caseHref && !project.repo && (
            <span className="project-unlinked">No public repository</span>
          )}
        </div>
      </div>
    </li>
  );
}
