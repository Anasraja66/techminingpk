import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { PageIntro } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy & Data Sovereignty — TechMining Global" },
      {
        name: "description",
        content:
          "How TechMining Global protects client concession boundaries, drilling logs, operational telemetry, and contact inquiries.",
      },
    ],
  }),
  component: PrivacyPage,
});

const SECTIONS = [
  {
    title: "1. Concession & Geological Data Ownership",
    body: "All concession polygons, coordinates, drill-hole logs, assay tables, and operational telemetry shared with TechMining Global remain the exclusive property of the client. We never sell, publish, or share client geological data with third parties or use it to train external models.",
  },
  {
    title: "2. Mutual NDA & On-Premises Deployment",
    body: "Before receiving proprietary site data, TechMining Global executes a mutual Non-Disclosure Agreement (NDA) upon request. For enterprise and government clients, our entire WebGIS, PostGIS, and operations stack can be deployed 100% on-premises or in a client-controlled private cloud.",
  },
  {
    title: "3. Inquiry & Contact Information",
    body: "Details submitted through our Area Audit request form or AI Site Advisor (name, company, country, email, and project notes) are used solely to prepare your technical review or proposal.",
  },
  {
    title: "4. Public Reference Datasets",
    body: "Public demonstration layers shown on this website (such as ESA Copernicus Sentinel-2, NASA ASTER, USGS MRDS, and Geological Survey of Pakistan figures) come exclusively from open public scientific sources.",
  },
  {
    title: "5. Contact for Data Requests",
    body: "To request deletion of inquiry records, an NDA copy, or security documentation, email info@techminingglobal.com or message +44 7337 602625.",
  },
];

function PrivacyPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/">
            <ArrowLeft /> Back to Home
          </Link>
        </Button>
      </div>

      <PageIntro label="Legal & Security" title="Privacy Policy &amp; Data Sovereignty">
        Last updated: December 2026 · Built for confidential mining, exploration, and enterprise
        operations data.
      </PageIntro>

      <section className="mx-auto max-w-4xl space-y-5 px-4 pb-20 sm:px-6">
        {SECTIONS.map((s) => (
          <div key={s.title} className="card-outlined p-6">
            <h2 className="type-title-lg text-foreground">{s.title}</h2>
            <p className="mt-2 type-body-lg text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </section>
    </>
  );
}
