"use client";
import { useState } from "react";
import { mockScheduled } from "@/lib/mock-data";
import { platformColors } from "@/lib/utils";
import { Plus, RefreshCw } from "lucide-react";
import type { Metadata } from "next";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const calDates = Array.from({ length: 28 }, (_, i) => i + 2);

const autoRules = [
  { label: "Viral posts — repost after 30 days", active: true },
  { label: "Festive season — Diwali, Durga Puja best posts", active: true },
  { label: "New property launch — cross-post all platforms", active: false },
];

export default function SchedulerPage() {
  const [rules, setRules] = useState(autoRules);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold" style={{ color: "#1a3c5e" }}>Scheduler</h1>
          <p className="text-gray-500 text-sm">Plan and schedule posts across all platforms</p>
        </div>
        <button className="btn-primary flex items-center gap-2"><Plus size={15} /> Schedule Post</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="card md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-sm" style={{ color: "#1a3c5e" }}>June 2025</h2>
            <div className="flex gap-3 text-xs text-gray-500">
              {Object.entries(platformColors).map(([p, c]) => (
                <span key={p} className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full inline-block" style={{ background: c }}></span>{p}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-1">
            {days.map(d => <div key={d} className="text-center text-xs text-gray-400 py-1">{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {calDates.map(date => {
              const posts = mockScheduled.filter(s => new Date(s.scheduled_at).getDate() === date);
              return (
                <div key={date} className={`min-h-14 rounded-lg p-1 cursor-pointer transition-colors ${posts.length ? "bg-blue-50 hover:bg-blue-100" : "bg-gray-50 hover:bg-gray-100"}`}>
                  <div className="text-xs text-gray-600 mb-1">{date}</div>
                  {posts.map(p => (
                    <span key={p.id} className="block w-2 h-2 rounded-full mb-0.5" style={{ background: platformColors[p.platform] }} title={p.caption}></span>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming */}
        <div className="space-y-4">
          <div className="card">
            <h2 className="font-semibold text-sm mb-3" style={{ color: "#1a3c5e" }}>Upcoming Posts</h2>
            <div className="space-y-3">
              {mockScheduled.map(s => (
                <div key={s.id} className="border border-gray-100 rounded-lg p-3">
                  <div className="text-xs text-gray-800 font-medium mb-1 truncate">{s.caption}</div>
                  <div className="flex items-center justify-between">
                    <span className="badge text-xs" style={{ background: platformColors[s.platform] + "20", color: platformColors[s.platform] }}>{s.platform}</span>
                    <span className="text-xs text-gray-400">{new Date(s.scheduled_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Auto-repost Rules */}
          <div className="card">
            <h2 className="font-semibold text-sm mb-3 flex items-center gap-2" style={{ color: "#1a3c5e" }}><RefreshCw size={14} /> Auto-Repost Rules</h2>
            <div className="space-y-3">
              {rules.map((r, i) => (
                <div key={i} className="flex items-start gap-2">
                  <button onClick={() => setRules(rules.map((x, j) => j === i ? { ...x, active: !x.active } : x))}
                    className={`mt-0.5 w-8 h-4 rounded-full transition-colors flex-shrink-0 ${r.active ? "bg-blue-600" : "bg-gray-200"}`}>
                    <span className={`block w-3 h-3 rounded-full bg-white mx-0.5 transition-transform ${r.active ? "translate-x-4" : ""}`}></span>
                  </button>
                  <span className="text-xs text-gray-600">{r.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
