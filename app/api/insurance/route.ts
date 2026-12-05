import { NextResponse } from "next/server";
import { INSURANCE_PRODUCTS } from "@/lib/constants";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  if (category && category !== "all") {
    const filtered = INSURANCE_PRODUCTS.filter((p) => p.category === category);
    return NextResponse.json(filtered);
  }

  return NextResponse.json(INSURANCE_PRODUCTS);
}
