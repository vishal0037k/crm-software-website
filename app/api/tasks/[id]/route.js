// app/api/tasks/[id]/route.js
import { NextResponse } from "next/server";
import Task from "@/models/Task";
import { connectDB } from "@/lib/mongodb";

// ✅ Update task by ID (PUT)
export async function PUT(req, { params }) {
  await connectDB();
  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json({ message: "ID required" }, { status: 400 });
    }

    const body = await req.json();

    const updatedTask = await Task.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    if (!updatedTask) {
      return NextResponse.json({ message: "Task not found" }, { status: 404 });
    }

    return NextResponse.json(updatedTask, { status: 200 });
  } catch (err) {
    console.error("PUT /tasks/:id error:", err);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

// ✅ Delete task by ID (DELETE)
export async function DELETE(req, { params }) {
  await connectDB();
  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json({ message: "ID required" }, { status: 400 });
    }

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return NextResponse.json({ message: "Task not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Task deleted successfully" }, { status: 200 });
  } catch (err) {
    console.error("DELETE /tasks/:id error:", err);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
