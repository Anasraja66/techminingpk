import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Database, Globe2, Layers, Server, ShieldCheck } from "lucide-react";

import globalMapImg from "@/assets/case-study-global-map.jpg";
import countryFilterImg from "@/assets/case-study-country-filter.jpg";
import polygonAzerbaijanImg from "@/assets/case-study-polygon-azerbaijan.jpg";
import polygonCanadaImg from "@/assets/case-study-polygon-canada.jpg";
import analyticsTableImg from "@/assets/case-study-analytics-table.jpg";
import mineralScopeImg from "@/assets/case-study-mineralscope-grid.jpg";
import ohsHyperspectralImg from "@/assets/case-study-ohs-hyperspectral-grid.jpg";
import chiniotDistrictImg from "@/assets/case-study-chiniot-district.jpg";
import geowaterFrameImg from "@/assets/case-study-geowater-frame-1.jpg";
import cityTwinFrameImg from "@/assets/case-study-city-twin-frame-1.jpg";
import { SectionLabel } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface CaseStudyView {
  id: string;
  label: string;
  badge: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const CASE_STUDY_VIEWS: CaseStudyView[] = [
  {
    id: "global",
    label: "Global Footprint",
    badge: "44,929 polygons · 258 countries",
    title: "Worldwide mining polygon coverage in EPSG:3857",
    caption:
      "Centralized PostGIS + GeoServer WebGIS displaying 44,929 mapped mining polygons across 258 ISO-3 country codes with 44,919 validated source geometries.",
    image: globalMapImg,
    alt: "Global Mining Intelligence Dashboard showing 44,929 mapped mining polygons worldwide on satellite basemap",
  },
  {
    id: "country",
    label: "Country Filter",
    badge: "Azerbaijan (AZE) · 25 polygons",
    title: "Continent, country, and province drill-down",
    caption:
      "Interactive cascading filters isolate mapped mining polygons and administrative boundary overlays by continent, country, and first-level province or state.",
    image: countryFilterImg,
    alt: "Global Mining Intelligence Dashboard filtered to Azerbaijan showing 25 mapped mining polygons and national boundary",
  },
  {
    id: "azerbaijan-detail",
    label: "Feature Inspection (AZE)",
    badge: "Feature #22874 · 2.31 km²",
    title: "Geodesic polygon area & attribute inspection",
    caption:
      "Clicking any polygon returns geodesic measurements (2.31 km², 570.75 acres, 230.97 ha, 2,309,735 m²) alongside Dashkasan province and source metadata.",
    image: polygonAzerbaijanImg,
    alt: "Selected mining polygon in Dashkasan, Azerbaijan showing 2.31 square kilometers geodesic area",
  },
  {
    id: "canada-detail",
    label: "Multi-Region (CAN)",
    badge: "Canada · 2,828 polygons",
    title: "High-resolution satellite verification across jurisdictions",
    caption:
      "Inspecting Feature #19024 in Saskatchewan, Canada (0.105 km² / 10.5 ha / 25.95 acres) over high-resolution ESRI satellite imagery with OGC WMS/WFS layers.",
    image: polygonCanadaImg,
    alt: "Selected mining polygon in Saskatchewan, Canada showing 10.5 hectares measured area",
  },
  {
    id: "analytics",
    label: "Analytics & CSV",
    badge: "Top-10 countries + CSV export",
    title: "Country-level distribution charts & Attribute Explorer",
    caption:
      "Automated summaries rank China (8,795), USA (3,899), Australia (3,416), Canada (2,828), and Russia (2,825) with searchable tabular records and CSV export.",
    image: analyticsTableImg,
    alt: "Global Mining Intelligence geographic distribution bar chart, dataset coverage donut chart, and searchable polygon records table",
  },
];

export const CASE_STUDY_METRICS = [
  { value: "≈44,929", label: "Mining polygon records integrated" },
  { value: "258", label: "Country-level summary records" },
  { value: "44,919 / 44,929", label: "Valid source geometries" },
  { value: "EPSG:3857", label: "Web Mercator spatial standard" },
];

export interface PluginCaseStudy {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  tags: string[];
  image: string;
  imageAlt: string;
  videoSrc?: string;
  overview: string;
  highlights: string[];
  toolsAndData: string;
  skillsUsed: string;
  relevantFor: { region: string; focus: string }[];
  note: string;
  projectDate: string;
}

export const PLUGIN_CASE_STUDIES: PluginCaseStudy[] = [
  {
    id: "mineralscope",
    number: "Case Study 02",
    title: "MineralScope",
    subtitle: "QGIS plugin: remote-sensing mineral prospectivity screening",
    tags: ["QGIS Plugin", "Mineral Mapping", "ASTER / Sentinel-2", "Screening"],
    image: mineralScopeImg,
    imageAlt: "MineralScope QGIS plugin showing hydrothermal Au-Cu prospectivity layers and alteration anomaly z-scores",
    overview:
      "MineralScope screens an area for alteration signatures linked to hydrothermal gold-copper systems, combining Sentinel-2, Landsat 8/9, ASTER and DEM structure into a single prospectivity layer with supporting anomaly layers.",
    highlights: [
      "Prospectivity model option: \"Hydrothermal Au-Cu (porphyry / epithermal alteration)\", scored 0 to 1 and classed as background, low, moderate, high and very high.",
      "Masks for cropland, built-up and water / wetlands to cut false anomalies; optional known-occurrence layer.",
      "Supporting layers: iron oxide (hematite, goethite), ferrous minerals, clay / hydroxyl minerals and gossan as z-score anomalies; ASTER alteration and TIR RGB composites.",
      "Live Earth Engine web previews plus downloadable GeoTIFFs; Cambodian province and district boundaries loaded from HDX.",
      "Applied to the Aoral area, Kampong Speu.",
    ],
    toolsAndData:
      "QGIS, PyQGIS, Google Earth Engine, Sentinel-2 MSI, Landsat 8/9 OLI, ASTER VNIR/SWIR and TIR, Copernicus GLO-30, HDX boundaries.",
    skillsUsed:
      "Geological remote sensing (ASTER, Sentinel-2, Landsat band ratios) · Alteration mapping (iron oxide, clay, gossan) · Prospectivity scoring and masking · Earth Engine web previews · Z-score anomaly layers",
    relevantFor: [
      { region: "Europe", focus: "Critical-raw-materials and exploration GIS" },
      { region: "Middle East", focus: "Mineral exploration and geological-survey GIS" },
      { region: "Americas", focus: "Mining-exploration GIS (e.g. Canada, Latin America)" },
    ],
    note: "This is a desk-based prospectivity screen. It points to areas worth field checking and does not confirm mineralisation.",
    projectDate: "24 Oct 2026",
  },
  {
    id: "ohs-hyperspectral",
    number: "Case Study 03",
    title: "OHS Hyperspectral Toolkit",
    subtitle: "QGIS plugin: indices, unmixing and land cover on hyperspectral scenes",
    tags: ["QGIS Plugin", "Hyperspectral", "Crop & Water", "Land Cover"],
    image: ohsHyperspectralImg,
    imageAlt: "OHS Hyperspectral Toolkit QGIS plugin showing spectral unmixing, NDVI crop condition, water turbidity, and 31-band Random Forest land cover",
    overview:
      "A plugin that loads hyperspectral scenes over Cambodia and, with one click each, produces a set of agricultural, water-quality and land-cover products as styled layers, with pixel inspection, charts and export.",
    highlights: [
      "Base images: true colour and NIR false colour.",
      "Relative maps: crop condition (NDVI), canopy chlorophyll (MTCI, CIre), crop stress (PSRI and red edge), water turbidity (NDTI), chlorophyll-a / algae (NDCI).",
      "Advanced products: spectral unmixing RGB (built-up, cropland, water fractions), tree fraction, Spectral Angle Mapper classes, Random Forest land cover from 31 bands, chlorophyll absorption depth, NDVI-versus-neighbours z-score and crop-stress hotspots.",
      "Random Forest legend: Trees, Shrub, Grass, Cropland, Built-up, Bare, Water, Wetland.",
      "Tools: inspect pixel, report and charts, download GeoTIFF, export to Drive.",
    ],
    toolsAndData:
      "QGIS, PyQGIS, Google Earth Engine, hyperspectral imagery, Random Forest, Spectral Angle Mapper, linear unmixing.",
    skillsUsed:
      "Hyperspectral image processing · Spectral Angle Mapper and linear unmixing · Random Forest on 31 bands · Vegetation and water-quality indices · Z-score anomaly hotspot detection · Export and reporting tools",
    relevantFor: [
      { region: "Europe", focus: "Environmental and agricultural monitoring" },
      { region: "Middle East", focus: "Water-quality and agriculture monitoring" },
      { region: "Americas", focus: "Hyperspectral and precision-agriculture analytics" },
    ],
    note: "Relative maps are classified within each scene, so they show differences inside the scene, not absolute values.",
    projectDate: "22 Oct 2026",
  },
  {
    id: "chiniot-district",
    number: "Case Study 04",
    title: "Chiniot & Yazman (Bahawalpur) District GIS Series",
    subtitle: "Multi-layer district spatial analysis for planning and decision making (Punjab, Pakistan)",
    tags: ["District GIS Atlas", "Chiniot & Yazman", "UTM Zone 43N", "1:350,000"],
    image: chiniotDistrictImg,
    imageAlt: "GIS Analyst Map Series for Chiniot District, Punjab, Pakistan showing Location Map, DEM, LULC, Slope Map, Distance to Roads, and Population Density",
    overview:
      "A 6-panel cartographic and spatial analysis atlas covering Chiniot District and Yazman (Bahawalpur), integrating terrain, land cover, road accessibility, and demographic density into a unified decision-making sheet.",
    highlights: [
      "Six synchronized analytical panels: Location Map, Digital Elevation Model (DEM), Land Use / Land Cover (LULC), Slope Map (degrees), Distance to Roads (0 to >5,000 m), and Population Density (persons / sq. km).",
      "Standardized cartographic grid in WGS 84 / UTM Zone 43N at 1:350,000 scale with district & tehsil headquarters (Chiniot, Bhowana, Lalian, Basirpur, Samundri, Mian Channu) and canal/river networks.",
      "Built for resource management, infrastructure planning, environmental monitoring, agriculture planning, and socio-economic development.",
      "Part of our Punjab regional GIS series alongside Yazman, Bahawalpur.",
    ],
    toolsAndData:
      "QGIS Cartographic Layout, Sentinel-2 MSI (2024), SRTM DEM (30m), Survey of Pakistan Boundary, Punjab Bureau of Statistics.",
    skillsUsed:
      "Multi-criteria spatial analysis · Terrain & slope modeling · Supervised LULC classification · Euclidean road proximity · Demographic choropleth mapping · Publication-grade cartography",
    relevantFor: [
      { region: "Pakistan (Punjab)", focus: "District planning, mineral & aggregate corridors (Chiniot, Yazman / Bahawalpur)" },
      { region: "Infrastructure & Gov", focus: "Road-access, zoning, and regional resource allocation" },
      { region: "Agriculture & ESG", focus: "Land-cover baseline and environmental monitoring" },
    ],
    note: "Prepared for analytical, planning, and decision-support purposes using Sentinel-2 MSI (2024), SRTM 30m DEM, and official provincial/survey boundaries.",
    projectDate: "May 2025",
  },
  {
    id: "geowater-flood-suite",
    number: "Case Study 05",
    title: "GeoWater, Drought & Storm/Flood Suite",
    subtitle: "Three integrated GIS-based environmental monitoring and 3D flood simulation platforms",
    tags: ["3D Terrain Sim", "GeoWater", "Drought Monitor", "Flood Risk"],
    image: geowaterFrameImg,
    imageAlt: "3D Storm and Flood Monitoring Simulator showing 5m DEM terrain, 14,000 tracked raindrops, 6 delineated watersheds, and real-time outlet discharge hydrograph",
    videoSrc: "/videos/geowater-environmental-suite.mp4",
    overview:
      "Developed three integrated GIS-based environmental monitoring and simulation solutions — GeoWater Intelligence System, Dynamic Drought Monitoring Module, and Storm & Flood Monitoring Simulator — combining satellite imagery, 3D terrain visualization, rainfall/runoff modeling, and interactive WebGIS decision support.",
    highlights: [
      "GeoWater Intelligence System: tracks surface water resources, watershed delineation (6 watersheds over 103.76 km² at 5m DEM resolution), and dynamic environmental layers.",
      "Dynamic Drought Monitoring Module: integrates satellite vegetation/moisture indicators and rainfall anomalies for irrigation planning and drought early warning.",
      "Storm & Flood Monitoring Simulator: 3D terrain block simulation tracking 14,000 raindrops across configurable design storms (60–270 mm, 3.0–13.5 h) with live outlet discharge hydrographs (m³/s).",
      "Supports water resource management, disaster risk assessment, mine-site drainage & tailings resilience, irrigation planning, and climate resilience.",
    ],
    toolsAndData:
      "Interactive WebGIS, 5m Digital Elevation Model (DEM), Satellite Imagery, Hydrological Runoff & Hydrograph Modeling, 3D Terrain Visualization, Spatial Analytics.",
    skillsUsed:
      "3D WebGIS terrain simulation · Watershed & channel network delineation · Rainfall-runoff hydrograph modeling · Drought & water-resource indicators · Disaster risk & climate resilience analytics",
    relevantFor: [
      { region: "Mining & Tailings", focus: "Pit & tailings storm-runoff simulation and water-balance management" },
      { region: "Water & Irrigation", focus: "Basin water-resource assessment and dynamic drought tracking" },
      { region: "Disaster Resilience", focus: "Flash-flood risk simulation and emergency decision support" },
    ],
    note: "Interactive video demonstration below shows the live 3D Storm & Flood Monitoring Simulator running on a 5m DEM (103.76 km², 6 delineated watersheds, 0.45 runoff coefficient).",
    projectDate: "Dec 2026",
  },
  {
    id: "geoai-city-digital-twin",
    number: "Case Study 06",
    title: "GeoAI 3D City Digital Twin",
    subtitle: "Interactive WebGIS urban digital twin for 3D buildings, utilities, and GeoAI analytics",
    tags: ["3D Digital Twin", "CesiumJS / MapLibre", "FastAPI + GeoAI", "Docker"],
    image: cityTwinFrameImg,
    imageAlt: "GeoAI 3D City Digital Twin platform (Urban Twin OS) showing 729 buildings, 36.9 km utility network, infrastructure layers, and asset inspector",
    videoSrc: "/videos/geoai-3d-city-digital-twin.mp4",
    overview:
      "Developed a GeoAI-powered 3D City Digital Twin platform integrating geospatial data, 3D building models, road networks, terrain information, and urban infrastructure into an interactive WebGIS environment with Docker-based modular deployment.",
    highlights: [
      "3D City Visualization & Asset Identification: interactive 3D Tiles environment with building-level inspection (729 buildings, 13.3 km road length, 36.9 km utility network, 4.7 ha urban footprint) and instant asset ID search.",
      "Multi-Layer Urban Infrastructure: toggleable layers for Buildings, Roads, Electricity, Water Supply, Sewer, Telecom / Fiber, Streetlights, and Parks & Green.",
      "Spatial Analytics & Decision Support: Asset Inspector, Utility Network Explorer, Building Height Analysis, Road Network Analysis, Infrastructure Risk Heatmap, and demand metrics (54,040 kW electricity, 4,529 m³/d water).",
      "Docker-Based Containerization: modular deployment integrating PostgreSQL/PostGIS, GeoServer, Python/FastAPI GeoAI backend, and CesiumJS / MapLibre GL 3D frontend.",
    ],
    toolsAndData:
      "Docker (Containerization), PostgreSQL / PostGIS, GeoServer, CesiumJS / MapLibre GL, Python / FastAPI (GeoAI processing), 3D Tiles.",
    skillsUsed:
      "3D Digital Twin architecture · CesiumJS & MapLibre GL · 3D Tiles streaming · PostGIS & GeoServer · FastAPI GeoAI microservices · Docker container orchestration",
    relevantFor: [
      { region: "Smart Cities & Urban", focus: "3D zoning, utility corridor tracking, and infrastructure risk heatmaps" },
      { region: "Mine Camps & Industrial", focus: "3D site twin for plant utilities, roads, power, and water networks" },
      { region: "Gov & Municipal GIS", focus: "Browser-based urban decision support without desktop GIS" },
    ],
    note: "Interactive 2:31 video demonstration below showcases the live Urban Twin OS 3D City Digital Twin, utility layers, asset inspector, and spatial analysis modes.",
    projectDate: "Dec 2026",
  },
];

/** Interactive multi-view screenshot showcase shared by the landing page and /case-study. */
export function CaseStudyGallery({ compact = false }: { compact?: boolean }) {
  const [activeId, setActiveId] = useState(CASE_STUDY_VIEWS[0].id);
  const current = CASE_STUDY_VIEWS.find((v) => v.id === activeId) ?? CASE_STUDY_VIEWS[0];

  return (
    <div className="overflow-hidden rounded-[24px] border border-outline-variant bg-surface-lowest shadow-elev-2">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant bg-surface-low px-4 py-3 sm:px-5">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Dashboard views">
          {CASE_STUDY_VIEWS.map((view) => {
            const active = view.id === current.id;
            return (
              <button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(view.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 type-label-lg transition-colors",
                  active
                    ? "bg-primary text-primary-foreground shadow-elev-1"
                    : "bg-surface-lowest text-muted-foreground hover:text-foreground border border-outline-variant/70",
                )}
              >
                {view.label}
              </button>
            );
          })}
        </div>
        <span className="rounded-full bg-primary-container px-3 py-1 font-mono type-label-sm text-on-primary-container">
          {current.badge}
        </span>
      </div>

      <div className="relative bg-slate-950">
        <img
          src={current.image}
          alt={current.alt}
          className={cn("block w-full object-contain", compact ? "max-h-[620px]" : "max-h-[720px]")}
          loading="lazy"
        />
      </div>

      <div className="flex flex-col gap-2 border-t border-outline-variant bg-surface-lowest px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-3xl">
          <p className="type-title-md text-foreground">{current.title}</p>
          <p className="mt-1 type-body-md text-muted-foreground">{current.caption}</p>
        </div>
        <span className="shrink-0 font-mono type-label-sm text-primary">
          PostGIS · GeoServer · OpenLayers
        </span>
      </div>
    </div>
  );
}

