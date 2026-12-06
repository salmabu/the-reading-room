import { copyFile, mkdir } from 'node:fs/promises';

await mkdir('dist', { recursive: true });
await Promise.all(
  ['index.html', 'app.js', 'style.css', 'store.js', 'schema.js', 'public-catalog.js']
    .map(file => copyFile(file, `dist/${file}`)),
);
