import type { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";

export interface VisualFeatureItem {
  icon: LucideIcon;
  num: string;
  title: string;
  summary: string;
  points: readonly string[];
  image: string;
  imageAlt: string;
}

/**
 * Shared aesthetic card with a real-world photo header, sky-blue/slate gradient
 * scrim, and clean white body for stage modules across Exploration, Discovery,
 * and Mine Operations.
 */
export function VisualFeatureCard({ item }: { item: VisualFeatureItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[24px] border border-outline-variant bg-surface-lowest shadow-elev-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-elev-2">
      <div className="relative h-48 overflow-hidden bg-slate-900">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-sky-950/20"
        />

        <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
          <span className="grid size-10 place-items-center rounded-[12px] bg-white/90 text-primary shadow-elev-1 backdrop-blur-sm">
            <item.icon className="size-5" />
          </span>
          <span className="rounded-full bg-primary-container/95 px-3 py-1 font-mono text-[12px] font-semibold text-on-primary-container backdrop-blur-sm">
            {item.num}
          </span>
        </div>

        <h3 className="absolute right-5 bottom-4 left-5 type-title-lg text-white">{item.title}</h3>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="type-body-md text-muted-foreground">{item.summary}</p>
        <ul className="mt-4 space-y-2.5 border-t border-outline-variant pt-4">
          {item.points.map((pt) => (
            <li key={pt} className="flex items-start gap-2.5 type-body-md text-foreground">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary-container text-on-primary-container">
                <Check className="size-3" strokeWidth={3} />
              </span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
