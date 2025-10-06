// app/api/users/route.js
import { NextResponse } from "next/server";
import User from "@/models/User";
import { connectDB } from "@/lib/mongodb";

// ✅ GET all users
export async function GET() {
  await connectDB(); // connect inside handler
  try {
    const users = await User.find();
    return NextResponse.json(users, { status: 200 });
  } catch (err) {
    console.error("GET /users error:", err);
    return NextResponse.json({ message: "Failed to fetch users" }, { status: 500 });
  }
}

// ✅ POST (create a new user)
export async function POST(req) {
  await connectDB(); // connect inside handler
  try {
    const { name, email, role } = await req.json();
    const newUser = new User({ name, email, role });
    const savedUser = await newUser.save();
    return NextResponse.json(savedUser, { status: 201 });
  } catch (err) {
    console.error("POST /users error:", err);
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
