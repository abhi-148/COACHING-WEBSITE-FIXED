import { Navigate } from "react-router-dom";
import { getUser, isLoggedIn } from "../utils/auth";

/**
 * @param {ReactNode} children
 * @param {"student" | "admin"} role
 */
export default function ProtectedRoute({ children, role }) {
  const loggedIn = isLoggedIn();
  const user = getUser();

  // Not logged in → Auth page
  if (!loggedIn || !user) {
    return <Navigate to="/auth" replace />;
  }

  // Logged in but wrong role → redirect safely
  if (role && user.role !== role) {
    if (user.role === "admin") return <Navigate to="/admin/dashboard" replace />;
    return <Navigate to="/student/dashboard" replace />;
  }

  return children;
}
