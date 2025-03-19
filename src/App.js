import React from 'react';
import { BrowserRouter as Router, Route, Routes, NavLink } from 'react-router-dom'; // Removed useMatch
import { Navbar, Nav, Container } from 'react-bootstrap';
import AnalysisForm from './AnalysisForm';
import Home from './Home';

function App() {
  return (
    <Router>
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top" style={{ boxShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
        <Container>
          <Navbar.Brand as={NavLink} to="/" style={{ fontWeight: 'bold', color: '#00C4B4' }}>VitalEdge</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link
                as={NavLink}
                to="/"
                style={({ isActive }) => ({
                  color: isActive ? '#007BFF' : '#FFF',
                  fontWeight: 'bold',
                  transition: 'color 0.3s ease'
                })}
              >
                Home
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to="/analysis"
                style={({ isActive }) => ({
                  color: isActive ? '#007BFF' : '#FFF',
                  fontWeight: 'bold',
                  transition: 'color 0.3s ease'
                })}
              >
                Health Analysis
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analysis" element={<AnalysisForm />} />
      </Routes>
    </Router>
  );
}

export default App;