// src/pages/AttendancePage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MainLayout from "../components/MainLayout";

function AttendancePage() {
  const navigate = useNavigate();
  const [attendanceRecords, setAttendanceRecords] = useState([]);

  useEffect(() => {
    const fetchAttendance = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Unauthorized. Please login again.");
        navigate("/login");
        return;
      }

      try {
        const response = await axios.get("http://localhost:5000/api/hr/attendance", {
          headers: { Authorization: token },
        });
        setAttendanceRecords(response.data || []);
      } catch (error) {
        alert("Failed to fetch attendance records.");
        setAttendanceRecords([]);
      }
    };

    fetchAttendance();
  }, [navigate]);

  const getStatusStyle = (status) => {
    if (status.toLowerCase() === "late") {
      return { backgroundColor: "#f8d7da", fontWeight: "bold" };
    }
    if (status.toLowerCase() === "overtime") {
      return { backgroundColor: "#d4edda", fontWeight: "bold" };
    }
    return {};
  };

  return (
    <MainLayout>
      <div className="container mt-4">
        <h4 className="mb-4">Attendance Records</h4>
        <table className="table table-bordered text-center">
          <thead className="thead-dark">
            <tr>
              <th>Employee</th>
              <th>Arrival Time</th>
              <th>Departure Time</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendanceRecords.length > 0 ? (
              attendanceRecords.map((record, index) => (
                <tr key={index}>
                  <td>{record.employeeName}</td>
                  <td>{record.arrivalTime}</td>
                  <td>{record.departureTime}</td>
                  <td>{record.date}</td>
                  <td style={getStatusStyle(record.status)}>{record.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No attendance records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
}

export default AttendancePage;
