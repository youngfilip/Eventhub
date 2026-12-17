
import "./EventCard.css";

function EventCard({
    title,
    date,
    location,
    description,
    onClick
}) {
    return (
        <article className="event-card">
            <div className="event-card-content">
                <h3>{title}</h3>

                <p className="event-date">
                    {date}
                </p>

                <p className="event-location">
                    {location}
                </p>

                <p className="event-description">
                    {description}
                </p>

                <button
                    type="button"
                    className="event-card-button"
                    onClick={onClick}
                >
                    View Event
                </button>
            </div>
        </article>
    );
}

export default EventCard;
