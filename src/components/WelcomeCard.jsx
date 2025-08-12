import React from "react";

function WelcomeCard({ onRegister, onViewAttendance, onLogout }) {
  return (
    <div className="card text-center m-4 shadow">
      <div className="card-header bg-dark text-white">
        Employee Management System
      </div>
      <div className="card-body">
        <h5 className="card-title">Welcome HR</h5>
        <p className="card-text">You can now register employees and view data.</p>
        <div className="d-grid gap-2 d-md-block">
          <button className="btn btn-success m-2" onClick={onRegister}>
            Register Employee
          </button>
          <button className="btn btn-info m-2" onClick={onViewAttendance}>
            View Attendance
          </button>
          <button className="btn btn-danger m-2" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default WelcomeCard;
