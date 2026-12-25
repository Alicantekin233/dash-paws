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

### 15.1 Hızlı başlangıç (6.2)
- Sanal oyuncu ölçümü (hiç durmadan en iyi işi seçer; gerçek oyuncu daha yavaştır): ilk motor 49 → 18 dk, ilk şube 72 → 30 dk, Batı Yakası 2,1 sa → 51 dk, Şehir Merkezi 3,9 → 1,7 sa, tır ve hiper araba ~13 → ~12 sa.
- Ucuz ve orta araçlar, ilk üç bölgenin şubeleri ucuzladı; tır, helikopter, uçaklar, jet ve ada şubeleri aynı.
- Seviye eğrisi 15. seviyeye kadar kısaldı (`lvNeed`); eski kayıtların seviyesi düşmez. `caylak`: 6. seviyeye kadar +%40 kazanç, 12'de biter.
- Sandık: ilk 30 teslimatta 3'te bir, sonra 5'te bir.
- Bedava tur (`TDM`): 2. teslimattan sonra ve ardından 5-8 dakikada bir, sahip olunmayan pahalı bir araç 2 dakika denenir. Tur sırasında kargo alınmaz; oyun kapanırsa eski araca dönülür.

## 16. Şehir hayatı (2.3)

- **Sokak adları:** Kuzey-güney yolları çiçek (Lale Sokak, Papatya Caddesi…), doğu-batı yolları ağaç adı taşır (Çınar Sokak, Kavak Caddesi…); ortada Atatürk Bulvarı ve Cumhuriyet Caddesi, kıyıda Sahil Yolları. Her 4. yol caddedir. Kavşaklarda mavi sokak tabelaları var.
- **Mahalleler:** Şehir 5×5 bloklu mahallelere ayrılır (Çamlıca, Yeşiltepe, Bahçelievler…). Sağ üstte "📍 Sokak · Mahalle" görünür.
- **Adres:** Her teslimat "Sokak No · Mahalle" adresine gider; kargo listesinde ve görev kartında yazar.
- **Tabelalar:** Merkezdeki binaların zemin katlarında kafe, restoran, banka, eczane, market, fırın, kuaför, kitapçı, oyuncakçı, dondurmacı, pizzacı, pastane… tabelaları.
- **Yeni yapılar:** 🏥 Şehir Hastanesi (ambulanslar, helikopter pisti), 🚌 Şehir Otogarı (5 peron, otobüsler), 🏦 Kumbara Bankası (ATM'ler), 🍽️ Lezzet Sokağı (10 dükkân, şemsiyeli masalar).
- **Büyük harita:** Mini haritaya dokun ya da M. Yakınlaştırınca sokak adları, uzaklaşınca mahalle adları; şubeler, yakıt, iskeleler, ev ve kargo hedefleri işaretli.

## 17. Çevrimiçi (ileride, şimdilik yok)

Ortak kargo havuzu (bir yerde 10 kargo, gelen alır, biten başka yere gider) gerçek sunucu ister: oyuncu hesabı, anlık eşleşme, hile koruması, sunucu ücreti ve çocuk güvenliği (sohbetsiz, kişisel veri yok). Mağaza sürümü oturduktan sonra ayrıca planlanacak.

## 18. Büyük Dünya (3.0 — yapıldı)

Taslak harita: `docs/buyuk-dunya-taslak.png`. Yön: haritada yukarı (z eksi) kuzeydir.

### 18.1 Kararlar
- **Tek büyük harita** (kanal yok). 1.000 oyuncu çevrimiçi aşamasında: sunucu oyuncuları yakınlığa göre süzer, her cihaz yalnızca yakındaki ~40 oyuncuyu çizer.
- Ada halkası ve boyutlar taslaktaki gibi; her adanın içi farklı temada.
- Adalara teslimat var. **Tekne kestirmedir:** ücret yol mesafesine göre ödenir, süre ise aracın kendi yoluna göre hesaplanır; tekne denizden düz gittiği için aynı işi çok daha kısa sürede bitirir.

### 18.2 Yerleşim (dünya merkezi 0,0; metre)
| Yer | Bölge (x / z) | Tema ve içerik | Şubeler |
|---|---|---|---|
| Anakara | −1008…1008 | şehir | 16 |
| Fener Adası (D) | 1188…1508 / −130…210 | deniz feneri, evler | Ada Şubesi |
| Çamlı Ada (K) | −392…392 / −1992…−1528 | orman (çam), Ayna Göl, kamp alanı, bungalovlar, yangın kulesi, macera parkı | Çamlı Ada, Kamp |
| Liman Adası (G) | −392…392 / 1528…1992 | konteyner sahası, 5 vinç, rıhtımda dev gemi, depolar, liman başkanlığı | Liman Adası, Konteyner, Rıhtım |
| Kar Adası (KB) | −1912…−1448 / −1912…−1448 | hep kar yağar, kayak dağı ve teleferik, buz pisti, dağ evleri, iglo, kardan adamlar | Kar Adası, Kayak |
| Balıkçı Adası (KD) | 1448…1912 / −1912…−1448 | beyaz evler, balık hali, yel değirmenleri, kıyı lokantaları, balıkçı tekneleri | Balıkçı, Tersane |
| Çiftlik Adası (GB) | −1912…−1448 / 1448…1912 | tarlalar (buğday, ayçiçeği…), kırmızı ahırlar, silolar, seralar, koyun ve inekler, rüzgâr türbinleri, köy pazarı | Çiftlik, Değirmen |
| Batı Havalimanı (B) | −2016…−1008 / −456…456 | 2 pist (800 m), terminal, kargo terminali, kule, hangarlar | Batı Havalimanı |
| Güney Havalimanı (GD) | 1392…2392 / 1150…1850 | 2 pist, terminal, kargo terminali, kule, hangarlar | Güney Havalimanı |
| 8 mola adacığı | çevre köprülerinin ortası | yakıt, kafe, iskele | — |

Izgaralı adalar şehrin yol ağının devamındadır (aynı blok/yol ölçüsü); köprüler doğrudan bir sokağın ucuna bağlanır. Her adanın kendi sokak adları ve kavşak tabelaları vardır.

### 18.3 Köprüler
- Anakara: Doğu (eski, düz), Kuzey ve Güney Köprüsü (Atatürk Bulvarı'nın devamı). Üçünde de geçiş 20 coin (gidiş-dönüş bir kez).
- Çevre Yolu: 8 köprü, ücretsiz, her birinin ortasında mola adacığı. Köprülerin ortası 9 m yüksek, tekneler altından geçer; uçlarda rampa.
- Uzun açıklıklarda eğik askılı kule ve kablolar, her 48 m'de lamba.

### 18.4 Hava
- Oyuncu uçakları: küçük kargo uçağı, kargo uçağı, **çift motorlu kargo uçağı (yeni, 380.000, Sv.17)**, **kargo jeti (yeni, 900.000, Sv.20)**. İki havalimanının ikisinden de binilir.
- Hava trafiği: 6 yolcu/kargo uçağı iki havalimanı arasında kalkar, uçar, iner, döner, bekler.
- Park hâlinde 14 uçak ve helikopterler.

### 18.5 Tekneler
- Hızlar artırıldı: kayık 43 km/sa, sürat teknesi 144 km/sa, kargo teknesi 90 km/sa.
- 20 iskele: anakarada 4, her adada 1, havalimanlarında 1'er, her mola adacığında 1.

### 18.6 Ekonomi
| Bölge | Şube fiyatı | Açılır | Kasa/saat |
|---|---|---|---|
| Çamlı Ada | 120.000 | Sv.15 | 3.000 |
| Liman Adası | 120.000 | Sv.15 | 3.000 |
| Fener Adası | 160.000 | Sv.16 | 4.000 |
| Kar / Balıkçı / Çiftlik | 200.000 | Sv.17 | 5.000 |
| Havalimanları | 250.000 | Sv.18 | 6.250 |
Toplam şube: 30. Ada teslimatları yol mesafesine göre ödenir (+%15 ada payı).

### 18.7 Teknik
- `LANDS` / `BRIDGES` tablosu: zemin yüksekliği, yürünebilirlik, bölge, su, harita ve sınırlar buradan çalışır.
- Yol ağı mesafesi: köprü uçları düğüm, Floyd–Warshall ile önceden hesaplanır (`routeD`).
- Her ada ve köprü ayrı parça: uzaktayken hiç çizilmez. Ölçüm (yazılım GPU'su): şehir merkezinde çizim çağrısı 774 → 839, üçgen 3,14 M → 3,16 M.
- Adalarda trafik ve yayalar oyuncunun bulunduğu adanın yollarında dolaşır (ada başına sınırlı sayıda).

### 18.8 Sonra
- Çevrimiçi ortak kargo havuzu (bkz. 17).
- Ada temalı özel görevler (kayak dağına kargo, gemiye konteyner, çiftlikten pazara sebze).
- Köprülerde trafik.

## 19. Sürücüler ve bisiklet (3.1 — yapıldı)

- **Bisiklet**: sele, sele borusu, aynakol, dönen pedallar, jant telleri, gidon ve elcikler. Sürücü iki kemikli IK ile oturur: kalça selede, ayaklar pedalda, eller gidonda. Sele yüksekliği sürücünün bacak boyuna göre ayarlanır. Pedal ve tekerlek hıza göre döner. Trafikteki bisikletliler kask takar. Bacak hesabı yalnızca kameraya 70 m'den yakın bisikletlerde yapılır.
- **Motosiklet**: sürücü kalçası ölçülerek oturtulur (kadın modelinin havada kalması düzeltildi), eller gidona konur, kask başa takılır.
- **Şoförler**: her arabada, kamyonda, otobüste ve helikopterde camın ardında şoför oturur, otobüste rastgele yolcular da var. Hepsi 5 instanced çizimle çizilir (koltuk, gömlek, ten, saç, direksiyon), 150 m'den uzakta çizilmez.
- **Camlar**: trafikteki gerçek araba modellerinde cam üçgenleri dokunun renginden bulunur ve yarı saydam ayrı bir parçaya alınır; gövde iç yüzü görünür. El yapımı arabalarda, tır kabininde ve otobüste kabin içi boşaltıldı (tavan + direkler).
- Oyuncunun arabası, minibüsü, tırı ve helikopteri de şoförlü görünür; araç içi kamerada (C) şoför gizlenir, iç kokpit yalnızca bu kamerada görünür.
- Otobüs kapıları kaldırım tarafına (sağ) alındı.

## 20. Giriş, profil ve kayıt (3.2 — yapıldı)

**İlke:** Çocuk hiçbir şey yazmadan 10 saniyede oyuna girer. Oyun çocuktan kişisel veri istemez (ad, e-posta, doğum tarihi, konum, fotoğraf yok). Hesap gerekiyorsa bu **velinin** hesabıdır.

### Akış
1. **Açılış (2 sn):** logo + kurye köpeği animasyonu, yükleme çubuğu. Uzun metin ve tuş listesi buradan kalkar (tuşlar Ayarlar > Nasıl oynanır'a taşınır).
2. **Profil seçimi:** cihazdaki profiller avatar kartları olarak (en fazla 4, kardeşler için). Altta "＋ Yeni kurye". Tek profil varsa doğrudan "Devam et".
3. **Yeni kurye (3 adım, yazı yok):**
   - Karakter ve renk seç (mevcut görünüm seçici).
   - Takma ad: hazır listeden üretilir, "🎲 Başka" ile değişir (ör. *Hızlı Panda 42*, *Neşeli Martı 7*). 5.6'dan beri oyuncu adını kendi yazar (en çok 14 karakter); kötü söz ve telefon numarası süzülür.
   - Yaş grubu: "6-8 / 9-11 / 12-14" (doğum tarihi değil). Yalnızca zorluk ve ipucu sıklığını ayarlar.
4. **Oyun modu** (mevcut kurye/serbest seçimi) → **Günlük ödül** (mevcut seri) → şehir.

### İlerlemeyi koruma (isteğe bağlı)
- **Cihazda otomatik kayıt** (bugünkü gibi). Profil başına ayrı kayıt.
- **Kayıt kodu** (mevcut DP1 kodu): sunucusuz, cihaz değiştirmek için. Profil kartında "📋 Kodu al / kodla gir".
- **Sunucu ve hesap yok (karar):** hiçbir veri sunucuda tutulmaz. Cihaz değiştirmek için yalnızca kayıt kodu kullanılır.

### Ebeveyn kapısı
Satın alma, mağaza, dış bağlantılar, hesap/kayıt ayarları, "kaydı sil" bu kapının arkasında: "Bir yetişkin çözsün: 7 × 8 = ?" (rastgele, 3 deneme) veya 3 saniye basılı tut. Bugünkü açılış ekranındaki "Kaydı sıfırla" düğmesi buraya taşınır.

### Veli paneli
Oyun süresi (bugün / bu hafta), günlük süre sınırı (isteğe bağlı, süre dolunca "Kuryemiz dinleniyor" ekranı), mağazayı kapat/aç, profili ve hesabı sil, gizlilik açıklaması (sade Türkçe).

### Çevrimiçi (sonra)
Diğer oyuncular yalnızca takma adla görünür; sohbet yok, yalnızca hazır selam çarkı (T) kullanılır.

### Kararlar
- Veri tutulmaz, hesap ve sunucu yok. Her şey cihazda; taşıma kayıt koduyla.
- Çevrimiçi özellikler (ileride) gelirse bu karar yeniden ele alınır.

### 3.2'de yapılanlar
- Açılış ekranı: profil kartları (avatar, ad, seviye, coin), "▶ Oyna", "❓ Nasıl oynanır" (eski tuş listesi), "👪 Veli". "Kaydı sıfırla" kaldırıldı (veli panelinde "Bu profili sil").
- Profiller: `dashpaws_prof` dizini; profil 1'in kaydı eski `dashpaws_v2` anahtarında (eski oyuncuların kaydı korunur ve onlara rastgele bir takma ad verilir), diğerleri `dashpaws_v2_p<id>`. Profil değiştirmek sayfayı yeniler.
- Yeni kurye sihirbazı: vücut, ten, saç rengi → hazır listeden takma ad (🎲) → yaş grubu. İlk profilde oyun hemen başlar.
- Yaş grubu zorluk modunu seçer: 6-8 Çırak, 9-11 Kurye, 12-14 Usta (eski mod penceresi yeni kuryelerde çıkmaz). Veli panelinden değiştirilebilir.
- Ebeveyn kapısı: rastgele çarpma sorusu, 3 hak. Veli paneli: bugünkü/haftalık süre, günlük sınır (yok/30/45/60/90/120 dk), yaş grubu, ad değiştirme, kayıt kodu, profil silme. Ayarlar'da "Veli paneli" ve "Kurye değiştir" satırları.
- Süre dolunca oyun durur, "Kuryemiz dinleniyor" ekranı çıkar; veli kapıdan geçip 15 dk ekleyebilir.

## 21. Merak uyandıran açılış ve tanıtım modu (3.3)
- Açılış ekranı oyunu göstermez: gece şehri silueti (iki katman yavaşça kayar, pencereler yanıp söner), yıldızlar ve ay, yoldan geçen kuryeli motor ve köpek, havaya uçan soru işaretli kutular. Başlığın altında ipuçları döner ("Bir adada hiç durmadan kar yağıyor ❄️" gibi). Oyna'ya basınca perde büyüyüp kaybolur ve şehir ortaya çıkar. Hareket azaltma ayarı açık cihazlarda animasyonlar durur.
- Tanıtım modu: adres sonuna `?hepsi` eklenince seviye 25, tüm araçlar, 10 milyon coin ve 500 jeton. `dashpaws_demo` anahtarında ayrı saklanır; çocuk profilleri etkilenmez.

## 22. Gerçekçi sürüş, inşaatlar, çatı teslimi, uyarılar (3.4)
- **Scooter:** yeni model (kaymaz bant, katlanma mafsalı, fren kolları, far). Sürücü ayakta: bir ayak önde bir ayak arkada, dizler hafif kırık, eller gidonda (IK).
- **Motosiklet:** yeni model (depo, motor bloğu ve kanatçıklar, çatal, amortisör, egzoz, aynalar, plaka, çoğunda kurye kutusu). Sürücü oturur, ayaklar basamakta, eller gidonda, hafif öne eğik. Trafikteki ve şirket motosikletleri de aynı; tekerlekler döner.
- **El sallama ve hareketler:** kol omuz hizasına kalkar, el dirsekten saniyede ~2 kez sallanır; pozlar 0,3 sn'de yumuşakça girer ve çıkar. Motor/scooter/bisikletteyken sol elle sallanır, hareket bitince eller gidona döner. Teslimattaki müşteriler de aynı şekilde el sallar. Dans, çak ve sevinme de yeniden yapıldı.
- **Kalabalık:** yaya havuzu 56 → 84; adalarda yaya sınırı iki katına, araç sınırı %50 arttı. Uzaktaki yayaların animasyonu üç karede bir güncellenir (performans).
- **Adalar:** Çamlı Ada'nın boş orman bloklarının üçte ikisi ahşap evli köylere döndü (çit, araba, çalı); Kar Adası'nda blok başına 6 dağ evi.
- **İnşaatlar (4 adet):** Yeni Okul İnşaatı ve Gökkuşağı Rezidans (anakara), Çamlı Otel İnşaatı, Yeni Terminal İnşaatı (Liman). Panel çit ve uyarı levhası, yarım beton iskelet ve filizler, iskele ve file, malzeme yığınları, şantiye konteyneri, kazanı dönen betoniyer, dönen kule vinç (araba gider gelir, kanca iner kalkar, yük sallanır), baretli işçiler.
- **Helikopterle çatı teslimi:** helikopter görevlerinin çoğu hedefe yakın bir binanın çatısındaki çelik ayaklı H pistine gider. Teslimat helikopter piste yavaşça inince olur ("Çatıya kusursuz iniş!"). Binaların çarpışma yükseklikleri artık gerçek; helikopter ve dron düz çatılara inebilir.
- **Uyarılar:** ekranın ortasındaki uyarılar sol sütuna, hedef kartının altına küçük bir akış olarak taşındı. Aynı uyarı tekrar gelince yenisi açılmaz, yanında "×2" yazar; 3 saniyede kaybolur. Büyük kutlama yazısı küçüldü, yukarı alındı ve daha kısa kalıyor. Durum paneli uzayınca Garaj düğmesinin üstüne binmesi düzeltildi.

## 23. Çocuk gözüyle: garaj vitrini, araç tasarımı, gerçekçi sürüş, yakınlaştırma (3.5)

**Araştırmadan çıkanlar (Roblox sürüş oyunları ve çocuk-oyun çalışmaları):** çocukları en çok tutan şeyler (1) koleksiyon ve "sıradaki hedef", (2) kişiselleştirme: avatar ve araç kendini ifade etme aracı, (3) sürekli ilerleme ve rozetler, (4) göstermek/paylaşmak ve arkadaşla oynamak, (5) bakılan sevimli hayvanlar. İlk üçü ve beşincisi oyunda var ya da bu sürümle geldi; dördüncüsünün tam hâli (arkadaşla aynı şehirde oynamak) sunucu gerektirir.

- **Garaj vitrini (🏆 Garajım):** açılış ekranından ve Garaj'dan girilir. Karanlık stüdyoda dönen platformda araç, yanında kurye. Üstte "neye sahibim" sayaçları: araç, şube, rozet, hayvan dostu, teslimat. ◀ ▶ ile 34 aracın hepsi gezilir; sahip olunmayanlar kilitli hedef olarak görünür (gereken seviye, fiyat, kaç coin kaldığı). Sürükleyerek döndürülür, tekerlek/iki parmakla yaklaşılır. 📸 fotoğraf indirir.
- **Araç tasarımı:** 14 boya (biri renk değiştiren "Bukalemun"), 3 cila (parlak, mat, metalik), 5 jant rengi, 6 alt neon, zarla seçilen plaka (hazır kelimeler; serbest yazı yok). Seçenekler parayla değil **seviyeyle** açılır. `S.design[aracId]` içinde saklanır.
- **Kuryem sekmesi:** mevcut kıyafet/saç/şapka seçenekleri vitrinde, kurye yakından görünerek.
- **Gerçekçi sürüş:** direksiyon açısı yumuşak döner; dönüş = hız × tan(açı) / dingil mesafesi. Hızlandıkça direksiyon daralır (yanal ivme sınırı), yani viraja girmeden yavaşlamak gerekir; Çırak modunda sınır %40 daha geniş. Araç ortasından değil arka dingilden döner. Ön tekerlekler kırılır, tekerlekler döner. **Tırın dorsesi mafsallıdır** ve çekiciyi izler (en çok ~70° kırılır; geri giderken çocuk dostu: kendiliğinden düzelir). İki tekerlekliler viraja yatmayı yanal ivmeden hesaplar. Tekne/uçak/helikopter dönüşe yumuşak girer; helikopter ve dron artık havada dururken de dönebilir.
- **Yakınlaştırma:** fare tekerleği, + / − tuşları ve sağ üstteki ＋ － düğmeleri (0,55×–2,6×, kayıtlı).
- **Sonraki fikirler:** arkadaşla oynama (sunucu), yarış/zamana karşı parkurlar, mevsimlik etkinlikler, çıkartma/şerit tasarımları, korna ve egzoz sesi seçimi, hayvan dostlarına kıyafet.

## 24. Yapay zekâ ile üretilen karakter denemesi, kıyılar ve dolgu (3.6)

**Karakter hattı denemesi.** Mini kurye, Tripo ile üretildi (H2.5), 438 bin üçgenden 48 bine indirildi, Mixamo'da iskelet takıldı (parmaksız 25 kemik), `assets/models/kurye2.glb` olarak eklendi (1,2 MB). Oyundaki yürüme, koşma ve bekleme hareketleri `retargetClip` ile bu iskelete aktarılıyor; ek animasyon dosyası gerekmiyor.

- Seçim: Garaj › Kuryem › Karakter › "Mini kurye ✨" (`S.look.body===2`). Tanıtım modunda (`?hepsi`) ilk açılışta bu karakter gelir.
- Şapka, kulaklık ve çanta modelin kendisinde; kod bu karaktere ayrıca şapka, saç, kask ve çanta takmaz.
- Bilinen eksikler: kollar kısa olduğu için bisiklet ve motorda eller gidona tam yetişmiyor; yüz dokusu sarımsı; 48 bin üçgen ana karakter için uygun, kalabalık için fazla.

**Kıyılar.** Eskiden kıyıda görünmez bir duvar vardı.

- Anakara: kıyı boyunca korkuluk (beton bordür, iki sıra boru, direkler). Köprü, iskele ve havalimanı girişlerinde boşluk bırakılır.
- Kumsallı adalar: denize yürünebilir ve sürülebilir. Araç suya düşer, su sıçrar, oyuncu son güvenli noktaya geri konur (`seaSplash`, `SAFE`). Kargo varsa az hasar alır.
- Kumsallara şemsiye, havlu, palmiye, kumdan kale, top, cankurtaran kulesi ve kayık eklendi (Kar Adası hariç).

**Dolgu.** Fener Adası ve köprü molalarındaki boş çimenlere koru, çalı, çiçek tarhı, piknik masası ve kaya eklendi. Yerleşim yol, bina ve teslimat noktalarından uzak durur; kendi rastgele sayı üretecini kullanır, şehrin geri kalanı değişmez.

## 25. Hazır ev modelleri denemesi (3.6 üstüne, yalnızca Bahçelievler)

- `assets/models/evler.glb`: Kenney City Kit Suburban (CC0, kenney.nl), 21 ev tipi, ev başına yaklaşık 1.300 üçgen, tek palet dokusu.
- Renk çeşitliliği dokuyu değiştirmeden yapılır: çatı ve duvar köşe noktalarının palet hücresi kaydırılır (`EVV`, 12 çatı/duvar bileşimi).
- Tek malzeme olduğu için bir parçadaki bütün evler tek geometride birleşir (`buildHouses`): parça başına tek çizim.
- Şimdilik yalnızca Bahçelievler (`NEWH`). Diğer mahalleler eski tek tip evle (`k_ev`) duruyor; karşılaştırma için bilerek bırakıldı.
- Dosya yüklenemezse aynı yerlere düz kutular konur.

## 26. Kurye ekibi (3.7)

- Beş kurye: Mini, Deniz, Aras, Elif, Can. Tripo'nun ücretli planında üretildi (HD v3.5, en fazla 30.000 üçgen), iskelet Tripo'nun kendi aracıyla takıldı (mixamo düzeni, 65 kemik). Tarifler ve model kimlikleri `docs/KARAKTERLER.md` içinde.
- Dosyalar: `assets/models/k_<ad>.glb`, her biri yaklaşık 1 MB. Yalnızca seçilen kurye yüklenir (`loadKur`); yüklenene kadar eski karakter görünür.
- Seçim: Garaj › Kuryem › Karakter (`S.look.body` 2-6). Tanıtım modunda ilk açılışta Deniz gelir.
- Boy, nicemlenmiş geometri kutusundan ölçülür ve `KURH` tablosuna göre ayarlanır; modelin yüzü kol kemiklerine bakılarak +Z'ye çevrilir.
- Ücretsiz planda üretilen ilk deneme modeli (`kurye2.glb`) depodan kaldırıldı; ticari kullanım hakkı belirsizdi.
- Bilinen eksikler: kollar ve bacaklar kısa olduğu için motor ve bisiklette eller gidona tam yetişmiyor; kapalı araçlarda sorun yok. Saç, şapka ve kıyafet bu karakterlerde değiştirilemez (modelin içinde).

## 27. Tripo araç gövdeleri (3.8, devam ediyor)

- Hatchback, sedan, SUV ve minivan gövdeleri Tripo ile üretildi (`assets/models/a_<ad>.glb`, her biri yaklaşık 0,7 MB).
- Trafikteki arabalar aynı gövdelerin hafif sürümünü kullanır (`t_<ad>.glb`, yaklaşık 5.700 üçgen, tek ağ, `tools/arac_trafik_lod.js`); spor araba yalnızca trafikte. Taksi sarıya boyanmış sedandır. Polis arabası (arabaların yüzde 5'i), ambulans, otobüs ve kamyon da Tripo gövdesidir; polis, ambulans ve otobüs kendi renkleriyle üretildi, boyanmaz. Oyuncunun Kamyon aracı aynı gövdeyi tek parça kullanır (`a_kamyon.glb`; tekerleri yapışık çıktığı için dönmez). Park hâlindeki arabalar ve tır henüz eski modellerde.
- Ön yön tespiti (kırmızı stop lambası, tavan konumu) otobüs ve kamyonda güvenilir değil; betikte `flip` ile elle düzeltilir ve her yeni model oyunda yandan bakılarak doğrulanır.
- **Yeşil anahtar:** gövde limon yeşili üretilir (`delight` açık). `paintMat` gölgelendiricisi yeşilin baskın olduğu yerleri `PAINT[cls]` rengine boyar; cam, far ve lastik boyanmaz. Garaj'daki boya seçimi aynen çalışır.
- **Tekerlekler:** Tripo çoğu modelde tekerleri ayrı bağlantılı parça olarak verir. `tools/arac_hazirla.py` (ardından `tools/arac_sikistir.js`) modeli gövde + dört teker düğümüne ayırır, önü +Z'ye çevirir, zemine oturtur, boya ve yükseklik sınırına göre ölçekler. Oyunda tekerler `LW` listesine girer: döner ve ön tekerler kırılır.
- Bazı modellerde bir ya da iki teker gövdeye yapışık çıkar. Betik bunu yere değen köşe kümelerinden bulur, yapışık tekerin yüzlerini keser ve yerine ayrı tekerin kopyasını (gerekirse aynalayarak) koyar. Hiç ayrı tekeri olmayan model kullanılamaz, yeniden üretilir.
- Kayıp: camlar opak olduğu için şoför görünmez; jant rengi seçimi bu gövdelerde etkisiz.

## 28. Kontroller, gösterge, sürüş hissi, yoğunluk (3.9)

**Kontroller**
- Dokunmatikte sol alttaki ◀ ▶ düğmeleri yerine **sanal kol** (`JOY`): sol alt bölgede parmağın değdiği yerde açılır. Yukarı gaz, aşağı fren/geri, sağ-sol direksiyon; analog (yarım itiş yarım gaz). Sağdaki ⚡ ▼ ▲ düğmeleri duruyor. Araştırma: GTA ve PUBG gibi mobil oyunlarda sürüş için sol başparmak joystick + sağ başparmak düğmeleri yaygın; ekranın ortası araca ayrıldığı için kol ortada değil sol altta.
- **Turbo kilidi** (`TB`): Shift'e (ya da ⚡'ye) kısa dokunmak turboyu açar/kapatır; basılı tutmak eskisi gibi çalışır. Turbo bitince ya da 3 sn kullanılmayınca kilit kalkar. Böylece W + Shift + A gibi üç tuşa aynı anda basmak gerekmez (bazı klavyeler üç tuşu birlikte okumuyor).
- **Yüksek hızda dönüş**: `YMIN` sınıf başına en düşük dönüş hızı (rad/sn). Turbo ile 150 km/sa'te araba saniyede 27° yerine 63° döner. Direksiyon bırakılınca daha hızlı ortalanır.

**Gösterge**
- Sol üst yalnızca para, seviye ve deneyim çubuğu (176 px). Hız, turbo ve yakıt `#gauge` panelinde: masaüstünde sol alt, dokunmatikte alt orta (dikey telefonda düğmelerin üstü). Sürerken (3 m/sn üstü) hedef kartı (`#goalW`) gizlenir.

**Sürüş hissi**
- Gaz eğrisi: son hıza yaklaştıkça ivme azalır. Gaz bırakılınca yavaşlama hıza bağlı (2,4 + 0,09·hız m/sn²); turbo bitince hız birden kesilmez, yavaşça düşer.
- Gövde yalpası ve baş-kıç hareketi yay-sönümleyici (`P.lv`, `P.pv`): frenle burun dalar, kalkışta kalkar, virajda dışa yatıp geri sallanır; ağır araçlarda daha yumuşak. Zıplayıp inince burun bir kez çöker; hızda hafif yol titreşimi.
- Trafik kavşakta ileriye bakan hedef noktasını izleyerek yay çizer (eskiden konuma kayarak dönüyordu), virajda yavaşlar, gövdesi yatar (iki tekerliler içe).

**Yoğunluk**
- Trafik 124 → 160 araç, yaya 84 → 120. Grafik ayarı Düşük/Orta'da trafik de %60/%80'e iner (`TRF`, yayalar zaten `PEDF` ile). Görüş dışına çıkan araçlar oyuncuya daha yakın yeniden doğar (170-340 m).
- **Helikopter**: Tripo gövdesi (`a_heli.glb`, gerçek sivil helikopter biçimi, 9,6 m). `tools/heli_hazirla.py` önünü mavi camlardan bulur, tepedeki kısa pervane parçalarını keser, göbek ve kuyruk konumunu yazar. Dönen ana ve kuyruk pervaneleri eski koddan, yeni yerlerine taşınır. Boya yeşil anahtarla (`PAINT.heli`).

## 29. Tır çekicisi, tekneler, uçaklar, park etmiş arabalar (3.10)
- **Tır**: Tripo çekicisi (`a_cekici.glb`, 5,8 m, dört ayrı dönen teker). Eski kutu çekici gizlenir; dorse ve bağlantı aynı.
- **Kamyon**: yeni Tripo kutu kamyonu (`a_kamyon.glb`, 5,1 m, dört ayrı teker). Tekerler gövdeye kaynaşık geldi; `tools/teker_kes.py` siyah lastik renginden teker merkezini ve yarıçapını bulup diski gövdeden keser. Model kurulamazsa tek parça yedek (`loadTripoBody`) devreye girer.
- **Tekneler**: kayık 5,2 m, sürat teknesi 7,8 m, kargo gemisi 13,5 m (`a_kayik/a_surat/a_gemi.glb`), boylarının %20/%20/%14'ü suya batık.
- **Uçaklar**: pervaneli 13 m, çift motorlu 22 m, jet 40 m (`a_ucak/a_ucak_cift/a_jet.glb`). Eski dönen pervaneler burna ve motorlara taşınır (`noseAt`).
- **Park etmiş arabalar**: 2.666 kaldırım yeri, trafik gövdeleriyle (`t_*.glb`), model başına tek çizim, renk örnek başına (`paintMat` artık örnek rengini de okur).
- `tools/arac_hazirla.py` yeni seçenekler: `rot=açı` (y ekseninde ön döndürme), `ax=0|2` (uzun ekseni zorla, kanat açıklığı gövdeden uzun uçaklar için), `fs=1|-1` (ön yönü zorla).

## 30. Telefona uygulama gibi kurulum, internetsiz oynama (3.11)
- Oyun bir PWA: `manifest.webmanifest`, `assets/icons/ikon-*.png` (kutu + pati), Apple meta etiketleri (tam ekran, `apple-touch-icon`).
- `sw.js` ilk açılışta oyunun tüm dosyalarını (yaklaşık 24 MB) telefona kaydeder; sonra internet olmadan açılır. Sorgu dizeleri (`?hepsi`) yok sayılır.
- Yazı tipleri artık depoda (`assets/fonts/`, Fredoka ve Lilita One, Türkçe karakterli `latin-ext` dahil); Google Fonts'a bağlı değil.
- **Her yayından önce `python3 tools/sw_uret.py` çalıştır.** Dosya listesini ve sürüm özetini yeniler; telefon internete bağlanınca yeni sürümü indirir, bir sonraki açılışta onu kullanır.
- iPhone'da ana ekrandaki uygulamanın kayıtları Safari'dekinden ayrıdır; uzun süre açılmazsa iOS önbelleği silebilir (internetle bir kez açınca geri gelir).

## 31. Yeni kurye sihirbazında ekip kuryeleri (3.12)
- İlk adımda Deniz, Aras, Elif, Can ve Mini öne çıkar (rastgele biri seçili gelir). Eski çizim gövdeler "Kendin yap: Erkek / Kız" altında; ten ve saç rengi yalnız onlarda görünür.
- Neden: ana ekrandan açılan uygulamanın kayıtları Safari'den ayrı olduğundan yeni kurye açılıyor ve sihirbaz eskiden yalnız eski gövdeleri sunuyordu.

## 32. Tuzaklar (3.14)
- **14 şakacı tuzak** (`TZK`): 🍌 muz kabuğu, 💦 su balonu, 🎉 konfeti bombası, 🍯 bal gölü, 🫧 köpük, 🪀 zıplama yayı, 🛢️ kaygan yağ, 🦆 ördek geçidi, 🍿 patlamış mısır, 🎈 balon demeti, 🧲 mıknatıs, 🧊 buz pisti, 🐈 kedi sürüsü, 🔔 zil yağmuru.
- **5 etki:** döndürür (spin), durdurur (stop), yavaşlatır (slow), zıplatır (bounce), ekranı kapatır (blind). Hepsi 1–3,5 saniye; kimse kargo, para ya da seriyi kaybetmez.
- **Kurma:** `X` ya da mor 🪤 düğmesi (dokunmatikte sağda, gaz düğmelerinin üstünde); `Z` / ▸ sıradaki tuzak. Hasan 45 m'den yakınsa tuzak ona fırlatılır (kesin isabet). Değilse arkana kurulur; Hasan'ın yolu 28 m içindeyse onun şeridine kaydırılır.
- **Hasan'a etki:** tuzak süresinin 2,2 katı kadar durur ya da yavaşlar. Her isabet +10 coin; 10, 50 ve 100. isabette +1 💎.
- **Hasan da kurar:** yarışta oyuncunun 34–56 m önüne, kırmızı halkalı ve "Hasan'ın tuzağı" yazılı. Usta modunda 8–14 sn'de bir, kurye modunda 14–22 sn'de bir. Etki usta %100, kurye %70. Çırak modunda Hasan yarışmaz.
- **🛡️ Kalkan:** Hasan'ın bir tuzağını boşa çıkarır. Kendi tuzağın sana işlemez.
- **Trafik:** her tuzak üstünden geçen arabayı 3 sn'ye kadar durdurur ya da döndürür (tuzak bitmez, araba başına bir kez).
- **Nereden gelir:** başlangıçta 9 tuzak + 1 kalkan; çevrede hep ~12 mor 🎁 tuzak kutusu (her biri 2 tuzak, %18 kalkan); teslimatta %60 ihtimalle 1 tuzak; Hasan'ı yenince 3 tuzak + 1 kalkan.
- Tuzaklar yolda kurulur: teknede, uçakta, helikopterde ve dronda düğme gizlenir. Yerde en çok 40 tuzak; oyuncununki 120 sn, Hasan'ınki 60 sn kalır.

## 33. Arkadaş odası (3.15)
- **En çok 6 kişi**, 4 harfli kodla (`ODA_HARF`: karışmayan 20 harf). 7. kişi "Oda dolu (6/6)" görür. Harita (yaklaşık 2 × 2 km, 25 × 25 blok) 6 kişiye fazlasıyla yetiyor, büyütmeye gerek yok.
- **Sunucu yok:** odayı kuranın cihazı oda sahibidir (yıldız bağlantı). Kütüphane `lib/peerjs.min.js` (PeerJS 1.5.5). Tanışma için PeerJS'in ücretsiz aracısı (`0.peerjs.com`) ve TURN sunucuları kullanılır; yerelde testte `127.0.0.1:9000/oda`. Hesap yok, kişisel veri saklanmaz, sohbet yok.
- **İlerleme korunur:** herkes kendi kaydıyla girer. Odada kazanılan coin ve XP kendi kaydına yazılır; odadan çıkınca kaldığı yerden devam eder.
- **Senkron:** saniyede 10 kez konum, yön, hız, araç ve selam (T). Oda sahibi herkesinkini toplayıp dağıtır. 12 saniye ses gelmeyen ayrılmış sayılır.
- **Görünüm:** arkadaşlar oda rengindeki araçlarıyla (tır, minivan, araba, motor, scooter, bisiklet) ya da yürüyerek görünür. Ekip kuryeleri kendi modelleriyle çizilir. Tekne, dron, helikopter ve uçakta büyük bir araç simgesi çıkar. Üstte "ad · Sv seviye" etiketi, haritada renkli nokta.
- **Tuzaklar odada:** kurulan tuzak herkese görünür (kuranın renginde, adıyla). Basan etkilenir; kurana "😂 … senin tuzağına bastı!" gelir. 45 m içindeki arkadaşa tuzak fırlatılır. Kalkan arkadaş tuzaklarına da işler. Arkadaşa tuzak coin kazandırmaz.
- **Oda yarışı:** yalnız oda sahibi başlatır (en az 2 kişi). Hedef, herkesin ortasına 420–760 m uzaklıkta seçilir; 3-2-1 sayımı. **Eşit:** herkes geçici olarak aynı motora biner (karada olanlar); yarış bitince kendi aracına döner (sayfa kapansa bile `S.odaVeh` ile geri alınır). **Serbest:** herkes kendi aracıyla; lidere göre geride kalanın azami hızı %35'e kadar artar. Ödül: 300 / 200 / 150 / 120 / 100 / 100 coin ve 60 XP; çekilen ya da yetişemeyen 50 coin ve 20 XP alır. İlk varıştan 75 sn sonra yarış kapanır.
- Tuşlar: `O` oda penceresi. Üst soldaki 👥 düğmesi; dar ekranda yalnız simge.

## 34. Bulmacalar, haftalık turnuva, aile takımı (3.16)
ABD App Store'un en çok indirilen 10 ücretsiz oyununun 7'si "dağınıklığı düzene sokma" bulmacası; 9'u tek kişilik (sosyal katman takım, turnuva ve sıralama listesi). Buna göre:
- **🧩 Bulmacalar** (üst soldaki 🧩, `P` tuşu ya da şube penceresi): her biri sonsuz bölümlü, tohumlu (aynı bölüm herkese aynı), tek parmakla oynanır. Bulmaca açıkken şehir tamamen durur (teslimat süresi, Hasan, trafik, çizim). Odadaysan konum göndermeye devam eder.
  - **📦 Kamyonu Yükle** (renk ayırma): 3–8 renk, 4'lük raflar, 2 boş raf. Her bölüm üretilirken çözücüyle denenir (60 bölümde çözülemeyen 0). Yardım: bir boş raf daha (1 yıldız gider). İlk kez bitirince sonraki teslimata **+%25** (en çok 3 birikir).
  - **🏬 Depoyu Toparla** (Tidy Room tarzı): 2–6 sepet (oyuncak, meyve, kırtasiye, kıyafet, mutfak, alet), sepet başına 3–7 eşya. Dokun-dokun ya da sürükle-bırak. İpucu parlayan eşya. İlk kez bitirince 1 tuzak.
  - **🚌 Otoparktan Çık** (araç sıkışması): 5×5'ten 8×9'a, 5–24 araç; her araç okunun yönünde gider, önü kapalıysa çarpıp geri döner. Bölüm, araçlar ters sırayla çıkabilecek şekilde üretilir (80 bölümde çözülemeyen 0). İlk kez bitirince 45 sn hız desteği.
  - Yıldız: yardım ve hata sayısına göre 1–3. Ödül: ilk bitirişte 50 + 8×bölüm coin + yıldız×10; tekrar oynamada az.
  - Çırak modunda bulmacalar daha yavaş zorlaşır ve tavanı düşüktür.
- **🏆 Haftalık turnuva** (pazartesi başlar): bulmaca 10 + yıldız×5 (tekrarda 3 + yıldız), teslimat 5 (geç 2), Hasan'ı yenmek +15, kardeşe hediye 3 puan. Rakipler 6 bilgisayar kuryesi (puanları hafta boyunca tohumlu ve yaş moduna göre artar) ve aynı cihazdaki kardeş profilleri. Hafta bitince ilk açılışta ödül: 1. 1000 coin + 2 💎, 2. 600 + 1 💎, 3. 400 + 1 💎, diğerleri 150.
- **👨‍👩‍👧 Aile takımı**: aynı cihazdaki profiller kendiliğinden takım. Ortak haftalık hedef (kişi başı 200 puan); tamamlanınca herkes kendi sandığını açar (300 coin, 1 💎, 2 tuzak). Her kardeşe günde bir hediye (2 tuzak / kalkan / 100 coin; gönderenden eksilmez). Hediyeler `dashpaws_gift_<id>` anahtarında bekler, kardeş oyuna girince alır. Tanıtım modunda yok. Sunucu, hesap, sohbet yok.
- Dar ekranda üst sol düğmeler yalnız simge (🏪 ⚙️ 👥 🧩).
