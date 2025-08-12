import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Container, Alert } from "react-bootstrap";

const AttendancePage = () => {
  const [records, setRecords] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/hr/attendance", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRecords(res.data.attendance);
      } catch (err) {
        setError("Failed to fetch attendance data");
      }
    };

    fetchAttendance();
  }, []);

  return (
    <Container className="mt-4">
      <h2>All Employee Attendance</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Employee Name</th>
            <th>Date</th>
            <th>Arrival Time</th>
            <th>Departure Time</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record, idx) => (
            <tr key={idx}>
              <td>{record.employee?.name || "Unknown"}</td>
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

export default AttendancePage;
