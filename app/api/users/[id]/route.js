// app/api/users/[id]/route.js
import { NextResponse } from "next/server";
import User from "@/models/User";
import { connectDB } from "@/lib/mongodb";

// ✅ Update user (PUT)
export async function PUT(req, { params }) {
  await connectDB();
  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json({ message: "ID required" }, { status: 400 });
    }

    const body = await req.json();

    const updatedUser = await User.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json(updatedUser, { status: 200 });
  } catch (err) {
    console.error("PUT /users/:id error:", err);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

// ✅ Delete user (DELETE)
export async function DELETE(req, { params }) {
  await connectDB();
  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json({ message: "ID required" }, { status: 400 });
    }

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "User deleted successfully" }, { status: 200 });
  } catch (err) {
    console.error("DELETE /users/:id error:", err);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
