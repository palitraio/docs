# Palitra docs

Customer documentation for [Palitra](https://palitra.io), built with
[Starlight](https://starlight.astro.build). One site per locale, no `/en` or `/ru` prefixes: English
at https://docs.palitra.io (Vercel), Russian at https://docs.ru.palitra.io (bucket).
`SITE_LOCALE=en|ru` selects the build (default `en`); sources are `src/content/docs/en/` and
`src/content/docs/ru/`.

Content rules for authors and agents: [CLAUDE.md](CLAUDE.md).

## Follow a paid traffic management task

1. Add the client's brief to [project context](src/content/docs/en/project-settings/instructions.mdx)
   and set channel budgets and KPIs in [media plans](src/content/docs/en/media-plans.mdx).
2. Ask in [chat](src/content/docs/en/chat.mdx) which campaigns are overspending.
   Review [Yandex Direct](src/content/docs/en/connectors/yandex-direct.md) permissions
   before changing bids or daily budgets.
3. Use [skills](src/content/docs/en/skills.mdx) for recurring checks and
   [workflows](src/content/docs/en/workflows.mdx) to schedule actions with approvals.
4. Review outcomes in the [action log](src/content/docs/en/action-log.mdx) and share
   a dashboard or presentation from [artifacts](src/content/docs/en/artifacts.mdx).

## Run

Use Node.js 22.12 or newer and the pnpm version pinned in [package.json](package.json).

```sh
pnpm install
pnpm dev            # English at http://localhost:4321
SITE_LOCALE=ru pnpm dev  # Russian instead
pnpm check:content  # Check both source trees
pnpm test           # content checker tests
pnpm lint           # oxlint
pnpm typecheck      # astro check (TypeScript 6; astro check does not support 7)
pnpm format:check   # oxfmt
```

## Build

```sh
pnpm build                  # both locales in turn; dist/ ends up holding the Russian build
./scripts/build-en.sh       # check-content, astro build, check-site.sh en -> dist/ (Vercel)
./scripts/build-ru.sh       # same for ru -> dist/ (sync to s3://palitra-ru/docs/)
pnpm preview
```

`scripts/check-site.sh <locale>` checks a built `dist/`: 404 page present, no `en/` or `ru/`
directories or prefixed links, cross-domain links only in hreflang alternates and the
language switch (none at all while the other locale is unpublished), dead internal links, `robots.txt`, a single-language Pagefind index, `<html lang>` on every page.

`pnpm check:content` fails when a Russian article has no English twin (or the reverse), or
when `editions` / `sources` frontmatter is missing or invalid.

## Publish

- Russian, docs.ru.palitra.io: each merge to `main` gets a version in the ledger
  (`.github/workflows/version.yml`, tag `v<version>`). `.github/workflows/deploy-ru.yml` releases
  the newest version once a night at 00:00 Moscow time, or the version given when dispatched by
  hand: it builds that commit with `./scripts/build-ru.sh`, syncs `dist/` to the `palitra-ru`
  bucket under `docs/` on cloud.ru Object Storage and attaches `help-index.json` and
  `release-notes.json` to the GitHub release `v<version>`. Roll back by dispatching it with an
  older version.
- English, docs.palitra.io: Vercel's git integration builds `./scripts/build-en.sh` (see
  `vercel.json`) on every merge to `main` and serves `dist/`.

Pull requests run `.github/workflows/ci.yml` (tests, typecheck, both builds).

## Help index and release notes

`pnpm build:help-index` writes `dist/help-index.json`: one chunk per `##` section of every
article (except `index` and `404`) of each locale with `published: true` in `src/locales.mjs`,
with the locale origin, anchor URL, editions and plain text. `HELP_INDEX_VERSION` sets its
`version` (default `dev`).

[Locale settings](src/locales.mjs) currently mark Russian as published and English as
unpublished. Both sites build, but only Russian articles enter the help index.

`pnpm build:release-notes` writes `dist/release-notes.json` from the monthly sections of
both release notes articles. The [RU workflow](.github/workflows/deploy-ru.yml) publishes
this bundle with the site so the RU backend can poll it. The workflow builds the help
index after the site upload and attaches both files to the GitHub release.
