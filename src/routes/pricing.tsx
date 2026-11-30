import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clock3 } from "lucide-react";

import heroMineImg from "@/assets/hero-mine.jpg";
import satelliteImg from "@/assets/card-satellite.jpg";
import { Button } from "@/components/ui/button";
import { PageIntro, SectionLabel } from "@/components/site/PageIntro";
import { StatusBadge } from "@/components/site/StatusBadge";
import { ENGAGEMENTS, BRAND } from "@/lib/platform";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Services — Area Audit & Mineral Intelligence Pilot | TechMining Global" },
      {
        name: "description",
        content:
          "Work with TechMining Global through an Area Audit for one concession in any country, or a Mineral Intelligence Pilot across several areas. Quoted after a scoping call — no subscriptions.",
      },
      { property: "og:title", content: "Services — Area Audit & Mineral Intelligence Pilot" },
      {
        property: "og:description",
        content: "Two services, quoted per area or per pilot: Area Audit and Mineral Intelligence Pilot.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const PROCESS = [
  "30-minute discovery call",
  "You share your area map & any past drill data",
  "Fixed written quote",
  "Satellite scan, geologist check & delivery",
];

function Services() {
  return (
    <>
      <PageIntro label="Services" title="Pay for an outcome, not a software seat.">
        Two ways to work with us. Each is scoped to your ground and quoted in writing after a short call —
        no subscriptions, no per-user pricing.
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <div className="grid max-w-5xl gap-5 lg:grid-cols-2">
          {ENGAGEMENTS.map((e, i) => {
            const featured = i === 0;
            const cardImage = featured ? satelliteImg : heroMineImg;
            return (
              <article
                key={e.id}
                className={cn(
                  "flex flex-col overflow-hidden rounded-[28px] shadow-elev-1",
                  featured ? "bg-primary-container text-on-primary-container" : "border border-outline-variant bg-surface-lowest",
                )}
              >
                <div className="relative h-40 overflow-hidden bg-slate-900">
                  <img
                    src={cardImage}
                    alt={e.name}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-sky-950/20"
                  />
                  <span className="absolute top-4 left-5 rounded-full bg-white/90 px-3 py-1 font-mono text-[12px] font-semibold text-primary">
                    Service 0{i + 1}
                  </span>
                  <h2 className="absolute right-5 bottom-4 left-5 type-headline-md text-white">{e.name}</h2>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <p className={cn("type-body-lg", !featured && "text-muted-foreground")}>{e.tagline}</p>
                  <p className="mt-4 type-title-lg">{e.pricing}</p>
                  <p className={cn("mt-1 type-body-md", !featured && "text-muted-foreground")}>{e.scope}</p>
                  <ul className="mt-6 flex-1 space-y-3 border-t border-outline-variant pt-6">
                    {e.includes.map((f) => (
                      <li key={f.label} className="flex items-start gap-3 type-body-md">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span className="flex-1">{f.label}</span>
                        <StatusBadge status={f.status} />
                      </li>
                    ))}
                  </ul>
                  <Button className="mt-8" variant={featured ? "default" : "outline"} asChild>
                    <Link to="/contact">
                      {e.cta} <ArrowRight />
                    </Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 max-w-5xl">
          <SectionLabel>How a quote works</SectionLabel>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <li key={p} className="card-filled flex items-start gap-3 p-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-lowest font-mono text-[13px] text-primary">
                  {i + 1}
                </span>
                <span className="type-body-md">{p}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 max-w-5xl space-y-2 border-t border-outline-variant pt-6 type-body-md text-muted-foreground">
          <p className="flex items-start gap-2">
            <Clock3 className="mt-0.5 size-4 shrink-0 text-primary" />
            Items marked Planned are on our roadmap and are not yet part of a delivered engagement.
          </p>
          <p>
            * Custom mine operations software (weighbridge, fuel/fleet tracking, digital dispatch, AI assistant) available on request — priced per site.{" "}
            <Link to="/contact" className="text-primary hover:underline">
              Talk to us →
            </Link>
          </p>
          <p>
            Direct inquiries:{" "}
            <a href={`mailto:${BRAND.infoEmail}`} className="text-primary hover:underline">
              {BRAND.infoEmail}
            </a>{" "}
            ·{" "}
            <a href={BRAND.phoneHref} className="text-primary hover:underline">
              {BRAND.phone}
            </a>{" "}
            · {BRAND.address}
          </p>
        </div>
      </section>
    </>
  );
}
