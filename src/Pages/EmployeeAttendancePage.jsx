import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button, Table, Container, Alert } from "react-bootstrap";

const EmployeeAttendancePage = () => {
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchAttendance = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/employee/my-attendance", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAttendanceRecords(res.data.attendance);
    } catch (err) {
      setError("Failed to load attendance records.");
    }
  };

  const markArrival = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/employee/attendance/arrival",
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setMessage("Arrival marked successfully.");
      fetchAttendance();
    } catch (err) {
      setError("Failed to mark arrival.");
    }
  };

  const markDeparture = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/employee/attendance/departure",
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setMessage("Departure marked successfully.");
      fetchAttendance();
    } catch (err) {
      setError("Failed to mark departure.");
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  return (
    <Container className="mt-4">
      <h2>My Attendance</h2>
      {message && <Alert variant="success">{message}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}

      <div className="mb-3">
        <Button variant="success" onClick={markArrival} className="me-2">
          Mark Arrival
        </Button>
        <Button variant="warning" onClick={markDeparture}>
          Mark Departure
        </Button>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Date</th>
            <th>Arrival Time</th>
            <th>Departure Time</th>
          </tr>
        </thead>
        <tbody>
          {attendanceRecords.map((record, idx) => (
            <tr key={idx}>
              <td>{new Date(record.date).toLocaleDateString()}</td>
              <td>{record.arrivalTime ? new Date(record.arrivalTime).toLocaleTimeString() : "—"}</td>
              <td>{record.departureTime ? new Date(record.departureTime).toLocaleTimeString() : "—"}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default EmployeeAttendancePage;
