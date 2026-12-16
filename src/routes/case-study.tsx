import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Compass,
  Cpu,
  Database,
  Download,
  Globe2,
  Layers,
  MapPin,
  Radar,
  Server,
  ShieldAlert,
  Sparkles,
  UserCheck,
} from "lucide-react";

import {
  CASE_STUDY_METRICS,
  CaseStudyGallery,
  PLUGIN_CASE_STUDIES,
} from "@/components/site/CaseStudyShowcase";
import { CtaBand } from "@/components/site/CtaBand";
import { PageIntro, SectionLabel } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/case-study")({
  head: () => ({
    meta: [
      { title: "Case Study: Global Mining Intelligence — TechMining Global" },
      {
        name: "description",
        content:
          "How TechMining Global integrated 44,929 global mining polygon records across 258 countries into a centralized PostGIS, GeoServer, and OpenLayers WebGIS platform.",
      },
      { property: "og:title", content: "Case Study: Global Mining Intelligence — TechMining Global" },
      {
        property: "og:description",
        content:
          "Enterprise geospatial platform integrating 44,929 mining polygon records with OGC WMS/WFS services, country summaries, and administrative boundaries.",
      },
      { property: "og:type", content: "article" },
    ],
  }),
  component: CaseStudyPage,
});

const META_CARDS = [
  { label: "Industry", value: "Mining, Mineral Resources & Geospatial Intelligence" },
  { label: "Geographic Scope", value: "Worldwide (258 ISO-3 Country Summaries)" },
  { label: "Platform", value: "Interactive WebGIS / Mining Intelligence" },
  { label: "Technology", value: "GIS • PostGIS • GeoServer • OpenLayers" },
];

const CHALLENGES = [
  "Mining-related spatial datasets are frequently fragmented across disparate sources, schemas, and file formats.",
  "Comparing the geographic distribution of mapped mining features across countries and jurisdictions is slow without unified summaries.",
  "Desktop-only GIS workflows restrict convenient browser-based exploration for non-GIS stakeholders and executives.",
  "Raw spatial records require consistent coordinate reference systems (CRS), geometry validation, and structured storage before publication.",
];

const SOLUTIONS = [
  {
    title: "Global Mining Spatial Database",
    body: "A centralized PostgreSQL/PostGIS environment stores and manages integrated mining polygon records for fast spatial querying and visualization.",
  },
  {
    title: "Interactive Global Mapping",
    body: "A browser-based OpenLayers interface supports seamless exploration from global scale down to individual site polygons.",
  },
  {
    title: "Country-Level Intelligence",
    body: "Structured country summary layers and charts provide immediate visibility into the distribution of mapped mining features.",
  },
  {
    title: "Administrative Geographic Context",
    body: "Country and first-level administrative boundary datasets place every mapped polygon accurately within its legal jurisdiction.",
  },
  {
    title: "OGC Geospatial Feature Services",
    body: "GeoServer publishes spatial layers through standardized OGC WMS and WFS services for reliable map rendering and feature inspection.",
  },
];

const CAPABILITIES = [
  "Global visualization of ~44,929 mining polygon features",
  "Interactive geographic exploration & geodesic area inspection",
  "Country-level summaries across 258 ISO-3 country codes",
  "First-level administrative boundary integration for context",
  "Satellite imagery & OpenStreetMap basemap switching",
  "Standardized OGC WMS & WFS delivery via GeoServer",
  "Centralized spatial data management with PostgreSQL & PostGIS",
  "Modular containerized foundation for future analytical layers",
];

const TECH_STACK = [
  { component: "Spatial Database", approach: "PostgreSQL and PostGIS" },
  { component: "Geospatial Server", approach: "GeoServer" },
  { component: "Web Mapping", approach: "OpenLayers and JavaScript" },
  { component: "Geospatial Standards", approach: "OGC Web Map Service (WMS) and Web Feature Service (WFS)" },
  {
    component: "Data Engineering",
    approach: "Spatial ETL, coordinate reference system management, geometry validation & boundary integration",
  },
  { component: "Deployment", approach: "Docker-based container architecture" },
];

