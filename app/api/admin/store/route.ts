import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "admin-data.json");

export async function GET() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return NextResponse.json({ success: true, data: null });
    }
    const fileContent = fs.readFileSync(DATA_FILE, "utf-8");
    const data = JSON.parse(fileContent);
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Error reading admin data:", error);
    return NextResponse.json({ success: false, error: "Failed to read data" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const dataDir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(payload, null, 2), "utf-8");
    return NextResponse.json({ success: true, message: "Saved to server disk successfully" });
  } catch (error) {
    console.error("Error saving admin data:", error);
    return NextResponse.json({ success: false, error: "Failed to save data" }, { status: 500 });
  }
}
