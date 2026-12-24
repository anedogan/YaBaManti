/* =====================================================================
   YaBa Mantı — uygulama mantığı
   Menü, fiyatlar ve işletme bilgileri aşağıdaki AYARLAR / URUNLER
   bölümünden güncellenebilir. Başka dosyaya dokunmaya gerek yok.
   ===================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------
     1) İŞLETME AYARLARI
     ------------------------------------------------------------------ */
  const AYAR = {
    telefon: '905332073929',
    telefonGoster: '0533 207 39 29',
    whatsapp: 'https://wa.me/905332073929',
    adres: 'Karaer Mah. Sebahattin Aytaç Cd. No:5, Gümüşhane Merkez',
    harita: 'https://www.google.com/maps/dir/?api=1&destination=YaBa%20Mant%C4%B1%20G%C3%BCm%C3%BC%C5%9Fhane&destination_place_id=ChIJ0xyFTl8bZUAR09pmQxE1ykc',
    acilisDk: 9 * 60,          // 09.00
    kapanisDk: 21 * 60,        // 21.00
    kapaliGun: 0,              // 0 = Pazar
    kuryeSinirDk: 17 * 60,     // hafta içi 17.00
    kuryeTabak: 2,             // 2 tabak ve üzeri
    telefonDizini: 'yaba-tepsi-v2'
  };

  /* ------------------------------------------------------------------
     2) MENÜ
     seçenekler[].id = sepet anahtarı; fiyatlar TL.
     birim: 'kg' ise adet "kg" olarak yazılır. tabak: kurye sayacına ekler.
     ------------------------------------------------------------------ */
  const KATEGORILER = [
    { id: 'tumu', ad: 'Tümü' },
    { id: 'sicak', ad: 'Mantı & Sarma' },
    { id: 'borek', ad: 'Börek & Tatlı' },
    { id: 'icecek', ad: 'İçecekler' },
    { id: 'firsat', ad: 'Fırsat' }
  ];

  const URUNLER = [
    {
      id: 'manti', ad: 'Mantı', kat: 'sicak', resim: 'manti.webp', rozet: 'El yapımı',
      anahtar: 'manti yogurt tereyagi nane hamur',
      aciklama: 'Tek tek elde kapatılmış ince hamur; sarımsaklı yoğurt, kızgın tereyağı ve nane.',
      secenekler: [
        { id: 'hafif', ad: 'Hafif tabak', fiyat: 330, tabak: 1 },
        { id: 'tam', ad: 'Tam porsiyon', fiyat: 400, tabak: 1, varsayilan: true },
        { id: 'bol', ad: 'Bol kepçe', fiyat: 450, tabak: 1 }
      ]
    },
    {
      id: 'etli', ad: 'Etli Yaprak Sarma', kat: 'sicak', resim: 'etlisarma.webp',
      anahtar: 'sarma yaprak etli',
      aciklama: 'Etli yaprak sarma; üstünde yoğurt ve tereyağlı sos.',
      secenekler: [{ id: 'etli', ad: 'Porsiyon', fiyat: 425, tabak: 1 }]
    },
    {
      id: 'zeytin', ad: 'Zeytinyağlı Yaprak Sarma', kat: 'sicak', resim: 'sarma.webp',
      anahtar: 'sarma yaprak zeytinyagli limon',
      aciklama: 'Parmak gibi ince yaprak sarma, yanında limon.',
      secenekler: [
        { id: 'zeytin', ad: 'Porsiyon', fiyat: 125, tabak: 1 },
        { id: 'zeytinkg', ad: 'Kilo', fiyat: 900, birim: 'kg' }
      ]
    },
    {
      id: 'suborek', ad: 'Su Böreği', kat: 'borek', resim: 'suboregi.webp', rozet: 'Kilo ile',
      anahtar: 'borek su boregi peynir maydanoz yufka',
      aciklama: 'Kat kat haşlanmış yufka, arasında peynir ve maydanoz.',
      secenekler: [{ id: 'suborek', ad: 'Kilo', fiyat: 800, birim: 'kg' }]
    },
    {
      id: 'burma', ad: 'Burma Tatlısı', kat: 'borek', resim: 'burma.webp', rozet: 'Kilo ile',
      anahtar: 'burma tatli serbet ceviz yufka',
      aciklama: 'İncecik yufka, bol ceviz, tatlı şerbet.',
      secenekler: [{ id: 'burma', ad: 'Kilo', fiyat: 800, birim: 'kg' }]
    },
    {
      id: 'lemis', ad: 'Lemis', kat: 'borek', resim: 'lemis.webp', rozet: 'Gümüşhane işi',
      anahtar: 'lemis gumushane yesillik patates peynir',
      aciklama: 'Gümüşhane işi. İncecik hamur, içinde yeşillik, patates ve peynir.',
      secenekler: [{ id: 'lemis', ad: 'Porsiyon', fiyat: 150 }]
    },
    {
      id: 'pasta', ad: 'Pasta', kat: 'borek', ton: 'krem', harf: 'P', altYazi: 'Ev yapımı',
      anahtar: 'pasta tatli',
      aciklama: 'Ev yapımı pasta.',
      secenekler: [{ id: 'pasta', ad: 'Porsiyon', fiyat: 240 }]
    },
    {
      id: 'kek', ad: 'Kek', kat: 'borek', ton: 'sari', harf: 'K', altYazi: 'Ev yapımı',
      anahtar: 'kek tatli',
      aciklama: 'Ev yapımı kek.',
      secenekler: [{ id: 'kek', ad: 'Porsiyon', fiyat: 180 }]
    },
    {
      id: 'kahve', ad: 'Türk Kahvesi', kat: 'icecek', resim: 'kahve.webp',
      anahtar: 'kahve turk kahvesi lokum',
      aciklama: 'Bol köpüklü, yanında lokumla.',
      secenekler: [{ id: 'kahve', ad: 'Fincan', fiyat: 100 }]
    },
    {
      id: 'cay', ad: 'Çay', kat: 'icecek', ton: 'kirmizi', harf: 'Ç', altYazi: 'Sıcak',
      anahtar: 'cay sicak icecek',
      aciklama: 'Taze demlenmiş sıcak çay.',
      secenekler: [{ id: 'cay', ad: 'Bardak', fiyat: 30 }]
    },
    {
      id: 'kola', ad: 'Kola', kat: 'icecek', ton: 'yesil', harf: 'K', altYazi: 'Soğuk',
      anahtar: 'kola kutu icecek soguk',
      aciklama: 'Soğuk şişe kola.',
      secenekler: [{ id: 'kola', ad: 'Şişe', fiyat: 65 }]
    },
    {
      id: 'meyve', ad: 'Meyve Suyu', kat: 'icecek', ton: 'sari', harf: 'M', altYazi: 'Soğuk',
      anahtar: 'meyve suyu icecek soguk',
      aciklama: 'Soğuk meyve suyu.',
      secenekler: [{ id: 'meyve', ad: 'Kutu', fiyat: 55 }]
    },
    {
      id: 'soda', ad: 'Soda, Şalgam, Capri Sun', kat: 'icecek', ton: 'krem', harf: 'S', altYazi: 'Soğuk',
      anahtar: 'soda salgam capri sun icecek soguk',
      aciklama: 'Soğuk şişe veya kutu.',
      secenekler: [{ id: 'soda', ad: 'Adet', fiyat: 40 }]
    },
    {
      id: 'su', ad: 'Su', kat: 'icecek', ton: 'mavi', harf: 'Su', altYazi: 'Soğuk',
      anahtar: 'su sise icecek soguk',
      aciklama: 'Soğuk su şişesi.',
      secenekler: [{ id: 'su', ad: 'Şişe', fiyat: 20 }]
    },
    {
      id: 'ogrenci', ad: 'Cumartesi Öğrenci Menüsü', kat: 'firsat', ton: 'yesil', harf: 'Ö', altYazi: 'Her cumartesi', rozet: '300 TL',
      anahtar: 'ogrenci menu ogrenci gunu cumartesi firsat',
      aciklama: 'Mantı, günün ikramlığı ve içecek bir arada. Her cumartesi, öğrencilere.',
      secenekler: [{ id: 'ogrenci-menu', ad: 'Menü', fiyat: 300, tabak: 1 }]
    }
  ];

  /* ------------------------------------------------------------------
     3) KISAYOLLAR & DURUM
     ------------------------------------------------------------------ */
  const $ = (sec, kok = document) => kok.querySelector(sec);
  const $$ = (sec, kok = document) => Array.from(kok.querySelectorAll(sec));
  const azHareket = window.matchMedia('(prefers-reduced-motion: reduce)');
  const sayiFmt = new Intl.NumberFormat('tr-TR');
  const tl = n => sayiFmt.format(n) + ' TL';
  const sayi = n => sayiFmt.format(n);

  const URUN_ID = new Map(URUNLER.map(u => [u.id, u]));
  const SECENEK = new Map();
  const KAT_AD = new Map(KATEGORILER.map(k => [k.id, k.ad]));
  URUNLER.forEach(u => u.secenekler.forEach(s => SECENEK.set(s.id, { urun: u, secenek: s })));

  const GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const GUN_KISA = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

  const state = {
    sepet: {},          // { secenekId: adet }
    teslim: 'adres',    // 'adres' | 'alirim'
    ad: '',
    adres: '',
    not: '',
    kategori: 'tumu',
    arama: ''
  };
  const detayState = { urunId: null, secenekId: null, adet: 1 };

  /* ------------------------------------------------------------------
     4) YARDIMCILAR
     ------------------------------------------------------------------ */
  function istanbulZamani() {
    const parcalar = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Istanbul', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    const al = tip => (parcalar.find(p => p.type === tip) || {}).value || '';
    const gunler = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const gun = gunler.indexOf(al('weekday'));
    const saat = parseInt(al('hour'), 10) % 24;
    const dakika = parseInt(al('minute'), 10) || 0;
    return { gun: gun < 0 ? new Date().getDay() : gun, dk: saat * 60 + dakika };
  }

  function durumHesapla() {
    const { gun, dk } = istanbulZamani();
    const acik = gun !== AYAR.kapaliGun && dk >= AYAR.acilisDk && dk < AYAR.kapanisDk;
    let uzun;
    if (acik) uzun = 'Şu an açık · 21.00\'de kapanır';
    else if (gun !== AYAR.kapaliGun && dk < AYAR.acilisDk) uzun = 'Şu an kapalı · Bugün 09.00\'da açılır';
    else if (gun === 6) uzun = 'Şu an kapalı · Pazartesi 09.00\'da açılır';
    else if (gun === AYAR.kapaliGun) uzun = 'Pazar kapalı · Yarın 09.00\'da açılır';
    else uzun = 'Şu an kapalı · Yarın 09.00\'da açılır';
    return { acik, uzun, gun, dk };
  }

  function kuryePenceresi() {
    const { gun, dk } = istanbulZamani();
    return gun >= 1 && gun <= 5 && dk >= AYAR.acilisDk && dk < AYAR.kuryeSinirDk;
  }

  function normalizeArama(metin) {
    return String(metin)
      .toLocaleLowerCase('tr-TR')
      .replace(/ı/g, 'i')
      .replace(/İ/g, 'i')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function secenekEtiketi(urun, secenek) {
    if (!secenek.ad) return '';
    if (secenek.ad === 'Porsiyon' || secenek.ad === 'Menü') return '';
    if (urun.secenekler.length === 1 && secenek.birim === 'kg') return '';
    return secenek.ad;
  }

  function kaydet() {
    try {
      localStorage.setItem(AYAR.telefonDizini, JSON.stringify({
        sepet: state.sepet, teslim: state.teslim, ad: state.ad, adres: state.adres, not: state.not
      }));
    } catch (e) { /* gizli mod olabilir */ }
  }

  function yukle() {
    let veri;
    try { veri = JSON.parse(localStorage.getItem(AYAR.telefonDizini) || 'null'); } catch (e) { veri = null; }
    if (!veri || typeof veri !== 'object') return;
    if (veri.sepet && typeof veri.sepet === 'object') {
      Object.keys(veri.sepet).forEach(id => {
        const adet = Math.floor(Number(veri.sepet[id]));
        if (SECENEK.has(id) && adet > 0) state.sepet[id] = Math.min(99, adet);
      });
    }
    if (veri.teslim === 'adres' || veri.teslim === 'alirim') state.teslim = veri.teslim;
    ['ad', 'adres', 'not'].forEach(k => { if (typeof veri[k] === 'string') state[k] = veri[k].slice(0, 300); });
  }

  function sepetListesi() {
    return Object.keys(state.sepet)
      .filter(id => SECENEK.has(id) && state.sepet[id] > 0)
      .map(id => {
        const { urun, secenek } = SECENEK.get(id);
        const adet = state.sepet[id];
        return { id, urun, secenek, adet, satirToplam: adet * secenek.fiyat, tabak: (secenek.tabak || 0) * adet };
      });
  }

  function ozet() {
    const liste = sepetListesi();
    return {
      liste,
      adet: liste.reduce((a, s) => a + s.adet, 0),
      tutar: liste.reduce((a, s) => a + s.satirToplam, 0),
      tabak: liste.reduce((a, s) => a + s.tabak, 0)
    };
  }

  function kisalt(metin, uzunluk) {
    return metin.length > uzunluk ? metin.slice(0, uzunluk - 1).trimEnd() + '…' : metin;
  }

  /* ------------------------------------------------------------------
     5) DOM ELEMANLARI
     ------------------------------------------------------------------ */
  const el = {};
  function elemanlariTopla() {
    [
      'durumPill', 'durumPillYazi', 'canliDurum', 'canliDurumYazi', 'yerDurum', 'yerDurumYazi', 'saatTablo',
      'tepsiSayi', 'tepsiTutar', 'aramaGirdi', 'aramaTemizle', 'kategoriler', 'urunler', 'bosSonuc', 'bosSonucTemizle',
      'ogrenciEkle', 'topluWa', 'yil',
      'yuzerTepsi', 'yuzerAdet', 'yuzerTutar', 'mobilTepsiBtn', 'mobilRozet',
      'detay', 'detayIcerik', 'tepsi', 'sepetAdetYazi', 'sepetBos', 'sepetDolu', 'sepetListe',
      'kuryeKutu', 'kuryeBaslik', 'kuryeDurum', 'kuryeBar', 'kuryeDolgu', 'kuryeArac', 'kuryeDetay',
      'alimNotu', 'adresAlani', 'musteriAd', 'musteriAdres', 'musteriNot', 'formHata',
      'sepetAltBar', 'sepetToplam', 'waGonder', 'mesajKopyala', 'menuGitBtn',
      'toast', 'toastYazi', 'toastAksiyon'
    ].forEach(id => { el[id] = document.getElementById(id); });
  }

  /* ------------------------------------------------------------------
     6) AÇIK / KAPALI DURUMU + ÇALIŞMA SAATLERİ
     ------------------------------------------------------------------ */
  let sonGun = -1;

  function saatTablosuCiz(gun) {
    if (!el.saatTablo) return;
    const govde = el.saatTablo.querySelector('tbody');
    if (!govde) return;
    const sira = [1, 2, 3, 4, 5, 6, 0];
    govde.innerHTML = sira.map(i => {
      const kapali = i === AYAR.kapaliGun;
      return `<tr class="${i === gun ? 'bugun' : ''}${kapali ? ' kapali' : ''}">
        <th scope="row">${GUNLER[i]}</th>
        <td>${kapali ? 'Kapalı' : '09.00 – 21.00'}</td>
      </tr>`;
    }).join('');
  }

  function durumGuncelle() {
    const d = durumHesapla();
    if (el.durumPill) {
      el.durumPill.classList.toggle('kapali', !d.acik);
      el.durumPill.title = d.uzun;
    }
    if (el.durumPillYazi) el.durumPillYazi.textContent = d.acik ? 'Açık' : 'Kapalı';
    [el.canliDurum, el.yerDurum].forEach(kutu => {
      if (!kutu) return;
      kutu.classList.toggle('kapali', !d.acik);
    });
    if (el.canliDurumYazi) el.canliDurumYazi.textContent = d.uzun;
    if (el.yerDurumYazi) el.yerDurumYazi.textContent = d.uzun;
    if (d.gun !== sonGun) {
      sonGun = d.gun;
      saatTablosuCiz(d.gun);
    }
  }

  /* ------------------------------------------------------------------
     7) MENÜ RENDER
     ------------------------------------------------------------------ */
  function renderKategoriler() {
    if (!el.kategoriler) return;
    el.kategoriler.innerHTML = KATEGORILER.map(k =>
      `<button type="button" class="kat-btn" data-kat="${k.id}" aria-pressed="${state.kategori === k.id}">${k.ad}</button>`
    ).join('');
  }

  function kategoriDurumuGuncelle() {
    $$('.kat-btn', el.kategoriler).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.kat === state.kategori)));
  }

  function urunKarti(u) {
    const cokSecenek = u.secenekler.length > 1;
    const enDusuk = Math.min(...u.secenekler.map(s => s.fiyat));
    const fiyatHtml = cokSecenek
      ? `${sayi(enDusuk)}<small>TL'den</small>`
      : `${sayi(u.secenekler[0].fiyat)}<small>TL</small>`;
    const adet = u.secenekler.reduce((a, s) => a + (state.sepet[s.id] || 0), 0);
    const medyaIcerik = u.resim
      ? `<img src="${u.resim}" width="760" height="760" loading="lazy" decoding="async" alt="${u.ad}">`
      : `<span class="mektup-harf" aria-hidden="true">${u.harf}</span><span class="mektup-alt" aria-hidden="true">${u.altYazi || ''}</span>`;
    const medyaSinif = u.resim ? 'urun-medya' : `urun-medya mektup ton-${u.ton || 'krem'}`;
    return `<article class="urun" data-urun="${u.id}">
      ${u.rozet ? `<span class="rozet-urun">${u.rozet}</span>` : ''}
      <button type="button" class="${medyaSinif}" data-detay="${u.id}" aria-label="${u.ad} detayını aç">
        ${medyaIcerik}
      </button>
      <div class="urun-govde">
        <h3 class="urun-ad">${u.ad}</h3>
        <p class="urun-aciklama">${u.aciklama}</p>
        <div class="urun-alt">
          <span class="urun-fiyat">${fiyatHtml}</span>
          <button type="button" class="ekle-btn${adet ? ' sepette' : ''}" data-ekle="${u.id}" aria-label="${u.ad} tepsine ekle">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
            ${adet ? `<span class="ekle-rozet">${adet}</span>` : ''}
          </button>
        </div>
      </div>
    </article>`;
  }

  function renderUrunler() {
    if (!el.urunler) return;
    const q = normalizeArama(state.arama.trim());
    const liste = URUNLER.filter(u => {
      if (state.kategori !== 'tumu' && u.kat !== state.kategori) return false;
      if (!q) return true;
      const metin = [u.ad, u.aciklama, u.anahtar || '', ...u.secenekler.map(s => s.ad)].join(' ');
      return normalizeArama(metin).includes(q);
    });
    if (!liste.length) {
      el.urunler.innerHTML = '';
      el.urunler.hidden = true;
      el.bosSonuc.hidden = false;
      return;
    }
    el.urunler.hidden = false;
    el.bosSonuc.hidden = true;
    el.urunler.innerHTML = liste.map(urunKarti).join('');
  }

  function guncelleUrunKartlari() {
    if (!el.urunler) return;
    $$('.urun', el.urunler).forEach(kart => {
      const u = URUN_ID.get(kart.dataset.urun);
      if (!u) return;
      const adet = u.secenekler.reduce((a, s) => a + (state.sepet[s.id] || 0), 0);
      const btn = $('.ekle-btn', kart);
      if (!btn) return;
      btn.classList.toggle('sepette', adet > 0);
      let rozet = $('.ekle-rozet', btn);
      if (adet > 0) {
        if (!rozet) {
          rozet = document.createElement('span');
          rozet.className = 'ekle-rozet';
          btn.appendChild(rozet);
        }
        rozet.textContent = adet;
      } else if (rozet) {
        rozet.remove();
      }
    });
  }

  function kategoriSec(kat) {
    if (!KAT_AD.has(kat)) return;
    state.kategori = kat;
    if (state.arama) {
      state.arama = '';
      el.aramaGirdi.value = '';
      el.aramaTemizle.hidden = true;
    }
    kategoriDurumuGuncelle();
    renderUrunler();
    if (kat !== 'tumu') {
      const btn = $(`.kat-btn[data-kat="${kat}"]`, el.kategoriler);
      if (btn && btn.scrollIntoView) {
        try { btn.scrollIntoView({ behavior: azHareket.matches ? 'auto' : 'smooth', inline: 'center', block: 'nearest' }); } catch (e) {}
      }
    }
  }

  function aramayiTemizle() {
    state.arama = '';
    state.kategori = 'tumu';
    el.aramaGirdi.value = '';
    el.aramaTemizle.hidden = true;
    kategoriDurumuGuncelle();
    renderUrunler();
  }

  /* ------------------------------------------------------------------
     8) SEPETE EKLEME / ADET DEĞİŞTİRME
     ------------------------------------------------------------------ */
  let toastZaman = null;

  function toastGoster(mesaj, aksiyonVar = false) {
    if (!el.toast) return;
    el.toastYazi.textContent = mesaj;
    el.toastAksiyon.hidden = !aksiyonVar;
    el.toast.classList.add('gorunur');
    clearTimeout(toastZaman);
    toastZaman = setTimeout(() => el.toast.classList.remove('gorunur'), aksiyonVar ? 3400 : 2800);
  }

  function secenekEkle(secenekId, adet = 1, bildir = true) {
    const kayit = SECENEK.get(secenekId);
    if (!kayit) return;
    const yeni = Math.min(99, (state.sepet[secenekId] || 0) + adet);
    if (yeni <= 0) delete state.sepet[secenekId];
    else state.sepet[secenekId] = yeni;
    kaydet();
    guncelleSepetArayuzu(adet > 0);
    if (bildir) {
      const etiket = secenekEtiketi(kayit.urun, kayit.secenek);
      const ad = kayit.urun.ad + (etiket ? ` (${etiket})` : '');
      toastGoster(`${kisalt(ad, 34)} tepsine eklendi.`, true);
    }
  }

  function adetDegistir(secenekId, fark) {
    if (!SECENEK.has(secenekId)) return;
    const yeni = (state.sepet[secenekId] || 0) + fark;
    if (yeni > 0) state.sepet[secenekId] = Math.min(99, yeni);
    else delete state.sepet[secenekId];
    kaydet();
    guncelleSepetArayuzu(fark > 0);
  }

  function hizliEkle(urunId) {
    const u = URUN_ID.get(urunId);
    if (!u) return;
    if (u.secenekler.length > 1) {
      detayAc(urunId);
      return;
    }
    secenekEkle(u.secenekler[0].id, 1);
  }

  /* ------------------------------------------------------------------
     9) SEPET ARAYÜZÜ
     ------------------------------------------------------------------ */
  function sepetSatiri(item) {
    const { urun, secenek, adet, satirToplam } = item;
    const etiket = secenek.birim === 'kg' ? '' : secenekEtiketi(urun, secenek);
    let not = etiket;
    if (secenek.birim === 'kg') not = `${sayi(adet)} kg`;
    const foto = urun.resim
      ? `<div class="sepet-foto"><img src="${urun.resim}" width="760" height="760" loading="lazy" decoding="async" alt=""></div>`
      : `<div class="sepet-foto mektup ton-${urun.ton || 'krem'}" aria-hidden="true"><span class="mektup-harf">${urun.harf}</span></div>`;
    return `<div class="sepet-satir" data-satir="${secenek.id}">
      ${foto}
      <div class="sepet-bilgi">
        <div class="sepet-ad"><b>${urun.ad}</b>${not ? `<span>${not}</span>` : ''}</div>
        <div class="sepet-satir-alt">
          <div class="stepper" role="group" aria-label="${urun.ad} adedi">
            <button type="button" data-azalt="${secenek.id}" aria-label="${urun.ad} azalt">−</button>
            <span aria-live="polite">${sayi(adet)}</span>
            <button type="button" data-artir="${secenek.id}" aria-label="${urun.ad} artır">+</button>
          </div>
          <b class="sepet-fiyat">${tl(satirToplam)}</b>
        </div>
      </div>
    </div>`;
  }

  function kuryeAlaniGuncelle(tabak) {
    const teslimAdres = state.teslim === 'adres';
    el.kuryeKutu.hidden = !teslimAdres;
    el.alimNotu.hidden = teslimAdres;
    el.adresAlani.hidden = !teslimAdres;
    if (!teslimAdres) return;

    const sinir = AYAR.kuryeTabak;
    const yuzde = Math.max(tabak > 0 ? 8 : 0, Math.min(100, (tabak / sinir) * 100));
    const tamam = tabak >= sinir;
    el.kuryeKutu.classList.toggle('tamam', tamam);
    el.kuryeDolgu.style.width = `${yuzde}%`;
    el.kuryeArac.style.left = `${Math.max(4, Math.min(96, yuzde))}%`;

    if (tamam) {
      el.kuryeBaslik.textContent = 'Kurye bizden!';
      el.kuryeDurum.textContent = `${tabak} tabak`;
      el.kuryeDetay.textContent = kuryePenceresi()
        ? 'Hafta içi 17.00\'ye kadar adrese teslimde kurye ücreti yok.'
        : 'Kurye bizden fırsatı hafta içi 17.00\'ye kadar. Yine de mesajını gönder, en kısa sürede dönelim.';
    } else {
      el.kuryeBaslik.textContent = 'Kurye bizden';
      el.kuryeDurum.textContent = `${tabak}/${sinir} tabak`;
      el.kuryeDetay.textContent = tabak === 1
        ? 'Bir tabak daha ekle, kurye bizden olsun. Hafta içi 17.00\'ye kadar geçerli.'
        : 'İki tabak ve üzeri adrese siparişte kurye ücreti yok. Hafta içi 17.00\'ye kadar.';
    }
  }

  function guncelleSepetArayuzu(animasyon = false) {
    const o = ozet();

    if (el.tepsiSayi) el.tepsiSayi.textContent = sayi(o.adet);
    if (el.tepsiTutar) el.tepsiTutar.textContent = tl(o.tutar);

    if (el.mobilRozet) {
      el.mobilRozet.hidden = o.adet === 0;
      el.mobilRozet.textContent = sayi(o.adet);
      if (animasyon && o.adet > 0) {
        el.mobilRozet.classList.remove('ziplyor');
        void el.mobilRozet.offsetWidth;
        el.mobilRozet.classList.add('ziplyor');
      }
    }
    if (el.mobilTepsiBtn) el.mobilTepsiBtn.classList.toggle('dolu', o.adet > 0);

    if (el.yuzerTepsi) el.yuzerTepsi.classList.toggle('gorunur', o.adet > 0);
    if (el.yuzerAdet) el.yuzerAdet.textContent = `${sayi(o.adet)} ürün`;
    if (el.yuzerTutar) el.yuzerTutar.textContent = tl(o.tutar);

    if (el.sepetAdetYazi) el.sepetAdetYazi.textContent = o.adet ? `${sayi(o.adet)} ürün · ${tl(o.tutar)}` : 'Henüz boş';

    const bosMu = o.adet === 0;
    el.sepetBos.hidden = !bosMu;
    el.sepetDolu.hidden = bosMu;
    el.sepetAltBar.hidden = bosMu;

    if (!bosMu) {
      el.sepetListe.innerHTML = o.liste.map(sepetSatiri).join('');
      kuryeAlaniGuncelle(o.tabak);
      el.sepetToplam.textContent = tl(o.tutar);
    } else if (el.formHata) {
      el.formHata.hidden = true;
    }

    guncelleUrunKartlari();
  }

  /* ------------------------------------------------------------------
     10) DETAY SAYFASI
     ------------------------------------------------------------------ */
  function detayFiyatGuncelle() {
    const kayit = SECENEK.get(detayState.secenekId);
    if (!kayit) return;
    const btn = document.getElementById('detayEkle');
    if (!btn) return;
    const birimNot = kayit.secenek.birim === 'kg' ? ` (${sayi(detayState.adet)} kg)` : '';
    btn.textContent = `Tepsiye ekle · ${tl(kayit.secenek.fiyat * detayState.adet)}${birimNot}`;
  }

  function detayCiz() {
    const u = URUN_ID.get(detayState.urunId);
    const kayit = SECENEK.get(detayState.secenekId);
    if (!u || !kayit) return;

    const medya = u.resim
      ? `<div class="detay-medya"><img src="${u.resim}" width="760" height="760" alt="${u.ad}"></div>`
      : `<div class="detay-medya mektup ton-${u.ton || 'krem'}" aria-hidden="true"><span class="mektup-harf">${u.harf}</span><span class="mektup-alt">${u.altYazi || ''}</span></div>`;

    let boyutlar = '';
    if (u.secenekler.length > 1) {
      boyutlar = `<fieldset class="boyut-alan">
        <legend>${u.kat === 'icecek' ? 'Seçenek' : 'Porsiyon'} seç</legend>
        <div class="boyutlar">
          ${u.secenekler.map(s => `<label class="boyut">
            <input type="radio" name="boyut" value="${s.id}"${s.id === detayState.secenekId ? ' checked' : ''}>
            <span><b>${s.ad}</b><i>${tl(s.fiyat)}</i></span>
          </label>`).join('')}
        </div>
      </fieldset>`;
    }

    el.detayIcerik.innerHTML = `
      ${medya}
      <div class="detay-govde">
        <p class="etiket">${KAT_AD.get(u.kat) || 'Menü'}</p>
        <h2 id="detayAd">${u.ad}</h2>
        <p class="detay-aciklama">${u.aciklama}</p>
        ${boyutlar}
        <div class="detay-alt">
          <div class="adet-kutu" role="group" aria-label="Adet">
            <button type="button" data-adet="-1" aria-label="Azalt"${detayState.adet <= 1 ? ' disabled' : ''}>−</button>
            <span aria-live="polite">${sayi(detayState.adet)}</span>
            <button type="button" data-adet="1" aria-label="Artır"${detayState.adet >= 99 ? ' disabled' : ''}>+</button>
          </div>
          <button type="button" class="btn btn-sari" id="detayEkle"></button>
        </div>
      </div>`;
    detayFiyatGuncelle();
    const icerik = el.detayIcerik;
    icerik.scrollTop = 0;
  }

  function detayAc(urunId) {
    const u = URUN_ID.get(urunId);
    if (!u) return;
    const varsayilan = u.secenekler.find(s => s.varsayilan) || u.secenekler[0];
    detayState.urunId = urunId;
    detayState.secenekId = varsayilan.id;
    detayState.adet = 1;
    detayCiz();
    if (!el.detay.open) el.detay.showModal();
    belgeKilidiGuncelle();
  }

  function detayKapat() {
    if (el.detay.open) el.detay.close();
  }

  /* ------------------------------------------------------------------
     11) SEPET (TEPSİ) SAYFASI
     ------------------------------------------------------------------ */
  function belgeKilidiGuncelle() {
    const acik = !!document.querySelector('dialog[open]');
    document.documentElement.classList.toggle('kilit', acik);
  }

  function formHataGizle() {
    if (!el.formHata) return;
    el.formHata.hidden = true;
    el.formHata.textContent = '';
    [el.musteriAd, el.musteriAdres].forEach(alan => { if (alan) alan.removeAttribute('aria-invalid'); });
  }

  function formHataGoster(mesaj, alan) {
    el.formHata.textContent = mesaj;
    el.formHata.hidden = false;
    if (alan) {
      alan.setAttribute('aria-invalid', 'true');
      alan.focus();
    }
  }

  function sepetAc() {
    formHataGizle();
    el.musteriAd.value = state.ad;
    el.musteriAdres.value = state.adres;
    el.musteriNot.value = state.not;
    const radyo = document.querySelector(`input[name="teslim"][value="${state.teslim}"]`);
    if (radyo) radyo.checked = true;
    guncelleSepetArayuzu();
    if (!el.tepsi.open) el.tepsi.showModal();
    belgeKilidiGuncelle();
  }

  function sepetKapat() {
    if (el.tepsi.open) el.tepsi.close();
  }

  function siparisMesaji() {
    const o = ozet();
    const satirlar = o.liste.map(({ urun, secenek, adet, satirToplam }) => {
      const adetMetni = secenek.birim === 'kg' ? `${sayi(adet)} kg` : `${sayi(adet)} x`;
      const etiket = secenekEtiketi(urun, secenek);
      const ad = urun.ad + (etiket ? ` (${etiket})` : '');
      return `• ${adetMetni} ${ad}: ${tl(satirToplam)}`;
    });
    const satir = ['Merhaba YaBa Mantı, sipariş vermek istiyorum.', '', 'Tepsi:', ...satirlar, '', `Toplam: ${tl(o.tutar)}`];
    if (state.teslim === 'adres') {
      satir.push('Teslimat: Adrese gelsin');
      satir.push(`Ad Soyad: ${state.ad.trim()}`);
      satir.push(`Adres: ${state.adres.trim()}`);
      if (state.not.trim()) satir.push(`Not: ${state.not.trim()}`);
      satir.push('');
      satir.push(o.tabak >= AYAR.kuryeTabak ? 'Kurye: 2 tabak ve üzeri (kurye bizden)' : `Kurye: ${sayi(o.tabak)} tabak`);
    } else {
      satir.push('Teslimat: Gelip alacağım');
      satir.push(`Ad Soyad: ${state.ad.trim()}`);
      if (state.not.trim()) satir.push(`Not: ${state.not.trim()}`);
    }
    return satir.join('\n');
  }

  function formGecerliMi() {
    formHataGizle();
    if (!ozet().adet) return false;
    if (!state.ad.trim()) {
      formHataGoster('Adını yazmayı unutma; siparişi kime hazırlayacağımızı bilelim.', el.musteriAd);
      return false;
    }
    if (state.teslim === 'adres' && !state.adres.trim()) {
      formHataGoster('Kuryenin geleceği adresi yazmayı unutma.', el.musteriAdres);
      return false;
    }
    return true;
  }

  async function kopyala(metin) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(metin);
        return true;
      }
    } catch (e) { /* aşağıdaki yedeğe düş */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = metin;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0;';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      const tamam = document.execCommand('copy');
      ta.remove();
      return tamam;
    } catch (e) { return false; }
  }

  function whatsappAc(metin) {
    const url = `https://wa.me/${AYAR.telefon}?text=${encodeURIComponent(metin)}`;
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function siparisGonder(kopyalaModu) {
    if (!ozet().adet) return;
    if (!formGecerliMi()) return;
    const mesaj = siparisMesaji();
    if (kopyalaModu) {
      kopyala(mesaj).then(ok => {
        toastGoster(ok ? 'Sipariş mesajı kopyalandı; WhatsApp\'a yapıştırabilirsin.' : 'Kopyalanamadı. Telefonla arayabilirsin.');
      });
      return;
    }
    kopyala(mesaj); // yedek: WhatsApp açılmazsa mesaj panoda hazır
    whatsappAc(mesaj);
    toastGoster('WhatsApp açılıyor… Mesajın hazır.');
  }

  /* ------------------------------------------------------------------
     12) OLAY DİNLEYİCİLERİ
     ------------------------------------------------------------------ */
  function olaylariBagla() {
    // Sepet açma / kapatma
    $$('[data-sepet-ac]').forEach(btn => btn.addEventListener('click', sepetAc));
    $$('[data-sepet-kapat]').forEach(btn => btn.addEventListener('click', sepetKapat));

    if (el.menuGitBtn) {
      el.menuGitBtn.addEventListener('click', () => {
        sepetKapat();
        setTimeout(() => {
          const hedef = document.getElementById('menu');
          if (hedef) hedef.scrollIntoView({ behavior: azHareket.matches ? 'auto' : 'smooth', block: 'start' });
        }, 80);
      });
    }

    if (el.tepsi) {
      el.tepsi.addEventListener('click', e => { if (e.target === el.tepsi) sepetKapat(); });
      el.tepsi.addEventListener('close', () => { formHataGizle(); belgeKilidiGuncelle(); });
    }
    if (el.detay) {
      el.detay.addEventListener('click', e => {
        if (e.target === el.detay || e.target.closest('[data-detay-kapat]')) detayKapat();
      });
      el.detay.addEventListener('close', () => { belgeKilidiGuncelle(); });
    }

    // Kategoriler
    el.kategoriler.addEventListener('click', e => {
      const btn = e.target.closest('[data-kat]');
      if (btn) kategoriSec(btn.dataset.kat);
    });

    // Arama
    el.aramaGirdi.addEventListener('input', () => {
      state.arama = el.aramaGirdi.value;
      el.aramaTemizle.hidden = !state.arama;
      if (state.arama.trim() && state.kategori !== 'tumu') {
        state.kategori = 'tumu';
        kategoriDurumuGuncelle();
      }
      renderUrunler();
    });
    el.aramaTemizle.addEventListener('click', () => {
      state.arama = '';
      el.aramaGirdi.value = '';
      el.aramaTemizle.hidden = true;
      renderUrunler();
      el.aramaGirdi.focus();
    });
    el.bosSonucTemizle.addEventListener('click', () => {
      aramayiTemizle();
      el.aramaGirdi.focus();
    });

    // Ürün kartları
    el.urunler.addEventListener('click', e => {
      const ekle = e.target.closest('[data-ekle]');
      if (ekle) { hizliEkle(ekle.dataset.ekle); return; }
      const detayBtn = e.target.closest('[data-detay]');
      if (detayBtn) { detayAc(detayBtn.dataset.detay); return; }
      const kart = e.target.closest('.urun');
      if (kart && !e.target.closest('button')) detayAc(kart.dataset.urun);
    });

    // Detay sayfası
    el.detayIcerik.addEventListener('click', e => {
      const adetBtn = e.target.closest('[data-adet]');
      if (adetBtn) {
        const fark = Number(adetBtn.dataset.adet) || 0;
        detayState.adet = Math.max(1, Math.min(99, detayState.adet + fark));
        const kutu = adetBtn.closest('.adet-kutu');
        if (kutu) {
          const sayac = $('span', kutu);
          if (sayac) sayac.textContent = sayi(detayState.adet);
          const eksilt = $('[data-adet="-1"]', kutu);
          const artir = $('[data-adet="1"]', kutu);
          if (eksilt) eksilt.disabled = detayState.adet <= 1;
          if (artir) artir.disabled = detayState.adet >= 99;
        }
        detayFiyatGuncelle();
        return;
      }
      if (e.target.closest('#detayEkle')) {
        const secId = detayState.secenekId;
        const adet = detayState.adet;
        detayKapat();
        secenekEkle(secId, adet);
      }
    });
    el.detayIcerik.addEventListener('change', e => {
      if (e.target && e.target.name === 'boyut') {
        detayState.secenekId = e.target.value;
        detayFiyatGuncelle();
      }
    });

    // Sepet içi adet butonları
    el.sepetListe.addEventListener('click', e => {
      const azalt = e.target.closest('[data-azalt]');
      if (azalt) { adetDegistir(azalt.dataset.azalt, -1); return; }
      const artir = e.target.closest('[data-artir]');
      if (artir) adetDegistir(artir.dataset.artir, 1);
    });

    // Teslimat türü
    $$('input[name="teslim"]').forEach(r => r.addEventListener('change', () => {
      if (!r.checked) return;
      state.teslim = r.value;
      kaydet();
      formHataGizle();
      guncelleSepetArayuzu();
    }));

    // Form alanları
    el.musteriAd.addEventListener('input', () => { state.ad = el.musteriAd.value; kaydet(); if (el.musteriAd.value.trim()) el.musteriAd.removeAttribute('aria-invalid'); });
    el.musteriAdres.addEventListener('input', () => { state.adres = el.musteriAdres.value; kaydet(); if (el.musteriAdres.value.trim()) el.musteriAdres.removeAttribute('aria-invalid'); });
    el.musteriNot.addEventListener('input', () => { state.not = el.musteriNot.value; kaydet(); });

    // Sipariş gönderimi
    el.waGonder.addEventListener('click', () => siparisGonder(false));
    el.mesajKopyala.addEventListener('click', () => siparisGonder(true));

    // Fırsat kartı: öğrenci menüsü
    if (el.ogrenciEkle) {
      el.ogrenciEkle.addEventListener('click', () => secenekEkle('ogrenci-menu', 1));
    }

    // Toast aksiyonu
    el.toastAksiyon.addEventListener('click', () => {
      el.toast.classList.remove('gorunur');
      sepetAc();
    });

    // Toplu sipariş WhatsApp metni
    if (el.topluWa) {
      const toplu = [
        'Merhaba YaBa Mantı, toplu sipariş için bilgi almak istiyorum.',
        '',
        'Tarih: ',
        'Kişi sayısı: ',
        'İstediğim lezzetler: '
      ].join('\n');
      el.topluWa.href = `${AYAR.whatsapp}?text=${encodeURIComponent(toplu)}`;
    }

    // Sayfa içi bağlantılar: sepet açıkken menüye git gibi durumlar için
    $$('.alt-nav-mobil a, .ust-nav a, .alt-nav a').forEach(a => {
      a.addEventListener('click', () => {
        if (el.tepsi.open) sepetKapat();
        if (el.detay.open) detayKapat();
      });
    });
  }

  /* ------------------------------------------------------------------
     13) AKTİF MENÜ VURGUSU + YUMUŞAK GİRİŞ
     ------------------------------------------------------------------ */
  function gezinmeGozlemcisi() {
    if (!('IntersectionObserver' in window)) return;
    const kimlikler = ['ust', 'menu', 'firsatlar', 'hikaye', 'yerimiz', 'sss'];
    const hedefler = kimlikler.map(id => document.getElementById(id)).filter(Boolean);
    const baglantilar = $$('[data-nav]');
    const gozlemci = new IntersectionObserver(girisler => {
      girisler.forEach(giris => {
        if (!giris.isIntersecting) return;
        const id = giris.target.id;
        baglantilar.forEach(a => a.classList.toggle('aktif', a.dataset.nav === id));
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    hedefler.forEach(h => gozlemci.observe(h));
  }

  function girisAnimasyonlari() {
    if (azHareket.matches || !('IntersectionObserver' in window)) return;
    const ogeler = $$('.menu-bolum .bolum-bas, .firsat-kart, .hikaye-foto, .hikaye-metin, .yer-medya, .yer-kart, .toplu-kart, .sss-liste details');
    if (!ogeler.length) return;
    const gozlemci = new IntersectionObserver((girisler, kendisi) => {
      girisler.forEach(giris => {
        if (!giris.isIntersecting) return;
        giris.target.classList.add('giris-geldi');
        kendisi.unobserve(giris.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    ogeler.forEach((oge, i) => {
      const r = oge.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92) return; // ekranda olanlara dokunma
      oge.classList.add('giris-bekliyor');
      oge.style.transitionDelay = `${Math.min(i % 3, 2) * 55}ms`;
      gozlemci.observe(oge);
    });
  }

  /* ------------------------------------------------------------------
     14) BAŞLAT
     ------------------------------------------------------------------ */
  function baslat() {
    elemanlariTopla();
    yukle();

    if (el.yil) el.yil.textContent = new Date().getFullYear();

    renderKategoriler();
    renderUrunler();

    // Formu kayıtlı bilgilerle doldur
    if (el.musteriAd) el.musteriAd.value = state.ad;
    if (el.musteriAdres) el.musteriAdres.value = state.adres;
    if (el.musteriNot) el.musteriNot.value = state.not;
    const radyo = document.querySelector(`input[name="teslim"][value="${state.teslim}"]`);
    if (radyo) radyo.checked = true;

    durumGuncelle();
    guncelleSepetArayuzu();
    olaylariBagla();
    gezinmeGozlemcisi();
    girisAnimasyonlari();

    // Durum ve kurye penceresi dakikada iki kez tazelensin
    setInterval(() => {
      durumGuncelle();
      if (el.tepsi.open) guncelleSepetArayuzu();
    }, 30000);

    // Çevrimdışı kullanım için servis çalışanı (yalnızca http/https üzerinde)
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', baslat);
  else baslat();

})();