const WORKFLOW_STEPS = [
  "Prepare and validate the global mining polygon dataset.",
  "Transform and standardize spatial records for database integration (EPSG:3857).",
  "Load and manage spatial tables in a dedicated PostGIS schema.",
  "Publish spatial tables and summary views through GeoServer.",
  "Build the interactive OpenLayers WebGIS interface and connect it to OGC services.",
  "Integrate country-level summaries and first-level administrative boundary layers.",
  "Establish a modular, containerized architecture for future mining intelligence capabilities.",
];

const OUTCOMES = [
  "Centralized management of the integrated ~44,929-polygon mining dataset.",
  "Browser-based access to global spatial visualization without desktop GIS software.",
  "Structured country-level geographic summaries and CSV attribute exports.",
  "Consistent integration of administrative reference boundaries.",
  "A service-oriented architecture ready to support future enterprise expansion.",
];

const ROADMAP_ITEMS = [
  "Geological & mineral occurrence datasets",
  "Multi-spectral satellite remote sensing products",
  "Geophysical survey & anomaly layers",
  "Drone mapping & high-resolution photogrammetry",
  "SLAM-based underground & site spatial acquisition",
];

function CaseStudyPage() {
  useEffect(() => {
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 pt-6 sm:px-6">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/">
            <ArrowLeft /> Back to Home
          </Link>
        </Button>
        <Button variant="outline" size="sm" asChild>
          <a href="/TechMining-Global-Company-Deck.pdf" download="TechMining-Global-Company-Deck.pdf">
            <Download /> Download Company Deck (PDF)
          </a>
        </Button>
      </div>

      <PageIntro
        label="Case Study · Global Mining Intelligence"
        title={
          <>
            A geospatial platform for exploring{" "}
            <span className="text-primary">global mining data.</span>
          </>
        }
      >
        TECHMINING Global is an enterprise-oriented WebGIS platform bringing approximately 44,929 global
        mining polygon records and 258 country-level summaries into a centralized, interactive browser
        environment.
      </PageIntro>

      {/* Metadata strip */}
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {META_CARDS.map((m) => (
            <div key={m.label} className="card-filled p-4">
              <p className="type-label-sm uppercase tracking-[0.08em] text-primary">{m.label}</p>
              <p className="mt-1.5 type-title-sm text-foreground">{m.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Dashboard Gallery */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <CaseStudyGallery />
      </section>

      {/* Implementation Snapshot + Disclaimer */}
      <section className="border-y border-outline-variant bg-surface-low py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionLabel>07 · Implementation Snapshot</SectionLabel>
          <h2 className="mt-3 type-headline-lg text-foreground">
            Structured global spatial coverage, verified at load time.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CASE_STUDY_METRICS.map((m) => (
              <div key={m.label} className="card-elevated p-6">
                <p className="type-display-sm text-primary">{m.value}</p>
                <p className="mt-2 type-body-md text-muted-foreground">{m.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-start gap-3 rounded-[16px] border border-outline-variant bg-surface-lowest p-4">
            <ShieldAlert className="mt-0.5 size-5 shrink-0 text-primary" />
            <p className="type-body-md text-muted-foreground">
              <strong className="text-foreground">Data Scope Note:</strong> These figures describe the
              current integrated dataset and country-level summary layer. They should not be interpreted
              as counts of verified active mines, mineral deposits, reserves, or operating sites.
            </p>
          </div>
        </div>
      </section>

      {/* Executive Summary & Overview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionLabel>Executive Summary &amp; Overview</SectionLabel>
            <h2 className="mt-3 type-headline-lg text-foreground">
              From fragmented spatial files to a scalable WebGIS.
            </h2>
            <p className="mt-4 type-body-lg text-muted-foreground">
              Mining-related geographic information is often scattered across multiple datasets, formats,
              and jurisdictions. TECHMINING Global was conceived as a scalable WebGIS solution rather than
              a static map — cleanly separating spatial data storage, geospatial service publication, and
              the user-facing mapping interface.
            </p>
          </div>
          <div className="card-filled flex flex-col justify-center gap-4 p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-primary-container text-on-primary-container">
                <UserCheck className="size-5" />
              </span>
              <div>
                <p className="type-label-sm uppercase text-primary">Prepared &amp; Developed By</p>
                <p className="type-title-lg text-foreground">Muhammad Naeem</p>
              </div>
            </div>
            <p className="type-title-sm text-foreground">
              Chief Technology Officer (CTO) · Chief Geospatial, Mining &amp; Scientific Intelligence Officer
            </p>
            <p className="type-body-md text-muted-foreground">
              Conceptualization, technical leadership, spatial database architecture, and full-stack
              geospatial platform development at TECHMINING Global.
            </p>
          </div>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="bg-surface-low py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div className="rounded-[24px] border border-outline-variant bg-surface-lowest p-7 shadow-elev-1">
            <SectionLabel>02 · The Challenge</SectionLabel>
            <h2 className="mt-3 type-headline-md text-foreground">
              Why static files &amp; desktop GIS slow down decisions
            </h2>
            <ul className="mt-6 space-y-4">
              {CHALLENGES.map((c) => (
                <li key={c} className="flex items-start gap-3 type-body-md text-muted-foreground">
                  <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] border border-outline-variant bg-surface-lowest p-7 shadow-elev-1">
            <SectionLabel>03 · The Solution</SectionLabel>
            <h2 className="mt-3 type-headline-md text-foreground">
              Centralized PostGIS, GeoServer &amp; OpenLayers architecture
            </h2>
            <div className="mt-6 space-y-4">
              {SOLUTIONS.map((s) => (
                <div key={s.title} className="border-l-2 border-primary/40 pl-4">
                  <p className="type-title-sm text-foreground">{s.title}</p>
                  <p className="mt-1 type-body-md text-muted-foreground">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities + Tech Stack */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionLabel>04 · Platform Capabilities</SectionLabel>
            <h2 className="mt-3 type-headline-md text-foreground">
              Built for rapid browser-based exploration
            </h2>
            <ul className="mt-6 grid gap-3">
              {CAPABILITIES.map((cap) => (
                <li
                  key={cap}
                  className="card-filled flex items-center gap-3 px-4 py-3 type-body-md text-foreground"
                >
                  <CheckCircle2 className="size-5 shrink-0 text-primary" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionLabel>05 · Technology Stack</SectionLabel>
            <h2 className="mt-3 type-headline-md text-foreground">
              Open-standards geospatial engineering
            </h2>
            <div className="mt-6 overflow-hidden rounded-[20px] border border-outline-variant bg-surface-lowest shadow-elev-1">
              <table className="w-full text-left">
                <thead className="border-b border-outline-variant bg-surface-low">
                  <tr>
                    <th className="px-5 py-3.5 type-label-sm uppercase text-primary">Component</th>
                    <th className="px-5 py-3.5 type-label-sm uppercase text-primary">
                      Technology / Approach
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {TECH_STACK.map((row) => (
                    <tr key={row.component}>
                      <td className="px-5 py-4 align-top type-title-sm text-foreground">
                        {row.component}
                      </td>
                      <td className="px-5 py-4 type-body-md text-muted-foreground">{row.approach}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Development Workflow */}
      <section className="border-y border-outline-variant bg-surface-low py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionLabel>06 · Development Workflow</SectionLabel>
          <h2 className="mt-3 type-headline-lg text-foreground">
            Seven-stage spatial ETL to WebGIS delivery
          </h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((step, i) => (
              <li key={step} className="card-elevated flex flex-col gap-3 p-5">
                <span className="inline-flex w-fit rounded-full bg-primary-container px-3 py-1 font-mono type-label-sm text-on-primary-container">
                  Step 0{i + 1}
                </span>
                <p className="type-body-md text-foreground">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Outcomes & Strategic Roadmap */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="card-filled p-7">
            <div className="flex items-center gap-2.5 text-primary">
              <Compass className="size-5" />
              <SectionLabel>08 · Outcomes &amp; Value</SectionLabel>
            </div>
            <h2 className="mt-3 type-headline-md text-foreground">
              Operational foundation for global spatial intelligence
            </h2>
            <ul className="mt-5 space-y-3">
              {OUTCOMES.map((o) => (
                <li key={o} className="flex items-start gap-2.5 type-body-md text-foreground">
                  <Globe2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] border border-outline-variant bg-surface-lowest p-7 shadow-elev-1">
            <div className="flex items-center gap-2.5 text-primary">
              <Sparkles className="size-5" />
              <SectionLabel>09 · Strategic Roadmap</SectionLabel>
            </div>
            <h2 className="mt-3 type-headline-md text-foreground">
              Planned multi-sensor intelligence expansion
            </h2>
            <p className="mt-2 type-body-md text-muted-foreground">
              Future development directions planned for validated integration (not claims of current live
              capabilities):
            </p>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {ROADMAP_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-outline-variant bg-surface-low px-3.5 py-2.5 type-body-md text-foreground"
                >
                  <Radar className="size-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* QGIS, Remote Sensing & District GIS Case Studies */}
      <section className="border-t border-outline-variant bg-surface-low py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionLabel>QGIS, Remote Sensing &amp; District GIS Case Studies</SectionLabel>
          <h2 className="mt-3 type-headline-lg text-foreground">
            Specialized PyQGIS toolkits &amp; district spatial atlases
          </h2>
          <p className="mt-3 max-w-2xl type-body-lg text-muted-foreground">
            Desk-based mineral prospectivity screening, hyperspectral analytics plugins, and multi-layer
            district GIS series engineered for geological, environmental, and planning workflows.
          </p>

          <div className="mt-10 space-y-10">
            {PLUGIN_CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                id={cs.id}
                className="scroll-mt-24 overflow-hidden rounded-[28px] border border-outline-variant bg-surface-lowest shadow-elev-2"
              >
                <div className="border-b border-outline-variant bg-surface-low px-6 py-5 sm:px-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-primary px-3 py-1 font-mono type-label-sm text-primary-foreground">
                        {cs.number}
                      </span>
                      {cs.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-outline-variant bg-surface-lowest px-3 py-1 type-label-sm text-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono type-label-sm text-muted-foreground">
                      Project date: {cs.projectDate}
                    </span>
                  </div>
                  <h3 className="mt-4 type-headline-md text-foreground">{cs.title}</h3>
                  <p className="mt-1 type-body-lg text-primary">{cs.subtitle}</p>
                </div>

                <div className="border-b border-outline-variant bg-white p-4 sm:p-6">
                  {cs.videoSrc ? (
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={cs.image}
                      className="mx-auto block w-full max-w-5xl rounded-xl border border-outline-variant/60 bg-slate-950"
                    >
                      <source src={cs.videoSrc} type="video/mp4" />
                      Your browser does not support video playback.
                    </video>
                  ) : (
                    <img
                      src={cs.image}
                      alt={cs.imageAlt}
                      className="mx-auto block w-full max-w-5xl rounded-xl border border-outline-variant/60 object-contain"
                      loading="lazy"
                    />
                  )}
                </div>

                <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr]">
                  <div>
                    <p className="type-label-sm uppercase tracking-[0.08em] text-primary">Overview</p>
                    <p className="mt-2 type-body-lg text-foreground">{cs.overview}</p>

                    <p className="mt-6 type-label-sm uppercase tracking-[0.08em] text-primary">
                      Project Highlights
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {cs.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 type-body-md text-muted-foreground">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-5">
                    <div className="card-filled p-5">
                      <p className="type-label-sm uppercase tracking-[0.08em] text-primary">
                        Tools &amp; Data
                      </p>
                      <p className="mt-2 type-body-md text-foreground">{cs.toolsAndData}</p>
                    </div>

                    <div className="card-filled p-5">
                      <p className="type-label-sm uppercase tracking-[0.08em] text-primary">
                        Skills Used
                      </p>
                      <p className="mt-2 type-body-md text-muted-foreground">{cs.skillsUsed}</p>
                    </div>

                    <div className="rounded-[18px] border border-outline-variant bg-surface-low p-5">
                      <p className="type-label-sm uppercase tracking-[0.08em] text-primary">
                        Relevant For
                      </p>
                      <ul className="mt-3 space-y-2">
                        {cs.relevantFor.map((r) => (
                          <li key={r.region} className="type-body-md text-muted-foreground">
                            <strong className="text-foreground">{r.region}:</strong> {r.focus}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-start gap-2.5 rounded-xl border border-outline-variant bg-surface-low p-4">
                      <ShieldAlert className="mt-0.5 size-4 shrink-0 text-primary" />
                      <p className="type-label-md text-muted-foreground">
                        <strong className="text-foreground">Note:</strong> {cs.note}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
