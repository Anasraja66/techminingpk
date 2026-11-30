import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, FileCheck2, ScanSearch } from "lucide-react";

import gspImg from "@/assets/card-gsp-data.jpg";
import satelliteImg from "@/assets/card-satellite.jpg";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/CtaBand";
import { PageIntro, SectionLabel } from "@/components/site/PageIntro";
import { StatusBadge } from "@/components/site/StatusBadge";
import { CAPABILITIES, capability } from "@/lib/platform";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Platform — Prospectivity Screening & Reviewed Zones | TechMining Global" },
      {
        name: "description",
        content:
          "How TechMining Global works: Mineral Prospectivity Screening and geologist-Reviewed Zones, with a public status board showing which capabilities are Live and which are Planned.",
      },
      { property: "og:title", content: "Platform — Prospectivity Screening & Reviewed Zones" },
      {
        property: "og:description",
        content: "Two core outputs and an honest Live / Planned status board for every capability.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Platform,
});

const CORE = [
  {
    cap: capability("screening"),
    icon: ScanSearch,
    image: satelliteImg,
    imageAlt: "Satellite view of mineral belts",
    lead: "Where should we look?",
    points: [
      "Satellite scans spot rock and soil patterns linked to copper, gold, and chromite",
      "Elevation, terrain, and known local mines are included in the analysis",
      "Every part of your area gets a clear 0–1 mineral likelihood score",
    ],
    spec: [
      ["Detail", "10–30 m"],
      ["AI Model", "Random Forest"],
      ["Coverage", "Any country"],
    ],
  },
  {
    cap: capability("reviewed-zones"),
    icon: FileCheck2,
    image: gspImg,
    imageAlt: "Geologist checking rock samples and maps",
    lead: "Which spots are worth visiting?",
    points: [
      "Top AI-ranked spots are checked by a geologist against rock maps",
      "Cross-checked with public geological survey records",
      "Clear pass/fail decision per spot with practical field notes",
    ],
    spec: [
      ["Output", "Target zones"],
      ["Format", "PDF · Google Earth"],
      ["Review", "By a geologist"],
    ],
  },
];

const GROUPS = ["Core", "Data", "Delivery", "Operations & AI"] as const;

function Platform() {
  return (
    <>
      <PageIntro label="Platform" title="AI satellite scan, then a geologist check.">
        Two steps, one clear result. Our AI narrows a large mining area down to a few top spots; a
        real geologist verifies which ones are worth a field visit.
      </PageIntro>

      <section className="mx-auto max-w-7xl space-y-5 px-4 pb-14 sm:px-6">
        {CORE.map((p, i) => (
          <article
            key={p.cap.id}
            className="overflow-hidden rounded-[24px] border border-outline-variant bg-surface-lowest shadow-elev-1"
          >
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr_0.7fr]">
              <div>
                <div className="relative mb-5 h-36 overflow-hidden rounded-[16px] bg-slate-900">
                  <img src={p.image} alt={p.imageAlt} loading="lazy" className="size-full object-cover" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent"
                  />
                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between">
                    <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                      Output 0{i + 1}
                    </span>
                    <StatusBadge status={p.cap.status} />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-[12px] bg-primary-container text-on-primary-container">
                    <p.icon className="size-5" />
                  </span>
                  <h2 className="type-headline-sm">{p.cap.name}</h2>
                </div>
                <p className="mt-2 type-body-lg text-muted-foreground">{p.lead}</p>
              </div>
              <ul className="space-y-3 self-center">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 type-body-md">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    {pt}
                  </li>
                ))}
              </ul>
              <dl className="card-filled grid grid-cols-3 gap-2 self-center p-4 lg:grid-cols-1 lg:gap-3">
                {p.spec.map(([k, v]) => (
                  <div key={k}>
                    <dt className="type-label-sm uppercase text-muted-foreground">{k}</dt>
                    <dd className="font-mono text-[14px]">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-surface-low py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionLabel>Status board</SectionLabel>
              <h2 className="mt-3 type-headline-lg">What works today, and what's next.</h2>
              <p className="mt-3 type-body-lg text-muted-foreground">
                <strong className="font-medium text-foreground">Live</strong> means you can buy it now.{" "}
                <strong className="font-medium text-foreground">Planned</strong> means it's on our roadmap — we
                won't sell it as working until it is.
              </p>
            </div>
            <div className="flex gap-2 md:ml-auto">
              <StatusBadge status="Live" />
              <StatusBadge status="Planned" />
            </div>
          </div>

          <div className="mt-8 space-y-6">
            {GROUPS.map((g) => (
              <div key={g}>
                <p className="type-label-sm uppercase text-muted-foreground">{g}</p>
                <ul className="mt-3 grid gap-3 md:grid-cols-2">
                  {CAPABILITIES.filter((c) => c.group === g).map((c) => (
                    <li key={c.id} className="flex flex-col gap-2 rounded-[16px] bg-surface-lowest p-5">
                      <div className="flex items-start gap-3">
                        <h3 className="type-title-md">{c.name}</h3>
                        <StatusBadge status={c.status} className="ml-auto" />
                      </div>
                      <p className="type-body-md text-muted-foreground">{c.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-outline-variant pt-6 sm:flex-row sm:items-center">
            <p className="type-body-md text-muted-foreground">
              Every mine has unique workflows. We combine exploration screening with custom post-discovery
              operations and Mining AI Co-Worker modules scoped per site.
            </p>
            <div className="flex flex-wrap gap-3 sm:ml-auto">
              <Button variant="tonal" asChild>
                <Link to="/demos">
                  Explore live demos <ArrowRight />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/pricing">
                  See services <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
