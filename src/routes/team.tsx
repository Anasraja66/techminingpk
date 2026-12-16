import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { PageIntro } from "@/components/site/PageIntro";
import { DataSourcesStrip } from "@/components/site/SiteFooter";
import { TeamCardsGrid } from "@/components/site/TeamSection";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — Leadership | TechMining Global" },
      {
        name: "description",
        content:
          "Combining geospatial science, mining intelligence, and software engineering to screen concessions before field teams mobilize.",
      },
      { property: "og:title", content: "Team — Leadership | TechMining Global" },
      {
        property: "og:description",
        content: "Leadership behind TechMining Global.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/">
            <ArrowLeft /> Back to Home
          </Link>
        </Button>
      </div>

      <PageIntro label="Team" title="Leadership behind TechMining Global.">
        Combining geospatial science, mining intelligence, and software engineering to screen
        concessions before field teams mobilize.
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-20">
        <TeamCardsGrid />
      </section>

      <DataSourcesStrip />
      <CtaBand />
    </>
  );
}
