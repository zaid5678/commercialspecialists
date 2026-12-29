# Commercial Fan Repairs Website

Modern, high-converting commercial extraction engineering website for **Commercial Fan Repairs** — 24-Hour Emergency Commercial Extractor Fan Repair, Fault Diagnosis & TR19® Compliant Extraction Cleaning across England & Wales.

## Brand Palette
- **Midnight Navy:** `#071B3A`
- **Electric Blue:** `#087BEE`
- **Deep Red:** `#D71920`
- **Pure White:** `#FFFFFF`
- **Light Grey:** `#F4F6F9`

## Tech Stack
- **Framework:** Next.js 15 (App Router, Static Export `output: "export"`)
- **Styling:** Tailwind CSS 3
- **Typography:** Self-hosted `Montserrat`, `Inter`, and `JetBrains Mono` via `@fontsource`
- **Icons:** `lucide-react`
- **Deployment:** Pre-configured for **Netlify** (`netlify.toml` + Netlify Forms `public/__forms.html`)

## Local Development & Build
```bash
npm install
npm run dev
npm run build
```
The production static bundle is exported to `out/` and automatically published by Netlify via `netlify.toml`.
