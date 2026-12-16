import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Download,
  FileText,
  Fuel,
  Hammer,
  Layers,
  LayoutDashboard,
  MapPin,
  Pickaxe,
  ScanSearch,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/CtaBand";
import { PageIntro, SectionLabel } from "@/components/site/PageIntro";
import { StatusBadge } from "@/components/site/StatusBadge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Client Dashboard View — Exploration, Discovery & Operations | TechMining Global" },
      {
        name: "description",
        content:
          "Preview the TechMining Global client dashboard across all three services: Exploration, Discovery & Validation, and Mine Operations.",
      },
      { property: "og:title", content: "Client Dashboard View — TechMining Global" },
      {
        property: "og:description",
        content: "See what your team gets in one clean workspace — or request a custom dashboard for your mine.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ClientDashboard,
});

interface AnomalyFeature {
  properties: {
    target_id: string;
    aoi: string;
    mineral_system: string;
    swir_ratio_b11_b12: number;
    iron_oxide_b4_b2: number;
    prospectivity_rf: number;
    zone_status: string;
    geologist_note: string;
  };
  geometry: { coordinates: [number, number] };
}

interface DrillHoleRow {
  hole_id: string;
  target_id: string;
  hub: string;
  depth_m: number;
  sample_id: string;
  assay_result: string;
  qa_status: string;
}

interface EquipmentRow {
  asset_code: string;
  name: string;
  category: string;
  site_area: string;
  status: string;
  fuel_l_per_hr: number;
  linked_spares: number;
  last_service: string;
}

const FALLBACK_ANOMALIES: AnomalyFeature[] = [
  {
    geometry: { coordinates: [64.421, 28.983] },
    properties: {
      target_id: "CHG-04",
      aoi: "chagai",
      mineral_system: "Copper-Gold",
      swir_ratio_b11_b12: 1.37,
      iron_oxide_b4_b2: 1.84,
      prospectivity_rf: 0.86,
      zone_status: "reviewed",
      geologist_note: "Strong mineral halo along fault line; priority 1 for field check.",
    },
  },
  {
    geometry: { coordinates: [64.118, 29.104] },
    properties: {
      target_id: "CHG-07",
      aoi: "chagai",
      mineral_system: "Copper-Gold",
      swir_ratio_b11_b12: 1.29,
      iron_oxide_b4_b2: 1.62,
      prospectivity_rf: 0.79,
      zone_status: "reviewed",
      geologist_note: "Iron-rich cap near rock contact; priority 2 for rock sampling.",
    },
  },
];

const FALLBACK_HOLES: DrillHoleRow[] = [
  {
    hole_id: "DH-CHG-01",
    target_id: "CHG-04",
    hub: "Chagai",
    depth_m: 240,
    sample_id: "SMP-CHG-104",
    assay_result: "0.62% Cu, 0.34 g/t Au (18–46m)",
    qa_status: "Verified",
  },
  {
    hole_id: "DH-CHG-02",
    target_id: "CHG-07",
    hub: "Chagai",
    depth_m: 185,
    sample_id: "SMP-CHG-118",
    assay_result: "0.49% Cu, 0.21 g/t Au (12–34m)",
    qa_status: "Verified",
  },
  {
    hole_id: "DH-MBG-01",
    target_id: "MBG-01",
    hub: "Muslim Bagh",
    depth_m: 110,
    sample_id: "SMP-MBG-022",
    assay_result: "44.2% Cr2O3 (8–19m)",
    qa_status: "Lab Pending",
  },
];

const FALLBACK_EQUIPMENT: EquipmentRow[] = [
  {
    asset_code: "CR-001",
    name: "Primary Jaw Crusher",
    category: "Crushing Plant",
    site_area: "Processing Pad A",
    status: "Operational",
    fuel_l_per_hr: 42.5,
    linked_spares: 3,
    last_service: "2026-10-03",
  },
  {
    asset_code: "EX-104",
    name: "Hydraulic Excavator 45T",
    category: "Loading Fleet",
    site_area: "Pit Bench 2",
    status: "Operational",
    fuel_l_per_hr: 36.0,
    linked_spares: 5,
    last_service: "2026-11-12",
  },
  {
    asset_code: "HT-208",
    name: "Dump Truck 40T",
    category: "Haulage Fleet",
    site_area: "Pit-to-Weighbridge",
    status: "Fuel Alert",
    fuel_l_per_hr: 29.8,
    linked_spares: 4,
    last_service: "2026-10-28",
  },
  {
    asset_code: "WB-01",
    name: "Digital Pit Weighbridge",
    category: "Dispatch Gate",
    site_area: "Main Gate",
    status: "Operational",
    fuel_l_per_hr: 0.0,
    linked_spares: 2,
    last_service: "2026-11-01",
  },
];

