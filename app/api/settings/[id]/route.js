// app/api/settings/[id]/route.js
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Settings from "@/models/Settings";
import bcrypt from "bcryptjs";

// ✅ Update entry by ID (PUT)
export async function PUT(req, { params }) {
  await connectDB();
  try {
    const { id } = params;
    const { email, password } = await req.json();

    const entry = await Settings.findById(id);
    if (!entry) {
      return NextResponse.json({ message: "Entry not found" }, { status: 404 });
    }

    if (email) entry.email = email;
    if (password) entry.password = await bcrypt.hash(password, 10);

    await entry.save();

    return NextResponse.json({ message: "Entry updated successfully" }, { status: 200 });
  } catch (err) {
    console.error("PUT /settings/:id error:", err);
    return NextResponse.json({ message: "Failed to update entry" }, { status: 500 });
  }
}

// ✅ Delete entry by ID (DELETE)
export async function DELETE(req, { params }) {
  await connectDB();
  try {
    const { id } = params;

    const deleted = await Settings.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ message: "Entry not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Entry deleted successfully" }, { status: 200 });
  } catch (err) {
    console.error("DELETE /settings/:id error:", err);
    return NextResponse.json({ message: "Failed to delete entry" }, { status: 500 });
  }
}
