# Dash & Paws: Lojistik İmparatorluğu

Tarayıcıda çalışan kargo oyunu (prototip 0.5). Oynamak için: https://alicantekin233.github.io/dash-paws/

- `index.html`: oyunun tamamı
- `lib/`: Three.js r128 ve yükleyiciler (GLTFLoader, RGBELoader, SkeletonUtils), `retarget.js` (animasyon aktarımı)
- `assets/models/`: karakter modelleri ve animasyonlar (.glb)
- `assets/env/`: gökyüzü ışığı (HDR)
- `assets/tex/`: dokular

## Varlık kaynakları

| Dosya | Kaynak | Lisans |
|---|---|---|
| `assets/models/kurye.glb` | Ready Player Me avatarı, three.js örnek deposundan (`readyplayer.me.glb`); şapka ve sakal çıkarıldı, kıyafet dokuları griye çevrildi | Ready Player Me kullanım koşulları |
| `assets/models/kadin.glb` | Mixamo karakteri "Michelle", three.js örnek deposundan; sadeleştirildi | Adobe Mixamo kullanım koşulları |
| `assets/models/anim.glb` | Mixamo animasyonları (Xbot), three.js örnek deposundan; yalnızca iskelet ve klipler | Adobe Mixamo kullanım koşulları |
| `assets/env/sehir.hdr` | Poly Haven "Pedestrian Overpass" (three.js örnek deposu) | CC0 |
| `assets/tex/cimen.jpg` | three.js örnek deposu `grasslight-big.jpg` | three.js örnekleri |

Ticari yayından önce her varlığın lisansı ayrıca kontrol edilmeli; Mixamo ve Ready Player Me
içerikleri oyun içinde kullanılabilir ama tek başına dağıtılamaz.
