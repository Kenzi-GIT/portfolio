import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import {
  caseStudyProjects,
  getProject,
  repoFileUrl,
} from "@/content/projects";

type CaseStudyParams = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudyProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyParams): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project?.caseStudy) {
    return { title: "Case study not found" };
  }

  return {
    title: `${project.title} | Case study`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyParams) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project || !project.caseStudy) {
    notFound();
  }

  const study = project.caseStudy;
  const index = caseStudyProjects.findIndex((item) => item.slug === project.slug);
  const next = caseStudyProjects[(index + 1) % caseStudyProjects.length];

  return (
    <div className="page-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />

      <main id="main" tabIndex={-1}>
        <header className="case-head">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/work">Work</Link>
              <span aria-hidden="true">/</span>
              <span>{project.title}</span>
            </nav>

            <p className="kicker">
              {project.category} / {project.year}
            </p>
            <h1 className="case-title">{project.title}</h1>
            <p className="case-summary">{project.summary}</p>

            <dl className="case-meta">
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Team</dt>
                <dd>{project.team}</dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd>{project.stack.join(" · ")}</dd>
              </div>
              <div>
                <dt>Repository</dt>
                <dd>
                  {project.repo ? (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} repository (opens in a new tab)`}
                    >
                      GitHub <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    "Not linked"
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="container case-body">
          <aside className="case-aside">
            <div>
              <p className="mono-label">At a glance</p>
              <p>{project.summary}</p>
            </div>

            <div>
              <p className="mono-label">My contribution</p>
              <p>{study.contribution}</p>
            </div>

            <div>
              <p className="mono-label">On this page</p>
              <ul className="case-toc">
                <li>
                  <a href="#context">Context</a>
                </li>
                <li>
                  <a href="#data">Data</a>
                </li>
                <li>
                  <a href="#how">How it works</a>
                </li>
                <li>
                  <a href="#stack">Language and stack</a>
                </li>
                <li>
                  <a href="#code">Where to look</a>
                </li>
                <li>
                  <a href="#outcome">Outcome</a>
                </li>
                <li>
                  <a href="#change">What I&apos;d change</a>
                </li>
              </ul>
            </div>
          </aside>

          <div className="case-content">
            <section id="context" className="case-section">
              <h2>Context</h2>
              <p>{study.context}</p>
            </section>

            <section id="data" className="case-section">
              <h2>Data</h2>
              <p>{study.data}</p>
            </section>

            <section id="how" className="case-section">
              <h2>How it works</h2>
              <p className="data-path">
                <span className="mono-label">Data path</span>
                {study.dataPath}
              </p>
              <ol className="case-steps">
                {study.steps.map((step, stepIndex) => (
                  <li className="case-step" key={step.title}>
                    <span className="case-step-index" aria-hidden="true">
                      {String(stepIndex + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section id="stack" className="case-section">
              <h2>Language and stack</h2>
              <div className="tag-list">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </section>

            {project.repo && (
              <section id="code" className="case-section">
                <h2>Where to look</h2>
                <ul className="case-code-list">
                  {study.code.map((item) => (
                    <li key={item.path}>
                      <a
                        href={repoFileUrl(project.repo!, item.path)}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${item.label} on GitHub (opens in a new tab)`}
                      >
                        <span>{item.label}</span>
                        <code>{item.path}</code>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section id="outcome" className="case-section">
              <h2>Outcome</h2>
              <ul className="outcome-list">
                {study.outcome.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="case-section">
              <div className="case-callout">
                <p className="mono-label">My contribution</p>
                <p>{study.contribution}</p>
              </div>
            </section>

            {study.note && (
              <section className="case-section">
                <p className="case-note">{study.note}</p>
              </section>
            )}

            <section id="change" className="case-section">
              <h2>What I&apos;d change</h2>
              <p>{study.limit}</p>
            </section>

            <div className="case-next">
              <Link className="text-link" href="/work">
                ← Back to work
              </Link>
              <Link className="text-link" href={`/work/${next.slug}`}>
                Next case study: {next.title} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
