import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { buildReleaseNotes } from "./build-release-notes.mjs";

const LOCALES = {
  ru: { origin: "https://docs.ru.palitra.io", published: true },
  en: { origin: "https://docs.palitra.io", published: false },
};

function article(body) {
  return `---\ntitle: t\ndescription: d\neditions: [saas]\nsources:\n  - deploy/x\n---\n\n${body}\n`;
}

function makeDocs({ ru, en = ru, ext = "md" }) {
  const root = mkdtempSync(join(tmpdir(), "release-notes-"));
  for (const [locale, body] of Object.entries({ ru, en })) {
    mkdirSync(join(root, locale));
    if (body !== null) writeFileSync(join(root, locale, `release-notes.${ext}`), article(body));
  }
  return root;
}

const BODY = "Вступление.\n\n## 2026.12\n\n- Новое.\n- Ещё.\n\n## 2026.11\n\nТекст.";

describe("buildReleaseNotes", () => {
  it("returns one entry per ## heading, newest first, with the markdown body", () => {
    const notes = buildReleaseNotes(makeDocs({ ru: BODY }), "v1", LOCALES);
    expect(notes.version).toBe("v1");
    expect(notes.locales.ru.entries).toEqual([
      { line: "2026.12", body: "- Новое.\n- Ещё." },
      { line: "2026.11", body: "Текст." },
    ]);
  });

  it("includes unpublished locales, since the app shows them all", () => {
    const notes = buildReleaseNotes(makeDocs({ ru: BODY }), "v1", LOCALES);
    expect(Object.keys(notes.locales)).toEqual(["ru", "en"]);
  });

  it("links the article on the locale's own site when it is published", () => {
    const notes = buildReleaseNotes(makeDocs({ ru: BODY }), "v1", LOCALES);
    expect(notes.locales.ru.url).toBe("https://docs.ru.palitra.io/release-notes/");
  });

  it("links an unpublished locale to a published site", () => {
    const notes = buildReleaseNotes(makeDocs({ ru: BODY }), "v1", LOCALES);
    expect(notes.locales.en.url).toBe("https://docs.ru.palitra.io/release-notes/");
  });

  it("makes locale-free internal links absolute", () => {
    const body =
      "## 2026.12\n\nСм. [биллинг](/organization/billing/#trial) и [сайт](https://x.io/).";
    const notes = buildReleaseNotes(makeDocs({ ru: body }), "v1", LOCALES);
    expect(notes.locales.ru.entries[0].body).toBe(
      "См. [биллинг](https://docs.ru.palitra.io/organization/billing/#trial) и [сайт](https://x.io/).",
    );
  });

  it("drops heading anchors from links to another locale's site", () => {
    const body = "## 2026.12\n\nSee [billing](/organization/billing/#trial) and [chat](/chat/).";
    const notes = buildReleaseNotes(
      makeDocs({ ru: "## 2026.12\n\nТекст.", en: body }),
      "v1",
      LOCALES,
    );
    expect(notes.locales.en.entries[0].body).toBe(
      "See [billing](https://docs.ru.palitra.io/organization/billing/) and " +
        "[chat](https://docs.ru.palitra.io/chat/).",
    );
  });

  it("does not take a ## inside a code fence for a heading", () => {
    const body = "## 2026.12\n\n```\n## 2026.11\n```";
    const notes = buildReleaseNotes(makeDocs({ ru: body }), "v1", LOCALES);
    expect(notes.locales.ru.entries.map((e) => e.line)).toEqual(["2026.12"]);
  });

  it("reads an .mdx article", () => {
    const notes = buildReleaseNotes(makeDocs({ ru: BODY, ext: "mdx" }), "v1", LOCALES);
    expect(notes.locales.ru.entries).toHaveLength(2);
  });

  it("rejects a heading that is not a YEAR.MM line", () => {
    const root = makeDocs({ ru: "## Декабрь\n\nТекст." });
    expect(() => buildReleaseNotes(root, "v1", LOCALES)).toThrow(
      'ru/release-notes: heading "Декабрь" must be a YEAR.MM line such as 2026.12',
    );
  });

  it("rejects a month out of range", () => {
    const root = makeDocs({ ru: "## 2026.13\n\nТекст." });
    expect(() => buildReleaseNotes(root, "v1", LOCALES)).toThrow(/heading "2026\.13"/);
  });

  it("rejects lines that are not newest first", () => {
    const root = makeDocs({ ru: "## 2026.11\n\nА.\n\n## 2026.12\n\nБ." });
    expect(() => buildReleaseNotes(root, "v1", LOCALES)).toThrow(
      "ru/release-notes: 2026.12 must come before 2026.11 (newest first, each line once)",
    );
  });

  it("rejects a line listed twice", () => {
    const root = makeDocs({ ru: "## 2026.12\n\nА.\n\n## 2026.12\n\nБ." });
    expect(() => buildReleaseNotes(root, "v1", LOCALES)).toThrow(/newest first, each line once/);
  });

  it("rejects an empty line", () => {
    const root = makeDocs({ ru: "## 2026.12\n\n## 2026.11\n\nБ." });
    expect(() => buildReleaseNotes(root, "v1", LOCALES)).toThrow(
      "ru/release-notes: 2026.12 has no text",
    );
  });

  it("rejects an article without entries", () => {
    const root = makeDocs({ ru: "Скоро." });
    expect(() => buildReleaseNotes(root, "v1", LOCALES)).toThrow(
      "ru/release-notes: no ## YEAR.MM sections",
    );
  });

  it("rejects a locale whose twins list different lines", () => {
    const root = makeDocs({ ru: BODY, en: "## 2026.12\n\nNew." });
    expect(() => buildReleaseNotes(root, "v1", LOCALES)).toThrow(
      "release-notes: en lists 2026.12 but ru lists 2026.12, 2026.11",
    );
  });

  it("rejects a missing article", () => {
    const root = makeDocs({ ru: BODY, en: null });
    expect(() => buildReleaseNotes(root, "v1", LOCALES)).toThrow(/en\/release-notes\.md/);
  });

  it("refuses locales none of which is published", () => {
    const unpublished = { ru: { ...LOCALES.ru, published: false }, en: LOCALES.en };
    expect(() => buildReleaseNotes(makeDocs({ ru: BODY }), "v1", unpublished)).toThrow(
      "no published locale to link release notes to",
    );
  });
});
