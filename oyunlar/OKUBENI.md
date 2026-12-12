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
