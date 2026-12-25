# YaBa Mantı — “Sofrayı Çevir” Web Sitesi

Gümüşhane Valilik Yokuşu'ndaki **YaBa Mantı** için hazırlanmış; telefon öncelikli, eğlenceli ve tamamen statik sipariş & tanıtım sitesi. Tek dosyalık eski siteden bağımsızdır; onu değiştirmez.

## Hızlı başlangıç

- **Bilgisayarda:** `index.html` dosyasına çift tıkla.
- **Telefonda / yayında:** klasörü olduğu gibi herhangi bir statik sunucuya yükle (Netlify, Vercel, GitHub Pages, cPanel, Plesk…).
- **Yerel test sunucusu:**

```powershell
cd YaBa-Manti-Yeni
python -m http.server 8080
# Tarayıcıda: http://localhost:8080
```

> Not: `http://localhost` veya HTTPS üzerinde açıldığında service worker (çevrimdışı önbellek) devreye girer. Dosyayı doğrudan `file://` ile açmak da sorunsuz çalışır.

## Klasör yapısı

```
YaBa-Manti-Yeni/
├─ index.html            Sayfa iskeleti, gerçek işletme bilgileri, JSON-LD
├─ style.css             “Sofrayı çevir” tasarım sistemi
├─ app.js                Menü, çark, sepet, sipariş, canlı açık/kapalı durumu
├─ manifest.webmanifest  Ana ekrana ekleme (PWA) ayarları
├─ sw.js                 Çevrimdışı önbellek (service worker)
├─ *.webp / *.jpg / *.png  Gerçek ürün fotoğrafları, logo, harita, ikonlar
├─ *.woff2               Yerel fontlar (YaBa Display, Onest)
└─ README.md
```

Tüm dosyalar aynı klasörde (düz yapı) durur; alt klasör yoktur. Böylece GitHub'da depo köküne yüklendiğinde adresler birebir çalışır.

## GitHub Pages'e yükleme

1. GitHub'da depoyu aç → **Add file → Upload files**.
2. Bu klasördeki 24 dosyanın tamamını (klasörü değil, dosyaları) seçip sürükle: `index.html`, `style.css`, `app.js`, `sw.js`, `manifest.webmanifest`, tüm görseller/ikonlar/fontlar ve `README.md`. Eksik dosya kalırsa görseller/fontlar 404 verir.
3. **Commit changes** → Pages birkaç dakikada yayına alır.
4. Siteyi bir kez **Ctrl+F5** ile (veya gizli pencerede) aç; eski önbellek kalırsa ikinci yenilemede düzelir.

## Neler var?

- **Yeni tasarım:** Koyu yeşil editoryal poster havası; kırmızı-beyaz kareli masa örtüsü, dönen tereyağı damgası, uçuşan bilgi pilleri, canlı akan şeritler, kaydırmayla açılan bölümler. Mobilde tek sütun, masaüstünde dengeli iki sütun.
- **Hero — “Çevir, şansını dene”:** Tabağa her basışta 7 fotoğraflı lezzetten biri rastgele gelir; “Tepsiye ekle” ile varsayılan porsiyonu sepete atar.
- **Sofra Çarkı:** 10 lezzetin dizildiği kareli çark; parmakla veya fareyle sürüklenip bırakılabilir, “Şansa bırak” düğmesi rastgele döndürür. Sonuç kartında fiyat, açıklama, “Tepsiye ekle” ve “Detay” bulunur.
- **Menü:** Arama, yatay kaydırmalı kategori çipleri ve 2 sütunlu ürün ızgarası; fotoğrafsız ürünler (pasta, kek, çay, kola…) renkli mektup kartlarıyla gösterilir. “Sürpriz tabak” rastgele ürün önerir.
- **Tepsi (sepet):** `localStorage` ile kalıcıdır. Mobilde alttan açılan sayfa, masaüstünde ortalanmış diyalog; ürün eklerken konfeti patlar, yüzen tepsi düğmesi tutarı gösterir.
- **Kurye göstergesi:** Adrese teslimde 2 tabak ve üzeri siparişte “Kurye bizden!” ilerleme çubuğu. Mantı porsiyonları, etli sarma, zeytinyağlı sarma (porsiyon) ve öğrenci menüsü tabak sayılır; kilo ile satılanlar sayılmaz.
- **Fırsatlar:** Her cumartesi öğrenci menüsü 300 TL kartı ve hafta içi 17.00'ye kadar iki tabakta kurye bizden kartı.
- **WhatsApp sipariş:** Ad Soyad zorunlu, adrese teslimde adres zorunlu. Sipariş mesajı hazırlanır ve `wa.me/905332073929` üzerinden açılır. Açılmazsa mesaj panoya kopyalanır; “Mesajı kopyala” ve telefon yedekleri vardır.
- **Mantıcık:** Sol alttaki maskot her dokunuşta yeni bir ipucu/kampanya bilgisi fısıldar. Mobilde konuşma balonu yalnızca maskota dokununca açılır; birkaç saniye sonra ya da sayfayı kaydırınca kendiliğinden kapanır. Masaüstünde açılışta kısa bir “hoş geldin” gösterir, sonra çekilir.
- **Canlı açık/kapalı durumu:** İstanbul saatine göre hesaplanır. Hafta içi ve Cumartesi 09.00–21.00 açık, Pazar kapalı. Çalışma saatleri tablosunda bugün vurgulanır.
- **PWA:** Manifest + service worker + ana ekran ikonları.

