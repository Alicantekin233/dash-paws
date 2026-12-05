# Dash & Paws — Tasarım Planı: "Canlı Şehir" (6–14 yaş)

Bu belge, prototip 0.8'den sonra eklenecek her şeyin tasarımıdır. Kurulum sırası en sonda.
Hedef: çocuk oyunu her açtığında **beklemediği bir şey** görsün, şehir **yaşıyor** hissi versin,
6 yaşındaki de 14 yaşındaki de kendine göre bir şey bulsun.

## 0. Tasarım ilkeleri

1. **Her 2–3 dakikada bir küçük sürpriz, her 10–15 dakikada bir büyük sürpriz.** Sürprizler teslimat döngüsünü bölmez, yoluna çıkar.
2. **Şiddet yok, komedi var.** Yayalar yaralanmaz (kenara zıplar, el sallar, söylenir). Kazalar komik seslerle geçer.
3. **Okuma bilmeyen de oynayabilsin.** Her bildirimin bir simgesi ve sesi olur; uzun yazı okumak şart değildir.
4. **Adil ödül.** Rastgele ödüller yalnızca oynayarak kazanılır, hiçbir sürpriz kutusu parayla satılmaz.
5. **Çocuğu cezalandırma, yönlendir.** Seri bozulunca her şey sıfırlanmaz; "seri kalkanı" gibi telafi yolları vardır.
6. **Güvenlik.** Kişisel bilgi istenmez, serbest yazışma yoktur, 45 dakikada bir nazik mola hatırlatması çıkar.

## 1. Zorluk kademeleri (ilk açılışta seçilir, ayarlardan değişir)

| Kademe | Yaş | Süre | Ceza | Ek |
|---|---|---|---|---|
| 🐣 Çırak | 6–9 | Süreler ×1,6; geç kalan kargo yarı ücret | Trafikte sadece uyarı, ceza yok; düşme yok | Hedefe giden yol yerde oklarla çizilir |
| 🚴 Kurye | 9–12 | Şimdiki ayar | Şimdiki ayar (1 uyarı, sonra ceza) | — |
| 🏆 Usta | 12+ | Süreler ×0,9 | Uyarı hakkı yok | Rakip kurye aktif, kazanç +%15, şirket ekonomisi daha sert |

Kayıt alanı: `S.mode` ('cirak' | 'kurye' | 'usta'). Kazanç çarpanları: 0,9 / 1 / 1,15.

## 2. Paws: oyunun maskotu (başlangıç hediyesi)

Oyunun adındaki "Paws" artık gerçek bir karakter: ilk teslimattan sonra şubenin önünde bekleyen sokak köpeği.
Oyuncu E ile sever, köpek peşine takılır. **Ücretsizdir**, satılmaz.

- **Koklama:** Gizli patiye (bkz. 4.3) 25 m'den yakınsa havlar ve o yöne bakar. 6 yaş için ipucu sistemi budur.
- **Büyüme:** Her 10 teslimatta bir seviye atlar (1–10). Seviye 3: hediye balonlarını haber verir. Seviye 5: düşen coinleri toplar. Seviye 8: hava paketini 20 sn erken haber verir.
- **Numaralar:** Oyuncu dururken oturur, kuyruk sallar; teslimatta sevinç zıplaması yapar; arabadayken arka koltukta camdan bakar (kokpitte görünür).
- **İsim:** Oyuncu köpeğe ad verebilir (en çok 12 harf, sadece harf).
- Mevcut petler (kedi, köpek, ejderha) "ikinci yoldaş" olarak kalır; Paws her zaman yanındadır.

## 3. Şehrin canlıları

### 3.1 Sokak hayvanları
- **Kediler (20) ve köpekler (12):** Kaldırımda dolaşır, bankta uyur, arabaların altına saklanır. Yaklaşınca E ile sevilir (kalp çıkar, +1 "dostluk").
  - Günde ilk 5 sevme: her biri +5 coin ve küçük XP. Sonrası sadece kalp (sömürülmesin).
  - Mama: benzinlik marketinden 10 coin'e mama alınır; beslenen hayvan 2 dakika peşinden gelir.
  - **Hayvan dostu albümü:** 8 farklı kedi/köpek tipi; hepsini seven "Hayvan Dostu" rozeti ve özel tasma kozmetiği alır.
