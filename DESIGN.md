# Field Notes v2: Design Direction

A portfolio for data science and AI/ML internships. The site should feel like a set of field notes from real work: paper, ink, measured typography, real artifacts, and no decoration that cannot explain itself.

Dials: **ENERGY 2 / RHYTHM 2 / MOTION 1**

- ENERGY 2: confident, not loud.
- RHYTHM 2: consistent, with split headers and varied section composition.
- MOTION 1: hover and focus transitions only.

## Palette

| Token | Value | Use |
|---|---|---|
| Paper | `#FBF8F2` | Page base |
| Paper 2 | `#F4EEE4` | Leadership band, visual surfaces, footer |
| White | `#FFFDF9` | Figures, labels, small surfaces |
| Ink | `#1E1E1E` | Text, rules, borders |
| Green | `#24483E` | Primary actions, links, big numbers |
| Terra | `#C96F4A` | Large editorial indices, selection |
| Terra strong | `#A64B2A` | Small labels that must pass AA contrast |
| Line | `#E3DACB` | Quiet dividers |
| Line strong | `#CFC2AE` | Section rules |
| Muted | `#6B6358` | Secondary text |
| Muted strong | `#4E463C` | Body secondary text |

Rules:

- Green is the action color. Terra is the editorial label color. Terra strong is used for small text because `#C96F4A` fails the 4.5:1 threshold at small sizes.
- No gradients, glows, radial orbs, dot grids, or decorative background textures.
- The page stays paper-light. There is no dark theme; the paper identity is the reason.

## Typography

- **Plus Jakarta Sans**: display, names, section titles, project titles, navigation. Reason: a Jakarta-rooted geometric sans that fits the subject and carries large statements without a serif.
- **Inter**: body copy. Reason: readable at long lengths and quiet next to the display face.
- **JetBrains Mono**: labels, dates, data captions, code pointers. Reason: marks machine-readable metadata without turning the page into a terminal.
- No serif. The editorial character comes from rules, spacing, numbered labels, and the paper system, not from a display serif.

## Layout

- One Home page with a portrait hero, three visual project rows, one loud leadership band, a contact story, and a thin footer.
- Featured rows alternate visual and copy. Each row is a figure plus a short note, not a card.
- The Work page keeps all nine projects in a scan-friendly list with a category filter.
- Case study pages keep the existing long-form structure: context, data, how it works, stack, code pointers, outcome, contribution, what I'd change.
- The leadership band uses scale as hierarchy: 30 executive members, 8 divisions, 49 volunteers. The numbers are the visual. Role meta and stat labels stay readable, stat tops align, and the extra role is a clear row, not a faint footnote.
- The Home contact story carries the big statement, the invitation paragraph, and the email button. The thin footer carries name and location, LinkedIn, GitHub, and Back to top. No CV.

## Surfaces

- Portrait: a paper frame with one hard offset shadow. It is the only elevated surface.
- Project figures: flat, one ink border, a paper surface, and a mono caption.
- Buttons: 0 radius. Tags: 4px. No pills.
- Sticky nav is the only translucent surface.
- No card grids. No bento mosaics. No left-edge color stripes.

## Motion

Hover and focus states only. No scroll choreography, parallax, loops, or pulses. Respect `prefers-reduced-motion`.

## Asset rules

- Real portrait only. It is a full-body 3:4 crop from the supplied studio photo. No AI faces, no generated avatars.
- Project visuals must come from the project: notebook output, a chart rendered from repo data, an app screenshot, or a clearly labeled schematic.
- No AI-generated illustrations, stock 3D blobs, fake screenshots, or placeholder art presented as final.
- If a real asset does not exist yet, label the placeholder in the visible caption. The Expert System figure currently says "Schematic / real app screenshot pending."
- Every image needs an alt text, intrinsic dimensions, and a stable layout box.

## Content rules

- No "open to internship" line and no year.
- No downloadable CV on the site.
- The Home contact story uses original copy, not a reference. The footer keeps LinkedIn, GitHub, and Back to top. Project repository links stay on project pages.
- No fabricated statistics, testimonials, logos, or claims. Numbers must have a source: 90% recall from the TB README, 17 commits from the repo, 6 API services and 7 workers from the Ruang Puisi README, leadership numbers from the user's own record.
- No 90-second brief. The Home page is visual and short; depth lives in case studies.

## Accessibility and performance

- Minimum 44px hit target for navigation, filters, and footer controls.
- Focus indicator on every interactive element.
- Skip link moves focus to `main` (`tabIndex={-1}`).
- Images are optimized with `next/image`; the portrait is `priority` and `fetchPriority="high"`.
- No third-party scripts. Fonts are self-hosted through `next/font`.
