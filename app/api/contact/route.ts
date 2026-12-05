import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, phone, email, message } = body;

    if (!fullName || !phone || !email || !message) {
      return NextResponse.json(
        { message: "Lütfen tüm zorunlu alanları doldurunuz." },
        { status: 400 }
      );
    }

    const ticketId = `DEST-${Date.now().toString().slice(-6)}`;

    return NextResponse.json({
      success: true,
      message: "Mesajınız başarıyla iletildi. Müşteri temsilcimiz en kısa sürede sizinle iletişime geçecektir.",
      ticketId,
    });
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { message: "Mesaj iletilirken bir hata oluştu." },
      { status: 500 }
    );
  }
}
