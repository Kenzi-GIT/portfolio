import Link from "next/link";
import { site } from "@/content/site";

export function Nav() {
  return (
    <>
      <span id="top" className="anchor-top" aria-hidden="true" />
      <header className="site-nav">
        <div className="container nav-inner">
          <Link href="/" className="brand" aria-label={`${site.name}, home`}>
            Kenji Ratanaputra<span>.</span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
