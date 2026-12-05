# CMN Global Sigorta — Sigorta Platformu

Kurumsal sigorta ürün tanıtımı, çok adımlı dinamik teklif alma ve yönetim paneli sunan **Next.js** tabanlı tam kapsamlı sigorta platformu.

---

## Teknoloji Yığını

- **Framework & Dil:** Next.js 15 (App Router), React 19, TypeScript
- **Stil & Animasyon:** Tailwind CSS, Framer Motion, Lucide React
- **Durum & Veri Yönetimi:** Zustand, TanStack Query, Axios
- **Form & Doğrulama:** React Hook Form, Zod
- **Dağıtım:** cPanel / Linux (Node.js 20, PM2, `.htaccess` ters vekil yapılandırması)

---

## Öne Çıkan Özellikler

- **Çok Adımlı Teklif Sihirbazı:** Ürün seçimi, dinamik poliçe detayları ve kişisel bilgi adımlarından oluşan teklif alma akışı (`/teklif-al`) ve talep takip ekranı (`/teklif/[requestNumber]`).
- **Kurumsal Sayfalar & SEO:** Sigorta ürünleri, anlaşmalı sigorta şirketleri, il bazlı teklif sayfaları (`/sigorta-teklifi/[city]`), blog, KVKK/gizlilik sayfaları ve otomatik `sitemap.ts` / `robots.ts`.
- **Yönetim Paneli (`/admin`):** Teklifler, şirketler, ürünler, SSS, müşteri yorumları, menü, hakkımızda/iletişim ve WhatsApp entegrasyon ayarlarının tek panelden yönetimi.
- **API Katmanı:** `/api/quotes`, `/api/insurance`, `/api/companies`, `/api/contact`, `/api/faq` ve `/api/admin/store` uç noktaları.

---

## Kurulum ve Çalıştırma

```bash
# 1. Bağımlılıkları yükleyin
npm install

# 2. Geliştirme sunucusunu başlatın
npm run dev
```

Uygulama varsayılan olarak `http://localhost:3000` adresinde çalışır.

### Üretim Derlemesi

```bash
npm run lint
npm run build
npm start
```

cPanel / Linux sunucu kurulum adımları için `DEPLOY_INSTRUCTIONS.txt` ve `CPANEL_KURULUM_REHBERI.txt` dosyalarına bakabilirsiniz.
