# Contributing

Every folder with a `README.md` is a page. Edit the Markdown, open a pull
request, and the checks build the site.

## Building locally

The pages are built on `@cuesoftinc/design-system`, a private package on GitHub
Packages, while this repository is public. Building needs read access to the
`@cuesoftinc` scope: export `NODE_AUTH_TOKEN` with a token that has
`read:packages`, then run:

```bash
npm ci
npm run build       # writes _site/, then fails on paired dashes around an aside or a missing 404.html
npm run lint        # cuesoft-design-check corporate
npm run check:links # every link, image, font and #fragment in _site resolves
npm run check:seo   # sitemap.xml and llms.txt URLs match the source pages; titles, descriptions, canonical and Open Graph tags
npm test            # at phone width the site index opens in the On This Page fold-out on every page (needs Chromium: npx playwright install chromium)
npm run og          # cuesoft-og-card redraws assets/og-card.png; the build fails if the card is out of date
npm run format:check # Prettier over the whole repository, as CI runs it
```

Without that access you can still edit the Markdown and open a pull request;
a maintainer builds it.

## Punctuation

One em dash may introduce an explanation. Never put two dashes around an
aside in the Markdown, the templates or the built pages: write commas or
parentheses. A spaced en dash counts as a dash; an unspaced one in a range
does not. `npm run build` and CI fail on a pair (`scripts/check-dashes.mjs`).

## Monitoring

Pages on the live host report page performance and errors to Datadog RUM. The
build reads `NEXT_PUBLIC_DD_APPLICATION_ID` and `NEXT_PUBLIC_DD_CLIENT_TOKEN`
(Actions secrets) and ships no monitoring without them, so a local build
sends nothing. The script is the exact `@datadog/browser-rum` pin, copied
from `node_modules` at build time.

## Analytics

Google Analytics 4 loads only after a visitor accepts the cookie bar, and
never for a browser sending Global Privacy Control. The bar is the design
system's `ConsentBanner`, with the wording of the corporate sites, and the
footer's Cookie preferences control brings it back. Set `GA_MEASUREMENT_ID`
in the knob block of `scripts/build.mjs` to the site's Firebase web app
`measurementId` (`G-XXXXXXXXXX`). While it is empty or malformed the build
ships no banner and no analytics code. `scripts/check-analytics.mjs` runs
after every build and fails on a page that disagrees with that constant.

## Shared files

`scripts/build.mjs` (bar the knob block at its top), `scripts/analytics.mjs`,
`scripts/check-analytics.mjs`, `scripts/check-links.mjs`,
`scripts/check-dashes.mjs`,
`scripts/check-not-found.mjs`, `scripts/check-titles.mjs`, `scripts/check-descriptions.mjs`, `scripts/check-seo.mjs`,
`templates/page.html`, `templates/consent.js`, `templates/rum.js`,
`.github/workflows/pages.yml`, `.npmrc`, `.prettierrc.json`, `.prettierignore` and the browser icons under `assets/`
are identical in handbook, terms and privacy-policy. Change one, change all
three.

## Commits

Use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`), one line, and
never commit credentials.
