import React, { useState } from 'react';
import { ListGroup, Badge, Form } from 'react-bootstrap';

const EventList = ({ events }) => {
  const [filter, setFilter] = useState('all');

  if (!events || events.length === 0) {
    return <p>No events available</p>;
  }

  const getEventTypeColor = (type) => {
    const colors = {
      'Conflict': 'danger',
      'Sanctions': 'warning',
      'OPEC Policy': 'info',
      'Policy': 'primary',
      'Economic': 'success'
    };
    return colors[type] || 'secondary';
  };

  const filteredEvents = filter === 'all' 
    ? events 
    : events.filter(e => e.event_type === filter);

  const eventTypes = ['all', ...new Set(events.map(e => e.event_type))];

  return (
    <div>
      <Form.Select 
        className="mb-3" 
        value={filter} 
        onChange={(e) => setFilter(e.target.value)}
      >
        {eventTypes.map(type => (
          <option key={type} value={type}>
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </option>
        ))}
      </Form.Select>

      <ListGroup style={{ maxHeight: '300px', overflowY: 'auto' }}>
        {filteredEvents.slice(0, 10).map((event, index) => (
          <ListGroup.Item key={index}>
            <div>
              <strong>{event.event_name}</strong>
              <Badge bg={getEventTypeColor(event.event_type)} className="ms-2">
                {event.event_type}
              </Badge>
              <br />
              <small className="text-muted">
                {new Date(event.event_date).toLocaleDateString()}
              </small>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
};

export default EventList;