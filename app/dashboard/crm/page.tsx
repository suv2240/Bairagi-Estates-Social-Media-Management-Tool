"use client";
import { useState } from "react";
import { mockLeads } from "@/lib/mock-data";
import { platformColors, stageConfig } from "@/lib/utils";
import { Plus, Phone, MessageCircle } from "lucide-react";

const stages = ["all", "new_lead", "site_visit", "token_paid", "registered", "possession"];

export default function CRMPage() {
  const [filter, setFilter] = useState("all");

  const filtered = mockLeads.filter(l => filter === "all" || l.stage === filter);

  const stageCounts = stages.slice(1).map(s => ({
    stage: s,
    count: mockLeads.filter(l => l.stage === s).length,
    ...stageConfig[s],
  }));

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold" style={{ color: "#1a3c5e" }}>Lead CRM</h1>
          <p className="text-gray-500 text-sm">Track leads from social media content</p>
        </div>
        <button className="btn-primary flex items-center gap-2"><Plus size={15} /> Add Lead</button>
      </div>

      {/* Pipeline Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        {stageCounts.map(s => (
          <button key={s.stage} onClick={() => setFilter(s.stage === filter ? "all" : s.stage)}
            className={`metric-card text-left transition-all ${filter === s.stage ? "ring-2 ring-offset-1" : ""}`}
            style={filter === s.stage ? { outline: `2px solid ${s.color}`, outlineOffset: 2 } : {}}>
            <div className="text-xs mb-1" style={{ color: s.color }}>{s.label}</div>
            <div className="text-2xl font-bold" style={{ color: "#1a3c5e" }}>{s.count}</div>
          </button>
        ))}
      </div>

      {/* Stage Filter Pills */}
      <div className="flex gap-2 flex-wrap mb-4">
        <button onClick={() => setFilter("all")} className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${filter === "all" ? "text-white" : "border-gray-200 text-gray-600"}`}
          style={filter === "all" ? { background: "#1a3c5e", borderColor: "#1a3c5e" } : {}}>All Leads</button>
        {stages.slice(1).map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${filter === s ? "text-white" : "border-gray-200 text-gray-600"}`}
            style={filter === s ? { background: stageConfig[s].color, borderColor: stageConfig[s].color } : {}}>
            {stageConfig[s].label}
          </button>
        ))}
      </div>

      {/* Leads Table */}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-2 px-3 text-xs text-gray-500 font-medium">Lead</th>
              <th className="text-left py-2 px-3 text-xs text-gray-500 font-medium">Source</th>
              <th className="text-left py-2 px-3 text-xs text-gray-500 font-medium">Interest</th>
              <th className="text-left py-2 px-3 text-xs text-gray-500 font-medium">Budget</th>
              <th className="text-left py-2 px-3 text-xs text-gray-500 font-medium">Stage</th>
              <th className="text-left py-2 px-3 text-xs text-gray-500 font-medium">Date</th>
              <th className="text-left py-2 px-3 text-xs text-gray-500 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((lead) => (
              <tr key={lead.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 px-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ background: "#e8f0f8", color: "#1a3c5e" }}>
                      {lead.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">{lead.name}</div>
                      <div className="text-xs text-gray-500">{lead.phone}</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-3">
                  <div className="text-xs text-gray-700 truncate max-w-32">{lead.source_post}</div>
                  <span className="badge text-xs mt-1" style={{ background: platformColors[lead.source_platform] + "20", color: platformColors[lead.source_platform] }}>
                    {lead.source_platform}
                  </span>
                </td>
                <td className="py-3 px-3 text-xs text-gray-700">{lead.property_interest}</td>
                <td className="py-3 px-3 text-xs text-gray-700">₹{lead.budget}</td>
                <td className="py-3 px-3">
                  <span className="stage-pill text-xs" style={{ background: stageConfig[lead.stage].bg, color: stageConfig[lead.stage].color }}>
                    {stageConfig[lead.stage].label}
                  </span>
                </td>
                <td className="py-3 px-3 text-xs text-gray-500">{new Date(lead.date).toLocaleDateString("en-IN")}</td>
                <td className="py-3 px-3">
                  <div className="flex gap-1">
                    <button className="btn-outline text-xs py-1 px-2 flex items-center gap-1"><Phone size={11} /> Call</button>
                    <button className="btn-outline text-xs py-1 px-2 flex items-center gap-1"><MessageCircle size={11} /> WA</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
