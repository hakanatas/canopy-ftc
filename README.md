# 🌳 Canopy — Bir Biyoçeşitlilik Yolculuğu / A Journey Through Biodiversity

> **FIRST Tech Challenge · "Canopy"** teması için hazırlanmış, kaydırma tabanlı interaktif bir biyoçeşitlilik deneyimi.
> A scroll-based interactive biodiversity experience built for the **FIRST Tech Challenge "Canopy"** theme.
> [neal.fun/deep-sea](https://neal.fun/deep-sea)'den ilham alınmıştır — ama bu kez okyanusa değil, **tropik yağmur ormanının katmanlarına** iniyoruz.

---

## 🇹🇷 Türkçe

Gökyüzünden başlayıp aşağı kaydırdıkça tropik yağmur ormanının **beş katmanında** ilerlersin. Her yükseklikte o katmana özgü canlılar belirir; soldaki cetvel kaç metrede olduğunu gösterir.

**Katmanlar:** Tepe Katmanı → Kanopi → Ara Kat → Orman Tabanı → Toprak Altı

**Özellikler**
- 🦅 **34 tür** — gerçek fotoğraflar (Wikimedia Commons), tıklanabilir bilgi kartları
- 📊 **Yükseklik cetveli** ve **tür keşif sayacı**
- 🃏 Her canlı için **bilgi kartı**: ilginç bilgi, IUCN koruma durumu, ekosistemdeki rolü
- 🔊 Katmana göre değişen **sentezlenmiş ortam sesi** (Web Audio)
- 🍃 **Paralaks** yapraklar, ışık huzmeleri, uçuşan kelebekler, toz zerrecikleri
- 🌐 **İki dilli** (Türkçe / İngilizce) — anında dil değiştirme

## 🇬🇧 English

Start in the open sky and scroll down through the **five layers** of a tropical rainforest. At each height, species native to that layer appear; the ruler on the left shows your altitude.

**Layers:** Emergent → Canopy → Understory → Forest Floor → Underground

**Features:** 34 species with real photos and clickable info cards (fun fact, IUCN status, ecological role), an altitude ruler and species counter, a layer-aware synthesized ambient soundscape, parallax foliage and light, and a live Turkish/English language toggle.

---

## 🚀 Çalıştırma / Running

Statik bir sitedir, derleme gerektirmez. / It is a static site, no build step.

```bash
# Basit bir sunucu / a simple server
python3 -m http.server 4173
# Tarayıcıda / in the browser:  http://localhost:4173
```

`index.html`'i doğrudan çift tıklayarak da açabilirsin (ses için bir kez 🔈 düğmesine basman gerekir — tarayıcı kuralı).

## 📁 Yapı / Structure

```
index.html        — sayfa yapısı / page structure
css/style.css     — tasarım / styling
js/species.js     — 34 tür verisi + yedek SVG çizimler / species data + fallback SVGs
js/media.js       — fotoğraf + yazar/lisans haritası / photo + author/license map
js/app.js         — kaydırma, paralaks, ses, dil mantığı / scroll, parallax, audio, i18n
assets/           — tür fotoğrafları / species photos
```

## 📷 Görseller & Lisans / Image Credits & License

Tüm tür fotoğrafları **[Wikimedia Commons](https://commons.wikimedia.org)**'tan, açık lisanslarla (CC / kamu malı) alınmıştır. Her fotoğrafın yazarı ve lisansı sitedeki bilgi kartlarında ve kapanış ekranındaki "Görsel kaynakları" listesinde belirtilmiştir. "Mikoriza Ağı" özgün bir illüstrasyondur.

All species photos are from **Wikimedia Commons** under open licenses (CC / public domain). Each photo's author and license are credited in the in-app info cards and the "Image credits" list on the closing screen. The "Mycorrhizal Network" is an original illustration.

---

*FIRST Tech Challenge · Canopy 🌿*
