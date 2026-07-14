import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Navbar, Nav } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import PriceChart from './components/PriceChart';
import EventList from './components/EventList';
import SummaryStats from './components/SummaryStats';
import ChangePointDisplay from './components/ChangePointDisplay';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [summary, setSummary] = useState(null);
  const [changePoint, setChangePoint] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [summaryRes, changePointRes, eventsRes] = await Promise.all([
        axios.get(`${API_URL}/summary`),
        axios.get(`${API_URL}/change-point`),
        axios.get(`${API_URL}/events`)
      ]);

      setSummary(summaryRes.data);
      setChangePoint(changePointRes.data);
      setEvents(eventsRes.data.data || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <h2>Loading dashboard...</h2>
        <p>Please wait while data is being loaded.</p>
      </div>
    );
  }

  return (
    <div className="App">
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#">
            🛢️ Brent Oil Price Analysis
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#" active>Dashboard</Nav.Link>
              <Nav.Link href="#events">Events</Nav.Link>
              <Nav.Link href="#analysis">Analysis</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="mt-4">
        {/* Summary Statistics */}
        <Row className="mb-4">
          <Col>
            <SummaryStats summary={summary} />
          </Col>
        </Row>

        {/* Change Point Display */}
        {changePoint && (
          <Row className="mb-4">
            <Col>
              <ChangePointDisplay changePoint={changePoint} />
            </Col>
          </Row>
        )}

        {/* Price Chart */}
        <Row className="mb-4">
          <Col lg={8} md={12}>
            <Card>
              <Card.Header>
                <h5>📈 Brent Oil Price History</h5>
              </Card.Header>
              <Card.Body>
                <PriceChart apiUrl={API_URL} changePoint={changePoint} />
              </Card.Body>
            </Card>
          </Col>

          {/* Events List */}
          <Col lg={4} md={12}>
            <Card>
              <Card.Header>
                <h5>📋 Key Events</h5>
              </Card.Header>
              <Card.Body>
                <EventList events={events} />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;