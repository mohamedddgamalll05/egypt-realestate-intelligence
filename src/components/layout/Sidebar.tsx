"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  MapPin,
  Home,
  TrendingUp,
  Newspaper,
  Users,
  UserPlus,
  Sparkles,
  Upload,
  Shield,
  CreditCard,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const nav = [
  { href: "/dashboard", label: "Executive Dashboard", icon: LayoutDashboard },
  { href: "/developers", label: "Developers", icon: Building2 },
  { href: "/areas", label: "Areas", icon: MapPin },
  { href: "/compounds", label: "Compounds", icon: Home },
  { href: "/pricing", label: "Pricing Center", icon: CreditCard },
  { href: "/market-news", label: "Market News", icon: Newspaper },
  { href: "/client-matching", label: "Client Matching", icon: Users },
  { href: "/leads", label: "Leads / CRM", icon: UserPlus },
  { href: "/ai-advisor", label: "AI Advisor", icon: Sparkles },
  { href: "/import-export", label: "Import / Export", icon: Upload },
  { href: "/admin", label: "Admin Panel", icon: Shield },
];

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="fixed left-4 top-4 z-50 rounded-lg bg-[#152a4a] p-2 text-white lg:hidden"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-40 flex h-full w-64 flex-col border-r border-[#1e3a5f] bg-[#0f1f38] transition-transform lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="border-b border-[#1e3a5f] px-5 py-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#c9a227]">
            Egypt RE Intel
          </p>
          <h1 className="mt-1 text-lg font-bold text-white">Market Intelligence</h1>
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#c9a227]/20 text-[#e5cc6a]"
                    : "text-slate-300 hover:bg-[#152a4a] hover:text-white"
                )}
              >
                <Icon size={18} className={active ? "text-[#c9a227]" : ""} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-[#1e3a5f] p-4 text-xs text-slate-400">
          Production-scale RE database
        </div>
      </aside>
    </>
  );
}
