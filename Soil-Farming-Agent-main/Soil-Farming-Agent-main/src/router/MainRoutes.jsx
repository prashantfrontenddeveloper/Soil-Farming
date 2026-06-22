import { Routes, Route } from "react-router-dom";
import Home from "../Pages/Home";
import Soil from "../Pages/Soil";
import SoilDetail from "../Pages/SoilDetail";
import Distributors from "../Pages/Distributors";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AdminDashboard from "../Pages/AdminDashboard";
import ProtectedRoute from "../components/ProtectedRoute";

function MainRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* User-only routes (LOGIN REQUIRED) */}
      <Route
        path="/soil"
        element={
          <ProtectedRoute>
            <Soil />
          </ProtectedRoute>
        }
      />

      <Route
        path="/soil/:id"
        element={
          <ProtectedRoute>
            <SoilDetail />
          </ProtectedRoute>
        }
      />

      <Route
        path="/distributors"
        element={
          <ProtectedRoute>
            <Distributors />
          </ProtectedRoute>
        }
      />

      {/* Admin-only route */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute adminOnly={true}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default MainRoutes;
