import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Code2,
  Download,
  FileCheck2,
  Gem,
  Globe2,
  Landmark,
  LayoutDashboard,
  MapPinned,
  Pickaxe,
  Radar,
  Satellite,
  ScanSearch,
  Sparkles,
  Trees,
} from "lucide-react";

import heroImg from "@/assets/hero-laptop-map.jpg";
import heroMineImg from "@/assets/hero-mine.jpg";
import satelliteImg from "@/assets/card-satellite.jpg";
import gspImg from "@/assets/card-gsp-data.jpg";
import partnerApiImg from "@/assets/card-partner-api.jpg";
import oreGradeImg from "@/assets/card-ore-grade.jpg";
import { Button } from "@/components/ui/button";
import { LandingCaseStudySection } from "@/components/site/CaseStudyShowcase";
import { CtaBand } from "@/components/site/CtaBand";
import { SecuritySection } from "@/components/site/SecuritySection";
import { LandingTeamSection } from "@/components/site/TeamSection";
import { DashboardMock } from "@/components/site/DashboardMock";
import { SectionLabel } from "@/components/site/PageIntro";
import { ServiceCard, type Service } from "@/components/site/ServiceCard";
import { DataSourcesStrip } from "@/components/site/SiteFooter";
import { StatusBadge } from "@/components/site/StatusBadge";
import { HUBS } from "@/lib/hubs";
import { CAPABILITIES, capability } from "@/lib/platform";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TechMining Global — Mineral Prospectivity Screening, Anywhere" },
      {
        name: "description",
        content:
          "TechMining Global screens any concession for mineral prospectivity with Sentinel-2, ASTER and a Random Forest model, then delivers geologist-reviewed zones. Launch hubs: Chagai, Muslim Bagh, Thar, Swat.",
      },
      { property: "og:title", content: "TechMining Global — Mineral Prospectivity Screening, Anywhere" },
      {
        property: "og:description",
        content: "Satellite prospectivity screening and Reviewed Zones for concessions in any country. Every capability labelled Live or Planned.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const DELIVERABLES = [
  "Works for mines in any country",
  "Every top spot checked by a geologist",
  "Ready in days, not months",
  "Simple PDF & Google Earth maps",
];

const SERVICES: Service[] = [
  {
    n: "01",
    tag: "Core",
    status: capability("screening").status,
    image: satelliteImg,
    imageAlt: "Earth seen from orbit at night",
    caption: "Satellite AI scan",
    captionIcon: Radar,
    title: "Satellite Mineral Scan",
    body: "We score every part of your area for copper, gold, chromite, and other minerals using satellite imagery and local rock data.",
    outcome: "You get: ranked target map",
  },
  {
    n: "02",
    tag: "Core",
    status: capability("reviewed-zones").status,
    image: gspImg,
    imageAlt: "Geologist reviewing a printed geological map beside rock samples",
    caption: "Human-checked targets",
    captionIcon: FileCheck2,
    title: "Geologist-Checked Spots",
    body: "A real geologist checks the top-scoring spots against rock maps and past surveys — and writes clear field notes for your team.",
    outcome: "You get: field-ready zones",
  },
  {
    n: "03",
    tag: "Platform",
    status: capability("api").status,
    image: partnerApiImg,
    imageAlt: "Laptop and monitor showing a GIS map with mineral anomaly points",
    caption: "Data API · GeoJSON",
    captionIcon: Code2,
    title: "Partner Data API",
    body: "Mining software and consulting firms can pull our checked mineral targets directly into their own maps and dashboards.",
    outcome: "For partners & platforms",
  },
  {
    n: "04",
    tag: "Production",
    status: capability("blending").status,
    image: oreGradeImg,
    imageAlt: "Geologist testing an ore sample with a handheld analyser",
    caption: "Quality control",
    captionIcon: Gem,
    title: "Ore Blending & Quality",
    body: "Track stockpile quality and mix ore accurately so every shipment meets buyer standards without port rejections.",
    outcome: "Chromite, copper, barite",
  },
];

const FACTS = [
  { value: "10 m", label: "Sharp satellite image detail on the ground", source: "ESA" },
  { value: "5 days", label: "Fresh satellite pass over every country", source: "ESA" },
  { value: "14", label: "Infrared bands to spot mineral-rich rock", source: "NASA" },
  { value: "4", label: "Active test regions in Pakistan", source: "TechMining" },
];

