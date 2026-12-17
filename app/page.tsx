import Image from "next/image";
import Link from "next/link";
import { ContactStory } from "@/components/ContactStory";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ProjectFeature } from "@/components/ProjectFeature";
import { featuredProjects } from "@/content/projects";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <div className="page-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />

      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="kicker">Portfolio / 2026</p>
              <h1 className="hero-name" aria-label={site.name}>
                Kenji
                <br />
                Ratanaputra
              </h1>
              <p className="hero-role">{site.role}</p>
              <p className="hero-intro">{site.intro}</p>
              <p className="hero-facts">
                {site.heroFacts.map((fact) => (
                  <span key={fact}>{fact}</span>
                ))}
              </p>
              <div className="actions">
                <Link className="btn btn-solid" href="/work">
                  View work
                </Link>
                <Link className="btn btn-ghost" href="/about">
                  About me
                </Link>
              </div>
              <div className="hero-links">
                <a href={`mailto:${site.email}`} aria-label="Email Kenji">
                  Email
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub (opens in a new tab)"
                >
                  GitHub
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn (opens in a new tab)"
                >
                  LinkedIn
                </a>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram (opens in a new tab)"
                >
                  Instagram
                </a>
              </div>
            </div>

            <div className="portrait-wrap">
              <div className="portrait-frame">
                <Image
                  src={site.photo}
                  alt={`Portrait of ${site.name}`}
                  width={1200}
                  height={1600}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 960px) 340px, 340px"
                  className="portrait-img"
                />
              </div>
              <span className="portrait-caption">Portrait / 2026</span>
            </div>
          </div>
        </section>

        <section className="home-work" id="work">
          <div className="container">
            <div className="section-head split-head">
              <div>
                <p className="kicker chapter-kicker">01 / Selected work</p>
                <h2>Three projects, three kinds of data work.</h2>
              </div>
              <p className="section-copy">
                A pipeline, an evaluation, and an AI system. The full notes,
                decisions, and code pointers live in each case study.
              </p>
            </div>

            {featuredProjects.map((project, index) => (
              <ProjectFeature
                key={project.slug}
                project={project}
                index={index}
                reverse={index % 2 === 1}
              />
            ))}

            <div className="all-work">
              <Link className="text-link" href="/work">
                See all 9 projects <span aria-hidden="true">→</span>
              </Link>
              <p>
                Ruang Puisi, TB Detection, Weather Anomaly, CheckThat!,
                Millionaire, and Wrong-Way stay on the Work page.
              </p>
            </div>
          </div>
        </section>

        <section className="leadership" id="leadership">
          <div className="container">
            <p className="kicker chapter-kicker">02 / Leadership</p>
            <h2 className="quote">“{site.quote}”</h2>
            <p className="leadership-copy">{site.leadership.intro}</p>

            <div className="roles">
              {site.leadership.roles.map((role) => (
                <div className="role" key={role.org}>
                  <p className="role-meta">{role.meta}</p>
                  <h3>{role.org}</h3>
                  <div className="stats">
                    {role.stats.map((stat) => (
                      <div key={stat.label}>
                        <div className="stat-number">{stat.value}</div>
                        <div className="stat-label">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="also">
              <span className="also-label">{site.leadership.also.label}</span>
              <p className="also-text">{site.leadership.also.text}</p>
            </div>
          </div>
        </section>

        <ContactStory />
      </main>

      <Footer />
    </div>
  );
}
