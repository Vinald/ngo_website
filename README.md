# Vinald

This is the personal website of Okiror Samuel Vinald, a computer engineer
building software under the name Vinald ("Ideas to Life"). It is built with
Astro and outputs a fully static site.

## Screenshots

| Home | Projects | About |
|---|---|---|
| ![Home page](public/assets/screenshots/home.jpg) | ![Projects page](public/assets/screenshots/projects.jpg) | ![About page](public/assets/screenshots/about.jpg) |

## Preview it

```bash
npm install
npm run dev
```

Then visit `http://localhost:4321/`.

To build the static output and preview it:

```bash
npm run build
npm run preview
```

## Pages

- `/`: Home
- `/about/`: About
- `/services/`: Services
- `/projects/`: Projects (overview)
- `/project-platform/`, `/project-mobile-app/`, `/project-automation/`, `/project-iot/`: individual project case studies
- `/resources/`: Notes, case studies, and updates
- `/contact/`: Contact
- `/privacy/`, `/terms/`: legal placeholders

Each page shares the same header, footer, and design system, defined once in
`src/layouts/BaseLayout.astro` and `src/components/`.

## Structure

```
src/styles/tokens.css     Color, type, spacing, shape, and motion design tokens
src/styles/base.css       Reset and base element styles
src/styles/components.css Reusable components: nav, buttons, cards, stat band, forms, footer
src/styles/styles.css     Entry stylesheet: imports the above, plus page-specific layout rules
src/layouts/              Shared page shell and site-wide scripts (scroll-reveal, counters, back-to-top)
src/components/           Header, Footer, hero slider, contact form, resource tabs/search, and other reusable pieces, each with its own interactivity
src/content/resources/    Resource entries (notes, case studies, updates, behind-the-build) as a content collection
src/pages/                One .astro file per route
public/assets/logo/       Vinald logo files (navy, white, favicon)
public/assets/images/     Placeholder photography
```

## What's placeholder

No real project photography exists yet, so every photo slot in
`public/assets/images/` is a generic stock photo standing in for real project work.
The four case-study pages (`project-platform.astro`, `project-mobile-app.astro`,
`project-automation.astro`, `project-iot.astro`) describe plausible, representative
projects rather than real client work, since no real case studies have been
written up yet. Swap in real photography and real project write-ups as they
become available. The stats shown across the site (projects shipped, years of
experience, and so on) are placeholders and should be updated to real numbers.

Social links in the footer point to `#` since no real profiles were provided
yet.

## Known caveats

- Mobile layout (the hamburger nav, off-canvas menu, stacked grids) is
  defined in `src/styles/components.css` media queries; test it in a real
  browser at a narrow width before relying on it.
