import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Download,
  FileCheck2,
  FileCode2,
  FileText,
  Globe2,
  Layers,
  MapPinned,
  ScanSearch,
} from "lucide-react";

import gspImg from "@/assets/card-gsp-data.jpg";
import heroLaptopImg from "@/assets/hero-laptop-map.jpg";
import hubChagaiImg from "@/assets/hub-chagai.jpg";
import satelliteImg from "@/assets/card-satellite.jpg";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/CtaBand";
import { PageIntro, SectionLabel } from "@/components/site/PageIntro";
import { StatusBadge } from "@/components/site/StatusBadge";
import { VisualFeatureCard, type VisualFeatureItem } from "@/components/site/VisualFeatureCard";

export const Route = createFileRoute("/exploration")({
  head: () => ({
    meta: [
      { title: "Exploration — Satellite Mineral Scan & Geologist Check | TechMining Global" },
      {
        name: "description",
        content:
          "Find the best mineral spots before you drill. Satellite AI scans any area worldwide and a real geologist verifies the top zones in PDF and Google Earth formats.",
      },
      { property: "og:title", content: "Exploration — TechMining Global" },
      {
        property: "og:description",
        content: "Satellite mineral scanning checked by a geologist, ready in days for any country.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Exploration,
});

const MODULES: VisualFeatureItem[] = [
  {
    icon: ScanSearch,
    num: "01",
    title: "Satellite Mineral Scan",
    summary: "Scan large mining areas from space to spot rock and soil patterns linked to minerals.",
    image: satelliteImg,
    imageAlt: "Satellite view of mineral belts",
    points: [
      "Works for copper, gold, chromite, lithium, and barite",
      "Combines satellite imagery with elevation and terrain data",
      "Ranks every part of your area from 0 to 1",
    ],
  },
  {
    icon: FileCheck2,
    num: "02",
    title: "Geologist Verification",
    summary: "A real geologist reviews the top AI-ranked spots before anything reaches your team.",
    image: gspImg,
    imageAlt: "Geologist checking rock samples and maps",
    points: [
      "Checked against rock maps and public geological surveys",
      "False alarms and impossible terrain filtered out",
      "Written field-check notes for every passing spot",
    ],
  },
  {
    icon: MapPinned,
    num: "03",
    title: "PDF Report & Google Earth Maps",
    summary: "Get clear deliverables your team can open on any laptop, phone, or tablet in the field.",
    image: heroLaptopImg,
    imageAlt: "Laptop showing ranked mineral target map",
    points: [
      "Executive PDF report with ranked maps and notes",
      "Google Earth file (KML) for instant 3D viewing",
      "GIS-ready GeoTIFF & GeoJSON layers for your technical team",
    ],
  },
  {
    icon: Globe2,
    num: "04",
    title: "Works in Any Country",
    summary: "Fresh satellite coverage every 5 days worldwide — start with one area or a full belt.",
    image: hubChagaiImg,
    imageAlt: "Satellite terrain over Chagai mineral belt",
    points: [
      "Area Audit: fixed quote for a single lease or block",
      "Mineral Intelligence Pilot: multi-area + custom survey data",
      "Fast turnaround in days instead of months",
    ],
  },
];

const CHAGAI_SAMPLE = [
  { id: "CHG-04", coords: "64.421°E, 28.983°N", score: "0.86", status: "Reviewed · Priority 1" },
  { id: "CHG-07", coords: "64.118°E, 29.104°N", score: "0.79", status: "Reviewed · Priority 2" },
  { id: "CHG-02", coords: "64.285°E, 28.892°N", score: "0.74", status: "Reviewed · Priority 3" },
  { id: "CHG-09", coords: "64.492°E, 29.068°N", score: "0.68", status: "Screening · Priority 4" },
];

function Exploration() {
  return (
    <>
      <PageIntro label="Stage 01 · Exploration" title="Find the best mineral spots before you drill.">
        Send us your lease map or GPS coordinates anywhere in the world. Our satellite AI scans the
        ground and highlights the strongest spots — then a real geologist checks them before you
        spend on drilling or field crews.
      </PageIntro>

      {/* Real-world visual banner */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-[24px] border border-outline-variant bg-slate-950 p-6 sm:p-8">
            <img
              src={satelliteImg}
              alt="Earth seen from orbit for satellite mineral scanning"
              className="absolute inset-0 h-full w-full object-cover opacity-65"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/20"
            />
            <div className="relative z-10 flex min-h-[240px] flex-col justify-end">
              <StatusBadge status="Live" className="mb-auto self-start" />
              <h2 className="type-headline-sm text-white">Satellite Scan for Any Country</h2>
              <p className="mt-2 type-body-md text-white/85">
                Screen 100+ sq km quickly using ESA Sentinel-2 and NASA ASTER satellite data.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[24px] border border-outline-variant bg-slate-950 p-6 sm:p-8">
            <img
              src={gspImg}
              alt="Geologist reviewing geological maps beside rock samples"
              className="absolute inset-0 h-full w-full object-cover opacity-60"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/20"
            />
            <div className="relative z-10 flex min-h-[240px] flex-col justify-end">
              <StatusBadge status="Live" className="mb-auto self-start" />
              <h2 className="type-headline-sm text-white">Checked by a Real Geologist</h2>
              <p className="mt-2 type-body-md text-white/85">
                Every top spot is reviewed against local geology so your field team gets practical targets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Exploration Deliverables */}
      <section className="bg-surface-low py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <SectionLabel>What you get</SectionLabel>
            <h2 className="mt-3 type-headline-lg">Clear mineral targets without complex GIS work.</h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {MODULES.map((m) => (
              <VisualFeatureCard key={m.num} item={m} />
            ))}
          </div>
        </div>
      </section>

      {/* Sample Chagai Deliverable */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <article className="card-outlined p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <SectionLabel>Live Sample Deliverable</SectionLabel>
              <h2 className="mt-2 type-headline-sm">Example: Chagai Copper-Gold Area Audit</h2>
            </div>
            <StatusBadge status="Live" />
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="min-w-0 overflow-x-auto rounded-[16px] border border-outline-variant bg-surface-lowest">
              <table className="w-full text-left text-[13px]">
                <thead className="border-b border-outline-variant bg-surface-low text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Spot ID</th>
                    <th className="px-4 py-3 font-medium">GPS Location</th>
                    <th className="px-4 py-3 font-medium">AI Score</th>
                    <th className="px-4 py-3 font-medium">Geologist Review</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {CHAGAI_SAMPLE.map((t) => (
                    <tr key={t.id}>
                      <td className="px-4 py-3 font-mono font-medium text-primary">{t.id}</td>
                      <td className="px-4 py-3 font-mono text-muted-foreground">{t.coords}</td>
                      <td className="px-4 py-3 font-mono font-semibold">{t.score}</td>
                      <td className="px-4 py-3 text-muted-foreground">{t.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card-filled flex min-w-0 flex-col justify-between gap-4 p-5">
              <div>
                <p className="type-title-md">Download Sample Files</p>
                <p className="mt-1 type-body-md text-muted-foreground">
                  See the exact PDF report and Google Earth map your team receives after an Area Audit.
                </p>
              </div>
              <div className="flex flex-col gap-2.5">
                <Button asChild>
                  <a href="/v1/demo/chagai-audit.pdf" target="_blank" rel="noreferrer">
                    <FileText /> Download Sample PDF Report <Download className="ml-auto size-4" />
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="/v1/demo/chagai-audit.kml" download>
                    <Layers /> Download Google Earth (KML) <Download className="ml-auto size-4" />
                  </a>
                </Button>
                <Button variant="tonal" asChild>
                  <a href="/v1/demo/chagai-audit.geojson" target="_blank" rel="noreferrer">
                    <FileCode2 /> View GeoJSON Data <ArrowRight className="ml-auto size-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant pt-5">
            <p className="type-body-md text-muted-foreground">
              Ready to test your own concession? Send us your coordinates or move to Stage 02.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" asChild>
                <Link to="/discovery">See Stage 02: Drill &amp; Prove</Link>
              </Button>
              <Button asChild>
                <Link to="/contact">
                  Request an Area Audit <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </article>
      </section>

      <CtaBand />
    </>
  );
}