- **Güvercin sürüleri (parklarda, meydanda):** Yaklaşınca ya da korna çalınca hep birlikte havalanır. Ödül yok, saf keyif.
- **Martılar (liman ve köprü):** Tepede süzülür; simit kargosu taşırken peşine takılırlar (görsel şaka).
- **Yunuslar:** Köprüden geçerken denizde zıplarlar; ilk gören "Yunus Gördüm" rozeti alır.
- **Ateş böcekleri:** Gece parklarda. Park içinden yürüyerek geçen +3 coin toplar (ışık toplama).
- Araçla hayvanlara çarpılamaz: hayvan son anda kaçar, oyuncu "🐾 Dikkat!" uyarısı alır, ceza yoktur.

### 3.2 Kayıp hayvan görevleri (Paws görevleri)
Şubede ara sıra "KAYIP" ilanı çıkar (teklif listesinde 🐶 simgesiyle). Hayvan haritada yaklaşık bir bölgede saklanır;
Paws koklayarak yön gösterir. Bulunca hayvan araca biner, sahibine götürülür. Süre yok, ödül yüksek XP ve sahibinden albüm kartı.

### 3.3 Mahalle sakinleri (tanıdık müşteriler)
12 isimli, kişilikli müşteri. Aynı adrese teslimat yaptıkça "dostluk kalbi" dolar (0–5).

| Kişi | Özellik | 5 kalpte verdiği |
|---|---|---|
| Ayşe Teyze | Her teslimatta kurabiye verir (turbo dolar) | Örgü bere (kozmetik) |
| Kemal Amca | Huysuz; geç kalırsan söylenir, erken gelirsen çok bahşiş | Klasik kasket |
| Minik Elif (çocuk) | Paws'ı sever, top atar | Paws için kırmızı fular |
| Usta Rıza (tamirci) | Bakım %20 indirim | Garajda özel boya |
| Kaptan Deniz (liman) | Ada görevleri verir | Denizci şapkası |
| Dr. Selin | Acil ilaç görevleri (gece) | Reflektörlü yelek |
| Pastacı Hakan | Kırılgan pasta görevleri | Pasta kutusu çantası |
| DJ Mert (kampüs) | Teslimatta müzik değişir | Kulaklık (kozmetik) |
| Muhtar Hatice | Mahalle etkinliklerini duyurur | Rozet |
| Çiftçi Osman (pazar) | Sebze kasaları | Hasır şapka |
| Profesör Aydın | Tuhaf paketler (robot parçası) | Robot yoldaş (pet) |
| Gizemli Müşteri | Sadece gece, yüzü görünmez (uzaylı çıkar, bkz. 4.6) | Uzaylı yoldaş |

Teslimatta müşteri kapıda belirir, el sallar, kişiliğine göre tek satır konuşur. Albümde kartları birikir.

### 3.4 Rakip kurye: "Hızlı Hasan" (Kurye ve Usta kademesinde)
Rakip firmanın kırmızı motorlu kuryesi. Bazı tekliflerde "⚔️ Yarış" etiketi çıkar: aynı pakete o da gider.
- Sen önce varırsan +%50 ve Hasan komik bir şekilde bozulur. O önce varırsa kargo iptal olur (ceza yok, seri bozulmaz).
- 10 kez yenince Hasan saygı duyar, 25'te arkadaş olur ve kırmızı motorunu hediye eder.

### 3.5 Özel araçlar
- **Dondurma arabası:** Müziğiyle dolaşır. Yakalayıp E'ye basan turbo/koşusunu doldurur ve 60 sn hız +%10 alır. Günde 3 kez.
- **Simitçi:** Sabah saatlerinde köşe başlarında; simit almak (5 coin) nefesi doldurur.
- **Çöp kamyonu:** Sabaha karşı yavaş gider, sollamak gerekir (sabır dersi, komik korna).
- **İtfaiye/ambulans:** Sirenle gelir; yol verirsen "👍 Yol verdin +10 coin", vermezsen uyarı.
- **Düğün konvoyu:** Ara sıra kornalı süslü arabalar; arkasından gidersen konfeti ve şeker yağar (coin).

## 4. Ansızın gelen hediyeler

### 4.1 Hava paketi (her 5–8 dakikada bir)
Uçak sesi, gökten paraşütle bir sandık iner; haritada yanıp söner, ışık sütunu çıkar. 75 saniye içinde ulaşan alır.
İçerik: coin (%60), jeton (%15), kozmetik (%15), 2× kazanç (%8), nadir araç boyası (%2).
Usta kademesinde Hızlı Hasan da pakete koşar.

### 4.2 Hediye balonları
Sokaklarda 3–5 m yükseklikte süzülen renkli balonlar (aynı anda 6 tane). Zıplayarak ya da rampadan atlayarak patlatılır.
Kırmızı: 10 coin. Mavi: turbo dolar. Altın (nadir): 1 jeton. Patlayınca konfeti.

