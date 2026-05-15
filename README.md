# RIUSS 2026 — React + MUI Website

Ruhuna International Undergraduate Science Symposium 2026  
Faculty of Science, University of Ruhuna

---

## Tech Stack
- **React 18** with Vite
- **MUI v5** (Material UI)
- **Framer Motion** — animations & transitions
- **React Router v6** — routing
- **Google Fonts**: Playfair Display · DM Serif Display · DM Sans

## Design System
| Token | Value | Usage |
|-------|-------|-------|
| NAVY | `#0B1526` | Primary background |
| NAVY_MID | `#112040` | Cards, panels |
| GOLD | `#C9A84C` | Primary accent, headings |
| GOLD_LIGHT | `#E8C97A` | Hover states |
| TEAL | `#2EC4B6` | Secondary accent, chips |
| OFF_WHITE | `#F7F4EE` | Body text |

## Folder Structure
```
src/
├── components/
│   ├── Navbar/         ← Sticky nav with scroll-aware transparency
│   ├── Footer/         ← Links, socials, logos
│   └── ImageSlider/    ← Auto/manual slider with Framer Motion
├── pages/
│   └── Home/           ← Full homepage (hero, countdown, about, speakers, timeline, past event, CTA)
├── theme/
│   └── theme.js        ← MUI theme + color tokens
├── App.jsx
└── main.jsx
```

## Setup
```bash
npm install
npm run dev
```

## Pages to Build Next
- `/programme` — Schedule / programme
- `/instructions` — Author instructions
- `/team` — Organizing committee
- `/sponsors` — Sponsors & partners
- `/contact` — Contact form

## Notes
- All placeholder images are from Unsplash — replace with real event photos
- Logo emblems (UOR, Faculty, RIUSS) use placeholder boxes — replace with actual SVG/PNG logos
- CMT Login links to `https://cmt3.research.microsoft.com` — update with actual CMT link
- Target date set to November 18, 2026 — update in `src/pages/Home/index.jsx`
