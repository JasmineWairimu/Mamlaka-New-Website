import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const src = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src');
const sourcePath = path.join(src, 'App.tsx');
const outPath = path.join(src, 'App.branded.tsx');

let code = fs.readFileSync(sourcePath, 'utf8');

if (!code.includes('HeroDribbble')) {
  code = "import { HeroDribbble } from './components/HeroDribbble.tsx';\n" + code;
  code = code.replace('<HeroSection />', '<HeroDribbble />');
}

code = code.replaceAll('/images/Yeshara_Graphic_Designs_(23).png', '/images/mamlaka-logo.png');
code = code.replace(
  '<img src="/images/mamlaka-logo.png" alt="" />',
  '<img src="/images/mamlaka-logo.png" alt="Mamlaka Hub and Spoke" />',
);

fs.writeFileSync(outPath, code);
console.log('Wrote', outPath);
