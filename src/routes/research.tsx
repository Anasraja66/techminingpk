import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, BrainCircuit, Microscope, Trees } from "lucide-react";

import heroLaptopImg from "@/assets/hero-laptop-map.jpg";
import hubChagaiImg from "@/assets/hub-chagai.jpg";
import hubMuslimBaghImg from "@/assets/hub-muslim-bagh.jpg";
import satelliteImg from "@/assets/card-satellite.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { PageIntro } from "@/components/site/PageIntro";
import { DataSourcesStrip } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research — Scientific Foundations | TechMining Global" },
      {
        name: "description",
        content:
          "The published science behind TechMining Global: Random Forest prospectivity mapping, the NASA-IBM Prithvi-EO-2.0 foundation model, USGS porphyry studies and ophiolite spectral mapping.",
      },
      { property: "og:title", content: "Research — Scientific Foundations | TechMining Global" },
      {
        property: "og:description",
        content: "Published benchmarks behind our screening model and Reviewed Zones.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Research,
});

const PAPERS = [
  {
    icon: BookOpen,
    source: "USGS",
    title: "Chagai copper-gold belt studies",
    body: "Official US Geological Survey studies of the Chagai region. We use them to calibrate our satellite scans around Reko Diq and Saindak.",
    applies: "Chagai hub scanning",
    image: hubChagaiImg,
    imageAlt: "Satellite terrain over Chagai copper-gold belt",
  },
  {
    icon: Microscope,
    source: "MDPI · Remote Sensing",
    title: "Satellite mapping of Balochistan chromite",
    body: "Published satellite color-ratio methods for separating chromite-rich rock from surrounding terrain — the basis of our chromite targeting.",
    applies: "Muslim Bagh hub scanning",
    image: hubMuslimBaghImg,
    imageAlt: "Satellite view over Muslim Bagh chromite belt",
  },
  {
    icon: Trees,
    source: "Ore Geology Reviews · 2015",
    title: "Machine learning for mineral targeting",
    body: "Published research comparing AI models for mineral mapping — showing why Random Forest gives the most reliable results with limited field data.",
    applies: "Satellite Mineral Scan (Live)",
    image: heroLaptopImg,
    imageAlt: "Ranked mineral target map on laptop",
  },
  {
    icon: BrainCircuit,
    source: "NASA · IBM · Jülich · 2024",
    title: "Prithvi-EO-2.0 satellite AI model",
    body: "An open NASA-IBM satellite AI model trained on global Earth imagery. We are testing it to make our future mineral scans even sharper.",
    applies: "Next-gen AI features (Planned)",
    image: satelliteImg,
    imageAlt: "Earth seen from orbit",
  },
];

function Research() {
  return (
    <>
      <PageIntro label="Research" title="Built on proven science, not guesswork.">
        Every method we use is backed by published geological research and tested on real mining belts in Pakistan.
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          {PAPERS.map((p) => (
            <article
              key={p.title}
              className="group flex flex-col overflow-hidden rounded-[24px] border border-outline-variant bg-surface-lowest shadow-elev-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-elev-2"
            >
              <div className="relative h-44 overflow-hidden bg-slate-900">
                <img
                  src={p.image}
                  alt={p.imageAlt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-sky-950/20"
                />
                <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-[12px] bg-white/90 text-primary shadow-elev-1 backdrop-blur-sm">
                    <p.icon className="size-5" />
                  </span>
                  <span className="rounded-full bg-primary-container/95 px-3 py-1 type-label-sm font-semibold text-on-primary-container">
                    {p.source}
                  </span>
                </div>
                <h2 className="absolute right-5 bottom-4 left-5 type-title-lg text-white">{p.title}</h2>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="flex-1 type-body-md text-muted-foreground">{p.body}</p>
                <p className="mt-5 border-t border-outline-variant pt-4 type-label-lg">
                  <span className="text-muted-foreground">Used in · </span>
                  {p.applies}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <DataSourcesStrip />
      <CtaBand />
    </>
  );
}