const STEPS = [
  {
    icon: MapPinned,
    title: "Share your location",
    body: "Send us your mine boundary, lease map, or simple GPS coordinates — anywhere in the world.",
  },
  {
    icon: ScanSearch,
    title: "Satellites scan the ground",
    body: "Our AI checks satellite images to spot rock and soil patterns linked to copper, gold, chromite, and other minerals.",
  },
  {
    icon: FileCheck2,
    title: "A geologist verifies it",
    body: "A real geologist checks the top spots against rock maps so you only get practical, realistic targets.",
  },
  {
    icon: Pickaxe,
    title: "Your team goes to work",
    body: "Get a clear PDF report and Google Earth map your team can open on any phone or tablet in the field.",
  },
];

const AUDIENCE = [
  { icon: Pickaxe, title: "Mine owners & leaseholders", body: "Know where to drill before you spend." },
  { icon: Trees, title: "Exploration & junior companies", body: "Screen new ground fast, in any country." },
  { icon: Landmark, title: "Governments & geological surveys", body: "Prioritise blocks for licensing rounds." },
  { icon: Building2, title: "Investors & JV partners", body: "Check a project's ground with open data." },
];

function Index() {
  const live = CAPABILITIES.filter((c) => c.status === "Live").length;
  const planned = CAPABILITIES.length - live;

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 pt-5 pb-12 sm:px-6 md:pt-7 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pt-8">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 rounded-sm border border-outline-variant bg-surface-lowest py-1.5 pr-3 pl-2 type-label-lg text-muted-foreground">
            <Globe2 className="size-4 text-primary" />
            techminingglobal.com · Mineral prospectivity screening, worldwide
          </span>
          <h1 className="mt-6 type-display-lg text-foreground">
            Find the best mineral spots. <span className="text-primary">Checked by a geologist before you drill.</span>
          </h1>
          <p className="mt-6 max-w-xl type-body-lg text-muted-foreground">
            Send us your site location. Our satellite AI scans the ground and highlights the strongest
            mineral spots — then a real geologist reviews them before you spend money drilling.
          </p>

          <ul className="mt-6 grid max-w-xl gap-2.5 sm:grid-cols-2">
            {DELIVERABLES.map((d) => (
              <li key={d} className="flex items-start gap-2.5 type-body-md text-foreground">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary-container text-on-primary-container">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {d}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link to="/contact">
                Request an Area Audit <ArrowRight />
              </Link>
            </Button>
            <Button size="lg" variant="tonal" asChild>
              <Link to="/dashboard">
                <LayoutDashboard /> Dashboard View
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/TechMining-Global-Company-Deck.pdf" download="TechMining-Global-Company-Deck.pdf">
                <Download /> Company Deck (PDF)
              </a>
            </Button>
          </div>

          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 type-label-lg text-muted-foreground">
            <span className="type-label-sm uppercase">Launch hubs</span>
            {HUBS.map((h, i) => (
              <span key={h.slug} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true">·</span>}
                <Link to="/hubs/$slug" params={{ slug: h.slug }} className="text-foreground hover:text-primary">
                  {h.name}
                </Link>
              </span>
            ))}
          </p>
        </div>

        <div className="relative animate-rise pb-8 [animation-delay:120ms] lg:pb-0">
          <div className="overflow-hidden rounded-[28px] border border-outline-variant bg-surface-lowest shadow-elev-2">
            <img
              src={heroImg}
              alt="Laptop showing a TechMining exploration map with ranked zones and anomaly points"
              width={1600}
              height={1360}
              className="aspect-[20/17] w-full object-cover"
            />
          </div>

          <div className="absolute top-4 right-4 hidden items-center gap-2 rounded-full bg-surface-lowest py-1.5 pr-3.5 pl-2 shadow-elev-2 sm:flex">
            <span className="grid size-7 place-items-center rounded-full bg-primary-container text-on-primary-container">
              <Satellite className="size-3.5" />
            </span>
            <span className="type-label-lg text-foreground">Sentinel-2 · global coverage</span>
          </div>

          <div className="absolute -bottom-2 left-4 right-4 flex items-center gap-3 rounded-[16px] bg-surface-lowest p-3 shadow-elev-3 sm:left-6 sm:right-auto sm:max-w-sm lg:-bottom-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-primary-container text-on-primary-container">
              <Radar className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="type-label-sm uppercase text-muted-foreground">Chagai hub · Reko Diq · Barrick 2024</p>
              <p className="truncate type-title-md">3.0 Bt @ 0.48% Cu</p>
            </div>
            <span className="ml-auto shrink-0 whitespace-nowrap rounded-sm bg-success-container px-2 py-0.5 font-mono type-label-sm text-on-success-container">
              15 Mt Cu
            </span>
          </div>
        </div>
      </section>

      {/* Three tracks: Exploration -> Discovery & Validation -> Mine Operations */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            {
              stage: "Stage 01 · Before Drilling",
              status: "Live" as const,
              title: "1. Find Minerals",
              body: "Find the best mineral spots using satellite scans checked by a geologist — delivered as clear PDF and Google Earth maps.",
              cta: "See Exploration",
              to: "/exploration" as const,
              image: satelliteImg,
              imageAlt: "Satellite view of mineral belts for exploration scanning",
            },
            {
              stage: "Stage 02 · Field & Lab",
              status: "Planned" as const,
              title: "2. Drill & Prove",
              body: "Organize field visits, drill-hole logs, rock samples, and lab test results in one workspace to prove a discovery.",
              cta: "See Discovery",
              to: "/discovery" as const,
              image: gspImg,
              imageAlt: "Geologist reviewing geological maps and rock samples in the field",
            },
            {
              stage: "Stage 03 · Active Mines",
              status: "Planned" as const,
              title: "3. Run the Mine",
              body: "Custom software for active mines: track trucks, fuel, ore quality, spare parts, plant drawings, and maintenance.",
              cta: "Discover Operations",
              to: "/post-discovery" as const,
              image: heroMineImg,
              imageAlt: "Open-pit mining operations and haulage site",
            },
          ].map((track) => (
            <Link
              key={track.title}
              to={track.to}
              className="group relative flex min-h-[410px] flex-col justify-between overflow-hidden rounded-[28px] border border-outline-variant bg-slate-950 p-6 sm:min-h-[440px] sm:p-7"
            >
              <img
                src={track.image}
                alt={track.imageAlt}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/20"
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="rounded-full bg-white/15 px-3 py-1 type-label-sm uppercase tracking-wider text-white backdrop-blur-md">
                  {track.stage}
                </span>
                <StatusBadge status={track.status} />
              </div>

              <div className="relative z-10 mt-auto pt-20">
                <h2 className="type-headline-md text-white">{track.title}</h2>
                <p className="mt-2.5 type-body-md text-white/85">{track.body}</p>
                <span className="mt-6 inline-flex items-center gap-3 rounded-full bg-white py-2.5 pr-2.5 pl-5 type-label-lg text-slate-950 shadow-elev-2 transition-colors group-hover:bg-primary-container group-hover:text-on-primary-container">
                  {track.cta}
                  <span className="grid size-7 place-items-center rounded-full bg-slate-950 text-white transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="size-4" />
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Two core outputs + capabilities */}
      <section className="bg-surface-low py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionLabel>The platform</SectionLabel>
              <h2 className="mt-3 type-headline-lg">Two clear deliverables. Honest Live vs Planned status.</h2>
              <p className="mt-3 type-body-lg text-muted-foreground">
                First, our AI scans your area to find the best mineral spots. Second, a real geologist
                checks them. Anything still in development is marked Planned.
              </p>
            </div>
            <Link to="/solutions" className="type-label-lg text-primary hover:underline md:ml-auto">
              Full status board →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {SERVICES.map((s) => (
              <ServiceCard key={s.n} s={s} />
            ))}
          </div>

          <p className="mt-5 flex flex-wrap items-center gap-2 type-body-md text-muted-foreground">
            <StatusBadge status="Live" /> {live} capabilities today
            <span aria-hidden="true">·</span>
            <StatusBadge status="Planned" /> {planned} on the roadmap
            <span aria-hidden="true">·</span>
            Weighbridge or fleet ERP?{" "}
            <Link to="/contact" className="text-primary hover:underline">
              Available on request →
            </Link>
          </p>

          <div className="mt-8 flex flex-col gap-4 rounded-[16px] border border-outline-variant bg-surface-lowest p-5 sm:flex-row sm:items-center sm:p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-[12px] bg-primary-container text-on-primary-container">
              <Sparkles className="size-6" />
            </span>
            <div>
              <p className="type-title-lg">Not sure what you need?</p>
              <p className="mt-1 type-body-md text-muted-foreground">
                Describe your site to our AI Site Advisor and get recommendations and next steps in under a minute.
              </p>
            </div>
            <Button className="sm:ml-auto" asChild>
              <Link to="/advisor">
                Ask the advisor <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Facts */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {FACTS.map((s) => (
            <div key={s.label} className="card-filled p-5 sm:p-6">
              <dt className="sr-only">{s.label}</dt>
              <dd className="type-display-md text-primary">{s.value}</dd>
              <dd className="mt-1 type-body-md text-muted-foreground">{s.label}</dd>
              <dd className="mt-3 type-label-sm uppercase text-muted-foreground">Source · {s.source}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionLabel>How it works</SectionLabel>
            <h2 className="mt-3 type-headline-lg">Four simple steps from your map to field targets.</h2>
            <p className="mt-3 type-body-lg text-muted-foreground">
              No complex GIS software required. You share the area, we do the satellite analysis and geologist review.
            </p>
          </div>
          <Button variant="tonal" className="w-fit md:ml-auto" asChild>
            <Link to="/demos">
              See a live sample <ArrowRight />
            </Link>
          </Button>
        </div>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="group relative flex flex-col overflow-hidden rounded-[24px] border border-outline-variant bg-surface-lowest p-6 shadow-elev-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-elev-2"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/80 via-primary to-primary-container" />
              <div className="flex items-center justify-between pt-1">
                <span className="grid size-12 place-items-center rounded-[14px] bg-primary-container text-on-primary-container">
                  <step.icon className="size-6" />
                </span>
                <span className="rounded-full bg-surface-low px-3 py-1 font-mono text-[12px] font-semibold text-primary">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 type-title-lg text-foreground">{step.title}</h3>
              <p className="mt-2 type-body-md text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Hubs */}
      <section className="bg-surface-low py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionLabel>Regional hubs · Pakistan launch region</SectionLabel>
              <h2 className="mt-3 type-headline-lg">Four belts we know in depth.</h2>
              <p className="mt-3 type-body-lg text-muted-foreground">
                Real satellite imagery, public deposit data, and the key minerals we screen in each region.
              </p>
            </div>
            <Link to="/hubs" className="type-label-lg text-primary hover:underline md:ml-auto">
              All hubs →
            </Link>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HUBS.map((h) => (
              <li key={h.slug}>
                <Link
                  to="/hubs/$slug"
                  params={{ slug: h.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-outline-variant bg-surface-lowest shadow-elev-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-elev-2"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                    <img
                      src={h.image}
                      alt={`Sentinel-2 view of the ${h.name} hub`}
                      width={1600}
                      height={1000}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-2.5 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-slate-900 backdrop-blur-sm">
                      {h.region}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="type-title-lg text-foreground group-hover:text-primary">{h.name}</h3>
                    <p className="mt-1 type-body-md text-muted-foreground">{h.focus.join(" · ")}</p>
                    <div className="mt-auto flex flex-nowrap items-center gap-2 pt-4 text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1 whitespace-nowrap">
                        Screening <StatusBadge status={h.screening} />
                      </span>
                      <span className="flex items-center gap-1 whitespace-nowrap">
                        Zones <StatusBadge status={h.reviewedZones} />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Dashboard */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionLabel>Launch region view</SectionLabel>
            <h2 className="mt-3 type-headline-lg">Pakistan, on one screen.</h2>
            <p className="mt-3 type-body-lg text-muted-foreground">
              Real Sentinel-2 imagery, every USGS-recorded mineral site in Pakistan and published deposit figures — tap a deposit to see its numbers and source.
            </p>
          </div>
          <Button variant="outline" className="md:ml-auto" asChild>
            <Link to="/deep-tech">
              See the technology stack <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <DashboardMock />
      </section>

      <LandingCaseStudySection />

      {/* Who it's for */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-20">
        <SectionLabel>Who it's for</SectionLabel>
        <h2 className="mt-3 max-w-2xl type-headline-lg">For anyone deciding where to explore — in any country.</h2>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE.map((a) => (
            <li key={a.title} className="card-filled flex items-start gap-4 p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-lowest text-primary">
                <a.icon className="size-5" />
              </span>
              <div>
                <p className="type-title-md">{a.title}</p>
                <p className="mt-1 type-body-md text-muted-foreground">{a.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <LandingTeamSection />
      <SecuritySection />
      <DataSourcesStrip />
      <CtaBand />
    </>
  );
}
