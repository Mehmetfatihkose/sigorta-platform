import { NextResponse } from "next/server";
import { FAQS } from "@/lib/constants";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  if (category && category !== "all") {
    const filtered = FAQS.filter((f) => f.category === category);
    return NextResponse.json(filtered);
  }

  return NextResponse.json(FAQS);
}
