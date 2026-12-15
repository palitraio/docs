import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import matter from "gray-matter";

import { LOCALES } from "../src/locales.mjs";

const SLUG = "release-notes";
const LINE = /^\d{4}\.(0[1-9]|1[0-2])$/;
const SECTION = /^##\s+(.+?)\s*$/;
const FENCE = /^\s*(```|~~~)/;
const INTERNAL_LINK = /\]\((\/[^)\s#]*)(#[^)\s]*)?\)/g;

const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

function readArticle(localeDir, where) {
  for (const ext of ["md", "mdx"]) {
    const path = join(localeDir, `${SLUG}.${ext}`);
    if (existsSync(path)) return matter(readFileSync(path, "utf8")).content;
  }
  throw new Error(`${where}: article not found (${localeDir}/${SLUG}.md)`);
}

function splitLines(content, where) {
  const sections = [];
  let inFence = false;
  for (const line of content.split(/\r?\n/)) {
    if (FENCE.test(line)) inFence = !inFence;
    const match = inFence ? null : SECTION.exec(line);
    if (match) sections.push({ line: match[1], lines: [] });
    else sections.at(-1)?.lines.push(line);
  }
  if (sections.length === 0) throw new Error(`${where}: no ## YEAR.MM sections`);
  return sections;
}

/**
 * Makes locale-free links absolute on `site`. A heading anchor is kept only on the locale's own
 * site: on another locale's site the headings, and so the anchors, are in that other language.
 *
 * @param {string} body
 * @param {string} site
 * @param {boolean} ownSite
 * @returns {string}
 */
function absoluteLinks(body, site, ownSite) {
  return body.replace(
    INTERNAL_LINK,
    (_, path, anchor = "") => `](${site}${path}${ownSite ? anchor : ""})`,
  );
}

/**
 * Parses one locale's article into its YEAR.MM entries, checking they run newest first.
 *
 * @param {string} content Article body without frontmatter.
 * @param {{site: string, ownSite: boolean}} links Where the article's locale-free links point.
 * @param {string} where Article name for error messages.
 * @returns {{line: string, body: string}[]}
 */
function parseEntries(content, { site, ownSite }, where) {
  const entries = [];
  for (const { line, lines } of splitLines(content, where)) {
    if (!LINE.test(line)) {
      throw new Error(`${where}: heading "${line}" must be a YEAR.MM line such as 2026.12`);
    }
    const previous = entries.at(-1);
    if (previous && previous.line <= line) {
      throw new Error(
        `${where}: ${line} must come before ${previous.line} (newest first, each line once)`,
      );
    }
    const body = absoluteLinks(lines.join("\n").trim(), site, ownSite);
    if (body === "") throw new Error(`${where}: ${line} has no text`);
    entries.push({ line, body });
  }
  return entries;
}

/**
 * Builds the release notes bundle the app's release notes page shows: the `## YEAR.MM`
 * sections of the release-notes article in every locale, published or not.
 *
 * @param {string} contentDir Directory holding one subdirectory of articles per locale.
 * @param {string} version Docs release tag the bundle belongs to.
 * @param {Record<string, {origin: string, published: boolean}>} locales Defaults to `LOCALES`.
 * @returns {{version: string, locales: Record<string, {url: string, entries: object[]}>}}
 */
export function buildReleaseNotes(contentDir, version, locales = LOCALES) {
  const fallback = Object.values(locales).find((l) => l.published);
  if (!fallback) throw new Error("no published locale to link release notes to");
  const result = {};
  for (const [locale, { origin, published }] of Object.entries(locales)) {
    const site = published ? origin : fallback.origin;
    const where = `${locale}/${SLUG}`;
    const content = readArticle(join(contentDir, locale), where);
    const entries = parseEntries(content, { site, ownSite: published }, where);
    result[locale] = { url: `${site}/${SLUG}/`, entries };
  }
  const [first, ...rest] = Object.entries(result);
  const listed = ([, { entries }]) => entries.map((e) => e.line).join(", ");
  for (const other of rest) {
    if (listed(other) !== listed(first)) {
      throw new Error(
        `${SLUG}: ${other[0]} lists ${listed(other)} but ${first[0]} lists ${listed(first)}`,
      );
    }
  }
  return { version, locales: result };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const version = process.env.RELEASE_NOTES_VERSION || "dev";
  const notes = buildReleaseNotes(join(REPO_ROOT, "src/content/docs"), version);
  const out = join(REPO_ROOT, "dist/release-notes.json");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, `${JSON.stringify(notes, null, 2)}\n`);
  const count = Object.values(notes.locales)[0].entries.length;
  console.log(`${out}: ${count} lines, version ${version}`);
}
