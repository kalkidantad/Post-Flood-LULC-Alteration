# TerraTrace — Post-Flood LULC Alteration (ML + WebGIS)

**SPARK 4.0 Nepal EO Hackathon** · Bhote Koshi / Trishuli–Narayani corridor · **Flash flood event: 26 August 2026**

Interactive **TerraTrace** dashboard plus Earth Engine workflow to detect flood-driven land-cover change, compare rule-based logic with unsupervised ML, and explain results for decision-makers.

---

## The problem

Heavy rainfall and flash flooding along the **Bhoti Koshi / Trishuli** river corridor in August 2026 altered land use and land cover (LULC) across agriculture, vegetation, built-up areas, and open water. Response and recovery planning need answers that are **spatially explicit** and **trustworthy**:

- How much area **newly inundated** versus permanent water?
- Which **transitions** matter most (e.g. agriculture → water, vegetation → bare soil)?
- How do **rule-based** flood masks (indices, JRC permanent water, QA masks) compare to **ML** change detection?
- Can analysts **inspect a pixel** and see *why* it was classified as inundation or other change?

The hackathon challenge was to connect multi-temporal Earth observation, classification, and explainable AI into a single story—not only maps in GEE, but a **published dashboard** teammates and judges can use without opening the Code Editor.

---

## How we approached it

### 1. Earth Engine analysis pipeline

Canonical script: **`earth-engine/terratrace_ml_export.js`** (team **Hackathon_Final** baseline + ML fixes).

- **Study area:** river corridor asset intersected with flood districts (Nepal AOI).
- **Timing:** pre-event baseline, immediate post-flood, and persistence windows around **26 Aug 2026**.
- **Sensors / ancillary:** **Landsat 9** surface reflectance; **JRC Global Surface Water** to exclude permanent water; QA masking for clouds/snow where applicable.
- **Rule-based TerraTrace map:** delta indices (e.g. MNDWI, NDWI, NDVI, BSI) and LULC thresholds for transformation classes (new inundation, vegetation loss, built-up alteration, etc.).
- **ML:** unsupervised **K-means (k=5)** on **delta-only** spectral indices for change clustering; spatial agreement with the rule-based map used as the primary validation signal (same philosophy as the team GEE App).
- **Exports (Tasks 01–10):** KPIs, class areas, hotspots, map center, training/validation samples, feature importance, and layer metadata for the web app.

Legacy / reference scripts remain in `earth-engine/` (`post_flood_lulc_ml.js`, `export_dashboard_data.js`, etc.); prefer **`terratrace_ml_export.js`** for new runs.

### 2. Data merge and optional LIME

```text
GEE Drive exports  →  data/raw/  →  scripts/merge_gee_exports.mjs  →  dashboard/public/data/
Optional: scripts/run_lime_xai.py  →  lime_explanations.json
```

`merge_gee_exports.mjs` builds the JSON schema the dashboard expects (KPIs, transitions, charts, ML comparison, pixel samples).

### 3. TerraTrace web dashboard (Next.js)

- **Overview:** hero + KPIs, temporal comparison, full-width map (click-to-inspect pixel XAI), metric cards (LULC transitions, insight rules, rule-based vs K-means, overview stats).
- **Area statistics** and **Explainable AI** as separate routes with chart slideshows.
- **Sample data** ships in `dashboard/public/data/` so `npm run dev` works before GEE exports land; badge shows sample vs live GEE.

```bash
npm run install:dashboard   # from repo root
npm run dev                 # clears .next and starts Next.js (avoids stale webpack errors)
```

Or from `dashboard/`: `npm install` then `npm run dev:clean`.

Open [http://localhost:3000](http://localhost:3000).

If you see `Cannot find module './NNN.js'`, `Cannot read properties of undefined (reading 'call')`, or a blank unstyled page:

1. Stop all Node servers on port 3000 (`pkill -f "next dev"` or close the terminal).
2. Run `npm run dev` from the **repo root** (runs `dev:clean` automatically).
3. For a stable demo, use production mode: `cd dashboard && npm run build && npm run start`.

---

## Outcome

| Deliverable | What it gives you |
|-------------|-------------------|
| **TerraTrace dashboard** | Dark-themed WebGIS with map layers, swipe compare, KPI cards, LULC transition metrics, and side-by-side **Insight / XAI** vs **Rule-based vs ML** panels |
| **Quantified change (sample AOI)** | Demo stats for ~124.8 km² study area: e.g. **6.2 km²** newly inundated, **18.4 km²** total LULC change, **72%** rule–ML agreement (replace with merge output after real exports) |
| **Explainability** | Rule checklist per pixel (MNDWI/NDWI, pre/post water, JRC & QA); optional **LIME** global/local charts on `/xai` |
| **Reproducible pipeline** | One GEE script + merge script + documented export tasks so teammates with project access can swap sample JSON for **live** tiles and stats |

**Current limitation:** `dashboard/public/data/` and `"dataSource": "sample"` in `config.json` until GEE Tasks **01–10** are run and merged. Live map tiles need `NEXT_PUBLIC_EE_TILE_*` in `dashboard/.env.local` (see `dashboard/.env.example`).

Further operator steps: **[TEAMMATE_HANDOFF.md](./TEAMMATE_HANDOFF.md)** · sync notes: **[ML_GITHUB_SYNC.md](./ML_GITHUB_SYNC.md)** · pipeline detail: **[DATA_PIPELINE.md](./DATA_PIPELINE.md)** if present.

---

## Project structure

```text
earth-engine/
  terratrace_ml_export.js   # Main GEE script (use this)
  export_dashboard_data.js  # Earlier export helper
  README.md

scripts/
  merge_gee_exports.mjs
  run_lime_xai.py
  requirements.txt

data/raw/                   # GEE Drive downloads

dashboard/
  app/                      # /, /area-statistics, /xai
  components/
  public/data/
```

## Earth Engine assets (team project)

| Asset | Path |
|-------|------|
| River corridor | `projects/spatiocoretech-01-506820/assets/Bhoti_koshi_Trishulii_River` |
| Districts / AOI | `projects/spatiocoretech-01-506820/assets/NepalFlood` (see config) |

## Repo

[Post-Flood-LULC-Alteration](https://github.com/kalkidantad/Post-Flood-LULC-Alteration)