// app/api/tasks/route.js
import { NextResponse } from "next/server";
import Task from "@/models/Task";
import { connectDB } from "@/lib/mongodb";

// ✅ GET all tasks
export async function GET() {
  await connectDB(); // move inside handler
  try {
    const tasks = await Task.find();
    return NextResponse.json(tasks, { status: 200 });
  } catch (err) {
    console.error("GET /tasks error:", err);
    return NextResponse.json({ message: "Failed to fetch tasks" }, { status: 500 });
  }
}

// ✅ POST (create new task)
export async function POST(req) {
  await connectDB(); // move inside handler
  try {
    const { title, description, assignedTo, dueDate, status, priority, tags } = await req.json();

    const newTask = new Task({
      title,
      description,
      assignedTo,
      dueDate,
      status,
      priority,
      tags,
    });

    const savedTask = await newTask.save();
    return NextResponse.json(savedTask, { status: 201 });
  } catch (err) {
    console.error("POST /tasks error:", err);
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
