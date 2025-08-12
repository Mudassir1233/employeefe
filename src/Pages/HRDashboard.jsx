// src/pages/HRDashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import WelcomeCard from "../components/WelcomeCard";
import MainLayout from "../components/MainLayout";

function HRDashboard() {
  const navigate = useNavigate();

  const handleRegister = () => navigate("/register-employee");
  const handleViewAttendance = () => navigate("/attendance");
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <MainLayout>
      <WelcomeCard
        onRegister={handleRegister}
        onViewAttendance={handleViewAttendance}
        onLogout={handleLogout}
      />
    </MainLayout>
  );
}

export default HRDashboard;
