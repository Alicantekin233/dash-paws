// Web oyununu uygulama klasörüne (www) kopyalar. Kullanım: node ../hazirla.mjs dashpaws | siparisvar
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const bura = path.dirname(fileURLToPath(import.meta.url));
const kok = path.resolve(bura, '..');
const app = process.argv[2];
if (!['dashpaws', 'siparisvar'].includes(app)) { console.error('Kullanım: node hazirla.mjs dashpaws|siparisvar'); process.exit(1); }
const ayar = JSON.parse(fs.readFileSync(path.join(bura, app, 'uygulama-ayar.json'), 'utf8'));
const www = path.join(bura, app, 'www');
fs.rmSync(www, {recursive: true, force: true});
fs.mkdirSync(www, {recursive: true});
const kopyala = (a, b = a) => fs.cpSync(path.join(kok, a), path.join(www, b), {recursive: true});
// Uygulama ayarı: web sürümünde bu dosya yoktur, yalnız telefona kurulan sürümde vardır.
const ayarJs = `window.UYG=${JSON.stringify(ayar)};\n` +
  `document.addEventListener('DOMContentLoaded',()=>{try{const P=window.Capacitor&&Capacitor.Plugins;if(P&&P.StatusBar)P.StatusBar.hide();}catch(e){}});\n`;
const ekle = (dosya, onEk) => {
  const f = path.join(www, dosya);
  let s = fs.readFileSync(f, 'utf8');
  s = s.replace('<head>', '<head><script src="' + onEk + 'uygulama-ayar.js"></script>');
  fs.writeFileSync(f, s);
};
if (app === 'dashpaws') {
  for (const f of ['index.html', 'manifest.webmanifest', 'bilgi.js', 'gizlilik.html', 'lisanslar.html', 'lib', 'assets']) kopyala(f);
  fs.writeFileSync(path.join(www, 'uygulama-ayar.js'), ayarJs);
  ekle('index.html', '');
} else {
  for (const f of ['oyunlar', 'bilgi.js', 'gizlilik.html', 'lisanslar.html']) kopyala(f);
  kopyala('assets/fonts');
  // Girişte gösterilmeyen eski deneme oyunlarını uygulamaya koyma
  for (const f of fs.readdirSync(path.join(www, 'oyunlar')))
    if (/^(asansor|nehir)/.test(f) || f === 'OKUBENI.md') fs.rmSync(path.join(www, 'oyunlar', f));
  fs.writeFileSync(path.join(www, 'oyunlar', 'uygulama-ayar.js'), ayarJs);
  ekle('oyunlar/index.html', '');
  ekle('oyunlar/garson.html', '');
  fs.writeFileSync(path.join(www, 'index.html'),
    '<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=oyunlar/index.html"></head>' +
    '<body style="background:#2a1640"><script>location.replace("oyunlar/index.html")</script></body></html>');
}
let boyut = 0;
const say = d => { for (const e of fs.readdirSync(d, {withFileTypes: true})) e.isDirectory() ? say(path.join(d, e.name)) : boyut += fs.statSync(path.join(d, e.name)).size; };
say(www);
console.log(app + ': www hazır (' + (boyut / 1048576).toFixed(1) + ' MB)');
