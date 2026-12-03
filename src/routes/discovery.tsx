import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ClipboardList,
  Compass,
  FileSpreadsheet,
  FlaskConical,
  Hammer,
  MapPin,
  Smartphone,
} from "lucide-react";

import gspImg from "@/assets/card-gsp-data.jpg";
import hubMuslimBaghImg from "@/assets/hub-muslim-bagh.jpg";
import mapDigitizerImg from "@/assets/map-digitizer.jpg";
import mobileFieldImg from "@/assets/mobile-field-app.jpg";
import oreGradeImg from "@/assets/card-ore-grade.jpg";
import partnerApiImg from "@/assets/card-partner-api.jpg";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/CtaBand";
import { PageIntro, SectionLabel } from "@/components/site/PageIntro";
import { StatusBadge } from "@/components/site/StatusBadge";
import { VisualFeatureCard, type VisualFeatureItem } from "@/components/site/VisualFeatureCard";

export const Route = createFileRoute("/discovery")({
  head: () => ({
    meta: [
      { title: "Discovery & Validation — Field, Drill & Lab Workspace | TechMining Global" },
      {
        name: "description",
        content:
          "Organize field visits, drill-hole logs, rock samples, and lab test results in one place to validate mineral discoveries.",
      },
      { property: "og:title", content: "Discovery & Validation — TechMining Global" },
      {
        property: "og:description",
        content:
          "From promising satellite target to verified discovery: field tracking, drill logs, and lab results.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Discovery,
});

const MODULES: VisualFeatureItem[] = [
  {
    icon: ClipboardList,
    num: "01",
    title: "Target Register",
    summary: "Keep every promising mineral spot organized with priority, status, and assigned field team.",
    image: partnerApiImg,
    imageAlt: "Digital GIS map showing mineral targets",
    points: [
      "Unique target ID and map boundary for each spot",
      "Clear priority ranking and review status",
      "Geologist notes, photos, and supporting files",
    ],
  },
  {
    icon: Compass,
    num: "02",
    title: "Field Survey & GPS Notes",
    summary: "Plan site visits and capture GPS points, rock observations, and field photos on one map.",
    image: hubMuslimBaghImg,
    imageAlt: "Field survey terrain in Muslim Bagh belt",
    points: [
      "Assign field visits to geologists with GPS coordinates",
      "Record outcrop notes and structural measurements",
      "Attach site photos directly to each target",
    ],
  },
  {
    icon: Hammer,
    num: "03",
    title: "Drill-Hole & Core Logs",
    summary: "Track every borehole location, depth, angle, and rock layer in a structured database.",
    image: gspImg,
    imageAlt: "Geologist reviewing drill maps and rock samples",
    points: [
      "Collar coordinates, hole depth, angle, and direction",
      "Rock type and alteration notes by depth interval",
      "Full drilling progress tracked per target zone",
    ],
  },
  {
    icon: FlaskConical,
    num: "04",
    title: "Rock Samples & Lab Results",
    summary: "Follow every sample from the field bag to the lab report with built-in quality checks.",
    image: oreGradeImg,
    imageAlt: "Ore sample testing with handheld analyzer",
    points: [
      "Sample IDs, depth intervals, and chain-of-custody dates",
      "Lab test values (Cu, Au, Cr2O3) with quality flags",
      "Side-by-side map of drill holes and lab results",
    ],
  },
  {
    icon: Smartphone,
    num: "05",
    title: "Mobile Field App (Replaces Heavy Tools)",
    summary: "Replace separate GPS devices, compasses, and slope tools with one simple phone or tablet app.",
    image: mobileFieldImg,
    imageAlt: "Geologist outdoors holding a tablet running the TechMining mobile field app with GPS, compass, and slope readings",
    points: [
      "Built-in GPS, digital compass, and slope angle (clinometer)",
      "Works offline in remote mountains on Android & tablets",
      "Syncs field readings and rock photos straight to your dashboard",
    ],
  },
  {
    icon: FileSpreadsheet,
    num: "06",
    title: "Old Paper Maps to Digital GIS",
    summary: "Convert 40–80 year old scanned paper geological maps into clean digital layers without manual tracing.",
    image: mapDigitizerImg,
    imageAlt: "Old paper geological contour map beside a laptop showing clean digitized sky-blue vector lines",
    points: [
      "Turns scanned paper maps into editable GIS & Google Earth files",
      "Saves weeks of manual line-drawing by staff",
      "Keeps your historic maps private on your own server",
    ],
  },
];

const DEMO_HOLES = [
  {
    holeId: "DH-CHG-01",
    targetId: "CHG-04",
    hub: "Chagai",
    depth: "240 m",
    sampleId: "SMP-CHG-104",
    assay: "0.62% Cu, 0.34 g/t Au (18–46m)",
    status: "Verified",
  },
  {
    holeId: "DH-CHG-02",
    targetId: "CHG-07",
    hub: "Chagai",
    depth: "185 m",
    sampleId: "SMP-CHG-118",
    assay: "0.49% Cu, 0.21 g/t Au (12–34m)",
    status: "Verified",
  },
  {
    holeId: "DH-MBG-01",
    targetId: "MBG-01",
    hub: "Muslim Bagh",
    depth: "110 m",
    sampleId: "SMP-MBG-022",
    assay: "44.2% Cr2O3 (8–19m)",
    status: "Lab Pending",
  },
];

function Discovery() {
  const [hubFilter, setHubFilter] = useState<"All" | "Chagai" | "Muslim Bagh">("All");
  const visibleHoles =
    hubFilter === "All" ? DEMO_HOLES : DEMO_HOLES.filter((h) => h.hub === hubFilter);

  return (
    <>
      <PageIntro label="Stage 02 · Discovery & Validation" title="Organize field work, drill logs, and lab results.">
        After satellite screening finds promising targets, your team needs to prove what is actually
        underground. We bring field visits, drill-hole logs, sample tracking, and lab results into
        one clean workspace.
      </PageIntro>

      {/* Real-world visual banner */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-[24px] border border-outline-variant bg-slate-950 p-6 sm:p-8">
            <img
              src={gspImg}
              alt="Geologist reviewing geological maps and rock samples"
              className="absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/20"
            />
            <div className="relative z-10 flex min-h-[240px] flex-col justify-end">
              <StatusBadge status="Planned" className="mb-auto self-start" />
              <h2 className="type-headline-sm text-white">From Field Visit to Verified Discovery</h2>
              <p className="mt-2 type-body-md text-white/85">
                Keep every GPS note, rock sample, and geologist sign-off connected to the exact map spot.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[24px] border border-outline-variant bg-slate-950 p-6 sm:p-8">
            <img
              src={oreGradeImg}
              alt="Geologist testing mineral sample with handheld analyzer"
              className="absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/20"
            />
            <div className="relative z-10 flex min-h-[240px] flex-col justify-end">
              <StatusBadge status="Planned" className="mb-auto self-start" />
              <h2 className="type-headline-sm text-white">Clean Lab Data Ready for Decisions</h2>
              <p className="mt-2 type-body-md text-white/85">
                Track sample custody and lab results without losing spreadsheets or mixing up hole IDs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Discovery Capabilities */}
      <section className="bg-surface-low py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <SectionLabel>Discovery Workspace</SectionLabel>
            <h2 className="mt-3 type-headline-lg">Everything needed between target selection and mining.</h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {MODULES.map((m) => (
              <VisualFeatureCard key={m.num} item={m} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Drill-Hole & Sample Register Demo */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <article className="card-outlined p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <SectionLabel>Sample Workspace Preview</SectionLabel>
              <h2 className="mt-2 type-headline-sm">Drill-Hole &amp; Lab Result Register</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["All", "Chagai", "Muslim Bagh"] as const).map((hub) => (
                <button
                  key={hub}
                  type="button"
                  onClick={() => setHubFilter(hub)}
                  className={`rounded-full px-3.5 py-1.5 type-label-lg transition ${
                    hubFilter === hub
                      ? "bg-primary text-primary-foreground"
                      : "border border-outline-variant bg-surface-lowest text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {hub}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-[16px] border border-outline-variant bg-surface-lowest">
            <table className="w-full text-left text-[13px]">
              <thead className="border-b border-outline-variant bg-surface-low text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Drill Hole</th>
                  <th className="px-4 py-3 font-medium">Target</th>
                  <th className="px-4 py-3 font-medium">Region</th>
                  <th className="px-4 py-3 font-medium">Depth</th>
                  <th className="px-4 py-3 font-medium">Sample ID</th>
                  <th className="px-4 py-3 font-medium">Lab Result</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {visibleHoles.map((row) => (
                  <tr key={row.holeId}>
                    <td className="px-4 py-3 font-mono font-medium text-primary">{row.holeId}</td>
                    <td className="px-4 py-3 font-mono">{row.targetId}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <MapPin className="size-3.5 text-primary" /> {row.hub}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono">{row.depth}</td>
                    <td className="px-4 py-3 font-mono text-muted-foreground">{row.sampleId}</td>
                    <td className="px-4 py-3 font-medium">{row.assay}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-primary-container px-2.5 py-0.5 type-label-sm text-on-primary-container">
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant pt-5">
            <p className="type-body-md text-muted-foreground">
              Demo data shown above. We tailor the Discovery workspace to your drill logs and lab format.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" asChild>
                <Link to="/post-discovery">See Stage 03: Mine Operations</Link>
              </Button>
              <Button asChild>
                <Link to="/contact">
                  Request a Custom Pilot <ArrowRight />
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
