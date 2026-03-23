# SOLBOARD — Solar Digital Billboard Website

A full-scale React project for a solar-powered digital billboard advertising company.

## Tech Stack

- **React 18** — UI library
- **Vite** — Build tool and dev server
- **React Router v6** — Client-side routing
- **Tailwind CSS v3** — Utility-first styling
- **Framer Motion** — Page transitions and animations
- **Lucide React** — Icon set
- **DM Mono + Bebas Neue** — Custom typography (Google Fonts)

## Project Structure

```
solboard/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx          # Sticky nav with mobile menu
│   │   │   ├── Footer.jsx          # Site footer with links
│   │   │   └── NewsTicker.jsx      # Animated top ticker bar
│   │   ├── ui/
│   │   │   ├── BillboardMockup.jsx # Reusable billboard illustration
│   │   │   ├── EnergyDashboard.jsx # Animated energy stats widget
│   │   │   ├── FAQAccordion.jsx    # Animated FAQ component
│   │   │   ├── FeatureCard.jsx     # Feature highlight card
│   │   │   ├── ProductCard.jsx     # Product spec card
│   │   │   ├── SectionHeader.jsx   # Consistent section headings
│   │   │   └── StatCounter.jsx     # Animated number counter
│   │   └── utils/
│   │       ├── AnimatedSection.jsx # Scroll-reveal wrapper
│   │       ├── PageWrapper.jsx     # Page transition wrapper
│   │       └── ScrollToTop.jsx     # Route scroll reset
│   ├── data/
│   │   └── index.js               # All site content & data
│   ├── hooks/
│   │   ├── useInView.js            # Intersection observer hook
│   │   └── useScrollY.js           # Scroll position hook
│   ├── pages/
│   │   ├── Home.jsx               # Landing page with hero
│   │   ├── Products.jsx           # Product lineup + specs
│   │   ├── Locations.jsx          # Interactive location explorer
│   │   ├── HowItWorks.jsx         # Technology deep-dive
│   │   ├── About.jsx              # Mission, team, values
│   │   ├── Contact.jsx            # Contact form
│   │   └── NotFound.jsx           # 404 page
│   ├── App.jsx                    # Router + layout
│   ├── index.css                  # Tailwind + global styles
│   └── main.jsx                   # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero with animated sun, stats, features teaser, CTA |
| `/products` | Products | 3 product cards, comparison table, FAQ |
| `/locations` | Locations | Interactive location selector with details |
| `/how-it-works` | How It Works | Step-by-step tech explainer + live dashboard |
| `/about` | About | Mission, team, values |
| `/contact` | Contact | Enquiry form with validation |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Customisation

All content lives in `src/data/index.js`:
- Edit `SITE` for company name, contact info, and social links
- Edit `LOCATIONS` to add/remove billboard sites
- Edit `PRODUCTS` to update product specs
- Edit `TEAM` for team members

## Design System

| Token | Value |
|-------|-------|
| Primary colour | `#ffb400` (solar-400) |
| Background | `#0a0804` (night-800) |
| Display font | Bebas Neue |
| Body font | DM Mono |

Custom Tailwind utilities are defined in `src/index.css`:
- `.btn-primary` — filled CTA button
- `.btn-outline` — bordered button
- `.card-base` — standard card with hover state
- `.input-field` — form input styling
- `.section-eyebrow` — small uppercase label
- `.grid-bg` — dot/grid background pattern
