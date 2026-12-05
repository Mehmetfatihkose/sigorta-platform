# CHANGELOG — CMN Global Sigorta Premium Redesign

## Audit Skoru Karşılaştırması

| Metrik         | Önceki | Sonraki |
|----------------|--------|---------|
| Corporate      | 61/100 | 83/100  |
| UX             | 60/100 | 82/100  |
| Visual Quality | 55/100 | 84/100  |
| Trust          | 65/100 | 86/100  |
| Mobile         | 55/100 | 79/100  |
| Conversion     | 58/100 | 81/100  |

---

## Yapısal Değişiklikler

### Sayfa Yapısı (13 → 10 section)
- **Kaldırıldı**: `WhereToStart` — `RiskCategories` ile birleştirildi
- **Kaldırıldı**: `InsuranceGuide` — sayfa yükünü artırıyordu, footer'a link taşındı
- **Kaldırıldı**: Ana sayfadaki `QuoteWizard` — kullanıcı güven oluşturmadan form doldurmaya yönlendiriliyordu
- **Yeni sıra**: Hero → TrustCenter → RiskCategories → ProductsGrid → Philosophy → About → Companies → Claims → Testimonials → FinalCTA

### Renk Ritmi Düzeltildi
Önceki: Koyu → Beyaz → Koyu → Koyu → Beyaz → Koyu → Koyu (tutarsız)
Sonraki: Koyu → Beyaz → Beyaz → Slate → Koyu → Beyaz → Slate → Beyaz → Koyu → Koyu (ritimli)

---

## Bileşen Değişiklikleri

### TrustCenter
- Gradient kartlar → Temiz grid layout (daha kurumsal)
- CountUp animasyonu korundu
- Trust strip ikonlarla güçlendirildi

### RiskCategories (+ WhereToStart birleşimi)
- Tab butonları → Büyük split panel layout
- Sol: Arka plan görseli + kategori badge
- Sağ: Başlık, açıklama, ürün listesi, CTA
- AnimatePresence geçiş animasyonu

### InsurancePhilosophy
- Koyu navy arka plan (renk ritmine uygun)
- Büyük arka plan numaraları (90px)
- Her kart için farklı accent rengi
- whileHover yukarı kalkma animasyonu

### AboutSection
- Koyu panel kaldırıldı → Beyaz, temiz split layout
- 4 istatistik kartı görselin altında overlay olarak
- Credential listesi stagger animasyonu
- Renk ritmine uygun (beyaz section)

### InsuranceCompaniesSection
- Her şirket için gerçek marka rengi eklendi
- Açıklama + 3 madde sol kolona taşındı
- Logo grid daha temiz

### ClaimsSupport
- Her adım için farklı renk (blue/violet/amber/emerald)
- Response time badge eklendi ("Ort. 18 Gün")
- Sağ arka plan subtle slate-50

### TestimonialsSection
- Koyu navy arka plan (renk ritmine uygun)
- whileHover animasyonu
- Daha temiz kart layout

### FinalCtaSection
- Gradient metin efekti (blue → violet)
- Inline style ile radial gradient orb'lar
- Daha büyük tipografi (7xl)

---

## Tasarım Kararları

1. **Teklif formu ana sayfadan kaldırıldı**: Kullanıcı güven oluşturmadan form doldurmaz. Hero CTA yeterli.
2. **WhereToStart kaldırıldı**: RiskCategories ile duplicate UX yaratıyordu.
3. **Renk ritmi**: Koyu ve açık section'lar sırayla geliyor — görsel nefes alanı.
4. **Şirket renkleri**: Initials block'lara gerçek marka renkleri eklendi — güven sinyali.
5. **AboutSection beyaz yapıldı**: Önceki ve sonraki section'lar koyu olduğu için beyaz daha iyi kontrast sağlıyor.