/** Featured Case Study band for the landing page. */
export function LandingCaseStudySection() {
  return (
    <section className="border-y border-outline-variant bg-surface-low py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SectionLabel>Case Study · Global Mining Intelligence</SectionLabel>
            <h2 className="mt-3 type-headline-lg text-foreground">
              44,929 global mining polygons unified in one live WebGIS.
            </h2>
            <p className="mt-3 type-body-lg text-muted-foreground">
              Built and architected by CTO Muhammad Naeem using PostgreSQL/PostGIS, GeoServer (OGC WMS/WFS),
              and OpenLayers — turning fragmented global mining spatial records into fast, browser-based
              geographic intelligence across 258 countries.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link to="/case-study">
                Read Full Case Study <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Globe2, val: "≈44,929", lbl: "Mining polygon records integrated" },
            { icon: Layers, val: "258", lbl: "Country-level summary layers" },
            { icon: ShieldCheck, val: "44,919 / 44,929", lbl: "Validated source geometries" },
            { icon: Database, val: "PostGIS + GeoServer", lbl: "OGC WMS/WFS & Docker stack" },
          ].map((item) => (
            <div key={item.lbl} className="card-elevated flex items-center gap-3.5 p-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-container text-on-primary-container">
                <item.icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="type-title-md text-foreground">{item.val}</p>
                <p className="type-label-md text-muted-foreground">{item.lbl}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <CaseStudyGallery compact />
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {PLUGIN_CASE_STUDIES.map((cs, idx) => {
            const isFeaturedWide =
              idx === PLUGIN_CASE_STUDIES.length - 1 && PLUGIN_CASE_STUDIES.length % 2 === 1;
            return (
              <Link
                key={cs.id}
                to="/case-study"
                hash={cs.id}
                className={cn(
                  "group flex flex-col overflow-hidden rounded-[24px] border border-outline-variant bg-surface-lowest shadow-elev-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-elev-2",
                  isFeaturedWide && "lg:col-span-2 lg:grid lg:grid-cols-[1.05fr_1fr]",
                )}
              >
                <div
                  className={cn(
                    "border-b border-outline-variant bg-slate-950/5",
                    isFeaturedWide && "lg:border-r lg:border-b-0",
                  )}
                >
                  <img
                    src={cs.image}
                    alt={cs.imageAlt}
                    className={cn(
                      "block aspect-[16/9] w-full object-cover object-top",
                      isFeaturedWide && "lg:h-full",
                    )}
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-primary-container px-2.5 py-0.5 font-mono type-label-sm text-on-primary-container">
                      {cs.number}
                    </span>
                    {cs.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-outline-variant bg-surface-low px-2.5 py-0.5 type-label-sm text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-3 type-title-lg text-foreground group-hover:text-primary">{cs.title}</h3>
                  <p className="mt-1 type-label-lg text-primary">{cs.subtitle}</p>
                  <p className="mt-2 type-body-md text-muted-foreground">{cs.overview}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 type-label-lg text-primary">
                    Explore {cs.title} details <ArrowRight className="size-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col gap-2 rounded-[16px] border border-outline-variant bg-surface-lowest px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 type-body-md text-muted-foreground">
            <Server className="size-4 shrink-0 text-primary" />
            <span>
              <strong className="text-foreground">Technical Direction:</strong> Muhammad Naeem, CTO &amp; Chief Geospatial, Mining &amp; Scientific Intelligence Officer
            </span>
          </div>
          <Link to="/case-study" className="type-label-lg text-primary hover:underline">
            View architecture, workflow &amp; roadmap →
          </Link>
        </div>
      </div>
    </section>
  );
}
