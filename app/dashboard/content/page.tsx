"use client";
import { useState } from "react";
import { mockPosts } from "@/lib/mock-data";
import { formatNumber, platformColors, stageConfig } from "@/lib/utils";
import { RefreshCw, Edit2, Trash2, Upload } from "lucide-react";

const categories = ["All", "Ready Possession", "New Launch", "Educational", "Luxury", "Commercial"];
const platforms = ["All", "instagram", "facebook", "youtube", "linkedin"];

export default function ContentPage() {
  const [category, setCategory] = useState("All");
  const [platform, setPlatform] = useState("All");
  const [sort, setSort] = useState("reach");

  const filtered = mockPosts
    .filter(p => category === "All" || p.category === category)
    .filter(p => platform === "All" || p.platform.includes(platform))
    .sort((a, b) => sort === "reach" ? b.reach - a.reach : sort === "leads" ? b.leads - a.leads : new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold" style={{ color: "#1a3c5e" }}>Content Library</h1>
          <p className="text-gray-500 text-sm">{mockPosts.length} posts saved</p>
        </div>
        <button className="btn-primary flex items-center gap-2"><Upload size={15} /> Upload Post</button>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="flex flex-wrap gap-3">
          <select className="w-auto" value={platform} onChange={e => setPlatform(e.target.value)}>
            {platforms.map(p => <option key={p} value={p}>{p === "All" ? "All Platforms" : p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
          </select>
          <select className="w-auto" value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map(c => <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>)}
          </select>
          <select className="w-auto" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="reach">Sort: Best Reach</option>
            <option value="leads">Sort: Most Leads</option>
            <option value="date">Sort: Recent</option>
          </select>
          <div className="text-sm text-gray-500 self-center">{filtered.length} posts</div>
        </div>
      </div>

      {/* Posts */}
      <div className="card">
        <div className="space-y-0">
          {filtered.map((post, i) => (
            <div key={post.id} className={`flex items-center gap-4 py-4 ${i < filtered.length - 1 ? "border-b border-gray-50" : ""}`}>
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-2xl flex-shrink-0">{post.thumbnail}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-gray-800 font-medium truncate">{post.caption}</div>
                <div className="flex gap-1 mt-1 flex-wrap">
                  {post.platform.map(p => (
                    <span key={p} className="badge text-xs" style={{ background: platformColors[p] + "20", color: platformColors[p] }}>{p}</span>
                  ))}
                  <span className="badge text-xs text-gray-500" style={{ background: "#f5f5f5" }}>{post.category}</span>
                  {post.is_viral && <span className="badge" style={{ background: "#EAF3DE", color: "#27500A" }}>🔥 Viral</span>}
                </div>
              </div>
              <div className="text-right text-xs text-gray-500 flex-shrink-0 hidden md:block">
                <div className="font-medium">👁 {formatNumber(post.reach)}</div>
                <div>❤ {formatNumber(post.likes)}</div>
                <div className="text-green-600">{post.leads} leads</div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className="btn-outline flex items-center gap-1 text-xs py-1 px-3"><RefreshCw size={13} /> Repost</button>
                <button className="btn-outline text-xs py-1 px-2"><Edit2 size={13} /></button>
                <button className="btn-outline text-xs py-1 px-2 text-red-500 border-red-200"><Trash2 size={13} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
