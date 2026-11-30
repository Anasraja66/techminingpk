import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";

import chromiteImg from "@/assets/mineral-chromite.jpg";
import copperImg from "@/assets/mineral-copper.jpg";
import lithiumImg from "@/assets/mineral-lithium.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { PageIntro } from "@/components/site/PageIntro";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/minerals")({
  head: () => ({
    meta: [
      { title: "Critical Minerals — Copper, Chromite, Lithium | TechMining Global" },
      {
        name: "description",
        content:
          "The critical minerals TechMining Global screens for worldwide — copper & gold, chromite, lithium & rare earths — with examples from our Pakistan hubs.",
      },
      { property: "og:title", content: "Critical Minerals — Copper, Chromite, Lithium | TechMining Global" },
      {
        property: "og:description",
        content: "The mineral systems we screen for, and what the world needs them for.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Minerals,
});

const MINERALS = [
  {
    id: "copper",
    name: "Copper & Gold",
    region: "Chagai · Reko Diq · Saindak",
    img: copperImg,
    alt: "Copper ore specimen with green malachite and bornite",
    body: "Pakistan's western belt holds some of the world's largest undeveloped copper-gold deposits. Copper is essential for AI data centres, electric vehicles, and national power grids.",
    uses: ["AI chips & data centres", "Power grids", "EV motors"],
    facts: [
      ["Deposit style", "Large copper-gold"],
      ["Satellite clue", "Clay & iron halos"],
    ],
  },
  {
    id: "chromite",
    name: "Chromite",
    region: "Muslim Bagh · Zhob · Lasbela",
    img: chromiteImg,
    alt: "Black metallic chromite ore specimen",
    body: "Balochistan's chromite belts produce high-grade ore used to make stainless steel and heat-resistant alloys for aerospace and industry.",
    uses: ["Aerospace alloys", "Industrial steel", "Stainless steel"],
    facts: [
      ["Export grade", "40–48% Cr₂O₃"],
      ["Host rock", "Dark ultramafic rock"],
    ],
  },
  {
    id: "lithium",
    name: "Lithium & Rare Earths",
    region: "Khyber Pakhtunkhwa · Gilgit-Baltistan",
    img: lithiumImg,
    alt: "Pink spodumene and lilac lepidolite lithium mineral specimens",
    body: "Mountain rock belts in northern Pakistan carry lithium and rare-earth minerals — key raw materials for EV batteries and modern electronics.",
    uses: ["EV batteries", "Permanent magnets", "Grid storage"],
    facts: [
      ["Deposit style", "Hard-rock lithium"],
      ["Key minerals", "Spodumene, lepidolite"],
    ],
  },
];

function Minerals() {
  return (
    <>
      <PageIntro label="Critical minerals" title="The minerals we help you find.">
        Three high-demand mineral groups we scan for anywhere in the world, with examples from Pakistan.
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <Tabs defaultValue="copper">
          <TabsList>
            {MINERALS.map((m) => (
              <TabsTrigger key={m.id} value={m.id}>
                {m.name}
              </TabsTrigger>
            ))}
          </TabsList>
          {MINERALS.map((m) => (
            <TabsContent key={m.id} value={m.id} className="mt-8 animate-rise">
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                <img
                  src={m.img}
                  alt={m.alt}
                  width={1024}
                  height={800}
                  loading="lazy"
                  className="aspect-[5/4] w-full rounded-[28px] object-cover"
                />
                <div className="self-center">
                  <p className="flex items-center gap-2 type-label-lg text-primary">
                    <MapPin className="size-4" /> {m.region}
                  </p>
                  <h2 className="mt-3 type-display-md">{m.name}</h2>
                  <p className="mt-4 type-body-lg text-muted-foreground">{m.body}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {m.uses.map((u) => (
                      <span
                        key={u}
                        className="rounded-sm bg-secondary px-3 py-1.5 type-label-lg text-secondary-foreground"
                      >
                        {u}
                      </span>
                    ))}
                  </div>
                  <dl className="mt-8 grid grid-cols-2 gap-3">
                    {m.facts.map(([k, v]) => (
                      <div key={k} className="card-filled p-4">
                        <dt className="type-label-sm uppercase text-muted-foreground">{k}</dt>
                        <dd className="mt-1 type-title-md">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      <CtaBand
        title="Looking for copper, chromite or lithium?"
        body="Send us your area. An Area Audit screens it for these systems and returns geologist-reviewed zones."
      />
    </>
  );
}
