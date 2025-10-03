import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Settings from "@/models/Settings";
import bcrypt from "bcryptjs";

await connectDB();

// PUT update entry by ID
export async function PUT(req, { params }) {
  try {
    const { id } = params;
    const { email, password } = await req.json();

    const entry = await Settings.findById(id);
    if (!entry) return NextResponse.json({ message: "Entry not found" }, { status: 404 });

    if (email) entry.email = email;
    if (password) entry.password = await bcrypt.hash(password, 10);

    await entry.save();
    return NextResponse.json({ message: "Entry updated successfully" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Failed to update entry" }, { status: 500 });
  }
}

// DELETE entry by ID
export async function DELETE(req, { params }) {
  try {
    const { id } = params;
    const deleted = await Settings.findByIdAndDelete(id);
    if (!deleted) return NextResponse.json({ message: "Entry not found" }, { status: 404 });

    return NextResponse.json({ message: "Entry deleted successfully" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Failed to delete entry" }, { status: 500 });
  }
}
