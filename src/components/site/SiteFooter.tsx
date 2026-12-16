import { Link } from "@tanstack/react-router";
import { Globe2, Linkedin, Satellite } from "lucide-react";

import { BRAND } from "@/lib/platform";
import { Logo } from "./Logo";
import { NAV_LINKS } from "./nav";

/** Open public data sources behind every map and number on the site. */
export function DataSourcesStrip() {
  return (
    <section className="border-y border-outline-variant bg-surface-low">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-primary-container text-on-primary-container">
            <Satellite className="size-5" />
          </span>
          <p className="type-title-md">Built on open, global data</p>
        </div>
        <ul className="flex flex-wrap gap-2 md:ml-auto">
          {["ESA Copernicus Sentinel-2", "NASA ASTER", "NASA HLS", "USGS MRDS", "Geological Survey of Pakistan"].map((t) => (
            <li
              key={t}
              className="rounded-sm border border-outline-variant bg-surface-lowest px-3 py-1.5 type-label-lg text-muted-foreground"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface-low">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 type-body-md text-muted-foreground">
            Simple satellite mineral scans, drilling records, and custom mine operations software —
            built for mining teams in any country.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-lowest px-3.5 py-1.5 type-label-lg text-foreground shadow-elev-1">
              <Globe2 className="size-4 text-primary" /> {BRAND.domain}
            </div>
            <a
              href="https://www.linkedin.com/company/techmining-global"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TechMining Global on LinkedIn"
              className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-lowest px-3.5 py-1.5 type-label-lg text-foreground shadow-elev-1 transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Linkedin className="size-4 text-[#0A66C2]" /> LinkedIn
            </a>
          </div>
        </div>

        <div>
          <p className="type-label-sm uppercase text-primary">Solutions</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link to="/exploration" className="type-body-md text-foreground hover:text-primary">
                1. Find Minerals
              </Link>
            </li>
            <li>
              <Link to="/discovery" className="type-body-md text-foreground hover:text-primary">
                2. Drill &amp; Prove
              </Link>
            </li>
            <li>
              <Link to="/post-discovery" className="type-body-md text-foreground hover:text-primary">
                3. Run the Mine
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className="type-body-md text-foreground hover:text-primary">
                Client Dashboard
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="type-label-sm uppercase text-primary">Platform</p>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="type-body-md text-foreground hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="type-label-sm uppercase text-primary">Contact</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link to="/contact" className="type-body-md font-medium text-foreground hover:text-primary">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="type-body-md text-foreground hover:text-primary">
                Request Area Audit
              </Link>
            </li>
            <li>
              <Link to="/partners" className="type-body-md text-foreground hover:text-primary">
                Partner With Us
              </Link>
            </li>
            <li>
              <Link to="/advisor" className="type-body-md text-foreground hover:text-primary">
                AI Site Advisor
              </Link>
            </li>
            <li>
              <Link to="/minerals" className="type-body-md text-foreground hover:text-primary">
                Critical Minerals
              </Link>
            </li>
            <li>
              <Link to="/research" className="type-body-md text-foreground hover:text-primary">
                Research
              </Link>
            </li>
            <li>
              <a
                href="https://wa.me/447337602625"
                target="_blank"
                rel="noopener noreferrer"
                className="type-body-md text-foreground hover:text-primary"
              >
                WhatsApp (+44 7337 602625)
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-outline-variant bg-surface-lowest">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 pt-5 pb-20 type-body-md text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pb-16">
          <span>© {new Date().getFullYear()} {BRAND.name}</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-primary">
              Terms of Service
            </Link>
            <span className="hidden md:inline">Exploration · Discovery · Mine Operations · Worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
