import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EmployeeDashboard() {
  const [arrivalTime, setArrivalTime] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Unauthorized. Please login again.");
      navigate("/");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/employees/mark-attendance",
        {
          arrivalTime,
          departureTime
        },
        {
          headers: {
            Authorization: token
          }
        }
      );

      alert("Attendance marked successfully.");
      setArrivalTime("");
      setDepartureTime("");
    } catch (error) {
      alert("Error submitting attendance.");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto", padding: "20px" }}>
      <h2>Employee Dashboard</h2>

      <label>Arrival Time:</label>
      <input
        type="time"
        value={arrivalTime}
        onChange={e => setArrivalTime(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <label>Departure Time:</label>
      <input
        type="time"
        value={departureTime}
        onChange={e => setDepartureTime(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <button
        onClick={handleSubmit}
        style={{ width: "100%", padding: "10px" }}
      >
        Submit Attendance
      </button>
    </div>
  );
}

export default EmployeeDashboard;
