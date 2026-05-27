"use client";

import { motion } from "framer-motion";
import StatsCard from "../components/dashboard/StatsCard";
import TaskBoard from "../components/tasks/TaskBoard";
import ProductivityChart from "../components/analytics/ProductivityChart";
import ActivityFeed from "../components/activity/ActivityFeed";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-black via-zinc-950 to-blue-950 text-white flex overflow-hidden">
      {/* Background Glow Effects */}
<div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full"></div>

<div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full"></div>

      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-800 p-6 hidden lg:block">
        <h1 className="text-3xl font-extrabold mb-10">
          HackPulse
        </h1>

<nav className="space-y-3">

  <div className="bg-blue-600/20 border border-blue-500/30 text-blue-400 px-4 py-3 rounded-xl font-medium cursor-pointer">
    Dashboard
  </div>

  <div className="hover:bg-zinc-900 hover:text-white text-zinc-400 px-4 py-3 rounded-xl transition cursor-pointer">
    Tasks
  </div>

  <div className="hover:bg-zinc-900 hover:text-white text-zinc-400 px-4 py-3 rounded-xl transition cursor-pointer">
    Focus Mode
  </div>

  <div className="hover:bg-zinc-900 hover:text-white text-zinc-400 px-4 py-3 rounded-xl transition cursor-pointer">
    Analytics
  </div>

</nav>
      </aside>

      {/* Main Content */}
      <section className="flex-1 pt-24 lg:pt-8 p-4 md:p-8 overflow-y-auto backdrop-blur-sm">
        {/* Mobile Header */}
<div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-xl border-b border-zinc-800 px-4 py-4 flex items-center justify-between">

  <h1 className="text-2xl font-bold">
    HackPulse
  </h1>

  <button className="bg-zinc-900 border border-zinc-700 px-4 py-2 rounded-xl">
    Menu
  </button>

</div>

        <div className="mb-10">
          <h2 className="text-5xl font-extrabold mb-2">
            Welcome Back
          </h2>

          <p className="text-zinc-400 text-lg">
            Track your hackathon productivity and ship faster.
          </p>
        </div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <StatsCard
            title="Pending Tasks"
            value="12 Active"
          />

          <StatsCard
            title="Focus Hours"
            value="18.5 hrs"
          />

          <StatsCard
            title="Project Progress"
            value="74% Complete"
          />
        </motion.div>

        {/* Productivity Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">

          <div className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6">
            <p className="text-zinc-400 mb-2">
              Current Sprint
            </p>

            <h3 className="text-3xl font-bold mb-4">
              Finish-Up-A-Thon
            </h3>

            <div className="space-y-3 text-zinc-300">
              <p>🚀 UI Revamp Completed</p>
              <p>⏳ Analytics Module In Progress</p>
              <p>🔥 6 Day Productivity Streak</p>
            </div>
          </div>

          <div className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6">
            <p className="text-zinc-400 mb-2">
              Deadline Tracker
            </p>

            <h3 className="text-5xl font-extrabold mb-3">
              11 Days
            </h3>

            <p className="text-zinc-400">
              Remaining until final submission.
            </p>

            <div className="w-full bg-zinc-800 h-3 rounded-full mt-6">
              <div className="bg-blue-500 h-3 rounded-full w-[74%]"></div>
            </div>
          </div>

        </div>

        {/* Task Board */}
        <TaskBoard />
        <ProductivityChart />
        <ActivityFeed />

      </section>
    </main>
  );
}
