
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import api from "../../services/api";
import Loader from "../../components/Loader";
import Alert from "../../components/Alert";

import "./EventDetails.css";

function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await api.get(`/events/${id}`);
        setEvent(response.data.event);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load event details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  if (loading) {
    return <Loader message="Loading event details..." />;
  }

  if (error) {
    return (
      <div className="event-details-page">
        <Alert type="error" message={error} />
        <Link to="/">Back to Events</Link>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="event-details-page">
        <Alert
          type="info"
          message="This event could not be found."
        />
        <Link to="/">Back to Events</Link>
      </div>
    );
  }

  return (
    <div className="event-details-page">
      <Link to="/" className="back-to-events">
        &larr; Back to Events
      </Link>

      <article className="event-details-content">

        {event.image && (
          <img
            src={event.image}
            alt={event.title}
            className="event-details-image"
          />
        )}

        <div className="event-details-body">

          <span className="event-details-source">
            EventHub
          </span>

          <h1>{event.title}</h1>

          <div className="event-details-info">
            <p>
              <strong>Date:</strong>{" "}
              {new Date(event.date).toLocaleDateString(
                "en-US",
                {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                }
              )}
            </p>

            <p>
              <strong>Time:</strong> {event.time}
            </p>

            <p>
              <strong>Location:</strong> {event.location}
            </p>
          </div>

          <div className="event-details-description">
            <h2>About This Event</h2>
            <p>{event.description}</p>
          </div>

        </div>
      </article>
    </div>
  );


}

export default EventDetails;
