import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  ClipboardCheck,
  Cpu,
  FileSpreadsheet,
  Fuel,
  Gem,
  Layers,
  Scale,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import fleetImg from "@/assets/card-fleet.jpg";
import heroLaptopImg from "@/assets/hero-laptop-map.jpg";
import heroMineImg from "@/assets/hero-mine.jpg";
import hubTharImg from "@/assets/hub-thar.jpg";
import oreGradeImg from "@/assets/card-ore-grade.jpg";
import partnerApiImg from "@/assets/card-partner-api.jpg";
import weighbridgeImg from "@/assets/card-weighbridge.jpg";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/CtaBand";
import { PageIntro, SectionLabel } from "@/components/site/PageIntro";
import { StatusBadge } from "@/components/site/StatusBadge";
import { VisualFeatureCard, type VisualFeatureItem } from "@/components/site/VisualFeatureCard";

export const Route = createFileRoute("/post-discovery")({
  head: () => ({
    meta: [
      { title: "Post-Discovery Solutions — Mine Operations & AI Co-Worker | TechMining Global" },
      {
        name: "description",
        content:
          "Custom software and AI systems for active mines and processing plants: smart weighbridge, fleet fuel control, ore grade blending, spare parts cleanup, engineering drawings, and Mining AI Co-Worker.",
      },
      { property: "og:title", content: "Post-Discovery Solutions — TechMining Global" },
      {
        property: "og:description",
        content:
          "Custom operational and enterprise AI solutions for active mines — scoped to your site workflows.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PostDiscovery,
});

const FIELD_OPS: VisualFeatureItem[] = [
  {
    icon: Scale,
    num: "01",
    title: "Smart Weighbridge & Digital Dispatch",
    summary: "Stop tonnage loss and paper slip errors between the pit, stockpile, and port.",
    image: weighbridgeImg,
    imageAlt: "Mine weighbridge and dispatch control",
    points: [
      "Digital e-Bilti & tamper-proof weight slips",
      "Truck plate & photo verification at every gate",
      "Live daily dispatch & buyer reconciliation reports",
    ],
  },
  {
    icon: Fuel,
    num: "02",
    title: "Fleet & Diesel Fuel Control",
    summary: "Track excavators, dumpers, and generators so fuel theft and sudden breakdowns drop.",
    image: fleetImg,
    imageAlt: "Mining haulage and excavator fleet",
    points: [
      "Daily diesel burn per machine & haul trip",
      "Instant alerts for unusual fuel drops or idle burn",
      "Early service reminders based on engine hours",
    ],
  },
  {
    icon: Gem,
    num: "03",
    title: "Ore Blending & Grade Control",
    summary: "Mix stockpiles accurately so every shipment hits buyer specs without port penalties.",
    image: oreGradeImg,
    imageAlt: "Ore quality testing and stockpile grade control",
    points: [
      "Stockpile grade tracking (copper, chromite, barite, coal)",
      "Daily blending ratios for high- and low-grade ore",
      "Batch quality history linked to lab assays",
    ],
  },
];

const ENTERPRISE_AI: VisualFeatureItem[] = [
  {
    icon: Layers,
    num: "04",
    title: "Spare Parts & Equipment Master Data",
    summary: "Clean up duplicate part numbers and messy spreadsheets into one trusted equipment list.",
    image: partnerApiImg,
    imageAlt: "Connected equipment and spare parts dashboard",
    points: [
      "Remove duplicate spare parts across stores & sites",
      "Link every part number to the exact machine",
      "Spot slow-moving stock & supplier overlaps",
    ],
  },
  {
    icon: FileSpreadsheet,
    num: "05",
    title: "Engineering Drawings & 3D Models",
    summary: "Turn plant drawings and CAD files into searchable equipment lists with engineer sign-off.",
    image: heroLaptopImg,
    imageAlt: "Technical engineering maps and model view",
    points: [
      "Read equipment tags and part lists from drawings",
      "Highlight what changed between drawing revisions",
      "Human engineer approval before updating records",
    ],
  },
  {
    icon: Bot,
    num: "06",
    title: "Mining AI Co-Worker Assistant",
    summary: "Let managers and engineers ask plain questions across manuals, quotes, and repair logs.",
    image: heroMineImg,
    imageAlt: "Active open-pit mining plant operations",
    points: [
      "Instant answers with links to the exact source PDF",
      "Full repair, part, and supplier history per machine",
      "Role-based access so sensitive data stays private",
    ],
  },
  {
    icon: ShieldCheck,
    num: "07",
    title: "Procurement, Contracts & Safety (HSE)",
    summary: "Compare supplier quotes faster and keep safety, water, and permit records audit-ready.",
    image: hubTharImg,
    imageAlt: "Mining site environmental and operations view",
    points: [
      "Side-by-side supplier quote & lead-time comparison",
      "Track contract milestones and delivery deadlines",
      "Organized safety, water, and environmental evidence",
    ],
  },
];

const COWORKER_QA = [
  {
    id: "spares",
    question: "Which spare parts are linked to Crusher CR-001?",
    answer:
      "3 active spares linked: Mantle Liner Assembly (OEM-MN-402, 2 in store), Mainshaft Eccentric Bushing (OEM-EB-118, 1 in store), and Hydraulic Relief Valve (OEM-HV-09, reorder level reached).",
    sources: ["Plant Drawing CR-001-Rev4", "Spare-Parts Catalogue", "Store Inventory Sheet"],
  },
  {
    id: "supplier",
    question: "Which supplier quoted the replacement mantle?",
    answer:
      "Two verified quotes matched to OEM-MN-402: Metso Outotec Regional (PKR 4.2M equiv., 3-week delivery) and Weir Minerals Partner Desk (4-week delivery, wear warranty included).",
    sources: ["Supplier Quote #QT-8841", "Purchase Order #PO-2025-119", "Approved Vendor List"],
  },
  {
    id: "maintenance",
    question: "What maintenance issues were recorded in the last 12 months?",
    answer:
      "2 logged events: (1) Bearing temperature spike on 14 Aug — fixed via lubrication pump flush; (2) Liner wear inspection on 03 Oct — scheduled replacement set for Q4 shutdown.",
    sources: ["Work Order #WO-4412", "Crusher Manual Sec 4.3", "Asset Register CR-001"],
  },
] as const;

const PILOT_STEPS = [
  {
    step: "01",
    title: "Start with one bottleneck",
    body: "Pick your biggest daily loss — weighbridge leaks, diesel burn, spare-parts mess, or crusher maintenance.",
  },
  {
    step: "02",
    title: "Connect what you already use",
    body: "No need to replace your ERP or accounting software. We work alongside your Excel sheets, PDFs, and sensors.",
  },
  {
    step: "03",
    title: "Expand module by module",
    body: "Once your team sees clear savings in the first pilot, add more mines, plants, or departments on your timeline.",
  },
];

function PostDiscovery() {
  const [selectedQa, setSelectedQa] = useState<string>(COWORKER_QA[0].id);
  const activeQa = COWORKER_QA.find((q) => q.id === selectedQa) ?? COWORKER_QA[0];

  return (
    <>
      <PageIntro label="Stage 02 · Post-Discovery Solutions" title="Custom systems for active mines and plants.">
        Once minerals are discovered, every mine faces different operational bottlenecks. We build
        custom software and AI tools around your trucks, weighbridges, drawings, spare parts, and
        maintenance teams — scoped to your exact site.
      </PageIntro>

      {/* Track A: Pit-to-Port Field Operations */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <SectionLabel>Track A · Pit-to-Port Operations</SectionLabel>
            <h2 className="mt-3 type-headline-lg">Control trucks, fuel, and ore quality every day.</h2>
          </div>
          <StatusBadge status="Planned" />
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {FIELD_OPS.map((item) => (
            <VisualFeatureCard key={item.num} item={item} />
          ))}
        </div>
      </section>

      {/* Track B: Mining AI Co-Worker & Master Data */}
      <section className="bg-surface-low py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <SectionLabel>Track B · Mining AI Co-Worker &amp; Engineering Data</SectionLabel>
              <h2 className="mt-3 type-headline-lg">Turn scattered manuals, drawings, and part lists into answers.</h2>
              <p className="mt-3 type-body-lg text-muted-foreground">
                Instead of teams wasting hours hunting through folders, quotes, and old work orders, connect
                everything to one governed record per machine.
              </p>
            </div>
            <StatusBadge status="Planned" />
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {ENTERPRISE_AI.map((item) => (
              <VisualFeatureCard key={item.num} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo: Connected Equipment Record */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <article className="card-outlined p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="grid size-11 place-items-center rounded-[14px] bg-primary-container text-on-primary-container">
              <ClipboardCheck className="size-5" />
            </span>
            <div>
              <p className="type-label-sm uppercase text-muted-foreground">Interactive Preview</p>
              <h2 className="type-headline-sm">Example: Connected Equipment Record (Crusher CR-001)</h2>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-2.5">
              <SectionLabel>Click a question to see how your team gets answers</SectionLabel>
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
                  <span className="type-label-sm uppercase">Machine Record · Crusher CR-001</span>
                </div>
                <p className="mt-3 type-body-lg text-foreground">{activeQa.answer}</p>
              </div>
              <div className="border-t border-outline-variant pt-4">
                <p className="type-label-sm uppercase text-muted-foreground">Linked Source Documents</p>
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
        </article>
      </section>

      {/* How a Custom Pilot Works */}
      <section className="bg-surface-low py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col gap-4 rounded-[24px] border border-primary/30 bg-primary-container/45 p-6 sm:flex-row sm:items-center">
            <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-primary text-primary-foreground">
              <ShieldCheck className="size-6" />
            </span>
            <div>
              <p className="type-title-lg text-foreground">100% Private · Can Run on Your Own Server</p>
              <p className="mt-1 type-body-md text-muted-foreground">
                Your maps, drill logs, and plant records stay inside your organization. We can deploy
                on-premises on your own server — your data is never used to train public AI models.
              </p>
            </div>
          </div>

          <SectionLabel>Custom Implementation</SectionLabel>
          <h2 className="mt-3 type-headline-lg">Built around your mine, not a rigid template.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {PILOT_STEPS.map((s) => (
              <div key={s.step} className="rounded-[20px] border border-outline-variant bg-surface-lowest p-6">
                <span className="rounded-full bg-primary-container px-3 py-1 font-mono text-[12px] font-semibold text-on-primary-container">
                  Step {s.step}
                </span>
                <h3 className="mt-4 type-title-lg">{s.title}</h3>
                <p className="mt-2 type-body-md text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link to="/contact">
                Request a Custom Pilot <ArrowRight />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/advisor">Try AI Site Advisor</Link>
            </Button>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
