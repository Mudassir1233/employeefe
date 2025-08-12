import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function RegisterEmployeePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
  });
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const { name, email, password } = formData;
      const res = await axios.post(
  "http://localhost:5000/api/hr/register-employee",
  { name, email, password },
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

      setSuccessMessage("Employee registered successfully!");
      setFormData({ name: "", email: "", password: "", role: "employee" });
    } catch (err) {
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-dark text-white text-center">
          <h4>Register New Employee</h4>
        </div>
        <div className="card-body">
          {successMessage && (
            <div className="alert alert-success">{successMessage}</div>
          )}
          <form onSubmit={handleRegister}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                name="email"
                type="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                name="password"
                type="password"
                className="form-control"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-success w-100">
              Register Employee
            </button>
          </form>
        </div>
        <div className="card-footer text-center">
          <button
            className="btn btn-secondary m-2"
            onClick={() => navigate("/hr-dashboard")}
          >
            Back to Dashboard
          </button>
          <button
            className="btn btn-info m-2"
            onClick={() => navigate("/view-attendance")}
          >
            View Attendance
          </button>
          <button
            className="btn btn-danger m-2"
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default RegisterEmployeePage;
