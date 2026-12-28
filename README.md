# Dash & Paws: Lojistik İmparatorluğu

Tarayıcıda çalışan kargo oyunu (prototip 3.9). Oynamak için: https://alicantekin233.github.io/dash-paws/

- `index.html`: oyunun tamamı
- `lib/`: Three.js r128 ve yükleyiciler (GLTFLoader, SkeletonUtils), `retarget.js` (animasyon aktarımı)
- `assets/models/`: karakter modelleri ve animasyonlar (.glb)
- `assets/tex/`: dokular

## Varlık kaynakları

| Dosya | Kaynak | Lisans |
|---|---|---|
| `assets/models/anim.glb` | Mixamo animasyonları (Xbot), three.js örnek deposundan; yalnızca iskelet ve klipler | Adobe Mixamo kullanım koşulları |
| `assets/models/sehir.glb` | KayKit City Builder Bits (Kay Lousberg, kaylousberg.com): binalar, arabalar, sokak lambası, bank, yangın musluğu, çöp konteyneri; Kenney Car Kit ve City Kit (kenney.nl): van, kamyon, SUV, ambulans, spor araba, müstakil ev, apartman. Tek dosyada birleştirildi ve sadeleştirildi | CC0 |
| `assets/models/kopek.glb`, `kedi.glb`, `guvercin.glb`, `yunus.glb` | Quaternius ve mujtaba-io hayvan modelleri (animasyonlu), sadeleştirildi | CC0 |
| `assets/tex/cimen.jpg` | Bu oyun için üretildi | Özgün |

Tam liste oyunun içinde: `lisanslar.html`. Mixamo hareketleri oyun içinde kullanılabilir ama tek başına dağıtılamaz.

**Işık:** ortam ışığı ve yansımalar hazır bir fotoğraftan değil, oyunun o anki gökyüzünden üretilir (7.2 gök ışığı); oyun ayrı bir HDR dosyası yüklemez. Eski HDR (Poly Haven "Pedestrian Overpass", CC0) yalnız simge ve kapak üretim araçlarında kullanılır: `tools/ikon/sehir.hdr`.

**Tanıtım modu:** https://alicantekin233.github.io/dash-paws/?hepsi — her şey açık (seviye 25, tüm araçlar, 10 milyon coin). Ayrı kayıtta durur, çocukların profillerine dokunmaz.
