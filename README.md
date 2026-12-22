# 4Before · Bratz

The page that presents **Bratz**, a point-of-sale system for small markets built
by the 4Before team as a technical high school project.

**Live:** https://4before-ifc.github.io/

The page shows what Bratz is, how it works (with screenshots and a video of the
real app), the engineering behind it, who did what and how the project was
finished. It is in English and Portuguese: it opens in the browser's language
and remembers the choice.

The project itself lives in two repositories:

- [BratzCORE](https://github.com/4Before-ifc/BratzCORE): REST API in Flask + PostgreSQL.
- [BratzCAIXA](https://github.com/4Before-ifc/BratzCAIXA): cashier app in Flutter with BLoC.

## Stack

SvelteKit 2 and Svelte 5 (runes), prerendered with `adapter-static`. Animations
with GSAP and ScrollTrigger, turned off with `prefers-reduced-motion`. No
translation library: the texts live in `src/lib/i18n/en.ts` and `pt.ts`.

## Running

Node 22 or newer.

```bash
npm ci
npm run dev       # http://localhost:5173
```

## Checks and tests

```bash
npm run check     # svelte-check
npm run test      # unit (Vitest) + end-to-end (Playwright)
npm run build     # static site in build/
```

The end-to-end tests build the site and serve it with `vite preview`. The first
time, install the browser with `npx playwright install chromium`.

## Media

The screenshots and the video in `static/media/` are recorded from the real
apps running locally. See [scripts/capture/README.md](scripts/capture/README.md)
to regenerate them. `media/bratz-demo.gif` is a GIF version for READMEs and is
not served by the site.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). The CI workflow runs the checks, the tests and
the build on every push and pull request.

## Team

- Vitor Mignoni ([@vichsort](https://github.com/vichsort)): tech lead and developer
- Gabriel Schumann ([@schumann7](https://github.com/schumann7)): developer (app)
- João Victor Peruzzo ([@SoJoaomesmo](https://github.com/SoJoaomesmo)): developer (app)
- Rômulo Horn ([@Romulooo](https://github.com/Romulooo)): developer (app), author of the spinning logo
- Álvaro Schenatto: project manager

## License

[MIT](LICENSE) © 2025 4Before
