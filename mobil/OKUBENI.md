# Telefon uygulamaları (Capacitor 9)

İki oyun, aynı web dosyalarından Android ve iOS uygulamasına çevrilir. Web sürümü (GitHub Pages) olduğu gibi kalır.

| Klasör | Uygulama | Kimlik |
| --- | --- | --- |
| `dashpaws/` | Dash & Paws | io.github.alicantekin233.dashpaws |
| `siparisvar/` | Sipariş Var! | io.github.alicantekin233.siparisvar |

## Oyunda değişiklik yaptıktan sonra

```
cd mobil/siparisvar      (ya da mobil/dashpaws)
npm install              (ilk seferde)
npm run sync             (web dosyalarını kopyalar, Android ve iOS projelerini günceller)
```

Sonra Android Studio'da `android/` klasörünü, Mac'te Xcode ile `ios/App/App.xcodeproj` dosyasını aç.

## Uygulama ayarı (`uygulama-ayar.json`)

Yalnız telefon sürümünü etkiler:
- Dash & Paws `odaVeli: true` → arkadaş odası açık; ilk kullanımda ebeveyn kapısı sorulur. Tamamen kapatmak için `odaKapali: true`.
- Sipariş Var! `magazaTest: false` → test elmas paketleri uygulamada gizli; gerçek satın alma eklenene kadar böyle kalmalı.

## Simge ve açılış ekranı

`assets/` içindeki görseller değişirse `npm run simge` çalıştır. Kaynak çizimler `kaynak/` klasöründe.

## Bulutta derleme

- Android: GitHub > Actions > "Mobil uygulamalar" > Run workflow. Çıktı: deneme APK'si ve mağaza AAB'si.
- iOS: Mac'te `derle.sh` ile imzasız derle, `App.tgz` dosyasını `derleme/<oyun>` dalına koy, sonra GitHub > Actions > "İmzala ve yükle". Boş Mac bulunursa tek adımda "TestFlight" işi de olur. Gizli bilgiler: `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8`.
