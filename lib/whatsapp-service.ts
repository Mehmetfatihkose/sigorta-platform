import { QuoteRecord, WhatsAppConfig } from "@/types";

/**
 * Formats clean, professional WhatsApp text notification for the agency owner
 */
export function formatQuoteForOwnerWhatsApp(quote: QuoteRecord): string {
  const p = quote.personal;
  const v = quote.vehicle;
  const prop = quote.property;
  const h = quote.health;
  const b = quote.business;
  const t = quote.travel;

  const dateFormatted = new Date(quote.createdAt).toLocaleString("tr-TR", {
    dateStyle: "short",
    timeStyle: "short",
  });

  let msg = `🔔 *YENİ SİGORTA TEKLİF TALEBİ*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `📋 *Takip No:* ${quote.referenceNumber}\n`;
  msg += `🛡️ *Sigorta Türü:* ${quote.productTitle}\n`;
  msg += `⏰ *Tarih:* ${dateFormatted}\n\n`;

  msg += `👤 *MÜŞTERİ BİLGİLERİ*\n`;
  msg += `• *Ad Soyad:* ${p.fullName}\n`;
  msg += `• *Telefon:* ${p.phone}\n`;
  if (p.tcOrVkn) msg += `• *TC / VKN:* ${p.tcOrVkn}\n`;
  if (p.email) msg += `• *E-Posta:* ${p.email}\n`;
  if (p.city || p.district) msg += `• *Konum:* ${p.district || ""} / ${p.city || ""}\n`;

  // Vehicle Details
  if (v && (v.plateNumber || v.licenseSerial)) {
    msg += `\n🚗 *ARAÇ BİLGİLERİ*\n`;
    if (v.plateNumber) msg += `• *Plaka:* ${v.plateNumber.toUpperCase()}\n`;
    if (v.licenseSerial) msg += `• *Ruhsat Seri No:* ${v.licenseSerial.toUpperCase()}\n`;
    if (v.brand) msg += `• *Marka/Model:* ${v.brand}\n`;
    if (v.modelYear) msg += `• *Model Yılı:* ${v.modelYear}\n`;
    if (v.usageType) msg += `• *Kullanım:* ${v.usageType === "ticari" ? "Ticari" : "Bireysel / Hususi"}\n`;
  }

  // Property Details
  if (prop && (prop.uavtCode || prop.addressText)) {
    msg += `\n🏠 *KONUT / BİNA BİLGİLERİ*\n`;
    if (prop.uavtCode) msg += `• *UAVT Kodu:* ${prop.uavtCode}\n`;
    if (prop.addressText) msg += `• *Açık Adres:* ${prop.addressText}\n`;
    if (prop.grossSquareMeters) msg += `• *Brüt Alan:* ${prop.grossSquareMeters} m²\n`;
    if (prop.occupancyType) msg += `• *Kullanım:* ${prop.occupancyType === "kiraci" ? "Kiracı" : "Ev Sahibi"}\n`;
  }

  // Health Details
  if (h) {
    msg += `\n🩺 *SAĞLIK BİLGİLERİ*\n`;
    msg += `• *Kapsam:* ${h.coverageType === "yatarak_ayakta" ? "Yatarak + Ayakta Tedavi" : "Sadece Yatarak"}\n`;
    msg += `• *Sigortalanacak:* ${h.insuredPersons}\n`;
    if (h.birthYear) msg += `• *Doğum Yılı:* ${h.birthYear}\n`;
  }

  // Business Details
  if (b && b.businessActivity) {
    msg += `\n🏢 *İŞYERİ BİLGİLERİ*\n`;
    msg += `• *Faaliyet:* ${b.businessActivity}\n`;
    msg += `• *Çalışan Sayısı:* ${b.employeeCount}\n`;
  }

  // Travel Details
  if (t) {
    msg += `\n✈️ *SEYAHAT BİLGİLERİ*\n`;
    msg += `• *Bölge:* ${t.destination.toUpperCase()}\n`;
    msg += `• *Tarihler:* ${t.travelStartDate} - ${t.travelEndDate}\n`;
    msg += `• *Kişi Sayısı:* ${t.numberOfTravelers}\n`;
  }

  if (quote.additionalNotes) {
    msg += `\n📝 *Müşteri Notu:*\n${quote.additionalNotes}\n`;
  }

  msg += `\n━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `🌐 *Admin Paneli:* http://localhost:3001/admin/teklifler`;

  return msg;
}

