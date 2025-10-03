"use client";

import { useState, useEffect } from "react";
import "./settings.css";
import Navbar from "../navbar/page";

export default function Settings() {
  const [entries, setEntries] = useState([]); // All email/password entries
  const [form, setForm] = useState({ email: "", password: "" }); // Add/Edit form
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null); // Track editing entry
  const [showPassword, setShowPassword] = useState(false);

  // Fetch all entries from API
  const fetchEntries = async () => {
    try {
      const res = await fetch("/api/settings");
      const data = await res.json();
      if (res.ok) setEntries(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  // Handle Add / Edit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setMessage("Please fill all fields");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const method = editingId ? "PUT" : "POST";
      const url = editingId ? `/api/settings/${editingId}` : "/api/settings";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setMessage(data.message);

      if (res.ok) {
        setForm({ email: "", password: "" });
        setEditingId(null);
        fetchEntries(); // Refresh table
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to save entry");
    } finally {
      setLoading(false);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this entry?")) return;

    try {
      const res = await fetch(`/api/settings/${id}`, { method: "DELETE" });
      const data = await res.json();
      setMessage(data.message);
      if (res.ok) fetchEntries();
    } catch (err) {
      console.error(err);
      setMessage("Failed to delete entry");
    }
  };

  // Handle edit
  const handleEdit = (entry) => {
    setForm({ email: entry.email, password: "" });
    setEditingId(entry._id);
  };

  return (
    <>
      <Navbar />
      <div className="settings-container">
        <h1>Settings</h1>

        <section>
          <h2>{editingId ? "Edit Entry" : "Add New Entry"}</h2>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required={!editingId} // Required only for new entry
              />
            </div>

            <div className="toggle-password">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />
              <label>Show Password</label>
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Saving..." : editingId ? "Update Entry" : "Add Entry"}
            </button>
          </form>

          {message && (
            <p className={`message ${message.includes("success") ? "success" : "error"}`}>
              {message}
            </p>
          )}
        </section>

        <section>
          <h2>All Entries</h2>
          <table>
            <thead>
              <tr>
                <th>Email</th>
                <th>Password</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr key={entry._id}>
                  <td>{entry.email}</td>
                  <td>{"●".repeat(8)}</td>
                  <td>
                    <button onClick={() => handleEdit(entry)}>Edit</button>
                    <button onClick={() => handleDelete(entry._id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {entries.length === 0 && (
                <tr>
                  <td colSpan="3">No entries found</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </div>
    </>
  );
}
