#!/usr/bin/env node
const {build} = require('esbuild');
const {createHash} = require('crypto');
const {cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync} = require('fs');
const {resolve, join} = require('path');

const distDir = resolve('dist');
const publicDir = resolve('public');

rmSync(distDir, {recursive: true, force: true});
mkdirSync(distDir, {recursive: true});

for (const entry of readdirSync(publicDir)) {
  if (entry.endsWith('.map') || entry.startsWith('.')) continue;
  const source = join(publicDir, entry);
  const target = join(distDir, entry);
  cpSync(source, target, {recursive: true});
}

/** Every file of the build, with forward slashes, in a stable order. */
function listFiles(dir, prefix = '') {
  return readdirSync(dir, {withFileTypes: true})
    .flatMap(entry => entry.isDirectory()
      ? listFiles(join(dir, entry.name), `${prefix}${entry.name}/`)
      : [`${prefix}${entry.name}`])
    .sort();
}

/** Stamps the build into the page and the service worker, so each release gets its own offline cache. */
function stampBuild() {
  const files = listFiles(distDir);
  const hash = createHash('sha256');
  for (const file of files) hash.update(file).update(readFileSync(join(distDir, file)));
  const version = hash.digest('hex').slice(0, 12);

  const replace = (file, from, to) => {
    const path = join(distDir, file);
    const text = readFileSync(path, 'utf8');
    if (!text.includes(from)) throw new Error(`${file}: "${from}" not found.`);
    writeFileSync(path, text.replace(from, () => to));
  };
  // The preview image is only for link crawlers.
  const offline = files.filter(file => file !== 'sw.js' && file !== 'icons/og.png');
  replace('sw.js', `'__BUILD__'`, `'${version}'`);
  replace('sw.js', `['__FILES__']`, JSON.stringify(offline));
  replace('index.html', 'data-build="dev"', `data-build="${version}"`);
}

build({
  entryPoints: ['web/runtime-client.ts'],
  bundle: true,
  format: 'iife',
  globalName: 'NumbrBundle',
  platform: 'browser',
  sourcemap: false,
  minify: true,
  outfile: resolve(distDir, 'numbr.js'),
  loader: {
    '.json': 'json',
  },
}).then(() => {
  stampBuild();
  console.log(`Static build ready at ${distDir}`);
}).catch(error => {
  console.error(error);
  process.exit(1);
});
