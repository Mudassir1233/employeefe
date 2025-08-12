// src/layout/MainLayout.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Nav, Container, Button } from "react-bootstrap";

function MainLayout({ children }) {
  const navigate = useNavigate();
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>Employee Management</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              {user?.role?.toLowerCase() === "hr" && (
                <>
                  <Nav.Link as={Link} to="/hr/dashboard">Dashboard</Nav.Link>
                  <Nav.Link as={Link} to="/hr/attendance">Attendance</Nav.Link>
                </>
              )}
              {user?.role?.toLowerCase() === "employee" && (
                <>
                  <Nav.Link as={Link} to="/employee/dashboard">Dashboard</Nav.Link>
                  <Nav.Link as={Link} to="/employee/mark-attendance">Mark Attendance</Nav.Link>
                  <Nav.Link as={Link} to="/employee/my-attendance">My Attendance</Nav.Link>
                </>
              )}
            </Nav>
            <Button variant="outline-light" onClick={handleLogout}>
              Logout
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container className="mt-4">{children}</Container>
    </>
  );
}

export default MainLayout;
