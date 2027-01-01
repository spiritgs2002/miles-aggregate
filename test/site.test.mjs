import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, readdir, rm, mkdir, copyFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { before, after, test } from 'node:test';

const entries = [
  ['Mendshot', 'https://spiritgs2002.github.io/mendshot-site/', 'Mendshot 产品支持'],
  ['CaffCurve', 'https://spiritgs2002.github.io/app-legal/caffcurve/support.html', 'CaffCurve 产品支持'],
  ['一笔勾销', 'https://apps.apple.com/cn/app/id6827077429', '在 App Store 查看一笔勾销'],
  ['ai-dev-team-kit', 'https://github.com/spiritgs2002/ai-dev-team-kit', '查看 ai-dev-team-kit 源码'],
];

let workspace;
let html;

before(async () => {
  workspace = await mkdtemp(join(tmpdir(), 'miles-aggregate-'));
  await mkdir(join(workspace, 'scripts'));
  for (const file of ['index.html', 'styles.css', 'scripts/build.mjs']) {
    await copyFile(new URL('../' + file, import.meta.url), join(workspace, file));
  }
  await promisify(execFile)(process.execPath, ['scripts/build.mjs'], { cwd: workspace });
  html = await readFile(join(workspace, 'dist/index.html'), 'utf8');
});

after(async () => {
  if (workspace) await rm(workspace, { recursive: true, force: true });
});

test('build emits the page and its relative stylesheet', async () => {
  assert.deepEqual((await readdir(join(workspace, 'dist'))).sort(), ['index.html', 'styles.css']);
  for (const file of ['index.html', 'styles.css']) {
    assert.deepEqual(
      await readFile(join(workspace, 'dist', file)),
      await readFile(new URL('../' + file, import.meta.url)),
    );
  }
  assert.match(html, /<link rel="stylesheet" href="\.\/styles\.css">/);
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
});

test('built page lists exactly four projects in PRD order', () => {
  const headings = [...html.matchAll(/<h2>([^<]+)<\/h2>/g)].map((match) => match[1]);
  assert.deepEqual(headings, entries.map(([name]) => name));
  assert.equal([...html.matchAll(/<a\s/g)].length, entries.length);
});

for (const [name, url, label] of entries) {
  test(name + ' links to its verified public entry', () => {
    const items = [...html.matchAll(/<li>([\s\S]*?)<\/li>/g)];
    const item = items.find(([, content]) => content.includes('<h2>' + name + '</h2>'));
    assert.ok(item);
    assert.match(item[1], /<p>[^<]+<\/p>/);
    assert.deepEqual(
      [...item[1].matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)].map((match) => match.slice(1)),
      [[url, label]],
    );
  });
}
