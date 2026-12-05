# CMN Global Sigorta — UX/UI Audit Raporu

## Current State (Mevcut Durum)

### Kurumsallık Skoru: 61/100

| Kriter               | Puan |
|----------------------|-----:|
| Kurumsal görünüm     |  6/10 |
| Marka kimliği        |  5/10 |
| Güven hissi          |  6/10 |
| Fotoğraf kalitesi    |  5/10 |
| Fotoğraf yerleşimi   |  4/10 |
| Typography           |  7/10 |
| Renk kullanımı       |  6/10 |
| White space          |  6/10 |
| UX                   |  6/10 |
| CTA kullanımı        |  5/10 |
| Teklif alma deneyimi |  7/10 |
| Mobil tasarım        |  5/10 |
| İçerik kalitesi      |  8/10 |
| Görsel hiyerarşi     |  6/10 |
| Profesyonellik       |  6/10 |
| Farklılaşma          |  3/10 |

---

## UX Problems (P0-P3)

### P0 — Kritik
- Sayfa çok fazla section içeriyor (13 section). Kullanıcı scroll yorgunluğu yaşıyor.
- Hero'dan hemen sonra teklif formu geliyor — kullanıcı henüz güven oluşturmadan form doldurmaya yönlendiriliyor.
- "WhereToStart" ve "RiskCategories" aynı amaca hizmet ediyor — duplicate UX.
- CTA bombardımanı: Her section'da "Teklif Al" butonu var.

### P1 — Yüksek
- Renk tutarsızlığı: Bazı section'lar koyu navy, bazıları beyaz, bazıları slate-50. Ritim yok.
- InsurancePhilosophy ve AboutSection ikisi de koyu navy — arka arkaya gelince boğucu görünüyor.
- Fotoğraflar Unsplash stok — marka kimliği taşımıyor.
- Logo wall'da şirket logoları yok, sadece initials — güven sinyali zayıf.
- Footer'da çalışma saatleri çok küçük ve gömülü.

### P2 — Orta
- InsuranceGuide section'ı içerik olmadan boş görünüyor.
- ClaimsSupport sticky left panel mobilde çalışmıyor.
- WhereToStart section'ı gereksiz — RiskCategories ile birleştirilebilir.
- Testimonials section'ı koyu arka plan üstünde — önceki AboutSection da koyu, ritim bozuluyor.

### P3 — Düşük
- Animasyon süreleri tutarsız (0.35s ile 0.65s arası karışık).
- Section padding'leri tutarsız (py-24 ile py-32 karışık).

---

## Photography Problems

- Tüm görseller Unsplash stok — hiçbiri marka özgün değil.
- Hero slider görselleri çok genel (ofis, araba, hastane, bina).
- AboutSection görseli ofis fotoğrafı ama marka ile ilgisi yok.
- InsuranceProductsGrid görselleri ürünleri temsil etmiyor (araba fotoğrafı kasko için iyi ama konut için ev fotoğrafı çok stok).
- Ferdi Kaza ürününde model fotoğrafı kullanılmış — sigorta sektöründe klişe.

## Photography Direction

- **Ton**: Koyu navy / slate tonları ile uyumlu, doğal ışık, editorial kalite
- **Konu**: İnsan odaklı değil, konsept odaklı (şehir, mimari, hareket, güven)
- **Stil**: Minimal, temiz kompozisyon, metin için boş alan
- **Kaçınılacaklar**: El sıkışma, takım elbiseli adam, yapay gülümseme, shield icon

---

## Color Problems

- Koyu section'lar arka arkaya geliyor (Philosophy → About → Testimonials)
- Açık section'lar da arka arkaya geliyor (TrustCenter → Products → Guide)
- Ritim: Koyu → Açık → Koyu → Açık → Koyu şeklinde olmalı

---

## Proposed Changes

### Yeni Sayfa Sırası (13'ten 10'a düşürüldü)
1. Hero (koyu navy)
2. TrustCenter (beyaz) — sayaçlar
3. RiskCategories (beyaz) — WhereToStart ile birleştirildi
4. InsuranceProductsGrid (slate-50)
5. InsurancePhilosophy (koyu navy)
6. AboutSection (beyaz) — koyu panel kaldırıldı
7. InsuranceCompaniesSection (slate-50)
8. ClaimsSupport (beyaz)
9. TestimonialsSection (koyu navy)
10. FinalCtaSection (koyu #060d1a)

### Kaldırılan Section'lar
- WhereToStart → RiskCategories ile birleştirildi
- InsuranceGuide → Footer'a link olarak taşındı
- Teklif formu ana sayfadan kaldırıldı → Hero CTA yeterli

---

## Final Quality Check Hedefi

| Metrik | Mevcut | Hedef |
|--------|--------|-------|
| Corporate | 61/100 | 82/100 |
| UX | 60/100 | 80/100 |
| Visual Quality | 55/100 | 82/100 |
| Trust | 65/100 | 85/100 |
| Mobile | 55/100 | 78/100 |
| Conversion | 58/100 | 80/100 |
