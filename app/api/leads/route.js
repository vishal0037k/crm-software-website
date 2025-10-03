import { NextResponse } from "next/server";
import Lead from "@/models/Lead";
import { connectDB } from "@/lib/mongodb";

// Connect to MongoDB
connectDB();

// GET all leads
export async function GET() {
  try {
    const leads = await Lead.find();
    return NextResponse.json(leads);
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}

// POST a new lead
export async function POST(req) {
  try {
    const body = await req.json();
    const newLead = new Lead(body);
    await newLead.save();
    return NextResponse.json(newLead);
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}

// DELETE a lead by ID
export async function DELETE(req) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id"); // pass ?id=leadId in request
    if (!id) return NextResponse.json({ message: "ID required" }, { status: 400 });

    await Lead.findByIdAndDelete(id);
    return NextResponse.json({ message: "Lead deleted" });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}
