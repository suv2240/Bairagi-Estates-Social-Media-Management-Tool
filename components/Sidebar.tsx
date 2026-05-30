"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import { LayoutDashboard, Image, Calendar, Sparkles, Users, BarChart2, Plug } from "lucide-react";

const nav = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/content", icon: Image, label: "Content Library" },
  { href: "/dashboard/scheduler", icon: Calendar, label: "Scheduler" },
  { href: "/dashboard/ai-studio", icon: Sparkles, label: "AI Studio" },
  { href: "/dashboard/crm", icon: Users, label: "Lead CRM" },
  { href: "/dashboard/analytics", icon: BarChart2, label: "Analytics" },
  { href: "/dashboard/connections", icon: Plug, label: "Connections" },
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="w-56 bg-white border-r border-gray-100 flex flex-col h-screen sticky top-0" style={{ minWidth: 224 }}>
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🏠</span>
          <div>
            <div className="font-bold text-sm" style={{ color: "#1a3c5e" }}>Bairagi Estates</div>
            <div className="text-xs text-gray-400">Social Media Hub</div>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {nav.map(({ href, icon: Icon, label }) => (
          <Link key={href} href={href} className={`sidebar-link ${path === href ? "active" : ""}`}>
            <Icon size={17} />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-100 flex items-center gap-3">
        <UserButton />
        <span className="text-xs text-gray-500">Admin</span>
      </div>
    </aside>
  );
}
