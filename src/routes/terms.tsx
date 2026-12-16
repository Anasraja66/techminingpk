import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { PageIntro } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — TechMining Global" },
      {
        name: "description",
        content:
          "Terms governing use of TechMining Global prospectivity screening, Area Audits, WebGIS software, and advisory services.",
      },
    ],
  }),
  component: TermsPage,
});

const TERMS = [
  {
    title: "1. Scope of Prospectivity Screening",
    body: "Satellite mineral prospectivity maps and geologist-reviewed zones are desk-based technical decision-support tools designed to prioritize field work. They do not constitute a JORC, NI 43-101, or SAMREC mineral resource or reserve estimate, and field sampling/drilling is required to confirm mineralization.",
  },
  {
    title: "2. Custom Software & On-Premises Licensing",
    body: "Deployments of the TechMining WebGIS, drilling/QA-QC databases, and mine operations ERP are governed by individual master service agreements (MSA) and statements of work (SOW) specifying hosting, SLA, and on-premises ownership terms.",
  },
  {
    title: "3. Public Benchmark & Case Study Data",
    body: "Case studies and global polygon summaries shown on this site describe integrated spatial datasets and technical architectures for demonstration purposes and should not be interpreted as verified commercial mine reserves.",
  },
  {
    title: "4. Contact",
    body: "For commercial terms, enterprise MSAs, or partnership inquiries, contact info@techminingglobal.com or partner@techminingglobal.com.",
  },
];

function TermsPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/">
            <ArrowLeft /> Back to Home
          </Link>
        </Button>
      </div>

      <PageIntro label="Legal" title="Terms of Service">
        Last updated: December 2026 · Clear, practical terms for exploration screening and enterprise
        software deployments.
      </PageIntro>

      <section className="mx-auto max-w-4xl space-y-5 px-4 pb-20 sm:px-6">
        {TERMS.map((t) => (
          <div key={t.title} className="card-outlined p-6">
            <h2 className="type-title-lg text-foreground">{t.title}</h2>
            <p className="mt-2 type-body-lg text-muted-foreground">{t.body}</p>
          </div>
        ))}
      </section>
    </>
  );
}
