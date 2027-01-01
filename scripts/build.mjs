import { copyFile, mkdir } from 'node:fs/promises';

const output = new URL('../dist/', import.meta.url);
await mkdir(output, { recursive: true });

for (const file of ['index.html', 'cn.html', 'styles.css']) {
  await copyFile(new URL('../' + file, import.meta.url), new URL(file, output));
}

console.log('Built dist/index.html, dist/cn.html and dist/styles.css');
