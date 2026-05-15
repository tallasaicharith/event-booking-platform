import React from 'react';
import EventCard from './EventCard';
import EmptyState from '../common/EmptyState';
import './EventList.css';

const EventList = ({ events, layout = 'grid' }) => {
  if (!events || events.length === 0) {
    return (
      <EmptyState 
        title="No events found" 
        message="We couldn't find any events matching your current filters. Try adjusting your search criteria."
      />
    );
  }

  return (
    <div className={`event-list ${layout}`}>
      {events.map(event => (
        <EventCard key={event.id} event={event} layout={layout} />
      ))}
    </div>
  );
};

export default EventList;
