# Content Spec: Portfolio

Last updated: 2026-12-15
Status: Implemented in `content/`, `app/`, and `components/`.
Site language: English.

The project data is the source of truth: `content/site.ts` and `content/projects.ts`. This file records the page structure and the copy decisions that are easy to break.

## 1. Global

| Item | Copy |
|---|---|
| Site title | Kenji Ratanaputra \| Data Scientist & AI/ML Engineer Portfolio |
| Meta description | CS student at UGM building data work that shows its work: pipelines, analysis, and AI systems with code you can inspect. |
| Name | Kenji Ratanaputra |
| Role | Data Scientist / AI & ML Engineer |
| Positioning | Data work that shows its work. |
| Location | Yogyakarta, Indonesia |
| Email | kenjiratanaputra@gmail.com |
| GitHub | https://github.com/Kenzi-GIT |
| LinkedIn | https://www.linkedin.com/in/kenjiratanaputra |
| Instagram | https://www.instagram.com/kenjiratana |
| Portrait | `/images/profile/kenji-3x4.jpg`, full-body 3:4 crop |
| Nav | Work, About |
| Availability | None. No "open to internship" line and no year. |
| CV | Not published and not linked anywhere. |

## 2. Home `/`

### 2.1 Hero

- Kicker: Portfolio / 2026
- H1: Kenji Ratanaputra
- Role: Data Scientist / AI & ML Engineer
- Intro: I'm a fifth-semester Computer Science student at Universitas Gadjah Mada, with a strong interest in AI/ML and data engineering. Outside class, I stay active in student organizations and committees at UGM. I'm a Bakti BCA 2026 scholar and currently a Software Engineering intern at Dinas Komunikasi dan Informatika Kulon Progo, working on front-end development.
- Facts: Yogyakarta / CS at UGM / Intern at Diskominfo
- CTAs: View work, About me
- Inline links: Email, GitHub, LinkedIn, Instagram
- Portrait: real full-body photo, 3:4 frame, caption "Portrait / 2026"

No 90-second brief. No "At a glance" text panel. No CV. The portfolio link is not shown while it is still "soon".

### 2.2 Selected work

Section header:

- Kicker: 01 / Selected work
- H2: Three projects, three kinds of data work.
- Copy: A pipeline, an evaluation, and an AI system. The full notes, decisions, and code pointers live in each case study.

All three Home chapter labels (01 / Selected work, 02 / Leadership, 03 / Contact) use `.chapter-kicker` at a larger scale than `.kicker` elsewhere.

Each project row: figure with caption, meta (index, category, year, team), title link, one-line summary, stack tags, "My part" line, "Read case study" link.

| # | Project | Visual | Short contribution |
|---|---|---|---|
| 01 | Stock Return Prediction | Real notebook output: outlier box plots | Outlier handling and notebook integration. The repository contains the team's best result. |
| 02 | Geopolitics & USD/IDR | Real chart from repo `merge_data.csv`: USD/IDR + aligned news | Preprocessing pipeline, NLP features, baseline models, RMSE/MSE, README. |
| 03 | Child Nutrition Expert System | Labeled schematic, real app screenshot pending | Hybrid diagnosis pipeline and validation directly with a nutritionist. |

Below the rows:

- Link: See all 9 projects
- Copy: Ruang Puisi, TB Detection, Weather Anomaly, CheckThat!, Millionaire, and Wrong-Way stay on the Work page.

### 2.3 Leadership

- Kicker: 02 / Leadership
- H2 quote: “Coordination is a form of care.”
- Intro: The work outside the code: running a student organization and coordinating volunteers at Borobudur. The numbers are the point.
- Role 1: President / 2026, Kamadhis UGM. 30 executive members, 8 divisions.
- Role 2: Coordinator / 2026, Dharmasanti Waisak. 49 volunteers at Borobudur.
- Also: Co-Facilitator, PIONIR Gadjah Mada 2025. Rendered as a clear full-width row with an "Also" label, not a faint footnote.

