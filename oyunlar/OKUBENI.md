# Üç Oyun (deneme sürümü)

Dash & Paws'tan ayrı üç küçük oyun. Kurgu belgesi: "Üç yeni oyun: kurgu". Hepsi tek HTML dosyası, ortak parçalar `ortak.js` / `ortak.css`. Karakterler şimdilik emoji; görsel dünya sonra kurgulanacak.

| Dosya | Oyun | Bu sürümde olan | Henüz olmayan |
| --- | --- | --- | --- |
| `asansor.html` | Asansör Partisi | 100 bölüm (hazır üretilmiş, çözücüyle denetlenmiş), yıldız, pil (zor bölümler), geri al, ipucu, ek koltuk, "?" komşu (51+), katlandıkça kurulan müzik, sokak | Uyuyan komşu, kilitli kat, ikinci asansör, arızalı kat, VIP, mahalleler, albüm, günün binası |
| `garson.html` | Sipariş Var! | 100 vardiya, 3 adımlı tur, restoran puanı, ikizler, aceleci, ikili sipariş, kararsız, özel istek, yer değiştiren, eleştirmen, not defteri, tekrar sor, şef, pardon | Restorana özel menüler, süsleme, rozet, günün vardiyası |
| `nehir.html` | Nehir Postası | 100 bölüm, durgun su ve akıntı, havuz, hızlı akıntı, girdap, boya şelalesi, çift bayraklı kayık, bağlı kapaklar, sis, yavaş su, çizgi, geri çek | Birleşen kol, köprü altı, pul albümü, kayık süsleme, günün nehri |

- Asansör bölümleri: `node tools/asansor_uret.js` (yaklaşık 3,5 dk), sonra `node tools/asansor_hedef.js` hedef seferleri sıkılaştırır.
- Kayıt anahtarları: `oyun_asansor`, `oyun_garson`, `oyun_nehir`, `oyun_kucuk` (küçük yaş ayarı).
- Adresin sonuna `?hepsi` eklenince bütün bölümler açık gelir.

