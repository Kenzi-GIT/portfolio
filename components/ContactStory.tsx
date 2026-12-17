import { site } from "@/content/site";

export function ContactStory() {
  return (
    <section className="contact-story" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <p className="kicker chapter-kicker">03 / Contact</p>
        <h2 id="contact-title">Bring me the messy part.</h2>
        <p className="contact-story-copy">
          Unclear sources, suspicious joins, a dashboard nobody trusts. I like
          the work that makes the numbers defensible. If you have a dataset
          that needs a careful look, or a data team that needs another pair of
          hands, my email is below.
        </p>
        <a
          className="btn btn-solid contact-story-email"
          href={`mailto:${site.email}`}
        >
          {site.email}
        </a>
      </div>
    </section>
  );
}