function ClientDashboard() {
  const [anomalies, setAnomalies] = useState<AnomalyFeature[]>(FALLBACK_ANOMALIES);
  const [holes, setHoles] = useState<DrillHoleRow[]>(FALLBACK_HOLES);
  const [equipment, setEquipment] = useState<EquipmentRow[]>(FALLBACK_EQUIPMENT);
  const [selectedAsset, setSelectedAsset] = useState<EquipmentRow>(FALLBACK_EQUIPMENT[0]);

  useEffect(() => {
    fetch("/v1/anomalies")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.features?.length) setAnomalies(d.features);
      })
      .catch(() => {});

    fetch("/v1/geosuite/drill-holes")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.items?.length) setHoles(d.items);
      })
      .catch(() => {});

    fetch("/v1/geosuite/equipment")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.items?.length) {
          setEquipment(d.items);
          setSelectedAsset(d.items[0]);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <PageIntro label="Client Dashboard" title="Your mine data in one simple screen.">
        Pick any of the three views below to see what your team gets. No complicated software — just
        clear numbers, maps, and daily updates.
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-outline-variant bg-primary-container/35 p-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-primary text-primary-foreground">
              <LayoutDashboard className="size-5" />
            </span>
            <div>
              <p className="type-title-md">Live Demo Dashboard</p>
              <p className="type-body-md text-muted-foreground">
                Switch tabs below to preview each service — we customize this around your own mine.
              </p>
            </div>
          </div>
          <Button asChild>
            <Link to="/contact">
              Get This for Your Mine <ArrowRight />
            </Link>
          </Button>
        </div>

        <Tabs defaultValue="exploration">
          <TabsList className="flex h-auto w-full flex-col gap-1.5 rounded-[18px] bg-surface-low p-1.5 sm:inline-flex sm:w-auto sm:flex-row">
            <TabsTrigger value="exploration" className="w-full justify-start gap-2 rounded-[14px] px-4 py-2.5 sm:w-auto sm:justify-center">
              <ScanSearch className="size-4 shrink-0" /> 1. Find Minerals
            </TabsTrigger>
            <TabsTrigger value="discovery" className="w-full justify-start gap-2 rounded-[14px] px-4 py-2.5 sm:w-auto sm:justify-center">
              <Hammer className="size-4 shrink-0" /> 2. Drill &amp; Prove
            </TabsTrigger>
            <TabsTrigger value="operations" className="w-full justify-start gap-2 rounded-[14px] px-4 py-2.5 sm:w-auto sm:justify-center">
              <Pickaxe className="size-4 shrink-0" /> 3. Run the Mine
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: Exploration Dashboard */}
          <TabsContent value="exploration" className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                ["Mineral Spots Found", String(anomalies.length), "Checked by geologist"],
                ["Best Spot Match", "86%", "Top Chagai target"],
                ["Field Status", "Ready", "Maps & notes done"],
                ["Files Included", "PDF & Map", "Opens on any phone"],
              ].map(([k, v, sub]) => (
                <div key={k} className="rounded-[20px] border border-outline-variant bg-surface-lowest p-5 shadow-elev-1">
                  <p className="type-label-sm uppercase text-muted-foreground">{k}</p>
                  <p className="mt-2 type-display-sm text-primary">{v}</p>
                  <p className="mt-1 type-body-md text-muted-foreground">{sub}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[24px] border border-outline-variant bg-surface-lowest p-6 shadow-elev-1">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <SectionLabel>1. Find Minerals</SectionLabel>
                  <h2 className="mt-1 type-headline-sm">Top Mineral Spots to Check First</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" asChild>
                    <a href="/v1/demo/chagai-audit.pdf" target="_blank" rel="noreferrer">
                      <FileText /> Download PDF <Download className="size-3.5" />
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a href="/v1/demo/chagai-audit.kml" download>
                      <Layers /> Open in Google Earth
                    </a>
                  </Button>
                </div>
              </div>

              {/* Mobile stacked cards */}
              <div className="mt-5 grid gap-3 md:hidden">
                {anomalies.map((f) => (
                  <div
                    key={f.properties.target_id}
                    className="rounded-[16px] border border-outline-variant bg-surface-low p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-semibold text-primary">
                        {f.properties.target_id}
                      </span>
                      <span className="rounded-full bg-primary-container px-2.5 py-0.5 font-mono text-xs font-semibold text-on-primary-container">
                        {Math.round(f.properties.prospectivity_rf * 100)}% Match
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="capitalize text-foreground">{f.properties.aoi}</span>
                      <span className="font-mono">
                        {f.geometry.coordinates[0].toFixed(3)}°E, {f.geometry.coordinates[1].toFixed(3)}°N
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">{f.properties.geologist_note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 hidden overflow-x-auto rounded-[16px] border border-outline-variant md:block">
                <table className="w-full text-left text-[13px]">
                  <thead className="border-b border-outline-variant bg-surface-low text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-medium">Spot</th>
                      <th className="px-4 py-3 font-medium">Area</th>
                      <th className="px-4 py-3 font-medium">Location</th>
                      <th className="px-4 py-3 font-medium">Match</th>
                      <th className="px-4 py-3 font-medium">Geologist Advice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {anomalies.map((f) => (
                      <tr key={f.properties.target_id}>
                        <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold text-primary">
                          {f.properties.target_id}
                        </td>
                        <td className="px-4 py-3 capitalize">{f.properties.aoi}</td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-muted-foreground">
                          {f.geometry.coordinates[0].toFixed(3)}°E, {f.geometry.coordinates[1].toFixed(3)}°N
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold text-primary">
                          {Math.round(f.properties.prospectivity_rf * 100)}%
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{f.properties.geologist_note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          {/* TAB 2: Discovery Dashboard */}
          <TabsContent value="discovery" className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                ["Holes Drilled", String(holes.length), "Active drill sites"],
                ["Total Depth", `${holes.reduce((a, b) => a + b.depth_m, 0)} m`, "Drilled so far"],
                ["Rock Samples", String(holes.length), "Sent to lab"],
                ["Lab Reports Ready", String(holes.filter((h) => h.qa_status === "Verified").length), "Results verified"],
              ].map(([k, v, sub]) => (
                <div key={k} className="rounded-[20px] border border-outline-variant bg-surface-lowest p-5 shadow-elev-1">
                  <p className="type-label-sm uppercase text-muted-foreground">{k}</p>
                  <p className="mt-2 type-display-sm text-primary">{v}</p>
                  <p className="mt-1 type-body-md text-muted-foreground">{sub}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[24px] border border-outline-variant bg-surface-lowest p-6 shadow-elev-1">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <SectionLabel>2. Drill &amp; Prove</SectionLabel>
                  <h2 className="mt-1 type-headline-sm">Drilling &amp; Lab Test Tracker</h2>
                </div>
                <StatusBadge status="Planned" />
              </div>

              {/* Mobile stacked cards */}
              <div className="mt-5 grid gap-3 md:hidden">
                {holes.map((h) => (
                  <div
                    key={h.hole_id}
                    className="rounded-[16px] border border-outline-variant bg-surface-low p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-semibold text-primary">{h.hole_id}</span>
                      <span className="rounded-full bg-primary-container px-2.5 py-0.5 type-label-sm text-on-primary-container">
                        {h.qa_status}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1 text-foreground">
                        <MapPin className="size-3.5 text-primary" /> {h.hub}
                      </span>
                      <span className="font-mono">{h.depth_m} m</span>
                      <span className="font-mono">{h.sample_id}</span>
                    </div>
                    <p className="mt-2 text-xs font-medium text-foreground">{h.assay_result}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 hidden overflow-x-auto rounded-[16px] border border-outline-variant md:block">
                <table className="w-full text-left text-[13px]">
                  <thead className="border-b border-outline-variant bg-surface-low text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-medium">Hole</th>
                      <th className="px-4 py-3 font-medium">Area</th>
                      <th className="px-4 py-3 font-medium">Depth</th>
                      <th className="px-4 py-3 font-medium">Sample</th>
                      <th className="px-4 py-3 font-medium">What Was Found</th>
                      <th className="px-4 py-3 font-medium">Lab Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {holes.map((h) => (
                      <tr key={h.hole_id}>
                        <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold text-primary">{h.hole_id}</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1 whitespace-nowrap text-muted-foreground">
                            <MapPin className="size-3.5 text-primary" /> {h.hub}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono">{h.depth_m} m</td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-muted-foreground">{h.sample_id}</td>
                        <td className="px-4 py-3 font-medium">{h.assay_result}</td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <span className="rounded-full bg-primary-container px-2.5 py-0.5 type-label-sm text-on-primary-container">
                            {h.qa_status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          {/* TAB 3: Mine Operations Dashboard */}
          <TabsContent value="operations" className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                ["Active Machines", String(equipment.length), "Tracked on site"],
                ["Fuel Alerts", String(equipment.filter((e) => e.status === "Fuel Alert").length), "Needs a check"],
                ["Spare Parts Linked", String(equipment.reduce((a, b) => a + b.linked_spares, 0)), "Ready in store"],
                ["Truck Scale", "Online", "Live weight slips"],
              ].map(([k, v, sub]) => (
                <div key={k} className="rounded-[20px] border border-outline-variant bg-surface-lowest p-5 shadow-elev-1">
                  <p className="type-label-sm uppercase text-muted-foreground">{k}</p>
                  <p className="mt-2 type-display-sm text-primary">{v}</p>
                  <p className="mt-1 type-body-md text-muted-foreground">{sub}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="min-w-0 rounded-[24px] border border-outline-variant bg-surface-lowest p-6 shadow-elev-1">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <SectionLabel>3. Run the Mine</SectionLabel>
                    <h2 className="mt-1 type-headline-sm">Trucks, Machines &amp; Weighbridge</h2>
                  </div>
                  <StatusBadge status="Planned" />
                </div>

                <div className="mt-5 space-y-2.5">
                  {equipment.map((eq) => {
                    const active = eq.asset_code === selectedAsset.asset_code;
                    return (
                      <button
                        key={eq.asset_code}
                        type="button"
                        onClick={() => setSelectedAsset(eq)}
                        className={`flex w-full items-center justify-between gap-4 rounded-[16px] border p-4 text-left transition ${
                          active
                            ? "border-primary bg-primary-container/40"
                            : "border-outline-variant bg-surface-lowest hover:border-primary/50"
                        }`}
                      >
                        <div>
                          <p className="font-mono text-[12px] font-semibold text-primary">{eq.asset_code}</p>
                          <p className="type-title-md text-foreground">{eq.name}</p>
                          <p className="type-body-md text-muted-foreground">
                            {eq.category} · {eq.site_area}
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 type-label-sm ${
                            eq.status === "Fuel Alert"
                              ? "bg-amber-100 text-amber-900"
                              : "bg-success-container text-on-success-container"
                          }`}
                        >
                          {eq.status === "Fuel Alert" ? "Check Fuel" : "Running Fine"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="card-filled flex min-w-0 flex-col justify-between gap-5 p-6">
                <div>
                  <SectionLabel>Machine Details</SectionLabel>
                  <h3 className="mt-2 type-headline-sm">
                    {selectedAsset.asset_code} — {selectedAsset.name}
                  </h3>
                  <p className="mt-1 type-body-md text-muted-foreground">
                    {selectedAsset.category} · {selectedAsset.site_area}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-3">
                    <div className="rounded-[14px] bg-surface-lowest p-4">
                      <dt className="flex items-center gap-1.5 type-label-sm uppercase text-muted-foreground">
                        <Fuel className="size-3.5 text-primary" /> Fuel Used
                      </dt>
                      <dd className="mt-1 font-mono text-[18px] font-semibold">
                        {selectedAsset.fuel_l_per_hr > 0 ? `${selectedAsset.fuel_l_per_hr} L/hr` : "Electric"}
                      </dd>
                    </div>
                    <div className="rounded-[14px] bg-surface-lowest p-4">
                      <dt className="flex items-center gap-1.5 type-label-sm uppercase text-muted-foreground">
                        <Wrench className="size-3.5 text-primary" /> Spare Parts
                      </dt>
                      <dd className="mt-1 font-mono text-[18px] font-semibold">
                        {selectedAsset.linked_spares} parts
                      </dd>
                    </div>
                    <div className="col-span-2 rounded-[14px] bg-surface-lowest p-4">
                      <dt className="flex items-center gap-1.5 type-label-sm uppercase text-muted-foreground">
                        <Activity className="size-3.5 text-primary" /> Last Checked
                      </dt>
                      <dd className="mt-1 font-mono text-[15px]">{selectedAsset.last_service}</dd>
                    </div>
                  </dl>
                </div>

                <Button asChild>
                  <Link to="/contact">
                    Get This Dashboard for Your Mine <ArrowRight />
                  </Link>
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </section>

      <CtaBand />
    </>
  );
}
