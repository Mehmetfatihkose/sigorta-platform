import { NextResponse } from "next/server";
import { INSURANCE_COMPANIES } from "@/lib/constants";

export async function GET() {
  return NextResponse.json(INSURANCE_COMPANIES);
}
