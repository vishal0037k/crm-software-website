"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line,
  RadialBarChart, RadialBar, Legend,
} from "recharts";
import styles from "./Dashboard.module.css";
import Navbar from "../navbar/page";

export default function Dashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({
    users: 0,
    contacts: 0,
    leads: 0,
    tasks: 0,
  });

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (loggedIn !== "true") {
      router.push("/");
    } else {
      fetchStats();
    }
  }, [router]);

  const fetchStats = async () => {
    try {
      const [usersRes, contactsRes, leadsRes, tasksRes] = await Promise.all([
        axios.get("/api/users"),
        axios.get("/api/contacts"),
        axios.get("/api/leads"),
        axios.get("/api/tasks"),
      ]);
      setStats({
        users: usersRes.data.length,
        contacts: contactsRes.data.length,
        leads: leadsRes.data.length,
        tasks: tasksRes.data.length,
      });
    } catch (err) {
      console.error(err);
    }
  };

  // Chart Data
  const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#dc2626"];
  const userData = [{ name: "Users", value: stats.users }];
  const contactData = [{ name: "Contacts", value: stats.contacts }];
  const leadData = [
    { name: "Converted Leads", value: Math.floor(stats.leads * 0.6) },
    { name: "Pending Leads", value: Math.floor(stats.leads * 0.4) },
  ];
  const taskData = [
    { name: "Completed", value: Math.floor(stats.tasks * 0.5) },
    { name: "In Progress", value: Math.floor(stats.tasks * 0.3) },
    { name: "Pending", value: Math.floor(stats.tasks * 0.2) },
  ];

  return (
    <>
      <Navbar />
      <div className={styles["dashboard-container"]}>
        <h1>📊 CRM Dashboard</h1>
        <p className={styles["dashboard-subtitle"]}>
          Welcome to your CRM dashboard. Here you can track performance across{" "}
          <b>Users, Contacts, Leads, and Tasks</b> with visual insights.
        </p>

        {/* Stats Cards */}
        <div className={styles["stats-cards"]}>
          <div className={styles["stats-card"]}>
            <h2>{stats.users}</h2>
            <p>Users</p>
          </div>
          <div className={styles["stats-card"]}>
            <h2>{stats.contacts}</h2>
            <p>Contacts</p>
          </div>
          <div className={styles["stats-card"]}>
            <h2>{stats.leads}</h2>
            <p>Leads</p>
          </div>
          <div className={styles["stats-card"]}>
            <h2>{stats.tasks}</h2>
            <p>Tasks</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className={styles["charts-grid"]}>
          {/* Users - Bar Chart */}
          <div className={styles["chart-box"]}>
            <h3>👤 Users Overview</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={userData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Contacts - Line Chart */}
          <div className={styles["chart-box"]}>
            <h3>📇 Contacts Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={contactData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#16a34a" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Leads - Pie Chart */}
          <div className={styles["chart-box"]}>
            <h3>📢 Leads Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={leadData}
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label
                  dataKey="value"
                >
                  {leadData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Tasks - Radial Bar Chart */}
          <div className={styles["chart-box"]}>
            <h3>✅ Tasks Status</h3>
            <ResponsiveContainer width="100%" height={250}>
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="20%"
                outerRadius="90%"
                barSize={15}
                data={taskData}
              >
                <RadialBar
                  minAngle={15}
                  label={{ position: "insideStart", fill: "#fff" }}
                  background
                  clockWise
                  dataKey="value"
                >
                  {taskData.map((entry, index) => {
                    const colors = ["#16a34a", "#f59e0b", "#dc2626"];
                    return <Cell key={`cell-${index}`} fill={colors[index]} />;
                  })}
                </RadialBar>
                <Legend
                  iconSize={10}
                  layout="vertical"
                  verticalAlign="middle"
                  align="right"
                />
                <Tooltip />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>

          {/* Overall Progress */}
          <div className={`${styles["chart-box"]} ${styles["full-width"]}`}>
            <h3>📈 Overall Data Progress</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[
                  { name: "Users", value: stats.users },
                  { name: "Contacts", value: stats.contacts },
                  { name: "Leads", value: stats.leads },
                  { name: "Tasks", value: stats.tasks },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#4f46e5">
                  <Cell fill="#2563eb" />
                  <Cell fill="#16a34a" />
                  <Cell fill="#f59e0b" />
                  <Cell fill="#dc2626" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
}
