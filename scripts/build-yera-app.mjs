import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const src = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src');
const sourcePath = path.join(src, 'App.tsx');
const outPath = path.join(src, 'App.yera.tsx');

let code = fs.readFileSync(sourcePath, 'utf8');

if (!code.includes('MamlakaYeraLanding')) {
  code =
    "import { MamlakaYeraLanding } from './components/MamlakaYeraLanding.tsx';\n" + code;
}

const homePageNew = `function HomePage({ onProduct, onStart }: { onProduct: (key: ProductKey) => void; onStart: () => void }) {
  return <>
    <MamlakaYeraLanding onProduct={onProduct} onStart={onStart} />
    <PaymentTriptych onProduct={onProduct} />
    <IndustrySolutions onProduct={onProduct} />
    <TestimonialSection />
    <DeveloperSection />
    <CtaSection />
  </>;
}`;

code = code.replace(
  /function HomePage\(\{ onProduct, onStart \}[\s\S]*?^\}/m,
  homePageNew,
);

code = code.replaceAll('/images/Yeshara_Graphic_Designs_(23).png', '/images/mamlaka-logo.png');
code = code.replace(
  '<img src="/images/mamlaka-logo.png" alt="" />',
  '<img src="/images/mamlaka-logo.png" alt="Mamlaka Hub and Spoke" />',
);

fs.writeFileSync(outPath, code);
console.log('Wrote', outPath);
