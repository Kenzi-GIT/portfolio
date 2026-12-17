# Kenji Ratanaputra - Portfolio

**Data work that shows its work.** A content-first portfolio by Kenji Ratanaputra, a fifth-semester Computer Science student at Universitas Gadjah Mada with a strong interest in AI/ML and data engineering. A Bakti BCA 2026 scholar, Kenji is currently a Software Engineering intern at Dinas Komunikasi dan Informatika Kulon Progo. Built with Next.js App Router, TypeScript, and a custom paper-based design system.

## Stack

- Next.js 16.5.1, React 19.3.1, TypeScript
- Tailwind CSS v4 for preflight; the visual system lives in `app/globals.css`
- `next/font`: Plus Jakarta Sans (display), Inter (body), JetBrains Mono (labels)
- No component library, no CMS, no database

## Routes

| Route | Content |
|---|---|
| `/` | Portrait hero, three featured projects, leadership, contact story, thin footer |
| `/work` | All nine projects with a category filter |
| `/work/datsai` | Stock Return Prediction case study |
| `/work/geopolitics-nlp` | Geopolitics & USD/IDR case study |
| `/work/child-nutrition-expert-system` | Child Nutrition Expert System case study |
| `/about` | Experience, leadership, toolbox, certification, education |
| `/opengraph-image` | Generated OG image |
| `/sitemap.xml`, `/robots.txt` | Metadata routes |

## Content

- `content/site.ts`: profile, hero facts, experience, leadership, toolbox, certification, education.
- `content/projects.ts`: nine projects, three case studies, stack, repository links, code pointers, real visuals.
- `docs/content-spec.md`: page-by-page copy reference.
- `DESIGN.md`: visual direction, dials, type rationale, asset rules.
- `public/images/profile/kenji-3x4.jpg`: real full-body portrait, cropped 3:4.
- `public/images/projects/datsai/outlier-boxplots.png`: real notebook output.
- `public/images/projects/geopolitics-nlp/usd-idr-aligned-news.png`: chart rendered from the repo's `merge_data.csv`.

## Content decisions

- Featured trio: Datsai, Geopolitics, Child Nutrition Expert System.
- Ruang Puisi is included as a `/work` entry only. It is not featured and has no case study page.
- The Home page shows three featured projects and links to the Work page for the other six.
- There is no "open to internship" line or year anywhere on the site.
- The 90-second brief was removed. The Home page leads with the full-body 3:4 portrait, three visual project summaries, and leadership.
- There is no CV download anywhere on the site, and the PDF is not published under `public/`.
- The Home contact story is original copy, not taken from a reference. It ends with an email button. The footer is a thin bar with name and location, LinkedIn, GitHub, and Back to top. Project repository links stay on case studies and the Work page.
- Datsai is framed as a team project. The repository contains the team's best result; the contribution line is outlier handling and notebook integration.
- Child Nutrition Expert System is framed as a team project. The contribution line is pipeline development and nutritionist validation; the public repository is owned by a teammate.
- Geopolitics lists the specific contribution: preprocessing pipeline, NLP features, baseline models, RMSE/MSE evaluation, README and requirements.
- TB Detection stays a `/work` entry with the verified 90% recall claim from its README.
- PySpark is not listed until a public repository or verifiable link is provided.
- No AI-generated imagery. Datsai and Geopolitics use real charts; the Expert System visual is a labeled schematic until a real app screenshot is captured.

## Local development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run build
npm start
npm run lint
```

## Deploy

1. Push this folder to GitHub.
2. Import the repository at Vercel.
3. Framework preset: Next.js. Build command: `npm run build`.
4. If the production domain changes, update `url` in `content/site.ts`.

## Assets and TBD

- Real Expert System app screenshot. The current schematic is labeled as pending.
- PySpark repository link, if one becomes public.
- Public title for the Child Nutrition Expert System.
- OG image: generated at `/opengraph-image`; a preview is in `preview/og.png`.
- Screenshots in `preview/` are from the current build.
