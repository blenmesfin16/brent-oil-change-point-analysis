import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';

const SummaryStats = ({ summary }) => {
  if (!summary) return <p>No data available</p>;

  const stats = [
    { label: 'Total Records', value: summary.total_records || 0 },
    { label: 'Mean Price', value: `$${summary.price_stats?.mean || 0}` },
    { label: 'Min Price', value: `$${summary.price_stats?.min || 0}` },
    { label: 'Max Price', value: `$${summary.price_stats?.max || 0}` },
    { label: 'Events', value: summary.events_count || 0 },
  ];

  return (
    <Row>
      {stats.map((stat, index) => (
        <Col key={index} md={2} sm={4} xs={6} className="mb-3">
          <Card className="text-center h-100">
            <Card.Body>
              <Card.Title style={{ fontSize: '14px', color: '#666' }}>
                {stat.label}
              </Card.Title>
              <Card.Text style={{ fontSize: '20px', fontWeight: 'bold' }}>
                {stat.value}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default SummaryStats;