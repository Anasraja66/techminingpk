import { Link } from "@tanstack/react-router";
import { FileCheck2, Lock, Server, ShieldCheck } from "lucide-react";

import { SectionLabel } from "@/components/site/PageIntro";

const SECURITY_PILLARS = [
  {
    icon: Server,
    title: "100% On-Premises / Air-Gapped Option",
    body: "Deploy the full WebGIS, drilling database, and operations suite inside your own private cloud or on-site server — zero external cloud dependency.",
  },
  {
    icon: FileCheck2,
    title: "Mutual NDA Before Data Sharing",
    body: "Every Area Audit or pilot begins under a mutual NDA before you share concession boundaries, drill logs, or assay records.",
  },
  {
    icon: Lock,
    title: "Full Client Data Ownership",
    body: "Your geological models, core logs, and mine telemetry remain 100% yours and are never used to train third-party or competitor models.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access & Audit Trail",
    body: "Granular permissions separate geologists, site operators, contractors, and executive reviewers with traceable action logs.",
  },
];

export function SecuritySection() {
  return (
    <section className="border-y border-outline-variant bg-surface-low py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SectionLabel>Enterprise Security &amp; Data Sovereignty</SectionLabel>
            <h2 className="mt-3 type-headline-lg text-foreground">
              Built for confidential concession, drilling &amp; mine data.
            </h2>
            <p className="mt-3 type-body-lg text-muted-foreground">
              Mining teams never have to compromise proprietary geology. Keep everything private on
              your own infrastructure under strict NDA.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 type-label-lg">
            <Link to="/privacy" className="text-primary hover:underline">
              Privacy Policy →
            </Link>
            <Link to="/terms" className="text-primary hover:underline">
              Terms of Service →
            </Link>
          </div>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SECURITY_PILLARS.map((item) => (
            <li key={item.title} className="card-elevated flex flex-col gap-3 p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-primary-container text-on-primary-container">
                <item.icon className="size-5" />
              </span>
              <h3 className="type-title-md text-foreground">{item.title}</h3>
              <p className="type-body-md text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
