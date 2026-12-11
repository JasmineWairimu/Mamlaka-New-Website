import fs from 'fs';

const html = fs.readFileSync('../_fetch-home.html', 'utf8');

const texts = [];
for (const m of html.matchAll(/>([^<>]{4,180})</g)) {
  let t = m[1].trim();
  if (!t || t.startsWith('{') || t.includes('http://') || t.includes('xmlns')) continue;
  if (/^[\d\s.,%$+#-]+$/.test(t)) continue;
  texts.push(t.replace(/&amp;/g, '&').replace(/<!-- -->/g, ''));
}

const unique = [...new Set(texts)];
fs.writeFileSync('../_extracted-copy.txt', unique.join('\n'));
console.log('Wrote', unique.length, 'lines');
