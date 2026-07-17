# Yusuf Moshood — Portfolio (React)

A modern, production-ready personal portfolio built with **React 18 + Vite + Tailwind CSS + Framer Motion**.

## Stack

| Layer | Tech |
|-------|------|
| Framework | React 18 (functional components + hooks) |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 + CSS custom properties |
| Animations | Framer Motion 11 |
| Icons | Lucide React |
| SEO | react-helmet-async |

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky nav with active section tracking
│   ├── Hero.jsx            # Particle canvas, typing effect, avatar
│   ├── About.jsx           # Bio, animated counters
│   ├── Skills.jsx          # Animated proficiency bars per category
│   ├── Projects.jsx        # Filterable project cards
│   ├── Experience.jsx      # Services grid + timeline
│   ├── Testimonials.jsx    # Auto-play carousel
│   ├── Contact.jsx         # Validated contact form + info cards
│   ├── Footer.jsx
│   ├── Loader.jsx          # Loading screen
│   ├── Cursor.jsx          # Custom cursor (desktop)
│   ├── ScrollProgress.jsx  # Top progress bar
│   ├── ScrollToTop.jsx     # FAB scroll-to-top button
│   └── SectionHeader.jsx   # Reusable section heading
├── pages/
│   └── Home.jsx            # Lazy-loads all sections
├── data/
│   ├── projects.js
│   ├── skills.js
│   ├── experience.js
│   └── testimonials.js
├── hooks/
│   ├── useTheme.js         # Dark/light mode with localStorage
│   ├── useTypingEffect.js  # Typewriter animation
│   └── useScrollReveal.js  # IntersectionObserver reveal helper
├── App.jsx
├── main.jsx
└── index.css               # CSS variables, utilities, animations
```

## Features

- Dark / Light mode toggle (persisted in localStorage)
- Framer Motion animations on every section
- Animated particle canvas in hero
- Filterable project cards
- Animated skill proficiency bars
- Experience timeline
- Auto-play testimonials carousel
- Contact form with client-side validation
- Custom cursor (desktop only)
- Scroll progress indicator
- Scroll-to-top button
- Lazy-loaded sections (code splitting)
- Full ARIA labels and keyboard navigation
- SEO meta tags via react-helmet-async

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Install & run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

The dev server runs at **http://localhost:5173** by default.

## Customisation

All content lives in `src/data/`:

- `projects.js` — add / edit projects
- `skills.js` — adjust skill levels and categories
- `experience.js` — update work history and services
- `testimonials.js` — add client testimonials

Replace placeholder images and social links in the components with your real ones.

## Deploying

Build the project with `npm run build` then deploy the `dist/` folder to any static host:
Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.
