import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  Cpu,
  Download,
  FileCode2,
  FileText,
  Layers,
  MapPinned,
  Truck,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/CtaBand";
import { DashboardMock } from "@/components/site/DashboardMock";
import { PageIntro, SectionLabel } from "@/components/site/PageIntro";
import { StatusBadge } from "@/components/site/StatusBadge";

export const Route = createFileRoute("/demos")({
  head: () => ({
    meta: [
      { title: "Live Demos — Exploration & Post-Discovery AI | TechMining Global" },
      {
        name: "description",
        content:
          "Explore live TechMining Global demos across the full mining lifecycle: Chagai satellite Area Audit (PDF/KML/GeoJSON), pit-to-port operations control, and Mining AI Co-Worker.",
      },
      { property: "og:title", content: "Live Demos — Exploration & Post-Discovery AI" },
      {
        property: "og:description",
        content:
          "See how TechMining Global delivers custom solutions from satellite exploration to post-discovery mine operations and master data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Demos,
});

const CHAGAI_TARGETS = [
  { id: "CHG-04", coords: "64.421°E, 28.983°N", swir: "1.37", score: "0.86", status: "Reviewed · Priority 1" },
  { id: "CHG-07", coords: "64.118°E, 29.104°N", swir: "1.29", score: "0.79", status: "Reviewed · Priority 2" },
  { id: "CHG-02", coords: "64.285°E, 28.892°N", swir: "1.24", score: "0.74", status: "Reviewed · Priority 3" },
  { id: "CHG-09", coords: "64.492°E, 29.068°N", swir: "1.19", score: "0.68", status: "Screening · Priority 4" },
];

const COWORKER_QA = [
  {
    id: "spares",
    question: "Which spare parts are linked to Crusher CR-001?",
    answer:
      "3 active golden-record spares linked: Mantle Liner Assembly (OEM-MN-402, 2 in store), Mainshaft Eccentric Bushing (OEM-EB-118, 1 in store), and Hydraulic Relief Valve (OEM-HV-09, reorder threshold reached).",
    sources: ["2D P&ID: CR-001-GA-Rev4", "Spare-Parts Catalogue #SP-2026", "Store Inventory ERP"],
  },
  {
    id: "supplier",
    question: "Which supplier quoted the replacement mantle?",
    answer:
      "Two verified quotations matched to OEM-MN-402: Metso Outotec Regional (PKR 4.2M equiv., 3-week lead time) and Weir Minerals Partner Desk (4-week lead time, includes wear warranty).",
    sources: ["Supplier Quotation #QT-8841", "Purchase Order #PO-2025-119", "MDM Entity Resolution"],
  },
  {
    id: "maintenance",
    question: "What maintenance issues were recorded in the last 12 months?",
    answer:
      "2 logged events: (1) Bearing temperature spike on 14 Aug — resolved via lubrication pump flush; (2) Liner wear inspection on 03 Oct — scheduled replacement flagged for Q4 shutdown.",
    sources: ["Maintenance Work Order #WO-4412", "Technical Manual Sec 4.3", "Asset Register CR-001"],
  },
] as const;

function Demos() {
  const [selectedQa, setSelectedQa] = useState<string>(COWORKER_QA[0].id);
  const activeQa = COWORKER_QA.find((q) => q.id === selectedQa) ?? COWORKER_QA[0];

  return (
    <>
      <PageIntro label="Interactive Demos" title="See the platform first. Scope your custom solution after.">
        Every mine has different geology, fleet systems, and engineering records. Explore working
        samples across exploration and post-discovery operations — then tell us what your site needs.
      </PageIntro>

      {/* Demo 01: Upstream Exploration */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <article className="card-outlined overflow-hidden p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="grid size-11 place-items-center rounded-[14px] bg-primary-container text-on-primary-container">
              <MapPinned className="size-5" />
            </span>
            <div>
              <p className="type-label-sm uppercase text-muted-foreground">Demo 01 · Upstream Exploration</p>
              <h2 className="type-headline-sm">Chagai Belt Area Audit Deliverable</h2>
            </div>
            <StatusBadge status="Live" className="ml-auto" />
          </div>

          <p className="mt-4 max-w-3xl type-body-lg text-muted-foreground">
            Sample output from our satellite AI scan over a copper-gold area in Chagai, Balochistan.
            Download the exact PDF report and Google Earth map a field team receives.
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Mobile stacked cards */}
            <div className="grid gap-3 sm:hidden">
              {CHAGAI_TARGETS.map((t) => (
                <div
                  key={t.id}
                  className="rounded-[16px] border border-outline-variant bg-surface-lowest p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-primary">{t.id}</span>
                    <span className="rounded-full bg-primary-container px-2.5 py-0.5 font-mono text-xs font-semibold text-on-primary-container">
                      RF {t.score}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-xs text-muted-foreground">{t.coords}</p>
                  <div className="mt-2 flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-foreground">SWIR: {t.swir}</span>
                    <span className="text-muted-foreground">{t.status}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Tablet/Desktop table */}
            <div className="hidden min-w-0 overflow-x-auto rounded-[16px] border border-outline-variant bg-surface-lowest sm:block">
              <table className="w-full text-left text-[13px]">
                <thead className="border-b border-outline-variant bg-surface-low text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Target</th>
                    <th className="px-4 py-3 font-medium">Coordinates</th>
                    <th className="px-4 py-3 font-medium">SWIR B11/B12</th>
                    <th className="px-4 py-3 font-medium">RF Score</th>
                    <th className="px-4 py-3 font-medium">Review</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {CHAGAI_TARGETS.map((t) => (
                    <tr key={t.id}>
                      <td className="whitespace-nowrap px-4 py-3 font-mono font-medium text-primary">{t.id}</td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-muted-foreground">{t.coords}</td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono">{t.swir}</td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold">{t.score}</td>
                      <td className="px-4 py-3 text-muted-foreground">{t.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card-filled flex min-w-0 flex-col justify-between gap-4 p-5">
              <div>
                <p className="type-title-md">Download Sample Deliverables</p>
                <p className="mt-1 type-body-md text-muted-foreground">
                  Generated live by the TechMining FastAPI geospatial engine — ready for QGIS, Google Earth, or
                  executive review.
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
                    <Layers /> Download Google Earth / QGIS (KML) <Download className="ml-auto size-4" />
                  </a>
                </Button>
                <Button variant="tonal" asChild>
                  <a href="/v1/demo/chagai-audit.geojson" target="_blank" rel="noreferrer">
                    <FileCode2 /> View GeoJSON API Output <ArrowRight className="ml-auto size-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* Demo 02: Post-Discovery Operations */}
      <section className="bg-surface-low py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="grid size-11 place-items-center rounded-[14px] bg-primary-container text-on-primary-container">
              <Truck className="size-5" />
            </span>
            <div>
              <p className="type-label-sm uppercase text-muted-foreground">Demo 02 · Post-Discovery Operations</p>
              <h2 className="type-headline-sm">Pit-to-Port Control Room, Weighbridge & Grade</h2>
            </div>
            <StatusBadge status="Planned" className="ml-auto" />
          </div>
          <p className="mt-3 max-w-3xl type-body-lg text-muted-foreground">
            Once a deposit moves into extraction, custom telemetry modules track dispatch tonnage, diesel burn,
            and stockpile blending ratios tailored to your weighbridge and fleet setup.
          </p>
          <div className="mt-6">
            <DashboardMock />
          </div>
        </div>
      </section>

      {/* Demo 03: Enterprise Mining AI Co-Worker */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-16">
        <article className="card-outlined p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="grid size-11 place-items-center rounded-[14px] bg-primary-container text-on-primary-container">
              <Bot className="size-5" />
            </span>
            <div>
              <p className="type-label-sm uppercase text-muted-foreground">
                Demo 03 · Post-Discovery Master Data & Engineering AI
              </p>
              <h2 className="type-headline-sm">Mining AI Co-Worker — Connected Equipment Record</h2>
            </div>
            <StatusBadge status="Planned" className="ml-auto" />
          </div>

          <p className="mt-3 max-w-3xl type-body-lg text-muted-foreground">
            Built for active mines and processing plants: connect engineering drawings, manuals, spare-parts
            lists, supplier quotes, and maintenance logs around each machine (for example{" "}
            <span className="font-mono text-foreground">Crusher CR-001</span>).
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-2.5">
              <SectionLabel>Click a question to inspect traceable AI output</SectionLabel>
              {COWORKER_QA.map((item) => {
                const active = item.id === activeQa.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedQa(item.id)}
                    className={`w-full rounded-[16px] border p-4 text-left transition ${
                      active
                        ? "border-primary bg-primary-container/40 text-foreground"
                        : "border-outline-variant bg-surface-lowest text-muted-foreground hover:border-primary/50"
                    }`}
                  >
                    <p className="type-title-md text-foreground">{item.question}</p>
                  </button>
                );
              })}
            </div>

            <div className="card-filled flex flex-col justify-between gap-5 p-6">
              <div>
                <div className="flex items-center gap-2 text-primary">
                  <Cpu className="size-4" />
                  <span className="type-label-sm uppercase">Connected Record · Crusher CR-001</span>
                </div>
                <p className="mt-3 type-body-lg text-foreground">{activeQa.answer}</p>
              </div>
              <div className="border-t border-outline-variant pt-4">
                <p className="type-label-sm uppercase text-muted-foreground">Traceable Source Records</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeQa.sources.map((src) => (
                    <span
                      key={src}
                      className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-lowest px-3 py-1 font-mono text-[12px]"
                    >
                      <Wrench className="size-3 text-primary" />
                      {src}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant pt-6">
            <p className="type-body-md text-muted-foreground">
              Not sure which combination fits your site? Run our interactive AI Site Advisor or book a scoping call.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" asChild>
                <Link to="/advisor">Try AI Site Advisor</Link>
              </Button>
              <Button asChild>
                <Link to="/contact">
                  Book a Custom Pilot <ArrowRight />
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
