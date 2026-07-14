import React from 'react';
import { Card, Row, Col, Badge } from 'react-bootstrap';

const ChangePointDisplay = ({ changePoint }) => {
  if (!changePoint) return <p>No change point data available</p>;

  const { change_point, impact, nearby_events } = changePoint;

  return (
    <Card className="border-primary">
      <Card.Header className="bg-primary text-white">
        <h5 className="mb-0">📍 Change Point Detected</h5>
      </Card.Header>
      <Card.Body>
        <Row>
          <Col md={6}>
            <h6>Change Point Details</h6>
            <p><strong>Date:</strong> {change_point?.date || 'N/A'}</p>
            <p><strong>Index:</strong> {change_point?.index || 'N/A'}</p>
          </Col>
          <Col md={6}>
            <h6>Impact Quantification</h6>
            <p><strong>Before Mean:</strong> ${impact?.before_mean || 0}</p>
            <p><strong>After Mean:</strong> ${impact?.after_mean || 0}</p>
            <p>
              <strong>Change:</strong> ${impact?.absolute_change || 0}
              <Badge 
                bg={impact?.direction === 'increase' ? 'success' : 'danger'}
                className="ms-2"
              >
                {impact?.direction === 'increase' ? '📈' : '📉'} {Math.abs(impact?.percent_change || 0)}%
              </Badge>
            </p>
          </Col>
        </Row>

        {nearby_events && nearby_events.length > 0 && (
          <div className="mt-3">
            <h6>Nearby Events</h6>
            <ul className="list-unstyled">
              {nearby_events.slice(0, 5).map((event, idx) => (
                <li key={idx} className="mb-1">
                  <Badge bg="info" className="me-2">
                    {event.event_type}
                  </Badge>
                  {event.event_name}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default ChangePointDisplay;