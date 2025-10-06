// app/api/settings/route.js
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Settings from "@/models/Settings";
import bcrypt from "bcryptjs";

// ✅ GET all entries
export async function GET() {
  await connectDB(); // moved inside handler
  try {
    const entries = await Settings.find().sort({ createdAt: -1 });
    return NextResponse.json(entries);
  } catch (err) {
    console.error("GET /settings error:", err);
    return NextResponse.json({ message: "Failed to fetch entries" }, { status: 500 });
  }
}

// ✅ POST add new entry
export async function POST(req) {
  await connectDB(); // moved inside handler
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ message: "Email and password required" }, { status: 400 });
    }

    const existing = await Settings.findOne({ email });
    if (existing) {
      return NextResponse.json({ message: "Email already exists" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newEntry = new Settings({ email, password: hashedPassword });
    await newEntry.save();

    return NextResponse.json({ message: "Entry added successfully" }, { status: 201 });
  } catch (err) {
    console.error("POST /settings error:", err);
    return NextResponse.json({ message: "Failed to add entry" }, { status: 500 });
  }
}
