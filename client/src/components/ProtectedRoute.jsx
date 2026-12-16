import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ roles, children }) {
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {}
  if (!localStorage.getItem("token") || !user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}