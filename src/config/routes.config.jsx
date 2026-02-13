// src/config/routes.config.js

// PUBLIC
import Home from "../pages/public/Home";
import Login from "../pages/public/Login";

// ADMIN
import AdminDashboard from "../pages/admin/Dashboard";
import AdminLeads from "../pages/admin/Leads";
import AdminFollowups from "../pages/admin/Followups";
import AdminAgents from "../pages/admin/Agents";
import AdminReports from "../pages/admin/Reports";
import Campaigns from "../pages/admin/Campaigns";
import Ads from "../pages/admin/Ads";
import SEO from "../pages/admin/SEO";
import Content from "../pages/admin/Content";
import Referrals from "../pages/admin/Referrals";
import Planner from "../pages/admin/Planner";
import OwnerBrief from "../pages/admin/OwnerBrief";
import Settings from "../pages/admin/Settings";

// AGENT
import AgentDashboard from "../pages/agent/Dashboard";
import AgentLeads from "../pages/agent/Leads";
import AgentFollowups from "../pages/agent/Followups";
import AgentScripts from "../pages/agent/Scripts";
import AgentPerformance from "../pages/agent/Performance";

export const publicRoutes = [
  { path: "/", element: <Home /> },
  { path: "/login", element: <Login /> },
];

export const adminRoutes = [
  { path: "/admin", element: <AdminDashboard /> },
  { path: "/admin/leads", element: <AdminLeads /> },
  { path: "/admin/followups", element: <AdminFollowups /> },
  { path: "/admin/agents", element: <AdminAgents /> },
  { path: "/admin/reports", element: <AdminReports /> },
  { path: "/admin/campaigns", element: <Campaigns /> },
  { path: "/admin/ads", element: <Ads /> },
  { path: "/admin/seo", element: <SEO /> },
  { path: "/admin/content", element: <Content /> },
  { path: "/admin/referrals", element: <Referrals /> },
  { path: "/admin/planner", element: <Planner /> },
  { path: "/admin/brief", element: <OwnerBrief /> },
  { path: "/admin/settings", element: <Settings /> },
];

export const agentRoutes = [
  { path: "/agent", element: <AgentDashboard /> },
  { path: "/agent/leads", element: <AgentLeads /> },
  { path: "/agent/followups", element: <AgentFollowups /> },
  { path: "/agent/scripts", element: <AgentScripts /> },
  { path: "/agent/performance", element: <AgentPerformance /> },
];