/**
 * Formats a message to send to the customer directly via WhatsApp
 */
export function formatCustomerQuoteWhatsApp(quote: QuoteRecord, agencyName = "CMN Global Sigorta"): string {
  return `Merhaba Sayın *${quote.personal.fullName}*,\n\n*${agencyName}* üzerinden oluşturmuş olduğunuz *${quote.referenceNumber}* numaralı *${quote.productTitle}* talebiniz için teklif alternatifleriniz hazırlanmıştır.\n\nDetayları ve en uygun fiyat seçeneklerini görüşmek üzere sizinle iletişimdeyiz.`;
}

/**
 * Creates clean wa.me link
 */
export function createWhatsAppLink(phoneNumber: string, message: string): string {
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, "");
  return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
}

/**
 * Server-side dispatcher for automated background WhatsApp notification
 */
export async function sendWhatsAppNotification(
  quote: QuoteRecord,
  config: WhatsAppConfig
): Promise<{ success: boolean; message: string; data?: unknown }> {
  if (!config.enabled) {
    return {
      success: false,
      message: "Otomatik WhatsApp bildirimleri devre dışı.",
    };
  }

  const cleanPhone = (config.ownerPhone || "").replace(/[^0-9]/g, "");
  if (!cleanPhone) {
    return {
      success: false,
      message: "Firma sahibi WhatsApp telefon numarası tanımlanmamış.",
    };
  }

  const messageText = formatQuoteForOwnerWhatsApp(quote);

  try {
    // 1. UltraMsg Provider (https://ultramsg.com)
    if (config.provider === "ultramsg" && config.instanceId && config.apiToken) {
      const url = `https://api.ultramsg.com/${config.instanceId}/messages/chat`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          token: config.apiToken,
          to: cleanPhone,
          body: messageText,
        }),
      });

      const resJson = await response.json();
      if (resJson.sent === "true" || resJson.id) {
        return { success: true, message: "UltraMsg ile WhatsApp bildirimi başarıyla gönderildi.", data: resJson };
      }
      return { success: false, message: `UltraMsg Hatası: ${resJson.message || "Bilinmeyen hata"}`, data: resJson };
    }

    // 2. Green API Provider (https://green-api.com)
    if (config.provider === "greenapi" && config.instanceId && config.apiToken) {
      const hostPrefix = config.instanceId.length >= 4 ? config.instanceId.slice(0, 4) : "";
      const host = hostPrefix ? `${hostPrefix}.api.greenapi.com` : "api.green-api.com";
      const url = `https://${host}/waInstance${config.instanceId}/sendMessage/${config.apiToken}`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chatId: `${cleanPhone}@c.us`,
          message: messageText,
        }),
      });

      const resJson = await response.json();
      if (resJson.idMessage) {
        return { success: true, message: "Green API ile WhatsApp bildirimi başarıyla gönderildi.", data: resJson };
      }
      return { success: false, message: `Green API Hatası: ${resJson.message || JSON.stringify(resJson)}`, data: resJson };
    }

    // 3. Meta WhatsApp Cloud API (https://developers.facebook.com)
    if (config.provider === "meta" && config.instanceId && config.apiToken) {
      const url = `https://graph.facebook.com/v19.0/${config.instanceId}/messages`;
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${config.apiToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: cleanPhone,
          type: "text",
          text: { body: messageText },
        }),
      });

      const resJson = await response.json();
      if (resJson.messages && resJson.messages.length > 0) {
        return { success: true, message: "Meta Cloud API ile WhatsApp bildirimi başarıyla gönderildi.", data: resJson };
      }
      return { success: false, message: `Meta API Hatası: ${JSON.stringify(resJson.error || resJson)}`, data: resJson };
    }

    // 4. Custom Webhook
    if (config.provider === "webhook" && config.customWebhookUrl) {
      const response = await fetch(config.customWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: cleanPhone,
          message: messageText,
          quote,
        }),
      });
      return { success: response.ok, message: "Webhook çağrısı tamamlandı." };
    }

    return {
      success: false,
      message: "Geçerli bir WhatsApp API sağlayıcısı yapılandırılmamış.",
    };
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : "Bilinmeyen hata";
    return {
      success: false,
      message: `WhatsApp API Bağlantı Hatası: ${errMessage}`,
    };
  }
}
