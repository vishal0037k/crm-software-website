"use client";

import { useEffect, useState } from "react";
import "./tasks.css"; 
import Navbar from "../navbar/page";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    assignedTo: "Select People",
    dueDate: "",
    status: "pending",
    priority: "medium",
    tags: "",
  });
  const [editingTaskId, setEditingTaskId] = useState(null);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await fetch("/api/tasks");
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add / Update task
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      alert("Title is required!");
      return;
    }

    const payload = {
      ...form,
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag),
    };

    try {
      if (editingTaskId) {
        const res = await fetch(`/api/tasks/${editingTaskId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const updated = await res.json();
        setTasks(tasks.map((t) => (t._id === editingTaskId ? updated : t)));
        setEditingTaskId(null);
      } else {
        const res = await fetch("/api/tasks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const newTask = await res.json();
        setTasks([...tasks, newTask]);
      }

      // Reset form
      setForm({
        title: "",
        description: "",
        assignedTo: "Select People",
        dueDate: "",
        status: "pending",
        priority: "medium",
        tags: "",
      });
    } catch (err) {
      console.error("Failed to save task:", err);
      alert("Failed to save task");
    }
  };

  // Edit
  const handleEdit = (task) => {
    setForm({
      title: task.title,
      description: task.description || "",
      assignedTo: task.assignedTo || "Select People",
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
      status: task.status,
      priority: task.priority || "medium",
      tags: task.tags ? task.tags.join(", ") : "",
    });
    setEditingTaskId(task._id);
  };

  // Delete
  const handleDelete = async (id) => {
    try {
      await fetch(`/api/tasks/${id}`, { method: "DELETE" });
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Failed to delete task:", err);
      alert("Failed to delete task");
    }
  };

  return (
    <>
    <Navbar />
    <div className="tasks-container">
      <h1>Task Manager</h1>

      <form onSubmit={handleSubmit} className="task-form">
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <select
          value={form.assignedTo}
          onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
        >
          <option value="Select People">Select People</option>
          <option value="Designer">Designer</option>
          <option value="Developer">Developer</option>
          <option value="Both">Both</option>
        </select>
        <input
          type="date"
          value={form.dueDate}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        />
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <select
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <input
          placeholder="Tags (comma separated)"
          value={form.tags}
          onChange={(e) => setForm({ ...form, tags: e.target.value })}
        />
        <button type="submit">
          {editingTaskId ? "Update Task" : "Add Task"}
        </button>
        {editingTaskId && (
          <button
            type="button"
            onClick={() => {
              setEditingTaskId(null);
              setForm({
                title: "",
                description: "",
                assignedTo: "Select People",
                dueDate: "",
                status: "pending",
                priority: "medium",
                tags: "",
              });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task._id} className={`task-item ${task.status}`}>
            <div>
              <strong>{task.title}</strong> - Assigned to: {task.assignedTo} -{" "}
              Status: {task.status} - Priority: {task.priority}
              {task.dueDate && ` - Due: ${task.dueDate.slice(0, 10)}`}
              {task.tags && ` - Tags: ${task.tags.join(", ")}`}
            </div>
            <div className="task-actions">
              <button onClick={() => handleEdit(task)}>Edit</button>
              <button onClick={() => handleDelete(task._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
}
