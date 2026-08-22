import { Outlet } from "react-router";
import Sidebar from "../components/dashboard/Sidebar";
import WalletConnect from "../components/WalletConnect";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main application area */}
      <div className="min-h-screen md:ml-64">
        {/* Top navigation */}
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/10 bg-[#050505]/90 px-5 backdrop-blur-xl md:px-8">
          
          {/* Mobile / desktop title */}
          <div className="flex items-center">
            <span className="text-sm font-medium text-zinc-400">
              SkillPay AI
            </span>
          </div>

          {/* Wallet */}
          <div className="flex items-center">
            <WalletConnect />
          </div>
        </header>

        {/* Page content */}
        <main className="min-h-[calc(100vh-4rem)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}