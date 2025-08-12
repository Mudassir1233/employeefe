import React, { useState } from "react";
import axios from "axios";
import MainLayout from "../components/MainLayout";

function MarkAttendancePage() {
  const [message, setMessage] = useState("");

  const handleMark = async (type) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Unauthorized. Please login again.");
      return;
    }

    try {
      const endpoint =
        type === "arrival"
          ? "http://localhost:5000/api/employee/mark-arrival"
          : "http://localhost:5000/api/employee/mark-departure";

      const response = await axios.post(
        endpoint,
        {},
        {
          headers: { Authorization: token },
        }
      );

      setMessage(response.data.message || `${type} marked successfully!`);
    } catch (error) {
      setMessage("Failed to mark attendance. Please try again.");
    }
  };

  return (
    <MainLayout>
      <div className="container mt-4 text-center">
        <h2>Mark Your Attendance</h2>

        <div className="my-4">
          <button
            className="btn btn-success m-2"
            onClick={() => handleMark("arrival")}
          >
            Mark Arrival
          </button>
          <button
            className="btn btn-primary m-2"
            onClick={() => handleMark("departure")}
          >
            Mark Departure
          </button>
        </div>

        {message && (
          <div className="alert alert-info mt-3" role="alert">
            {message}
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default MarkAttendancePage;
