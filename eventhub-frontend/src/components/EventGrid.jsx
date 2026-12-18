
import EventCard from "./EventCard";
import "./EventGrid.css";

function EventGrid({ events = [], onEventClick }) {
  if (events.length === 0) {
    return (
      <p className="no-events">
        No events available at the moment.
      </p>
    );
  }

  return (
    <div className="event-grid">
      {events.map((event) => (
        <EventCard
          key={event._id || event.id}
          title={event.title}
          date={event.date}
          location={event.location}
          description={event.description}
          source={event.source}
          sourceName={event.sourceName}
          externalUrl={event.externalUrl}
          image={event.image}
          onClick={() => onEventClick?.(event)}
        />
      ))}
    </div>
  );
}

export default EventGrid;
