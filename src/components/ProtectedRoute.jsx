// src/components/protectedroute.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ role }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // If not logged in → redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If a role is specified and it doesn't match → redirect to login
  if (role && user.role?.toLowerCase() !== role.toLowerCase()) {
    return <Navigate to="/login" replace />;
  }

  // If all checks pass → render the page
  return <Outlet />;
}

export default ProtectedRoute;
