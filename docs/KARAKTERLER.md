# Karakter üretim tarifleri (Tripo)

Üretim Tripo'nun ücretli planında yapılır (ticari kullanım hakkı için). Her model: Tripo'da üret → GLB indir → küçült → Mixamo'da iskelet (parmaksız, 25 kemik) → `assets/models/`.

## Ortak tarz (her tarifin başına eklenir)

```
Stylized chibi 3D game character, big round head, short body, small hands, simple friendly face with two open round eyes and a small smile, natural skin tone, clean smooth shapes, soft matte colors, full body, standing in T-pose with arms straight out to the sides, legs slightly apart, fingers together like mittens, no props in hands, plain background, kid-friendly mobile game style
```

Kaçınılacaklar: göz kırpma, kapalı göz, sarı ya da gri ten, gövdeye yapışık kollar, elde eşya, yazı ve logo.

## Kuryeler

1. **Deniz** (kız, 11, sporcu)
   `11 year old girl courier, athletic, high ponytail, bright orange windbreaker, dark leggings, running shoes, small waist bag`
2. **Aras** (erkek, 12, teknoloji meraklısı)
   `12 year old boy courier, round glasses, blue hoodie, grey cargo pants, sneakers, square delivery backpack with a small antenna`
3. **Elif** (kız, 10, kaykaycı)
   `10 year old girl courier, short bob hair, beanie hat, purple t-shirt, denim shorts, knee pads, colorful striped socks, skate shoes, small backpack`
4. **Can** (erkek, 9, sakin ve güler yüzlü)
   `9 year old boy courier, curly hair, green puffer vest over white long sleeve shirt, brown pants, boots, big delivery backpack`
5. **Mini kurye** (mevcut sarı karakterin yenisi)
   `10 year old kid courier, backwards mustard yellow cap, headphones around the head, mustard yellow hoodie, olive pants, orange sneakers, square delivery backpack`

## Şehirliler (daha sade; düşük poligon seçeneğiyle)

6. `8 year old schoolchild, school backpack, red sweater, blue trousers`
7. `teenager, headphones around neck, oversized grey sweatshirt, jeans, white sneakers`
8. `mother in her thirties, hair in a bun, light cardigan, long skirt, flat shoes`
9. `father in his forties, short hair, navy suit, tie, black shoes`
10. `grandfather, flat cap, grey moustache, brown vest, loose trousers` (baston kodla eklenir; elde eşya iskeleti bozar)
11. `construction worker, yellow hard hat, orange safety vest, work boots`

## Paws

`Stylized chibi puppy, big round head, short legs, floppy ears, cream and brown fur, red scarf around the neck, standing on four legs, friendly face, clean smooth shapes, kid-friendly mobile game style`

Not: Mixamo dört ayaklıya iskelet takmaz. Önce Tripo'nun kendi iskelet özelliği denenir; olmazsa oyundaki mevcut köpek kalır.

## Üretim sırası ve kredi

Önce 1-5 (kuryeler), sonra 6-11, en son Paws. Model başına 40-70 kredi; beğenilmeyenlerin tekrarıyla toplam 1.000-1.300 kredi beklenir.

## Üretim kaydı (9 Aralık 2026, Tripo Pro, MCP üzerinden)

Ayar: HD v3.5, en fazla 30.000 üçgen, 2K doku; iskelet Tripo'nun kendi aracı (biped, mixamo düzeni). Dışa aktarılan dosya adı `tripo_convert_<dışa aktarma görevi>_meshopt.glb` biçimindedir (Meshopt sıkıştırmalı; oyuna koymadan önce `gltf-transform copy` ile açılır).

| Karakter | Model | İskeletli model | Dışa aktarma görevi |
| --- | --- | --- | --- |
| Deniz | 01a25c03-828f-7b6f-ba9b-f1f3796d7dbc | 01a25c08-f30c-7eb9-8e91-38bc3ce6b84f | 01a25c09-92da-754c-90a8-a5674d3ceb5c |
| Aras (2. deneme; ilki saçsız çıktı) | 01a25c0e-9b3f-7395-88ea-d4e4d980aa01 | 01a25c13-d836-7e18-a7c0-7b8057fe37b3 | 01a25c14-a41b-78a4-977f-3ed297944a17 |
| Elif | 01a25c0d-4459-7af6-ba14-8ff6c609643e | 01a25c12-dd72-78d1-a1e6-d4d47a8be3aa | 01a25c13-7193-7c9e-989b-e29f47ebe227 |
| Can | 01a25c10-2941-719f-8c19-17c835f431cd | 01a25c13-d61f-728c-a126-31b76dcd083e | 01a25c14-a85c-72e5-a6e8-2d3aa9f87286 |
| Mini kurye | 01a25c11-eea7-700b-9e09-282cdf5bbbbc | 01a25c12-f61d-7743-b2d5-9170219805dd | 01a25c13-75cf-7147-9c45-d2ac6a33f8b5 |

Ders: tarifte saç açıkça yazılmazsa model saçsız çıkabiliyor; olumsuz tarife "bald" eklendi.
