import fs from 'fs';

const html = fs.readFileSync('../_fetch-home.html', 'utf8');
console.log('length', html.length);

const keywords = [
  'MAMLAKA',
  'Hub',
  'Virtual',
  'Gateway',
  'Aggregator',
  'Payment',
  'QR',
  'POS',
  'Flutterwave',
  'Korapay',
  'Book',
  'Get Started',
  'hero',
  'products',
];

for (const kw of keywords) {
  let idx = 0;
  let count = 0;
  while ((idx = html.indexOf(kw, idx)) !== -1 && count < 3) {
    console.log('\n---', kw, 'at', idx, '---');
    console.log(html.slice(Math.max(0, idx - 120), idx + 200).replace(/\s+/g, ' '));
    idx += kw.length;
    count++;
  }
}
