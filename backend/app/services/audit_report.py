from io import BytesIO
from pathlib import Path
from typing import Any
from xml.sax.saxutils import escape

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from fpdf import FPDF

CHAGAI_DEMO_ZONES: list[dict[str, Any]] = [
    {
        "target_id": "CHG-04",
        "lon": 64.421,
        "lat": 28.983,
        "mineral_system": "Porphyry Cu-Au",
        "swir_ratio_b11_b12": 1.37,
        "iron_oxide_b4_b2": 1.84,
        "gossan_b11_b4": 1.42,
        "prospectivity_rf": 0.86,
        "zone_status": "Reviewed",
        "priority": "Priority 1",
        "geologist_note": "Phyllic-argillic SWIR halo aligned with NW-trending fault zone; field rock-chip traverse recommended.",
    },
    {
        "target_id": "CHG-07",
        "lon": 64.118,
        "lat": 29.104,
        "mineral_system": "Porphyry Cu-Au",
        "swir_ratio_b11_b12": 1.29,
        "iron_oxide_b4_b2": 1.62,
        "gossan_b11_b4": 1.31,
        "prospectivity_rf": 0.79,
        "zone_status": "Reviewed",
        "priority": "Priority 2",
        "geologist_note": "Secondary iron-oxide gossan cap near volcanic-intrusive contact; follow-up alteration mapping.",
    },
    {
        "target_id": "CHG-02",
        "lon": 64.285,
        "lat": 28.892,
        "mineral_system": "Porphyry Cu-Au",
        "swir_ratio_b11_b12": 1.24,
        "iron_oxide_b4_b2": 1.51,
        "gossan_b11_b4": 1.22,
        "prospectivity_rf": 0.74,
        "zone_status": "Reviewed",
        "priority": "Priority 3",
        "geologist_note": "Moderate clay-hydroxyl anomaly along pediment margin; verify alluvial cover thickness.",
    },
    {
        "target_id": "CHG-09",
        "lon": 64.492,
        "lat": 29.068,
        "mineral_system": "Porphyry Cu-Au",
        "swir_ratio_b11_b12": 1.19,
        "iron_oxide_b4_b2": 1.44,
        "gossan_b11_b4": 1.16,
        "prospectivity_rf": 0.68,
        "zone_status": "Screening",
        "priority": "Priority 4",
        "geologist_note": "Subtle ferric-iron enrichment on structural ridge; queued for secondary geologist review.",
    },
]


def _render_chagai_map_png() -> bytes:
    """Render a clean sky-blue & white prospectivity screening map for Chagai."""
    lon_grid = np.linspace(64.00, 64.60, 120)
    lat_grid = np.linspace(28.80, 29.20, 90)
    xx, yy = np.meshgrid(lon_grid, lat_grid)

    # Smooth Gaussian prospectivity surface centered on the ranked anomalies
    surface = np.full_like(xx, 0.18, dtype=float)
    for z in CHAGAI_DEMO_ZONES:
        dist2 = ((xx - z["lon"]) / 0.09) ** 2 + ((yy - z["lat"]) / 0.065) ** 2
        surface += (z["prospectivity_rf"] - 0.18) * np.exp(-dist2)
    surface = np.clip(surface, 0.0, 0.95)

    fig, ax = plt.subplots(figsize=(7.6, 4.3), dpi=180)
    fig.patch.set_facecolor("#FFFFFF")
    ax.set_facecolor("#F4F8FC")

    contour = ax.contourf(xx, yy, surface, levels=16, cmap="YlGnBu", alpha=0.88)
    ax.contour(xx, yy, surface, levels=[0.65, 0.75, 0.85], colors=["#0B66C3"], linewidths=0.8, alpha=0.7)

    # Concession boundary box
    ax.plot(
        [64.04, 64.56, 64.56, 64.04, 64.04],
        [28.83, 28.83, 29.17, 29.17, 28.83],
        linestyle="--",
        linewidth=1.2,
        color="#1E293B",
        label="Sample Concession AOI",
    )

    for z in CHAGAI_DEMO_ZONES:
        color = "#0B66C3" if z["zone_status"] == "Reviewed" else "#64748B"
        ax.scatter(z["lon"], z["lat"], s=95, color=color, edgecolors="#FFFFFF", linewidths=1.5, zorder=5)
        ax.annotate(
            f"{z['target_id']} ({z['prospectivity_rf']:.2f})",
            (z["lon"], z["lat"]),
            xytext=(7, 6),
            textcoords="offset points",
            fontsize=8.5,
            fontweight="bold",
            color="#0F172A",
            bbox=dict(boxstyle="round,pad=0.22", fc="#FFFFFF", ec="#CBD5E1", alpha=0.92),
            zorder=6,
        )

    cbar = fig.colorbar(contour, ax=ax, fraction=0.032, pad=0.02)
    cbar.set_label("RF Prospectivity Score (0-1)", fontsize=8.5, color="#334155")
    cbar.ax.tick_params(labelsize=7.5)

    ax.set_title(
        "Chagai Magmatic Arc — Sentinel-2 SWIR + ASTER Prospectivity Screening",
        fontsize=10.5,
        fontweight="bold",
        color="#0F172A",
        pad=10,
    )
    ax.set_xlabel("Longitude (WGS84 °E)", fontsize=8.5, color="#334155")
    ax.set_ylabel("Latitude (WGS84 °N)", fontsize=8.5, color="#334155")
    ax.tick_params(labelsize=8, colors="#475569")
    ax.grid(True, linestyle=":", linewidth=0.6, color="#CBD5E1", alpha=0.8)
    ax.legend(loc="lower left", fontsize=8, frameon=True, facecolor="#FFFFFF", edgecolor="#CBD5E1")

    buf = BytesIO()
    fig.tight_layout()
    fig.savefig(buf, format="png", dpi=180)
    plt.close(fig)
    return buf.getvalue()


