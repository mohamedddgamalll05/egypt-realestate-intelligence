"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function TopBar() {
  const router = useRouter();
  const [q, setQ] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (q.trim()) router.push(`/compounds?q=${encodeURIComponent(q.trim())}`);
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-[#1e3a5f] bg-[#0a1628]/95 px-4 backdrop-blur lg:px-8">
      <form onSubmit={handleSearch} className="relative ml-12 flex-1 max-w-xl lg:ml-0">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          placeholder="Search compounds, developers, areas..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full rounded-lg border border-[#1e3a5f] bg-[#152a4a] py-2 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-[#c9a227] focus:outline-none focus:ring-1 focus:ring-[#c9a227]"
        />
      </form>
      <div className="hidden items-center gap-2 sm:flex">
        <span className="rounded-full border border-[#c9a227]/30 bg-[#c9a227]/10 px-3 py-1 text-xs font-medium text-[#e5cc6a]">
          Live Market DB
        </span>
      </div>
    </header>
  );
}
