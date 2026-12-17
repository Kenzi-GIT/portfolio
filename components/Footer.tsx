import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-bottom">
        <span className="footer-left">
          {site.name}, {site.location}
        </span>

        <div className="footer-links">
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn (opens in a new tab)"
          >
            LinkedIn
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub (opens in a new tab)"
          >
            GitHub
          </a>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
