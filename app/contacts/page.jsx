"use client";

import { useEffect, useState } from "react";
import  "./contacts.css";
import Navbar from "../navbar/page";

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "", email: "", company: "" });

  // Fetch contacts from Next.js API
  useEffect(() => {
    fetch("/api/contacts")
      .then(res => res.json())
      .then(data => setContacts(data))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const newContact = await res.json();
    setContacts([...contacts, newContact]);
    setForm({ name: "", phone: "", email: "", company: "" });
  };

  const handleDelete = async (id) => {
    await fetch(`/api/contacts/${id}`, { method: "DELETE" });
    setContacts(contacts.filter(c => c._id !== id));
  };

  return (
    <>
    <Navbar />
    <div className="contacts-container">
      <h1>Contacts</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Company" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
        <button type="submit">Add</button>
      </form>

      <ul>
        {contacts.map(c => (
          <li key={c._id}>
            {c.name} ({c.email})
            <button onClick={() => handleDelete(c._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
}
