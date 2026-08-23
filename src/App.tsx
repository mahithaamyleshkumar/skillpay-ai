import {
  Navigate,
  Route,
  Routes,
} from "react-router";

import Landing from "./pages/Landing";

import DashboardLayout from "./layouts/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Services from "./pages/Services";
import Payments from "./pages/Payments";
import Activity from "./pages/Activity";
import AIHistory from "./pages/AIHistory";
import Settings from "./pages/Settings";

import MarketingStrategy from "./pages/MarketingStrategy";
import BusinessIdeas from "./pages/services/BusinessIdeas";
import SocialContent from "./pages/services/SocialContent";
import WebsiteBlueprint from "./pages/services/WebsiteBlueprint";

import SkillPayAgent from "./pages/SkillPayAgent";

export default function App() {
  return (
    <Routes>

      {/* =====================================================
          LANDING PAGE
      ===================================================== */}

      <Route
        path="/"
        element={<Landing />}
      />


      {/* =====================================================
          DASHBOARD
      ===================================================== */}

      <Route
        path="/dashboard"
        element={<DashboardLayout />}
      >

        {/* -------------------------------------------------
            DASHBOARD HOME
        ------------------------------------------------- */}

        <Route
          index
          element={<Dashboard />}
        />


        {/* =================================================
            AI SERVICES
        ================================================= */}

        <Route
          path="services"
          element={<Services />}
        />

        <Route
          path="services/marketing"
          element={<MarketingStrategy />}
        />

        <Route
          path="services/business"
          element={<BusinessIdeas />}
        />

        <Route
          path="services/social"
          element={<SocialContent />}
        />

        <Route
          path="services/website"
          element={<WebsiteBlueprint />}
        />


        {/* =================================================
            SKILLPAY AGENT
        ================================================= */}

        <Route
          path="agent"
          element={<SkillPayAgent />}
        />


        {/* =================================================
            PAYMENTS
        ================================================= */}

        <Route
          path="payments"
          element={<Payments />}
        />


        {/* =================================================
            ACTIVITY
        ================================================= */}

        <Route
          path="activity"
          element={<Activity />}
        />


        {/* =================================================
            AI HISTORY
        ================================================= */}

        <Route
          path="history"
          element={<AIHistory />}
        />


        {/* =================================================
            SETTINGS
        ================================================= */}

        <Route
          path="settings"
          element={<Settings />}
        />

      </Route>


      {/* =====================================================
          FALLBACK
      ===================================================== */}

      <Route
        path="*"
        element={
          <Navigate
            to="/"
            replace
          />
        }
      />

    </Routes>
  );
}