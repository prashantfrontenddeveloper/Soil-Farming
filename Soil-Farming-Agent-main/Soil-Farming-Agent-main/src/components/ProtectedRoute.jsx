import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { Context } from "../Context/Context";

function ProtectedRoute({ children, adminOnly = false }) {
  const { currentUser, isAdmin, loading } = useContext(Context);

  // Wait until auth & role are loaded
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // ❌ Not logged in → Login page
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // ❌ Logged in but not admin → Block admin routes
  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  // ✅ Allowed
  return children;
}

export default ProtectedRoute;
