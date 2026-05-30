"use client";
import { useState } from "react";
import { CheckCircle, Circle, ExternalLink } from "lucide-react";

const platforms = [
  { id: "instagram", name: "Instagram", icon: "📸", desc: "Post reels, stories and carousel content", bg: "#FBEAF0", connected: true, handle: "@bairagi.estates", followers: "12.4K" },
  { id: "facebook", name: "Facebook", icon: "📘", desc: "Reach wider audience with posts and videos", bg: "#E6F1FB", connected: true, handle: "Bairagi Estates Page", followers: "8.1K" },
  { id: "youtube", name: "YouTube", icon: "▶️", desc: "Upload property walkthrough videos", bg: "#FCEBEB", connected: false, handle: "", followers: "" },
  { id: "linkedin", name: "LinkedIn", icon: "💼", desc: "Professional network for commercial leads", bg: "#E6F1FB", connected: false, handle: "", followers: "" },
  { id: "whatsapp", name: "WhatsApp Business", icon: "💬", desc: "Direct lead notifications and CRM sync", bg: "#EAF3DE", connected: false, handle: "", followers: "" },
];

export default function ConnectionsPage() {
  const [connected, setConnected] = useState<Record<string, boolean>>(
    Object.fromEntries(platforms.map(p => [p.id, p.connected]))
  );

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold" style={{ color: "#1a3c5e" }}>Platform Connections</h1>
        <p className="text-gray-500 text-sm">Connect your social media accounts to manage everything from one place</p>
      </div>

      <div className="space-y-4">
        {platforms.map((p) => (
          <div key={p.id} className="card flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: p.bg }}>{p.icon}</div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-800">{p.name}</div>
              <div className="text-xs text-gray-500">{p.desc}</div>
              {connected[p.id] && p.handle && (
                <div className="text-xs text-green-600 mt-1">{p.handle} · {p.followers} followers</div>
              )}
            </div>
            {connected[p.id] ? (
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="flex items-center gap-1 text-green-600 text-sm font-medium"><CheckCircle size={15} /> Connected</span>
                <button onClick={() => setConnected({ ...connected, [p.id]: false })} className="btn-outline text-xs py-1 px-3 text-red-500 border-red-200">Disconnect</button>
              </div>
            ) : (
              <button onClick={() => setConnected({ ...connected, [p.id]: true })} className="btn-primary flex items-center gap-1 flex-shrink-0 text-sm">
                <ExternalLink size={13} /> Connect
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="card mt-6" style={{ background: "#e8f0f8", border: "1px solid #c5d8ed" }}>
        <h3 className="font-semibold text-sm mb-1" style={{ color: "#1a3c5e" }}>How to get API Keys?</h3>
        <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside">
          <li>Instagram + Facebook → Meta for Developers → Create App → Graph API</li>
          <li>YouTube → Google Cloud Console → YouTube Data API v3</li>
          <li>LinkedIn → LinkedIn Developer Portal → Create App</li>
          <li>WhatsApp → Meta Business Suite → WhatsApp Business API</li>
        </ul>
        <p className="text-xs text-gray-500 mt-2">Add keys to your <code className="bg-white px-1 rounded">.env.local</code> file to activate real posting.</p>
      </div>
    </div>
  );
}