def generate_chagai_audit_pdf_bytes() -> bytes:
    """Build the Chagai Area Audit Sample Report as a 2-page PDF."""
    map_png = _render_chagai_map_png()
    map_stream = BytesIO(map_png)

    pdf = FPDF(orientation="P", unit="mm", format="A4")
    pdf.set_auto_page_break(auto=True, margin=14)
    pdf.add_page()

    # Top Sky-Blue Header Bar
    pdf.set_fill_color(11, 102, 195)  # #0B66C3
    pdf.rect(0, 0, 210, 28, style="F")
    pdf.set_xy(12, 7)
    pdf.set_text_color(255, 255, 255)
    pdf.set_font("Helvetica", "B", 16)
    pdf.cell(0, 7, "TechMining Global  |  Area Audit Sample Deliverable", new_x="LMARGIN", new_y="NEXT")
    pdf.set_x(12)
    pdf.set_font("Helvetica", "", 9.5)
    pdf.cell(0, 6, "Chagai Magmatic Arc, Balochistan (Porphyry Cu-Au)  -  Prospectivity Screening & Reviewed Zones")

    # Metadata Strip
    pdf.set_xy(12, 34)
    pdf.set_fill_color(240, 247, 255)
    pdf.set_draw_color(191, 219, 254)
    pdf.rect(12, 33, 186, 20, style="DF")
    pdf.set_text_color(15, 23, 42)
    pdf.set_font("Helvetica", "B", 9)
    pdf.set_xy(16, 36)
    pdf.cell(90, 5, "AOI: Chagai Belt (64.00E - 64.60E, 28.80N - 29.20N)")
    pdf.cell(90, 5, "Sensors: ESA Sentinel-2 L2A (10m/20m) + NASA ASTER", new_x="LMARGIN", new_y="NEXT")
    pdf.set_x(16)
    pdf.set_font("Helvetica", "", 8.8)
    pdf.cell(90, 5, "Model: RandomForest-Prospectivity-v1 (SWIR + Iron + Gossan)")
    pdf.cell(90, 5, "Deliverables: GeoTIFF + KML + GeoJSON + Geologist PDF", new_x="LMARGIN", new_y="NEXT")
    pdf.set_x(16)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 5, "Reference Deposit Context: Reko Diq (3.0 Bt @ 0.48% Cu, Barrick 2024)")

    # Map Image
    pdf.image(map_stream, x=12, y=57, w=186)

    # Ranked Zones Table
    pdf.set_xy(12, 166)
    pdf.set_text_color(15, 23, 42)
    pdf.set_font("Helvetica", "B", 11.5)
    pdf.cell(0, 7, "Ranked Prospectivity Zones (Geologist-Reviewed)", new_x="LMARGIN", new_y="NEXT")

    headers = ["Target", "Coordinates (WGS84)", "SWIR B11/B12", "FeOx B4/B2", "RF Score", "Status"]
    widths = [22, 46, 28, 26, 24, 40]

    pdf.set_x(12)
    pdf.set_fill_color(11, 102, 195)
    pdf.set_text_color(255, 255, 255)
    pdf.set_font("Helvetica", "B", 8.5)
    for h, w in zip(headers, widths):
        pdf.cell(w, 7, h, border=1, fill=True, align="C")
    pdf.ln()

    pdf.set_text_color(15, 23, 42)
    pdf.set_font("Helvetica", "", 8.5)
    for idx, z in enumerate(CHAGAI_DEMO_ZONES):
        fill = idx % 2 == 1
        pdf.set_x(12)
        pdf.set_fill_color(248, 250, 252)
        row = [
            z["target_id"],
            f"{z['lon']:.3f}E, {z['lat']:.3f}N",
            f"{z['swir_ratio_b11_b12']:.2f}",
            f"{z['iron_oxide_b4_b2']:.2f}",
            f"{z['prospectivity_rf']:.2f}",
            f"{z['zone_status']} ({z['priority']})",
        ]
        for val, w in zip(row, widths):
            pdf.cell(w, 6.5, val, border=1, fill=fill, align="C")
        pdf.ln()

    # Geologist Notes
    pdf.ln(4)
    pdf.set_x(12)
    pdf.set_font("Helvetica", "B", 11)
    pdf.cell(0, 7, "Geologist Review Notes & Field-Check Priorities", new_x="LMARGIN", new_y="NEXT")
    for z in CHAGAI_DEMO_ZONES:
        pdf.set_x(12)
        pdf.set_text_color(11, 102, 195)
        pdf.set_font("Helvetica", "B", 8.8)
        pdf.cell(18, 5.5, f"{z['target_id']}:")
        pdf.set_text_color(30, 41, 59)
        pdf.set_font("Helvetica", "", 8.8)
        pdf.multi_cell(168, 5.5, z["geologist_note"], new_x="LMARGIN", new_y="NEXT")

    # Compliance / Scope Box
    pdf.ln(3)
    pdf.set_x(12)
    pdf.set_fill_color(248, 250, 252)
    pdf.set_draw_color(203, 213, 225)
    pdf.set_font("Helvetica", "B", 8.5)
    pdf.set_text_color(51, 65, 85)
    pdf.multi_cell(
        186,
        4.8,
        "Scope & Compliance Note: This deliverable provides satellite-based mineral prospectivity screening "
        "and geologist-reviewed target zones to guide early-stage field validation. It is not a JORC or NI 43-101 "
        "mineral resource or reserve estimate.",
        border=1,
        fill=True,
        new_x="LMARGIN",
        new_y="NEXT",
    )

    out = pdf.output(dest="S")
    if isinstance(out, (bytes, bytearray)):
        return bytes(out)
    return out.encode("latin-1")


