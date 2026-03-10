import { Routes, Route } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import PrivateLayout from "./layouts/PrivateLayout";

import Dashboard from "./pages/Dashboard";
import Vehicles from "./pages/Vehicles";
import Categories from "./pages/Categories";
import Parts from "./pages/Parts";
import MarketIntel from "./pages/MarketIntel";
import MarketPlayers from "./pages/MarketPlayers";
import Login from "./pages/Login";

import AdminDashboard from "./pages/admin/AdminDashboard";
import VehicleManagement from "./pages/admin/VehicleManagement";
import CategoryManagement from "./pages/admin/CategoryManagement";
import PartCreation from "./pages/admin/PartCreation";
import Reports from "./pages/admin/Reports";
import AIChat from "./pages/admin/AIChat";
import Manufacturers from "./pages/admin/Manufacturers";
import Suppliers from "./pages/admin/Suppliers";
import BulkPartsUpload from "./pages/admin/BulkPartsUpload";

export default function AppRouter() {
  return (
    <Routes>

      {/* PUBLIC PLATFORM */}

      <Route path="/" element={<PublicLayout />}>

        <Route index element={<Dashboard />} />
        <Route path="vehicles" element={<Vehicles />} />
        <Route path="categories" element={<Categories />} />
        <Route path="parts" element={<Parts />} />
        <Route path="market-players" element={<MarketPlayers />} />
        <Route path="market-intelligence" element={<MarketIntel />} />
        <Route path="login" element={<Login />} />
      </Route>

      {/* PRIVATE PORTAL */}

      <Route path="/admin" element={<PrivateLayout />}>

        <Route index element={<AdminDashboard />} />
        <Route path="vehicles" element={<VehicleManagement />} />
        <Route path="categories" element={<CategoryManagement />} />
        <Route path="parts/create" element={<PartCreation />} />
        <Route path="reports" element={<Reports />} />
        <Route path="ai-chat" element={<AIChat />} />
        <Route path="manufacturers" element={<Manufacturers />} />
        <Route path="suppliers" element={<Suppliers />} />
        <Route path="bulk-upload" element={<BulkPartsUpload />} />
      </Route>

    </Routes>
  );
}