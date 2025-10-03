"use client";

import { useEffect, useState } from "react";
import "./leads.css"; 
import Navbar from "../navbar/page";

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "new",
  });

  // Fetch leads
  const fetchLeads = async () => {
    try {
      const res = await fetch("/api/leads");
      const data = await res.json();
      setLeads(data);
    } catch (err) {
      console.error("Error fetching leads:", err);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Add lead
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setForm({ name: "", email: "", phone: "", company: "", status: "new" });
      fetchLeads();
    } catch (err) {
      console.error("Error adding lead:", err);
    }
  };

  // Delete lead
  const handleDelete = async (id) => {
    try {
      await fetch(`/api/leads/${id}`, { method: "DELETE" });
      fetchLeads();
    } catch (err) {
      console.error("Error deleting lead:", err);
    }
  };

  return (
    <>
    <Navbar />
    <div className="leads-container">
      <h1>Leads</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <input
          placeholder="Company"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
        />
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="qualified">Qualified</option>
        </select>
        <button type="submit">Add Lead</button>
      </form>

      <ul>
        {leads.map((l) => (
          <li key={l._id}>
            {l.name} ({l.email}) - Status: {l.status}
            <button onClick={() => handleDelete(l._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
}
