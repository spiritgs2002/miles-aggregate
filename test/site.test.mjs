import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, readdir, rm, mkdir, copyFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { before, after, test } from 'node:test';

const editions = [
  {
    file: 'index.html',
    lang: 'en',
    storefront: 'us',
    apps: [
      ['Mendshot', 'mendshot-site-photo-reports/id6851710357', 'mendshot-site/support.html'],
      ['CaffCurve', 'caffcurve-caffeine-cutoff/id6852664353', 'app-legal/caffcurve/support.html'],
      ['One Stroke', 'one-stroke-minimal-to-do/id6827077429', 'sticky-notes-site/privacy-policy.html'],
    ],
  },
  {
    file: 'cn.html',
    lang: 'zh-CN',
    storefront: 'cn',
    apps: [
      ['一笔勾销', 'id6827077429', 'sticky-notes-site/privacy-policy.html'],
    ],
  },
];

const files = [...editions.map(({ file }) => file), 'styles.css'];

let workspace;
const pages = new Map();
let css;

before(async () => {
  workspace = await mkdtemp(join(tmpdir(), 'miles-aggregate-'));
  await mkdir(join(workspace, 'scripts'));
  for (const file of [...files, 'scripts/build.mjs']) {
    await copyFile(new URL('../' + file, import.meta.url), join(workspace, file));
  }
  await promisify(execFile)(process.execPath, ['scripts/build.mjs'], { cwd: workspace });
  for (const { file } of editions) {
    pages.set(file, await readFile(join(workspace, 'dist', file), 'utf8'));
  }
  css = await readFile(join(workspace, 'dist/styles.css'), 'utf8');
});

after(async () => {
  if (workspace) await rm(workspace, { recursive: true, force: true });
});

test('build emits both pages and their shared relative stylesheet', async () => {
  assert.deepEqual((await readdir(join(workspace, 'dist'))).sort(), [...files].sort());
  for (const file of files) {
    assert.deepEqual(
      await readFile(join(workspace, 'dist', file)),
      await readFile(new URL('../' + file, import.meta.url)),
    );
  }
});

for (const { file, lang, storefront, apps } of editions) {
  test(`${file} declares its language and links to both static editions`, () => {
    const html = pages.get(file);
    assert.ok(html.includes(`<html lang="${lang}">`));
    assert.match(html, /<link rel="stylesheet" href="\.\/styles\.css">/);
    assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
    const nav = html.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)[1];
    assert.deepEqual(
      [...nav.matchAll(/<a href="\.\/([^"]+)" lang="([^"]+)" hreflang="\2"( aria-current="page")?>[^<]+<\/a>/g)]
        .map((match) => [match[1], match[2], Boolean(match[3])]),
      editions.map((edition) => [edition.file, edition.lang, edition.file === file]),
    );
    assert.doesNotMatch(html, /\b(?:tabindex|autofocus|inert|hidden)\b|<script\b/i);
  });

  test(`${file} preserves the storefront catalog, support links and repository order`, () => {
    const html = pages.get(file);
    const items = [...html.matchAll(/<li>\s*<h2>([^<]+)<\/h2>\s*<p>[^<]+<\/p>([\s\S]*?)<\/li>/g)];
    const expected = apps.map(([name, storePath, supportPath]) => [
      name,
      [`https://apps.apple.com/${storefront}/app/${storePath}`, `https://spiritgs2002.github.io/${supportPath}`],
    ]);
    expected.push(['ai-dev-team-kit', ['https://github.com/spiritgs2002/ai-dev-team-kit']]);
    assert.deepEqual(items.map(([, name, content]) => [
      name,
      [...content.matchAll(/<a href="([^"]+)">[^<]+<\/a>/g)].map((match) => match[1]),
    ]), expected);
    assert.equal([...html.matchAll(/<a\b/g)].length, 2 + apps.length * 2 + 1);
  });
}

test('built stylesheet defines a responsive grid and wrapping link rows', () => {
  assert.match(css, /\.projects\s*\{[^}]*display:\s*grid;[^}]*\}/);
  assert.match(css, /@media\s*\(min-width:\s*44rem\)\s*\{\s*\.projects\s*\{\s*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\);/);
  assert.match(css, /\.project-links\s*\{[^}]*flex-wrap:\s*wrap;/);
});

test('built stylesheet provides touch targets and a visible keyboard focus ring', () => {
  assert.match(css, /\na\s*\{[^}]*min-height:\s*44px;/);
  assert.match(css, /a:focus-visible\s*\{[^}]*outline:\s*3px solid currentColor;/);
});