## Sipariş Var! ek parçalar (`garson_ek.js`)
- Hayvan sesleri: her tür kendi frekans ve hızında anlamsız konuşur (`SES`).
- Komik hatalar: yanlış tabakta türe özel tepki balonu (`SEVER`: tavşan "Ben havuç yerim!" gibi).
- Albüm ve müdavimler: ilk servis çıkartma, 10 servis müdavim (bahşiş 2 kat, sabır 1,3 kat, sevdiği şey görünür). 10/20/30 çıkartmada jeton.
- Sürpriz olaylar (vardiya 3'ten): doğum günü (pasta, şarkı, +20), yavru kedi (önce dokun), elektrik kesintisi (8+, yüzler karanlık), ünlü misafir (12+, hatasız servis +50).
- Seri: art arda doğru serviste bahşiş en çok 2 kat, 3'ten itibaren ayak altında ateş.
- Büyük gecenin son turunda patron masası: aslan 5-6 yemek ister, bahşiş 3 kat.
- Restoranım: ad, zemin, masa örtüsü, duvar, süs, tabela. Evcil hayvan Garsonum dolabında.
- Günün vardiyası (tarihe göre tohumlu, +30 jeton, gün serisi) ve hafıza karnesi (hatasız turda aynı anda akılda tutulan en çok kalem).

## Mutfak bonusu ve Serbest mutfak (garson_mutfak.js)
Her kazanılan vardiyanın sonunda bir kez açılır. Ürün restorana göre değişir (pizza dilimleri, burger katları, dondurma topları, suşi dizisi, pasta katları + süs, renkli içecek).
Tür vardiyaya göre değişir:
- 1-10 Ezber: tarifi gör, sakla, aynı sırayla diz.
- 11-20 Müşteri isteği: tariften sonra bir hayvan "X olmasın / bir de Y / X yerine Y" der; tarif isteğe göre yapılır.
- 21-35 Farkı bul: tarif gösterilir, sonra bir (28+ iki) şeyi değişmiş hali gelir; değişene dokunulur.
- 36-50 Bant mutfağı: malzemeler bantta kayar; sıradaki geçerken yakalanır.
- 51+ Karışık: her bonusta tür rastgele.
Hazırlanan ürün ekrandaki hayvana gider, hayvan tepki verir. 3 kaşık hata hakkı, bir "Bir daha göster" (küçük yaşta iki).
Ödül: hatasız 30, 1 hata 18, 2 hata 10, bitiremezse 3 jeton. 1 hata veya daha iyi sonuç Serbest mutfakta o restorana yeni malzeme açar.

Serbest mutfak (vardiya listesinde düğme): puansız; açılmış restoranlarda istediği malzemelerle ürün yapıp seçtiği hayvana verir. Hayvanlar ürüne göre tepki verir (en sevdiği malzeme, ananaslı pizza, köftesiz burger, dev boy, hep aynı malzeme…).

## Elmas, çanta, büyütme, mağaza (garson_magaza.js)
- 🪙 jeton oynayarak kazanılır. 💎 elmas: ilk 3 yıldız +1, her 5. vardiyanın ilk bitişi +2, günün vardiyası +1 (İkinci kat ile +2), kusursuz mutfak bonusunda %30 ihtimalle +1. Başlangıçta 3 elmas.
- 🎒 Çanta (oyun içi): 🔔 Hatırlatma zili, 🍵 Sabır çayı, 🐕 Yardımcı köpek, 👨‍🍳 Şefin ipucu (mutfakta), ❤️ Devam et (restoran kapanınca, vardiya başına bir kez). Başlangıç hediyesi: 2-2-1-2-1.
- 🏗️ Restoranını büyüt (Restoranım ekranı): Küçük büfe → Yeni tezgâh (+%10 bahşiş) → Bekleme bankı (+%15 sabır) → Büyük mutfak (+%10 hız) → Teras (+%15 bahşiş) → İkinci kat (günün vardiyası 2 elmas) → Altın tabela (ünlü daha sık, +%25 bahşiş). Jetonla ya da elmasla.
- 🛒 Mağaza: güçlendiriciler jeton ya da elmasla. Elmas paketleri ebeveyn onayının (yazıyla verilen sayıyı rakamla yazma) arkasında; şimdilik TEST modu, ödeme alınmaz.
- Yok: can/enerji beklemesi, şans kutusu, parayla bölüm atlama.

## Giriş ekranı (index.html)
oyunlar/ artık yalnızca Sipariş Var!'ı açar. Açılış: gece sokağı, restoran yükselir, neon tabela düşer, kapı açılır, Şef Biber el sallar, pencerelerde rastgele hayvanlar, oyuncunun kendi garsonu yürüyerek gelir. "Geç ›" ya da ekrana dokunmak animasyonu atlar. "Oyna" kapıdan içeri yakınlaşıp garson.html'e geçer.
İlk kez gelene tanıtım, dönen oyuncuya vardiya, yıldız, jeton, elmas ve restoran adı gösterilir. Küçük yaş ve ses ayarı burada; ses ayarı artık kalıcı.
Ayrı ana ekran uygulaması: oyunlar/manifest.webmanifest + ikon-180/192/512.png ("Sipariş Var!" adıyla).
Asansör Partisi ve Nehir Postası dosyaları duruyor ama girişte gösterilmiyor (asansor.html, nehir.html doğrudan açılabilir).

## Salon görünümü (garson_salon.js)
Her restoranın kendi duvarı: Pizzacı tuğla duvar + kara tahta menü + odun fırını + ampuller; Hamburgerci turkuaz duvar + damalı şerit + neon tabela + müzik kutusu; Dondurmacı pastel çizgiler + dondurma dolabı; Suşi ahşap çıtalar + fenerler + noren perde; Pastane puantiyeli pembe duvar + pasta vitrini + saat; Uzay Kafesi metal paneller + lombozlar.
Mutfak tezgâhlı bir servis penceresi. Müşteriler sandalyede oturur, önlerinde örtülü masa ve tabak, ellerinde restorana göre çatal-bıçak / kaşık / yemek çubuğu.
Ruh hâli: bekler → çatalı masaya tıklatır → çatal-bıçakla masaya vurur ("TAK! TAK!", masa sarsılır, ses) → servis sonrası yer.

## "Bir daha!" katmanı (garson_akis.js)
- ⚡ Hızlı Servis: tek masa, art arda müşteri. Sipariş görünür, saklanır, tabaklar hızlıca masaya konur. Her müşteri biraz daha hızlı ve kalabalık (1→4 tabak, içecek 8'den, tatlı 18'den). 3 can. Rekor kaydı, "Rekora 2 kaldı!", tek dokunuşla "Bir daha". Ödül: servis başına 2 jeton (en çok 80).
- Yol haritası: vardiya listesi yerine aşağıdan yukarı kıvrılan yol, 6 renkli bölge, her 20 vardiyada restoran binası, garson şu anki vardiyada. Her 10 vardiyada hazine sandığı: 50 jeton + 2 elmas + 1 güçlendirici (belli, şans yok).
- Vardiya hedefleri (3'ten itibaren): hiç yanlış tabak yok / seri X / 3 yıldız / hiçbir müşteri kızmasın. İlk başarıda +25 jeton, haritada 🎯.
- Süper güçler (oyunda kazanılır): her 5'li seride 🍽️ Süper tepsi (tepsideki her tabak masasına uçar), her 10'lu seride ⏱️ Zaman saati (10 sn sabır durur).
- His: seriyle yükselen nota, İYİ / SÜPER / MÜKEMMEL / EFSANE yazıları, yanlışta ekran sarsıntısı, vardiya sonunda yıldızların tek tek dolması, konfeti ve jeton yağmuru.
