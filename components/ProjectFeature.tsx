import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { ExpertSystemFigure } from "./ExpertSystemFigure";

type ProjectFeatureProps = {
  project: Project;
  index: number;
  reverse?: boolean;
};

export function ProjectFeature({
  project,
  index,
  reverse = false,
}: ProjectFeatureProps) {
  const study = project.caseStudy;

  if (!study) {
    return null;
  }

  return (
    <article className={`project${reverse ? " project--reverse" : ""}`}>
      <figure className="visual">
        <div className="visual-media">
          {project.cover ? (
            <Image
              src={project.cover}
              alt={project.coverAlt ?? `${project.title} visual`}
              fill
              sizes="(max-width: 960px) 100vw, 55vw"
              style={{ objectFit: "contain" }}
            />
          ) : (
            <ExpertSystemFigure />
          )}
        </div>
        <figcaption className="visual-caption">
          {project.coverCaption ?? "Schematic / real app screenshot pending"}
        </figcaption>
      </figure>

      <div className="project-copy">
        <p className="project-kicker">
          <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
          <span>{project.category}</span>
          <span>{project.year}</span>
          <span>{project.team}</span>
        </p>

        <h3>
          <Link href={`/work/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="project-summary">{project.summary}</p>

        <div className="tag-list">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <p className="project-part">
          <span>My part</span>
          {project.homeContribution ?? study.contribution}
        </p>

        <Link className="text-link" href={`/work/${project.slug}`}>
          Read case study <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
