import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

export default function NotFound() {
  return (
    <div className="page-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />

      <main id="main" tabIndex={-1} className="container not-found">
        <p className="kicker">404 / Not found</p>
        <h1>This page does not exist.</h1>
        <p>
          The link may be old, or the page may have moved. Start from Work, or
          go back home.
        </p>
        <div className="actions">
          <Link className="btn btn-solid" href="/work">
            Back to Work
          </Link>
          <Link className="btn btn-ghost" href="/">
            Home
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
