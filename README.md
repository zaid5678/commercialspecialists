# Commercial Fan Specialists Website

Modern, high-converting commercial service website for **Commercial Fan Specialists** — 24-Hour Emergency Commercial Extractor Fan Repair, Fault Diagnosis & TR19® Compliant Extraction Cleaning across England & Wales.

## Tech Stack
- **Framework:** Next.js 15 (App Router, Static Export `output: "export"`)
- **Styling:** Tailwind CSS 3 (`#0A0A0B` obsidian, `#121214` graphite, `#39FF14` electric green)
- **Typography:** Self-hosted `Montserrat`, `Inter`, and `JetBrains Mono` via `@fontsource`
- **Icons:** `lucide-react`
- **Deployment:** Pre-configured for **Netlify** (`netlify.toml` + Netlify Forms `public/__forms.html`)

## Local Development
```bash
npm install
npm run dev
```

## Production Build (Static Export for Netlify)
```bash
npm run build
```
The production static bundle is generated in `out/` and automatically published by Netlify via `netlify.toml`.
