import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

export function PlatformLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0a1628]">
      <Sidebar />
      <div className="lg:pl-64">
        <TopBar />
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
