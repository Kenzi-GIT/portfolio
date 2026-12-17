import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { WorkExplorer } from "@/components/WorkExplorer";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Nine projects across analysis, NLP, AI, computer vision, and machine learning. Three have full case studies.",
};

export default function WorkPage() {
  return (
    <div className="page-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />

      <main id="main" tabIndex={-1}>
        <header className="page-head">
          <div className="container">
            <p className="kicker">Work / 2025 - 2026</p>
            <h1>Nine projects, three case studies.</h1>
            <p className="page-intro">
              Analysis, NLP, AI, computer vision, and machine learning. Three
              have full notes; the rest link to their repositories.
            </p>
          </div>
        </header>

        <section className="work-section">
          <div className="container">
            <WorkExplorer />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
