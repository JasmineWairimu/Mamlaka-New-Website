import fs from 'fs';

const html = fs.readFileSync('../_fetch-home.html', 'utf8');

const decoded = html
  .replace(/\\u003c/g, '<')
  .replace(/\\u003e/g, '>')
  .replace(/\\u0026/g, '&')
  .replace(/\\"/g, '"');

const chunks = [...decoded.matchAll(/>([^<]{8,200})</g)].map((m) => m[1].trim());
const unique = [...new Set(chunks)].filter(
  (t) =>
    !t.includes('className') &&
    !t.includes('webpack') &&
    !/^[0-9a-f-]{20,}$/i.test(t) &&
    !t.startsWith('M') === false,
);

console.log('Unique text chunks:', unique.length);
unique.slice(0, 100).forEach((t) => console.log('-', t));

const imgs = [...decoded.matchAll(/(?:url=%2F|\/)([^"&?]+\.(?:png|jpg|webp|svg))/gi)].map((m) =>
  decodeURIComponent(m[1].replace(/%2F/g, '/')),
);
console.log('\nImages:', [...new Set(imgs)].slice(0, 30));
