import {
  Navigate,
  Route,
  Routes,
} from "react-router";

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
import Landing from "./pages/Landing";

export default function App() {
  return (
    <Routes>

      {/* =====================================================
          ROOT
      ===================================================== */}

<Route
  path="/"
  element={<Landing />}
/>


      <Route
        path="/"
        element={
          <Navigate
            to="/dashboard"
            replace
          />
        }
      />

      {/* =====================================================
          DASHBOARD LAYOUT
      ===================================================== */}

      <Route
        path="/dashboard"
        element={<DashboardLayout />}
      >

        {/* Dashboard */}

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

        {/* Marketing Strategy */}

        <Route
          path="services/marketing"
          element={<MarketingStrategy />}
        />

        {/* Business Ideas */}

        <Route
          path="services/business"
          element={<BusinessIdeas />}
        />

        {/* Social Content */}

        <Route
          path="services/social"
          element={<SocialContent />}
        />

        {/* Website Blueprint */}

        <Route
          path="services/website"
          element={<WebsiteBlueprint />}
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
            to="/dashboard"
            replace
          />
        }
      />

    </Routes>
  );
}