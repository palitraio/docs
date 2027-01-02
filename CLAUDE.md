# CLAUDE.md

Rules for agents writing or editing customer documentation in this repository. The site is
public, built with Astro Starlight, with one site per locale: Russian (`ru/`,
docs.ru.palitra.io) and English (`en/`, docs.palitra.io), each built with `SITE_LOCALE`.

## Where facts come from

- Write only from code: frontend routes and components in `palitra-frontend`,
  `*.{ru,en}.messages.json` for interface labels, backend connectors in `palitra-backend` for
  behaviour.
- Never use the landing page `integrations` or `features` content, or the internal docs
  specs, as evidence. They describe intent, not what the product does.
- Every article lists the code it was written from in `sources:` (workspace-relative paths,
  at least one).
- Use the terms from `docs-internal/01-ubiquitous-language.md` in their customer-facing form
  for each locale.
- Quote button and section names exactly as the messages file of that locale has them. An
  English article cites `*.en.messages.json` sources, a Russian article `*.ru.messages.json`.
  Not machine-checked.

## Article layout

- Russian article: `src/content/docs/ru/<path>.md(x)`. English twin: `src/content/docs/en/<path>.md(x)`.
  `.md` and `.mdx` count as the same stem. Both must exist.
- Frontmatter: `title`, `description`, `editions` (non-empty subset of `saas`, `byoc`),
  `sources` (non-empty list of workspace-relative paths: no absolute paths, no `..`; the first
  segment is a repo: `palitra-frontend`, `palitra-backend`, `palitra-tag`, `deploy`,
  `license-server`, `landing-page` or `docs-internal`). Twins have the same `editions`.
- Slugs contain no `.` (`/release-2.0` would hit the bucket's file rule and 404).
- Every article except `index` and `404` is listed in `SIDEBAR` in `src/locales.mjs`, and every
  sidebar slug has an article.
- `pnpm check:content` validates twins, frontmatter, sidebar coverage, slugs and, when the
  sibling repo sits next to this one, that each source path exists (skipped in CI, where the
  siblings are absent); `pnpm build` runs it first.
- Internal links are locale-free (`/getting-started/manager/`): never write `/en/` or `/ru/`.

## Publishing a locale

`published` per locale in `src/locales.mjs` controls the language switch and the `hreflang`
alternates. English is `false` until docs.palitra.io answers 200: the Russian build then links
nowhere to it. Flip `en.published` to `true` to restore the switch and alternates.

## Release notes

- A pull request that documents a change users will notice also adds an entry to
  `release-notes.md` in both locales. The app's "What's new" page shows only these entries;
  nothing generates them from releases.
- Entries go at the top of the section for the month the change reaches production
  (`## YEAR.MM`). The first entry of a month adds the section, in both locales at once.
- Skip fixes users would not notice. Keep an entry to a few sentences and link to the article.

## Stability

- Slugs and heading anchors are stable: others link to them. When one must change, add a
  redirect from the old URL: an Astro `redirects` entry in `astro.config.mjs` (a static page,
  works in the bucket). The RU deploy syncs with `--delete`, so an old URL without a redirect
  becomes the bucket's XML 404.

## Process

- Every change is a pull request that the owner reviews. No secrets or internal hostnames
  in content: the repository is public.
