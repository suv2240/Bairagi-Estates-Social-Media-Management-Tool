"use client";
import { analyticsData } from "@/lib/mock-data";
import { formatNumber, platformColors } from "@/lib/utils";

export default function AnalyticsPage() {
  const maxReach = Math.max(...analyticsData.weeklyReach.map(d => d.reach));
  const maxROI = Math.max(...analyticsData.contentROI.map(d => d.leads));

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold" style={{ color: "#1a3c5e" }}>Analytics</h1>
        <p className="text-gray-500 text-sm">Performance overview across all platforms</p>
      </div>

      {/* Top metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Reach", value: formatNumber(analyticsData.totalReach), change: "↑ 18%", up: true },
          { label: "Engagement Rate", value: `${analyticsData.engagementRate}%`, change: "↑ 0.8%", up: true },
          { label: "Follower Growth", value: `+${analyticsData.followerGrowth}`, change: "This month", up: true },
          { label: "Lead Conversion", value: "6.4%", change: "↓ from 8.1%", up: false },
        ].map(m => (
          <div key={m.label} className="metric-card">
            <div className="text-xs text-gray-500 mb-1">{m.label}</div>
            <div className="text-2xl font-bold" style={{ color: "#1a3c5e" }}>{m.value}</div>
            <div className={`text-xs mt-1 ${m.up ? "text-green-600" : "text-red-500"}`}>{m.change}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Weekly Reach Chart */}
        <div className="card">
          <h2 className="font-semibold text-sm mb-4" style={{ color: "#1a3c5e" }}>Weekly Reach</h2>
          <div className="flex items-end gap-2 h-40">
            {analyticsData.weeklyReach.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <div className="text-xs text-gray-500">{formatNumber(d.reach)}</div>
                <div className="w-full rounded-t-md transition-all" style={{ height: `${(d.reach / maxReach) * 100}%`, background: "#1a3c5e", minHeight: 4 }} />
                <div className="text-xs text-gray-400">{d.day}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Breakdown */}
        <div className="card">
          <h2 className="font-semibold text-sm mb-4" style={{ color: "#1a3c5e" }}>Platform Breakdown</h2>
          <div className="space-y-3">
            {analyticsData.platformBreakdown.map((p) => (
              <div key={p.platform}>
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>{p.platform}</span>
                  <span>{formatNumber(p.reach)} reach &nbsp;·&nbsp; {p.leads} leads</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${(p.reach / 82000) * 100}%`, background: p.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content ROI */}
      <div className="card">
        <h2 className="font-semibold text-sm mb-4" style={{ color: "#1a3c5e" }}>Content ROI — Leads per Content Type</h2>
        <div className="space-y-3">
          {analyticsData.contentROI.map((r) => (
            <div key={r.type} className="flex items-center gap-3">
              <div className="text-sm text-gray-600 w-32 flex-shrink-0">{r.type}</div>
              <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{ width: `${(r.leads / maxROI) * 100}%`, background: "#c8a96e" }} />
              </div>
              <div className="text-sm font-medium w-16 text-right" style={{ color: "#1a3c5e" }}>{r.leads} leads</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-4">💡 Property Tour content generates the most leads — prioritize this format</p>
      </div>
    </div>
  );
}
