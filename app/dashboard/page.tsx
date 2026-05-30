import { analyticsData, mockLeads, mockPosts } from "@/lib/mock-data";
import { formatNumber, platformColors, stageConfig } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard — Bairagi Estates Hub" };

const metrics = [
  { label: "Total Reach", value: formatNumber(analyticsData.totalReach), change: "↑ 18% this week", up: true },
  { label: "Leads This Month", value: analyticsData.totalLeads, change: "↑ 12 from content", up: true },
  { label: "Site Visits", value: analyticsData.siteVisits, change: `from ${analyticsData.totalLeads} leads`, up: true },
  { label: "Conversions", value: analyticsData.conversions, change: "↓ 1 from last month", up: false },
];

export default function DashboardPage() {
  const topPosts = mockPosts.slice(0, 3);
  const recentLeads = mockLeads.slice(0, 4);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold" style={{ color: "#1a3c5e" }}>Dashboard</h1>
        <p className="text-gray-500 text-sm">Welcome back — here's what's happening</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {metrics.map((m) => (
          <div key={m.label} className="metric-card">
            <div className="text-xs text-gray-500 mb-1">{m.label}</div>
            <div className="text-2xl font-bold" style={{ color: "#1a3c5e" }}>{m.value}</div>
            <div className={`text-xs mt-1 ${m.up ? "text-green-600" : "text-red-500"}`}>{m.change}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Top Posts */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-sm" style={{ color: "#1a3c5e" }}>Top Posts This Week</h2>
            <span className="badge text-green-700" style={{ background: "#EAF3DE" }}>Best Reach</span>
          </div>
          <div className="space-y-3">
            {topPosts.map((post) => (
              <div key={post.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-xl flex-shrink-0">{post.thumbnail}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-gray-800 truncate">{post.caption}</div>
                  <div className="flex gap-1 mt-1">
                    {post.platform.map(p => (
                      <span key={p} className="badge text-xs" style={{ background: platformColors[p] + "22", color: platformColors[p] }}>{p}</span>
                    ))}
                    {post.is_viral && <span className="badge" style={{ background: "#EAF3DE", color: "#27500A" }}>Viral</span>}
                  </div>
                </div>
                <div className="text-right text-xs text-gray-500 flex-shrink-0">
                  <div>👁 {formatNumber(post.reach)}</div>
                  <div className="text-green-600">{post.leads} leads</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Leads */}
        <div className="card">
          <h2 className="font-semibold text-sm mb-4" style={{ color: "#1a3c5e" }}>Recent Leads from Content</h2>
          <div className="space-y-3">
            {recentLeads.map((lead) => (
              <div key={lead.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: "#e8f0f8", color: "#1a3c5e" }}>
                  {lead.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-800">{lead.name}</div>
                  <div className="text-xs text-gray-500 truncate">From: {lead.source_post}</div>
                </div>
                <span className="stage-pill text-xs flex-shrink-0"
                  style={{ background: stageConfig[lead.stage].bg, color: stageConfig[lead.stage].color }}>
                  {stageConfig[lead.stage].label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Platform Performance */}
      <div className="card">
        <h2 className="font-semibold text-sm mb-4" style={{ color: "#1a3c5e" }}>Platform Performance</h2>
        <div className="space-y-3">
          {analyticsData.platformBreakdown.map((p) => (
            <div key={p.platform} className="flex items-center gap-3">
              <div className="text-sm text-gray-600 w-24 flex-shrink-0">{p.platform}</div>
              <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${(p.reach / 82000) * 100}%`, background: p.color }} />
              </div>
              <div className="text-xs text-gray-500 w-20 text-right">{formatNumber(p.reach)} reach</div>
              <div className="text-xs text-green-600 w-14 text-right">{p.leads} leads</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