def generate_chagai_geojson() -> dict[str, Any]:
    """Build GeoJSON FeatureCollection for the Chagai demo audit."""
    return {
        "type": "FeatureCollection",
        "metadata": {
            "title": "TechMining Global — Chagai Area Audit Sample",
            "sensor": "Sentinel-2 L2A + ASTER",
            "model": "RandomForest-Prospectivity-v1",
        },
        "features": [
            {
                "type": "Feature",
                "geometry": {"type": "Point", "coordinates": [z["lon"], z["lat"]]},
                "properties": {k: v for k, v in z.items() if k not in ("lon", "lat")},
            }
            for z in CHAGAI_DEMO_ZONES
        ],
    }


def generate_chagai_kml() -> str:
    """Build Google Earth / QGIS-ready KML string for the Chagai demo audit."""
    placemarks = []
    for z in CHAGAI_DEMO_ZONES:
        desc = escape(
            f"System: {z['mineral_system']} | RF Score: {z['prospectivity_rf']} | "
            f"SWIR B11/B12: {z['swir_ratio_b11_b12']} | Status: {z['zone_status']}\n"
            f"Note: {z['geologist_note']}"
        )
        placemarks.append(
            f"""  <Placemark>
    <name>{escape(z['target_id'])} ({z['prospectivity_rf']:.2f})</name>
    <description>{desc}</description>
    <Point>
      <coordinates>{z['lon']},{z['lat']},0</coordinates>
    </Point>
  </Placemark>"""
        )

    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<kml xmlns="http://www.opengis.net/kml/2.2">\n'
        "<Document>\n"
        "  <name>TechMining Global — Chagai Area Audit Sample</name>\n"
        + "\n".join(placemarks)
        + "\n</Document>\n</kml>\n"
    )


def write_sample_deliverables(output_dir: Path) -> dict[str, Path]:
    """Write sample PDF, KML, and GeoJSON deliverables to disk."""
    import json

    output_dir.mkdir(parents=True, exist_ok=True)
    pdf_path = output_dir / "Chagai_Area_Audit_Sample_TechMining.pdf"
    kml_path = output_dir / "Chagai_Reviewed_Zones_TechMining.kml"
    geojson_path = output_dir / "Chagai_Reviewed_Zones_TechMining.geojson"

    pdf_path.write_bytes(generate_chagai_audit_pdf_bytes())
    kml_path.write_text(generate_chagai_kml(), encoding="utf-8")
    geojson_path.write_text(json.dumps(generate_chagai_geojson(), indent=2), encoding="utf-8")

    return {"pdf": pdf_path, "kml": kml_path, "geojson": geojson_path}
