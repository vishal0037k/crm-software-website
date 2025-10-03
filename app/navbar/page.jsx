"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    router.push("/"); // redirect to home page
  };

  const handleLinkClick = () => {
    setOpen(false); // close menu after clicking link (mobile UX)
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles["nav-container"]}>
        <h2 className={styles.logo}>CRM</h2>

        {/* Toggle button (mobile only) */}
        <button
          className={styles["menu-toggle"]}
          onClick={() => setOpen(!open)}
        >
          {open ? "✖" : "☰"}
        </button>

        {/* Links */}
        <div className={`${styles["nav-links"]} ${open ? styles.active : ""}`}>
          <Link href="/dashboard" onClick={handleLinkClick}>Dashboard</Link>
          <Link href="/contacts" onClick={handleLinkClick}>Contacts</Link>
          <Link href="/users" onClick={handleLinkClick}>Users</Link>
          <Link href="/leads" onClick={handleLinkClick}>Leads</Link>
          <Link href="/tasks" onClick={handleLinkClick}>Tasks</Link>
          <Link href="/settings" onClick={handleLinkClick}>Settings</Link>
          <button className={styles["logout-btn"]} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
