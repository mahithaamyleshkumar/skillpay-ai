import { Outlet } from "react-router";
import Sidebar from "../components/dashboard/Sidebar";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">

      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <Sidebar />

      {/* =====================================================
          MAIN DASHBOARD AREA
      ===================================================== */}

      <div className="min-h-screen md:ml-64">

        <main className="min-h-screen w-full overflow-x-hidden">

          {/* 
            IMPORTANT:
            React Router renders all nested dashboard
            pages here.

            Examples:
            /dashboard
            /dashboard/services
            /dashboard/services/marketing
            /dashboard/services/business
            /dashboard/services/social
            /dashboard/services/website
            /dashboard/agent
            /dashboard/payments
            /dashboard/activity
            /dashboard/history
            /dashboard/settings
          */}

          <Outlet />

        </main>

      </div>

    </div>
  );
}