The numbers are deliberately large: 30, 8, 49. Stat blocks top-align so the numbers and their labels line up.

### 2.4 Contact story

- Kicker: 03 / Contact
- H2: Bring me the messy part.
- Paragraph: Unclear sources, suspicious joins, a dashboard nobody trusts. I like the work that makes the numbers defensible. If you have a dataset that needs a careful look, or a data team that needs another pair of hands, my email is below.
- Button: kenjiratanaputra@gmail.com (mailto, solid green, square)

Original copy. Not taken from a reference portfolio.

### 2.5 Thin footer

- Left: Kenji Ratanaputra, Yogyakarta, Indonesia
- Right: LinkedIn, GitHub, Back to top
- Back to top uses `#top` on the sticky header.

No CV. No contact form. No personal links in the nav.

## 3. Work `/work`

- H1: Nine projects, three case studies.
- Intro: Analysis, NLP, AI, computer vision, and machine learning. Three have full notes; the rest link to their repositories.
- Filters: All, Analysis, AI, NLP, CV, ML, Engineering.
- All nine projects remain, including Ruang Puisi, TB Detection, Weather Anomaly, CheckThat!, Millionaire, and Wrong-Way.

Project data, stack, roles, and repository links live in `content/projects.ts`.

## 4. Case studies

Three routes:

- `/work/datsai`
- `/work/geopolitics-nlp`
- `/work/child-nutrition-expert-system`

Shared structure: header with role/team/stack/repo, context, data, how it works, language and stack, where to look in the code, outcome, my contribution, honest note, what I'd change, next case study.

- Datsai: team project; the repository contains the team's best result; contribution is outlier handling and notebook integration.
- Geopolitics: contribution is preprocessing pipeline, NLP feature extraction, baseline models, RMSE/MSE, README and requirements. Code pointers: `src/preprocessing.ipynb`, `src/nlp_feature_experiment.ipynb`, `src/baseline_kurs_tengah.ipynb`, `Model_A.ipynb`.
- Expert System: team project; contribution is pipeline development and nutritionist validation; the public repository is owned by a teammate.

## 5. About `/about`

- Intro: Data work that shows its work, CS at UGM, current internship.
- Quick facts: Based, Focus, Currently, Education.
- Experience: four entries.
- Leadership and community: quote, volunteer list.
- Toolbox: Programming, Data, ML/AI, Cloud/Tools. No PySpark until a public link exists.
- Certification: AWS Certified AI Practitioner, AIF-C01, issued October 2026, valid through October 2029.
- Education: Computer Science, Universitas Gadjah Mada.
- How I work: three principles.
- Footer: name and location, LinkedIn, GitHub, Back to top. No CV. The email CTA is in the Home contact story.

## 6. Meta and support

| Item | Copy |
|---|---|
| Title | Kenji Ratanaputra \| Data Scientist & AI/ML Engineer Portfolio |
| Description | CS student at UGM building data work that shows its work: pipelines, analysis, and AI systems with code you can inspect. |
| OG image | Generated at `/opengraph-image` |
| Sitemap | `/`, `/work`, 3 case studies, `/about` |
| 404 | This page does not exist. Back to Work or Home. |

## 7. Content model

Each project:

`slug, title, category, year, summary, role, team, stack[], repo, cover?, coverAlt?, coverCaption?, featured, caseStudy?, contribution?, homeContribution?, note?`

- `cover` and captions are used on the Home featured rows.
- `homeContribution` is the short Home line; `caseStudy.contribution` is the long case study line.
- Numbers: no fabricated metrics. 90% recall is verified from the TB README; 17 commits is verified; 6 API services and 7 workers are verified from the Ruang Puisi README; leadership numbers come from the user's record.

## 8. TBD

- Real Expert System app screenshot. The current Home visual is labeled as a schematic.
- PySpark repository link, if it becomes public.
- Public title for the Child Nutrition Expert System.
- Final production domain in `content/site.ts`.
