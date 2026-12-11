import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src');
const appPath = path.join(root, 'AppRoot.tsx');
const mainPath = path.join(root, 'main.tsx');

let app = fs.readFileSync(appPath, 'utf8');
if (!app.includes('HeroDribbble')) {
  app = "import { HeroDribbble } from './components/HeroDribbble.tsx';\n" + app;
  app = app.replace('<HeroSection />', '<HeroDribbble />');
  fs.writeFileSync(appPath, app);
  console.log('AppRoot.tsx patched');
}

let main = fs.readFileSync(mainPath, 'utf8');
main = main.replace("from './App.tsx'", "from './AppRoot.tsx'");
if (!main.includes('brand.css')) {
  main = main.replace("import './index.css';", "import './index.css';\nimport './brand.css';");
}
fs.writeFileSync(mainPath, main);
console.log('main.tsx updated');
