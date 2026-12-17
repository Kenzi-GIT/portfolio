import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Kenji Ratanaputra is a Computer Science student at UGM focused on data science, machine learning, and systems that show their work.",
};

export default function AboutPage() {
  return (
    <div className="page-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />

      <main id="main" tabIndex={-1}>
        <header className="page-head about-head">
          <div className="container about-grid">
            <div>
              <p className="kicker">About / 2026</p>
              <h1>Data work that shows its work.</h1>
              <p className="page-intro">
                I am a Computer Science student at UGM. I like data work that
                can be inspected: the source, the transformation, the check,
                and the code. I am currently interning at Diskominfo Kulon
                Progo, where I work on an operational agriculture dashboard.
              </p>
            </div>

            <aside className="about-note" aria-label="Quick facts">
              <dl>
                <div>
                  <dt>Based</dt>
                  <dd>{site.location}</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Data pipelines, analysis, and AI systems</dd>
                </div>
                <div>
                  <dt>Currently</dt>
                  <dd>Intern at Diskominfo Kulon Progo</dd>
                </div>
                <div>
                  <dt>Education</dt>
                  <dd>
                    {site.education.program}, {site.education.school}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </header>

        <section className="about-section">
          <div className="container">
            <div className="section-head">
              <p className="kicker">01 / Experience</p>
              <h2>Work, leadership, and the boring parts that matter.</h2>
            </div>

            <ol className="timeline">
              {site.experience.map((item) => (
                <li
                  className="timeline-row"
                  key={`${item.period}-${item.role}`}
                >
                  <span className="timeline-period">{item.period}</span>
                  <div>
                    <h3 className="timeline-role">
                      {item.role}, {item.org}
                    </h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="about-section about-section--paper"
          aria-label="Leadership and community"
        >
          <div className="container">
            <div className="section-head">
              <p className="kicker">02 / Leadership and community</p>
              <blockquote className="quote">“{site.quote}”</blockquote>
            </div>

            <div className="leadership-about">
              <p className="leadership-about-copy">
                Volunteering is where I learned to coordinate, listen, and
                follow through, from 49 volunteers at Borobudur to community
                service with Kamadhis. Data work is collaborative in the same
                way.
              </p>

              <ul className="volunteer-list">
                {site.volunteer.map((item) => (
                  <li className="volunteer-row" key={item.role}>
                    <span>{item.role}</span>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="about-section">
          <div className="container">
            <div className="section-head">
              <p className="kicker">03 / Toolbox</p>
              <h2>Tools I have used on real work.</h2>
            </div>

            <div className="toolbox-grid">
              {site.skills.map((group) => (
                <div className="toolbox-group" key={group.group}>
                  <h3>{group.group}</h3>
                  <div className="tag-list">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="credentials-grid">
              <div className="credential">
                <p className="mono-label">Certification</p>
                <h3>{site.certification.name}</h3>
                <p>
                  {site.certification.code} · issued {site.certification.issued}{" "}
                  · valid through {site.certification.valid}
                </p>
              </div>

              <div className="credential">
                <p className="mono-label">Education</p>
                <h3>{site.education.school}</h3>
                <p>
                  {site.education.program} · {site.education.note}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section about-section--paper">
          <div className="container">
            <div className="section-head">
              <p className="kicker">04 / How I work</p>
              <h2>Three habits the projects keep proving.</h2>
            </div>

            <ol className="work-principles">
              {site.howIWork.map((item, index) => (
                <li key={item}>
                  <span className="work-principles-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
