# Palitra docs

Customer documentation for [Palitra](https://palitra.io), built with
[Starlight](https://starlight.astro.build). Each locale builds as a separate site without a URL
prefix. `SITE_LOCALE` defaults to `en`. Start with [the English articles](src/content/docs/en/).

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
pnpm check:content  # Check all locales
pnpm test           # content checker tests
pnpm lint           # oxlint
pnpm typecheck      # astro check (TypeScript 6; astro check does not support 7)
pnpm format:check   # oxfmt
```

## Build

```sh
pnpm build              # Build each locale in sequence, reusing dist/
./scripts/build-en.sh   # Build and check the English site for local preview
pnpm preview
```

`scripts/check-site.sh <locale>` checks links, locale routing, the 404 page, robots.txt,
the search index and each page's language. `pnpm check:content` checks article parity
across locales and validates the `editions` and `sources` fields.

## Publish

Each merge to `main` gets a version in the [ledger](.github/workflows/version.yml).
Vercel builds the English site with `./scripts/build-en.sh` and serves `dist/`.
The nightly release publishes the latest version. Dispatch the release workflow with
a specific version to roll back.

Pull requests run [CI](.github/workflows/ci.yml) for tests, type checking and site builds.

## Help index and release notes

`pnpm build:help-index` writes `dist/help-index.json`: one chunk per `##` section of every
article (except `index` and `404`) of each locale with `published: true` in `src/locales.mjs`,
with the locale origin, anchor URL, editions and plain text. `HELP_INDEX_VERSION` sets its
`version` (default `dev`).

`pnpm build:release-notes` writes `dist/release-notes.json` from the monthly sections
of the release notes across all locales. The release workflow publishes this bundle
with the site so the backend can poll it. It builds the help index after uploading
the site and attaches both files to the GitHub release.
