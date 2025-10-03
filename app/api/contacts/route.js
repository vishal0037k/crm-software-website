import { NextResponse } from "next/server";
import Contact from "@/models/Contact";
import { connectDB } from "@/lib/mongodb";

// Connect to MongoDB
connectDB();

// GET all contacts
export async function GET() {
  try {
    const contacts = await Contact.find();
    return NextResponse.json(contacts);
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}

// POST a new contact
export async function POST(req) {
  try {
    const body = await req.json();
    const newContact = new Contact(body);
    await newContact.save();
    return NextResponse.json(newContact);
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}

// DELETE a contact by ID
export async function DELETE(req) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id"); // pass ?id=contactId in request
    if (!id) return NextResponse.json({ message: "ID required" }, { status: 400 });

    await Contact.findByIdAndDelete(id);
    return NextResponse.json({ message: "Contact deleted" });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}