### 4.3 Gizli patiler (50 adet)
Şehre saklanmış altın pati izleri: çatı katı rampalarında, parkın ortasında, ada fenerinin arkasında, köprü altında.
Her 5 patide bir ödül; 50'si tamamlanınca **altın Paws heykeli** şubenin önüne dikilir ve "Şehrin Kaşifi" unvanı gelir.
Paws koklayarak yardım eder. Bulunanlar haritada işaretlenir.

### 4.4 Altın kargo
Teklif listesinde %4 ihtimalle parlayan altın paket: 5× ücret, ama tek hasar hakkı (bir çarpışmada normale döner).

### 4.5 Gökkuşağı hazinesi
Yağmur bitince gökkuşağı çıkar; ucunun düştüğü yerde bir çömlek altın (200–600 coin) belirir, 2 dakika durur.

### 4.6 UFO olayı (gece, nadir)
Parkın üstündeki UFO ara sıra ışık huzmesiyle bir paket indirir: "Gizemli Müşteri"den uzaylı kargosu.
Paket yeşil parlar, taşırken araç hafifçe havalanır (zıplama 2× olur). Teslim edilince UFO el sallar. 3 kez yapınca uzaylı yoldaş açılır.

### 4.7 Şans çarkı
Günde bir kez ücretsiz çevrilir (Garaj › Ödüller). Ödüller görünür ve gerçektir; ikinci çevirme satılmaz.

### 4.8 Bahşiş ve tepkiler
Her teslimatta müşteri tepkisi: 😍 kusursuz (+%10 bahşiş), 🙂 normal, 😬 hasarlı, 😤 geç. Bazen bahşiş yerine küçük hediye verir
(kurabiye = turbo, çiçek = kozmetik, oyuncak = Paws için eşya).

## 5. Yeni eylemler

| Tuş | Eylem | Etki |
|---|---|---|
| H | Korna / zil | Yayalar kenara çekilir, güvercinler uçar; gece 22'den sonra mahallede çalarsan uyarı alırsın (komşular uyuyor) |
| E (hayvanda) | Sev / besle | Kalp, dostluk |
| T | Selam çarkı | El salla, dans et, çak; müşteri kapıdayken çakarsan bahşiş +%5 |
| P | Fotoğraf modu | Oyun durur, kamera serbest, yazılar gizlenir, resim cihaza kaydedilir. 10 "manzara noktası" albüme girer |
| Araçta S+W | Tek teker (bisiklet, motor) | 2 sn üstü: gösteri puanı. Fazla uzarsa düşersin |
| Arabada el freni (Boşluk) | Drift | Viraj boyunca puan birikir |
| Rampalar | Gösteri atlayışı | Havada kalma süresi ve iniş temizliğine göre "Gösteri!" puanı ve coin |

Gösteri puanları kargo taşırken riskli (hasar), kargosuzken serbest: çocuk boş vakitte şehri oyun parkı gibi kullanır.

## 6. Hava ve zaman

- **Yağmur (her 20–30 dakikada, 3–4 dakika):** Yol kaygan (fren mesafesi +%40, iki tekerlide düşme ihtimali artar), yayalar şemsiye açar, kazanç +%25 "yağmur primi". Sonunda gökkuşağı.
- **Sis (sabaha karşı):** Görüş kısa, farlar önemli.
- **Kar (gerçek takvimde aralık–şubat, ya da nadir olay):** Zemin beyaz, kardan adamlar belirir, çarpınca dağılır.
- **Özel günler (gerçek tarihe göre):** 23 Nisan'da şehir bayraklı ve balonlu, bütün çocuk müşteriler hediye verir. Yılbaşında ışıklı ağaçlar. Ramazan/Kurban bayramında "bayram şekeri" dağıtım görevleri.

## 7. Şehir olayları (10–15 dakikada bir, 3–5 dakika sürer)

Ekranın üstünde duyuru bandı çıkar; katılmak isteğe bağlıdır.
- **Alışveriş çılgınlığı:** AVM bölgesinden çıkan kargolar 2×.
- **Pazar günü:** Meydanda tezgâhlar kurulur, sebze kasası görevleri.
- **Trafik ışıkları bozuldu:** Bir bölgede ışıklar sarı yanıp söner; dikkatli geçene bonus.
- **Kedi istilası:** Parkta 15 kedi; hepsini sevene rozet.
- **Maraton:** Bir cadde yayalara kapanır, koşucular geçer; alternatif yol bulmak gerekir.
- **Elektrik kesintisi (gece):** Bir mahalle karanlık; fenerli teslimat +%40.
- **Büyük teslimat yarışı:** 3 dakikada en çok teslimat; kendi rekorunu kırarsan ödül.

