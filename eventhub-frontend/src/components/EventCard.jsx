
import "./EventCard.css";

function EventCard({
    title,
    date,
    location,
    description,
    onClick,
    source,
    sourceName,
    externalUrl,
    image
}) {
    return (
        <article className="event-card">
            {image && (
                <img
                    src={image}
                    alt={title}
                    className="event-card-image"
                />
            )}

            <div className="event-card-content">

                <span className="event-source">
                    {sourceName || "EventHub"}
                </span>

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

                {source === "openagenda" && externalUrl ? (
                    <a
                        href={externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="event-card-button"
                    >
                        View Original Event
                    </a>
                ) : (
                    <button
                        type="button"
                        className="event-card-button"
                        onClick={onClick}
                    >
                        View Event
                    </button>
                )}

            </div>
        </article>
    );
}

export default EventCard;