## İçerik güncelleme

### Fiyat / menü değişikliği

`app.js` içindeki `URUNLER` listesini düzenle:

```js
{
  id: 'manti', ad: 'Mantı', kat: 'sicak', resim: 'manti.webp',
  aciklama: '...',
  secenekler: [
    { id: 'hafif', ad: 'Hafif tabak', fiyat: 330, tabak: 1 },
    { id: 'tam',   ad: 'Tam porsiyon', fiyat: 400, tabak: 1, varsayilan: true },
    { id: 'bol',   ad: 'Bol kepçe', fiyat: 450, tabak: 1 }
  ]
}
```

- `fiyat`: TL cinsinden tam sayı.
- `birim: 'kg'`: adet “kg” olarak yazılır, tabak sayılmaz.
- `tabak: 1`: kurye sayacına ekler.
- `kat`: `sicak`, `borek`, `icecek` veya `firsat`.
- `anahtar`: (isteğe bağlı) aramada ek kelimeler; örn. “börek” yazınca “Su Böreği”nin bulunması için.
- `harf`, `altYazi`, `ton` (`sari`, `yesil`, `kirmizi`, `krem`, `mavi`): fotoğrafı olmayan ürünlerin mektup kartı görünümü.
- Sofra Çarkı'ndaki ürünler `app.js` içindeki `CARK_IDLERI` dizisinden seçilir.

### Telefon / adres / çalışma saati

`app.js` en üstteki `AYAR` nesnesini, ayrıca `index.html` içindeki `tel:`, `wa.me`, harita ve JSON-LD bağlantılarını güncelle.

### Güncellemelerin kullanıcılara ulaşması

Service worker statik dosyaları önbellekten hemen verip arka planda ağdan tazeler (stale-while-revalidate). Bu yüzden yeni bir görsel veya CSS değişikliği ilk yenilemede arka planda önbelleğe yazılır, bir sonraki açılışta görünür. Yeni bir dosya eklediğinde `sw.js` içindeki `CEKIRDEK` listesine de ekle; temiz bir yenileme için `SURUM` değerini artır (`yaba-v3` → `yaba-v4`).

### Ürün fotoğrafı ekleme

Kare, arka planı şeffaf (veya koyu zeminli kesik) bir görseli bu klasörün içine koyup ürün tanımına `resim: 'dosya.webp'` ekle; aynı dosyayı `sw.js` içindeki `CEKIRDEK` listesine de yaz. `resim` yoksa ürün otomatik olarak harfli renkli kartla gösterilir.

## Erişilebilirlik ve performans notları

- `lang="tr"`, “İçeriğe geç” bağlantısı, aria etiketleri, `focus-visible` stilleri, Escape/backdrop ile kapanan diyaloglar.
- `prefers-reduced-motion` desteği; hareket azaltılmışsa animasyonlar ve çark sürükleme animasyonu sadeleşir, giriş animasyonları kapanır.
- Form alanları iOS otomatik yakınlaştırmasını engellemek için 16px.
- Görseller WebP, fontlar yerel ve `font-display: swap`; hero görseli preload edilir.
- Çark, klavye ile de kullanılabilir: plakalara Tab ile gelip Enter'a basınca çark o lezzete döner.

## Teknik not

Sipariş, sunucu gerektirmeyen **WhatsApp yönlendirmesi** ile çalışır. Sipariş kaydı tutulmaz; müşteri mesajı WhatsApp'ta gönderir. Otomatik sipariş takibi veya ödeme altyapısı bilinçli olarak yoktur.