## 8. Koleksiyon ve hikâye

### 8.1 Albüm (Garaj › Albüm)
Sayfalar: Müşteriler (12), Hayvan Dostları (8), Gizli Patiler (50), Manzaralar (10), Araçlar (24), Rozetler (40).
Her sayfa tamamlanınca büyük ödül. Çocuklar için "tamamlama" en güçlü motivasyondur.

### 8.2 Rozetler (örnekler)
"İlk Adım" (ilk teslimat), "Kırmızıda Duran" (20 temiz teslimat), "Gece Kuşu", "Yağmur Kahramanı", "Pamuk Eller" (10 kırılgan hasarsız),
"Uçan Kurye" (3 sn havada), "Balon Avcısı" (50 balon), "Patron" (şirket kur), "İyi Patron" (hiç grev yaşamadan 10 gün), "Hasan'ı Geçtim".

### 8.3 Hikâye görevleri (10 bölüm, seviyeyle açılır)
1. **İlk Gün:** Usta Rıza seni karşılar, Paws'la tanışırsın.
2. **Düğün Pastası:** Üç katlı pasta, tek hasar hakkı, şehrin öbür ucu.
3. **Kayıp Kedi Pamuk:** Ayşe Teyze'nin kedisi; ilk Paws görevi.
4. **Gece Yarısı İlacı:** Dr. Selin'den hasta nineye ilaç; yağmur, gece.
5. **Büyük Maç:** Stadyuma 30 pizza, minivanla, maç başlamadan.
6. **Ada Feneri:** Kaptan Deniz'in feneri için ampul; köprü kapalı, tekneyle geçiş (ilk deniz aracı).
7. **Robotun Parçaları:** Profesör Aydın'a şehrin dört ucundan parça topla.
8. **Hasan'la Final:** Şehir turu yarışı.
9. **Uzaylı Paketi:** UFO'nun kayıp kargosu.
10. **Kendi Şirketin:** Açılış kurdelesi; bütün karakterler törene gelir.

Her bölüm kısa bir canlandırmayla başlar, biter; ödülü kalıcı bir şeydir (araç, yoldaş, kozmetik).

## 9. Ses ve his (şu an en büyük eksik)

- **Müzik:** Kodla üretilen neşeli döngü; gündüz, gece, yağmur ve yarış için dört tema. Ayarlardan kapatılır.
- **Motor sesi:** Hıza göre incelip kalınlaşan; her araç sınıfına ayrı ton. Elektrikliler vınlar.
- **Ortam:** Kuş cıvıltısı (gündüz), cırcır böceği (gece), dalga (liman), uzaktan korna.
- **Seslendirme:** Tarayıcının Türkçe okuma özelliğiyle bildirimler sesli okunabilir (Çırak kademesinde varsayılan açık).
- **Dokunuş:** Çarpmada ekran titremesi, büyük atlayışta kısa ağır çekim, teslimatta para sesi kademeli yükselir.

## 10. Güvenlik ve ebeveyn

- Gerçek para yok. İleride eklenecekse: ebeveyn onayı, aylık harcama sınırı, rastgele kutu satışı asla.
- 45 dakikada bir "Biraz mola verelim mi? Paws da yoruldu" hatırlatması (kapatılamaz, ama zorlamaz).
- Çok oyunculuda serbest yazı yok; yalnızca hazır ifadeler ve selam çarkı.
- Ebeveyn köşesi (ileride): süre sınırı, ses, zorluk kilidi.

## 11. Kurulum sırası

Her paket tek başına yayınlanabilir ve bir öncekini bozmaz.

**Paket 0.9 — "Canlı Şehir"** (en çok fark yaratan)
1. Zorluk kademeleri (bölüm 1)
2. Paws: başlangıç köpeği, koklama, büyüme (bölüm 2)
3. Sokak kedileri, köpekleri, güvercinler; sevme (3.1)
4. Korna (H) ve yayaların tepkisi (bölüm 5)
5. Hava paketi, hediye balonları, 50 gizli pati (4.1–4.3)
6. Müşteri tepkisi ve bahşiş (4.8)
7. Müzik, motor sesi, ortam sesi (bölüm 9)
8. Mola hatırlatması (bölüm 10)

**Paket 1.0 — "Sürprizler"**
Yağmur ve gökkuşağı hazinesi, altın kargo, şans çarkı, dondurma arabası, itfaiye/ambulansa yol verme, UFO olayı, Hızlı Hasan, şehir olayları.

