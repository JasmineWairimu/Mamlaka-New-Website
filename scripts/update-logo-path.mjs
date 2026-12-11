import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const src = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src');
const from = '/images/Yeshara_Graphic_Designs_(23).png';
const to = '/images/mamlaka-logo.png';

for (const file of ['App.tsx', 'AppRoot.tsx']) {
  const p = path.join(src, file);
  if (!fs.existsSync(p)) continue;
  let text = fs.readFileSync(p, 'utf8');
  if (!text.includes(from)) continue;
  text = text.replaceAll(from, to);
  text = text.replace('alt=""', 'alt="Mamlaka Hub and Spoke"');
  try {
    fs.writeFileSync(p, text);
    console.log(`Updated ${file}`);
  } catch {
    console.log(`Skipped ${file} (locked)`);
  }
}
