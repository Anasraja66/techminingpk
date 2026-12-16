import { Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, Linkedin } from "lucide-react";

import grayImg from "@/assets/team-gray.jpeg";
import anasImg from "@/assets/team-anas.jpeg";
import naeemImg from "@/assets/team-naeem.jpeg";
import { SectionLabel } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  linkedin: string;
  image: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Michal Gray",
    role: "Co-Founder & Business Lead",
    bio: "Leads international client partnerships, commercial strategy, and mining-sector expansion across global exploration and operations teams.",
    linkedin: "https://www.linkedin.com/in/graham-michael-35b404393/",
    image: grayImg,
  },
  {
    name: "Anas Raja",
    role: "Co-Founder & CEO",
    bio: "Directs product vision, enterprise ERP & mine-operations software delivery, and end-to-end client deployments worldwide.",
    linkedin: "https://www.linkedin.com/in/anas-raja66",
    image: anasImg,
  },
  {
    name: "Muhammad Naeem",
    role: "CTO & Chief Geospatial, Mining and Scientific Intelligence Officer",
    bio: "Architects the PostGIS/GeoServer WebGIS infrastructure, multi-spectral satellite screening, 3D digital twins, and PyQGIS toolkits.",
    linkedin: "https://www.linkedin.com/in/muhammad-naeem-bab17a344/",
    image: naeemImg,
  },
];

export function TeamCardsGrid() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {TEAM_MEMBERS.map((member) => (
        <li
          key={member.name}
          className="flex flex-col overflow-hidden rounded-[24px] border border-outline-variant bg-surface-lowest shadow-elev-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elev-2"
        >
          <div className="aspect-[4/4.2] overflow-hidden bg-surface-low">
            <img
              src={member.image}
              alt={member.name}
              className="size-full object-cover object-top"
              loading="lazy"
            />
          </div>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="type-title-lg text-foreground">{member.name}</h3>
            <p className="mt-1 type-label-lg text-primary">{member.role}</p>
            <p className="mt-3 type-body-md text-muted-foreground">{member.bio}</p>
            <div className="mt-auto pt-4">
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-low px-3.5 py-1.5 type-label-md text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Linkedin className="size-3.5 text-primary" />
                <span>LinkedIn Profile</span>
                <ExternalLink className="size-3 opacity-70" />
              </a>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function LandingTeamSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-20">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <SectionLabel>Team</SectionLabel>
          <h2 className="mt-3 type-headline-lg text-foreground">
            Leadership behind TechMining Global.
          </h2>
          <p className="mt-3 type-body-lg text-muted-foreground">
            Combining geospatial science, mining intelligence, and software engineering to screen
            concessions before field teams mobilize.
          </p>
        </div>
        <Button variant="outline" className="w-fit" asChild>
          <Link to="/team">
            View Team Page <ArrowRight />
          </Link>
        </Button>
      </div>

      <div className="mt-10">
        <TeamCardsGrid />
      </div>
    </section>
  );
}