**Paket 1.1 — "Albüm ve Hikâye"**
Mahalle sakinleri ve dostluk kalpleri, albüm, rozetler, kayıp hayvan görevleri, hikâyenin ilk 5 bölümü, fotoğraf modu.

**Paket 1.2 — "Gösteri"**
Tek teker, drift, gösteri puanı, selam çarkı, hikâyenin son 5 bölümü, özel günler, kar.

## 12. Teknik notlar (kurulumu yapacak için)

- Hayvan modelleri: `nrknithin/html-anime` deposundaki kütüphanede CC0 kedi, köpek, güvercin, yunus, UFO modelleri var (`models/library/cat`, `dog`, `pigeon`, `dolphin`, `ufo`); `sehir.glb` paketleme hattına (`pack.mjs`) eklenebilir. Animasyonları yoksa gövde zıplaması ve kuyruk sallama kodla yapılır.
- Hayvanlar ve balonlar yaya sistemi gibi "oyuncunun çevresinde yeniden doğan" havuzla çalışmalı (sabit sayı, uzaklaşan yeniden yerleşir).
- Gizli patiler sabit tohumla (seed) üretilmeli ki her oyuncuda aynı yerde olsun; bulunanlar `S.paws` dizisinde tutulur.
- Olay zamanlayıcıları tek bir `events` yöneticisinde toplanmalı; aynı anda en çok bir büyük olay.
- Kayıt alanları: `S.mode, S.paws[], S.pawsLv, S.pawsName, S.friends{}, S.album{}, S.badges[], S.story, S.wheelDay, S.petted{day,n}`.
- Zayıf ekran kartı (Intel UHD) hedeftir: yeni canlıların toplamı 60 çizim çağrısını geçmemeli; güvercin sürüsü tek instanced mesh olmalı.

## 13. Evim ve dükkânım (2.1)

