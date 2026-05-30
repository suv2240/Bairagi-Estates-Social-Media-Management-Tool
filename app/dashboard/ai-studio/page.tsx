"use client";
import { useState } from "react";
import { Sparkles, Copy, RefreshCw } from "lucide-react";

const propertyTypes = ["2BHK Flat", "3BHK Flat", "Plot", "Commercial", "Villa", "Studio"];
const contentTypes = ["Reel Caption", "Hashtags", "Reel Script", "CTA", "WhatsApp Message"];
const locations = ["Rajarhat", "Newtown", "EM Bypass", "Salt Lake", "Garia", "Behala"];

export default function AIStudioPage() {
  const [propertyType, setPropertyType] = useState("2BHK Flat");
  const [contentType, setContentType] = useState("Reel Caption");
  const [location, setLocation] = useState("Rajarhat");
  const [price, setPrice] = useState("45");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ caption: string; hashtags: string[]; bestTime: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    setLoading(true);
    // When OpenAI key is added, replace this with real API call:
    // const res = await fetch("/api/ai/generate", { method: "POST", body: JSON.stringify({ propertyType, contentType, location, price }) });
    await new Promise(r => setTimeout(r, 1500));
    setResult({
      caption: `🏠 Sapna dekha tha, aaj sach ho raha hai!\n\n${propertyType} in ${location} — sirf ₹${price}L se shuru. Ready possession, bank loan available.\n\nAapka ghar aapka intezaar kar raha hai! Site visit ke liye aaj hi call karein ⬇`,
      hashtags: [`#${location.replace(" ", "")}Property`, "#KolkataRealEstate", `#${propertyType.replace(" ", "")}`, "#ReadyToMove", "#BairagiEstates", "#GharKiTalaash", "#NewtownKolkata", "#PropertyInvestment"],
      bestTime: "Tuesday & Friday, 7–9 PM — highest engagement for Kolkata real estate audience",
    });
    setLoading(false);
  };

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2" style={{ color: "#1a3c5e" }}><Sparkles size={20} /> AI Studio</h1>
        <p className="text-gray-500 text-sm">Generate captions, hashtags, scripts and CTAs with AI</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Input */}
        <div className="card">
          <h2 className="font-semibold text-sm mb-4" style={{ color: "#1a3c5e" }}>Content Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Property Type</label>
              <div className="flex flex-wrap gap-2">
                {propertyTypes.map(t => (
                  <button key={t} onClick={() => setPropertyType(t)}
                    className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${propertyType === t ? "border-blue-600 text-white" : "border-gray-200 text-gray-600"}`}
                    style={propertyType === t ? { background: "#1a3c5e" } : {}}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Content Type</label>
              <div className="flex flex-wrap gap-2">
                {contentTypes.map(t => (
                  <button key={t} onClick={() => setContentType(t)}
                    className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${contentType === t ? "text-white" : "border-gray-200 text-gray-600"}`}
                    style={contentType === t ? { background: "#1a3c5e", borderColor: "#1a3c5e" } : {}}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Location</label>
              <select value={location} onChange={e => setLocation(e.target.value)}>
                {locations.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Price (in Lakhs ₹)</label>
              <input type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="e.g. 45" />
            </div>
            <button onClick={generate} disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
              {loading ? <RefreshCw size={15} className="animate-spin" /> : <Sparkles size={15} />}
              {loading ? "Generating..." : "Generate Content"}
            </button>
            <p className="text-xs text-gray-400 text-center">Powered by OpenAI — add API key in .env to activate</p>
          </div>
        </div>

        {/* Output */}
        <div className="space-y-4">
          {result ? (
            <>
              <div className="card">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Generated Caption</h3>
                  <button onClick={() => copy(result.caption)} className="text-xs text-blue-600 flex items-center gap-1">
                    <Copy size={12} />{copied ? "Copied!" : "Copy"}
                  </button>
                </div>
                <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">{result.caption}</p>
              </div>
              <div className="card">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Hashtags</h3>
                <div className="flex flex-wrap gap-2">
                  {result.hashtags.map(h => (
                    <span key={h} className="px-2 py-1 text-xs rounded-full" style={{ background: "#e8f0f8", color: "#1a3c5e" }}>{h}</span>
                  ))}
                </div>
                <button onClick={() => copy(result.hashtags.join(" "))} className="text-xs text-blue-600 mt-2 flex items-center gap-1"><Copy size={12} /> Copy all hashtags</button>
              </div>
              <div className="card">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Best Posting Time</h3>
                <p className="text-sm text-gray-700">⏰ {result.bestTime}</p>
              </div>
              <button className="btn-primary w-full">Use This Content → Schedule Post</button>
            </>
          ) : (
            <div className="card flex flex-col items-center justify-center text-center" style={{ minHeight: 300 }}>
              <Sparkles size={40} style={{ color: "#c8a96e" }} className="mb-3 opacity-50" />
              <p className="text-gray-400 text-sm">Fill in the settings and click Generate to create AI content</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