- **Yer:** Başlangıç noktasının hemen doğusundaki mahalle arsası (blok 4,12). Arsada pembe halka ev kapısı, turuncu halka dükkân yeri; haritada da aynı renklerle görünür.
- **Ev:** Arsa → Küçük ev (2.000 coin) → İki katlı ev (15.000) → Villa (60.000). Her seviye odayı büyütür ve eşya yerini artırır (15 / 30 / 50). Dış boya ücretsiz.
- **İç mekân:** Kapıda E ile girilir. Oda yukarıdan "bebek evi" gibi görünür; ok tuşları ya da dokunmatik ok tuşlarıyla yürünür, 🔄 Açı ile oda döndürülür.
- **Eşyalar (19 çeşit):** yatak, kanepe, koltuk, masa, sandalye, sehpa, lambader, saksı, halı, TV, kitaplık, köpek yatağı, kedi ağacı, akvaryum (balıklar yüzer), oyuncak kutusu, buzdolabı, mutfak tezgâhı, piyano, ödül dolabı (rozet sayısı kadar kupa). Para yerleştirince alınır; satınca yarısı geri gelir. Eşyaya dokununca: çevir, renk değiştir, taşı, sat.
- **Hayvanlar evde:** Paws ve sahip olunan petler odada dolaşır; köpek yatağına ve kedi ağacına kendileri gider.
- **Dükkân:** Kargo kulübesi (5.000, saatte 125) → Kargo dükkânı (25.000, saatte 625) → Kargo deposu (90.000, saatte 2.250). Dükkân seviyesi ev seviyesini geçemez. Kasa gerçek saatle dolar, en çok 6 saatlik birikir; dolunca üstünde "Kasa doldu" yazar.
- **Kayıt kodu:** Ayarlar › Kayıt kodu. İlerleme sıkıştırılıp kod olarak verilir; başka cihazda yapıştırılınca geri yüklenir.
- **Sonra:** evde mini oyunlar (piyano çalma, Paws'la top), misafir sakinler, bahçe düzenleme, mağaza sürümünde bulut kaydı.

## 14. Şube imparatorluğu (2.2) — oyunun ana ilerlemesi

Ev süs olarak kalır; asıl döngü şu: **teslimatla coin topla → daha büyük araç al → şube al → bölgeyi tamamla → terminal kur.**

- **Sıradaki hedef:** Sol üstte hep bir hedef görünür (sıradaki araç ya da şube) ve ne kadar biriktirildiği çubukla gösterilir. Dokununca ilgili Garaj sekmesi açılır.
- **Şubeler (Garaj › Şubeler):** Şirket artık ilk şube alınınca kurulur (ayrı kuruluş ücreti yok).
  | Bölge | Şube | Fiyat | Açılır | Kasa/saat (Sv.1) | Bölgeyi tamamlama ödülü |
  |---|---|---|---|---|---|
  | 🌳 Batı Yakası | 6 | 15.000 | Seviye 5 | 375 | 20.000 + 5 💎 |
  | 🏙️ Şehir Merkezi | 5 | 45.000 | Seviye 10 | 1.125 | 60.000 + 10 💎 |
  | 🏭 Doğu Yakası | 5 | 90.000 | Seviye 14 | 2.250 | 120.000 + 15 💎 |
  | 🏝️ Ada | 1 | 160.000 | Seviye 16 | 4.000 | 150.000 + 20 💎 |
  Şube geliştirme: Sv.2 (fiyatın %60'ı, kasa ×1,6), Sv.3 (fiyatın %120'si, kasa ×2,4). Bölgenin tamamı alınınca o bölgenin kasaları +%30.
- **Kendi kendine kazanç, ama sınırlı:** Her kasa gerçek saatle dolar, **en çok 4 saatlik** biriktirir ve durur. "Hepsini topla" bütün şubeleri, terminalleri ve dükkânı birden toplar. Kasalar dolunca sol üstte yeşil "Kasalarda … · topla" düğmesi çıkar; oyuna girince de kasalarda ne biriktiği söylenir.
- **Büyük hedef — tır mı uçak mı:** 10 şubeye ulaşınca terminaller açılır. 🚛 Tır Terminali (Sanayi, 350.000, saatte 8.750, tır ve kamyon teslimatı +%30) ve ✈️ Hava Kargo Terminali (Havaalanı, 450.000, saatte 11.250, uçak ve helikopter teslimatı +%30). Oyuncu birini ya da ikisini kurar.
- **Rozetler:** İlk Şube, Bölge Sahibi, Lojistik İmparatoru (bütün şubeler), Terminal Sahibi.
- Elemanlar (Şirket sekmesi) aynen sürer; her şube 3 eleman yeri ekler.

## 15. Ekonomi kuralları (2.3)

Ölçüm (Kurye kademesi, ortalama teslimat, dakikada kazanç): yaya ~60, scooter ~150, bisiklet ~200, motor ~450-600, araba ~650, ticari ~1.000, kamyon/tır ~1.400 coin.
Hedef süreler (aktif oyun): ilk scooter 2 dk, motor ~1 saat, ilk şube ~1,5 saat, Batı Yakası ~5-6 saat, Şehir Merkezi ~10-12 saat, ilk terminal ~15-20 saat.

- **Kasalar:** Her şube/terminal fiyatının kırkta birini saatte kazandırır. Kasa 4 saatte dolar; günde 2-3 kez toplayan oyuncu yatırımını ~4-5 günde çıkarır. Pasif gelir hiçbir zaman oynayarak kazanılanın önüne geçmez.
- **Bahşiş (hız):** sürenin %50'sinde teslim → +%15, %70'inde → +%10, %85'inde → +%5. (Eski "erken teslim +%20" ve "bahşiş +%10" kaldırıldı.)
- **Telafi:** Kargo yolda hasar gördüyse ama sürenin %70'inden önce teslim edildiyse müşteri hasar kesintisinin yarısını affeder.
- **İleride ücretli hızlanma kuralı:** Gerçek parayla yalnızca jeton satılır. Jeton doğrudan coine çevrilmez; şube, terminal ve araçlar coinle alınır. Jeton yalnızca hızlandırır (2× coin, 2× XP, erken seviye/araç açma). Böylece parayla terminal tek seferde alınamaz, yine çalışmak gerekir.

## 16. Şehir hayatı (2.3)

- **Sokak adları:** Kuzey-güney yolları çiçek (Lale Sokak, Papatya Caddesi…), doğu-batı yolları ağaç adı taşır (Çınar Sokak, Kavak Caddesi…); ortada Atatürk Bulvarı ve Cumhuriyet Caddesi, kıyıda Sahil Yolları. Her 4. yol caddedir. Kavşaklarda mavi sokak tabelaları var.
- **Mahalleler:** Şehir 5×5 bloklu mahallelere ayrılır (Çamlıca, Yeşiltepe, Bahçelievler…). Sağ üstte "📍 Sokak · Mahalle" görünür.
- **Adres:** Her teslimat "Sokak No · Mahalle" adresine gider; kargo listesinde ve görev kartında yazar.
- **Tabelalar:** Merkezdeki binaların zemin katlarında kafe, restoran, banka, eczane, market, fırın, kuaför, kitapçı, oyuncakçı, dondurmacı, pizzacı, pastane… tabelaları.
- **Yeni yapılar:** 🏥 Şehir Hastanesi (ambulanslar, helikopter pisti), 🚌 Şehir Otogarı (5 peron, otobüsler), 🏦 Kumbara Bankası (ATM'ler), 🍽️ Lezzet Sokağı (10 dükkân, şemsiyeli masalar).
- **Büyük harita:** Mini haritaya dokun ya da M. Yakınlaştırınca sokak adları, uzaklaşınca mahalle adları; şubeler, yakıt, iskeleler, ev ve kargo hedefleri işaretli.

## 17. Çevrimiçi (ileride, şimdilik yok)

Ortak kargo havuzu (bir yerde 10 kargo, gelen alır, biten başka yere gider) gerçek sunucu ister: oyuncu hesabı, anlık eşleşme, hile koruması, sunucu ücreti ve çocuk güvenliği (sohbetsiz, kişisel veri yok). Mağaza sürümü oturduktan sonra ayrıca planlanacak.

## 18. Büyük Dünya (TASLAK — onay bekliyor)

Taslak harita: `docs/buyuk-dunya-taslak.png` (ölçekli). Yön kuralı: haritada yukarı (z eksi) kuzeydir.

### 18.1 Hedef
- Anakarayı çevreleyen bir **ada halkası**; adadan adaya köprülerle arabayla bütün haritanın çevresi dolaşılabilir ("Çevre Yolu").
- **2 havalimanı**, ikisi de bugünkünden büyük; daha çok uçak.
- Dünya, ileride **aynı anda 1.000 oyuncuyu** kaldıracak ölçüde.

### 18.2 Yerleşim (dünya merkezi 0,0; ölçüler metre)
| # | Yer | Merkez (x,z) | Boyut | Tema | İçerik |
|---|---|---|---|---|---|
| 0 | Anakara | 0,0 | 2016×2016 | şimdiki şehir | değişmez |
| 1 | Çamlı Ada (K) | 0,−1750 | 700×420 | orman, kamp, göl | 3 şube, kamp alanı, bungalovlar |
| 2 | Balıkçı Adası (KD) | 1650,−1650 | 480×480 | balıkçı köyü | 3 şube, balık hali, tersane |
| 3 | Fener Adası (D) | 1348,40 | 320×340 | şimdiki ada | 1 şube (var) + 1 yeni |
| 4 | Güney Havalimanı (GD) | 1950,1500 | 1000×700 | 2. havalimanı | 2 pist (800 m), terminal, kargo, 1 şube |
| 5 | Liman Adası (G) | 0,1750 | 700×420 | konteyner limanı | 3 şube, vinçler, gemi rıhtımı |
| 6 | Çiftlik Adası (GB) | −1650,1650 | 480×480 | çiftlikler | 3 şube, ahır, sera, pazar |
| 7 | Batı Havalimanı (B) | −1508,0 | 1000×900 | bugünkü, büyütülür (560×600 → 1000×900) | 2 pist (800 m), büyük terminal, kargo, hangarlar |
| 8 | Kar Adası (KB) | −1650,−1650 | 480×480 | hep karlı | 3 şube, kayak pisti, kardan adamlar |

Toplam kara: ~4,5 km² → ~7,4 km². Dünya sınırı: ~4,9 × 4,3 km (bugün ~2,9 × 2 km). Şube sayısı: 17 → ~37. Teslimat noktaları ~2 katına çıkar.

### 18.3 Köprüler
- **Anakara köprüleri (3 + 1):** Doğu (var, Fener Adası), Kuzey (Atatürk Bulvarı uzar → Çamlı Ada), Güney (Atatürk Bulvarı → Liman Adası), Batı (havalimanı zaten karaya bitişik).
- **Çevre Yolu (8 köprü):** Çamlı ↔ Balıkçı ↔ Fener ↔ Güney Havalimanı ↔ Liman ↔ Çiftlik ↔ Batı Havalimanı ↔ Kar ↔ Çamlı. Tam tur ~13 km.
- 700 m'den uzun köprülerin ortasında **mola adacığı**: yakıt, iskele, seyir noktası. Köprüler 4 şeritli; tekneler altından geçer (orta açıklık yüksek).
- Geçiş ücreti yalnızca anakara köprülerinde kalır; Çevre Yolu ücretsizdir.

### 18.4 Havalimanları ve uçaklar
- İki havalimanı haritanın karşı köşelerinde; aralarındaki uçuş ~3,7 km (uçakla ~1 dakika).
- Her birinde: 2 pist, apron, yolcu terminali, kargo terminali, kule, hangarlar, yakıt, 8–10 park hâlinde uçak.
- **Canlı hava trafiği:** 4–6 yapay zekâ uçağı iki havalimanı arasında kalkar, uçar, iner; pistte taksi yapar.
- **Yeni oyuncu uçakları (2):** çift motorlu kargo uçağı (orta), kargo jeti (en büyük). Böylece hava filosu: drone, büyük drone, helikopter, küçük uçak, kargo uçağı, çift motorlu, jet.
- **Hava kargo hattı:** havalimanından havalimanına büyük, yüksek ücretli işler. Hava Kargo Terminali iki havalimanında da geçerli olur.
- Adalara helikopter pisti (her adada 1) → helikopter işleri anlam kazanır.

### 18.5 1.000 oyuncu: önerilen çözüm
- Tek haritaya 1.000 kişi sığdırmak için alanı ~10 kat büyütmek gerekir: yollar boş ve sıkıcı olur, telefon kaldırmaz, hiçbir cihaz 1.000 karakteri aynı anda çizemez.
- **Öneri — kanallı dünya:** Her dünya kopyası (kanal) 100–125 oyuncu alır; 8–10 kanal = 1.000 oyuncu. Oyuncu arkadaşının kanalına geçebilir. Çoğu çevrimiçi çocuk oyunu böyle çalışır.
- Bu taslaktaki dünya 100–125 kişiye göre boyutlandı: ~37 şube → şube başına ~3 oyuncu, ortak kargo havuzu fikrine uygun yoğunluk.
- Her cihaz yalnızca yakındaki ~30–40 oyuncuyu çizer (sunucu yakınlığa göre süzer).
- Çevrimiçi altyapı (sunucu, hesap, hile koruması, çocuk güvenliği) ayrı bir aşamadır (bkz. 17). Bu bölüm yalnızca dünyayı ona hazır hâle getirir.

### 18.6 Ekonomi ve ilerlemeye etkisi
- Her ada yeni bir **bölge** olur (Şube İmparatorluğu): Fener, Çamlı, Balıkçı, Liman, Çiftlik, Kar, iki havalimanı. Fiyatlar Ada bölgesinden (160.000) yukarı doğru kademeli artar; bölge ödülleri ve +%30 kasa bonusu aynı kural.
- Uzun yol işleri: tır için adalar arası (Çevre Yolu), tekne için ada iskeleleri, uçak için havalimanı hattı. Üç büyük araç sınıfının da kendine ait rotası olur.
- Mevcut kayıtlar bozulmaz: şube adları ve anakara aynen kalır.

### 18.7 Teknik plan (uygulama sırası)
1. **Dünya tablosu:** Ada ve köprüler koddaki sabitlerden (IX0, AX0…) çıkarılıp tek bir `ISLANDS` / `BRIDGES` tablosuna alınır. `walkable`, `groundY`, `zoneAt`, `isWater`, `canGo`, mini harita, büyük harita, kıyı noktaları, sınırlar bu tablodan çalışır. Önce yalnızca bugünkü ada ve havalimanı tabloya taşınır, hiçbir şey değişmediği testle doğrulanır.
2. **Halka:** 6 yeni ada (basit 3×3 – 4×5 blok ızgarası, mevcut blok kurucularıyla), 3 anakara + 8 çevre köprüsü, mola adacıkları. Trafik ve yayalar adalarda da dolaşır.
3. **Havalimanları:** Batı büyütülür, Güney kurulur; yapay zekâ uçakları; 2 yeni uçak.
4. **İçerik:** şubeler, yakıt, iskeleler, helikopter pistleri, teslimat noktaları, sokak/mahalle adları, ada bölgeleri, uzun yol işleri, ada temaları (kar, çiftlik, liman).
5. **Performans:** Her ada ayrı parça; uzaktayken gizlenir, çok uzaktayken düz siluet olarak görünür. Hedef: orta sınıf telefonda 30 kare/sn. Dosya büyüyeceği için dünya verisi ayrı bir .js dosyasına ayrılır.
6. **Test ve yayın:** her adım ayrı sürüm (3.0 dünya tablosu + halka, 3.1 havalimanları, 3.2 içerik).

### 18.8 Küçük düzeltme (bu işle birlikte)
- İskele adlarında yön ters: "Güney İskelesi" haritanın kuzeyinde, "Kuzey İskelesi" güneyinde. Adlar yer değiştirecek.

### 18.9 Karar bekleyenler
1. 1.000 oyuncu için kanallı dünya (önerilen) mi, tek dev harita mı?
2. Ada temaları ve adları uygun mu? (Kar, Çiftlik, Liman, Balıkçı, Çamlı)
3. Fener Adası aynı boyda mı kalsın, o da büyütülsün mü?
