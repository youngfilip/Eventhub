
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import api from "../../services/api";
import Loader from "../../components/Loader";
import Alert from "../../components/Alert";

import "./EventDetails.css";

function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [selectedTickets, setSelectedTickets] = useState({});
  const [attendeeName, setAttendeeName] = useState("");
  const [attendeeEmail, setAttendeeEmail] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [loading, setLoading] = useState(true);
  const [ticketsLoading, setTicketsLoading] = useState(true);
  const [error, setError] = useState("");
  const [ticketsError, setTicketsError] = useState("");

  const handleTicketQuantityChange = (ticketId, quantity) => {
    const selectedQuantity = Number(quantity);

    setSelectedTickets((previous) => ({
      ...previous,
      [ticketId]: selectedQuantity
    }));
  };

  const selectedTicketItems = tickets.filter(
    (ticket) => selectedTickets[ticket._id] > 0
  );

  const totalAmount = selectedTicketItems.reduce(
    (total, ticket) =>
      total + ticket.price * selectedTickets[ticket._id],
    0
  );

  const handleCheckout = async () => {
    setCheckoutError("");

    if (!attendeeName.trim() || !attendeeEmail.trim()) {
      setCheckoutError("Please enter your name and email address.");
      return;
    }

    if (selectedTicketItems.length === 0) {
      setCheckoutError("Please select at least one ticket.");
      return;
    }

    try {
      setCheckoutLoading(true);

      // Create the attendee order
      const orderResponse = await api.post("/orders", {
        eventId: id,
        attendeeName: attendeeName.trim(),
        attendeeEmail: attendeeEmail.trim(),
        paymentMethod: "paystack",
        tickets: selectedTicketItems.map((ticket) => ({
          ticketId: ticket._id,
          quantity: selectedTickets[ticket._id]
        }))
      });

      const orderId = orderResponse.data.order._id;

      // Initialize Paystack payment
      const paymentResponse = await api.post("/paystack/initialize", {
        orderId
      });

      // Redirect to Paystack
      window.location.href = paymentResponse.data.authorizationUrl;

    } catch (error) {
      setCheckoutError(
        error.response?.data?.message ||
        "Unable to start checkout. Please try again."
      );

      setCheckoutLoading(false);
    }
  };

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

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await api.get(
          `/tickets/event/${id}/public`
        );

        setTickets(response.data.tickets);
      } catch (error) {
        setTicketsError(
          error.response?.data?.message ||
          "Unable to load ticket categories."
        );
      } finally {
        setTicketsLoading(false);
      }
    };

    fetchTickets();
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

      <section className="event-ticket-section">
        <h2>Choose Your Tickets</h2>

        {ticketsLoading ? (
          <Loader message="Loading ticket categories..." />
        ) : ticketsError ? (
          <Alert type="error" message={ticketsError} />
        ) : tickets.length === 0 ? (
          <Alert
            type="info"
            message="No ticket categories are currently available."
          />
        ) : (
          <div className="event-ticket-list">
            {tickets.map((ticket) => (
              <div
                className={`event-ticket-card ${selectedTickets[ticket._id] > 0 ? "selected" : ""
                  }`}
                key={ticket._id}
              >
                <h3>{ticket.name}</h3>

                <p>{ticket.description}</p>

                <strong>
                  {ticket.price.toLocaleString()} {event.currency || "NGN"}
                </strong>

                <p>
                  {ticket.quantityAvailable} tickets available
                </p>

                <label>
                  Quantity:

                  <input
                    type="number"
                    min="0"
                    max={ticket.quantityAvailable}
                    value={selectedTickets[ticket._id] || 0}
                    onChange={(e) =>
                      handleTicketQuantityChange(
                        ticket._id,
                        Math.min(
                          Math.max(0, Number(e.target.value)),
                          ticket.quantityAvailable
                        )
                      )
                    }
                    disabled={ticket.quantityAvailable === 0}
                  />
                </label>
              </div>
            ))}
          </div>
        )}

        {selectedTicketItems.length > 0 && (
          <div className="attendee-checkout-form">
            <h2>Attendee Details</h2>

            <label>
              Full Name:

              <input
                type="text"
                value={attendeeName}
                onChange={(e) => setAttendeeName(e.target.value)}
                placeholder="Enter your full name"
              />
            </label>

            <label>
              Email Address:

              <input
                type="email"
                value={attendeeEmail}
                onChange={(e) => setAttendeeEmail(e.target.value)}
                placeholder="Enter your email address"
              />
            </label>
          </div>
        )}
        <div className="ticket-order-summary">
          <h2>Order Summary</h2>

          {selectedTicketItems.map((ticket) => (
            <div className="ticket-summary-item" key={ticket._id}>
              <span>
                {ticket.name} × {selectedTickets[ticket._id]}
              </span>

              <strong>
                {(ticket.price * selectedTickets[ticket._id]).toLocaleString()}{" "}
                {event.currency || "NGN"}
              </strong>
            </div>
          ))}

          <div className="ticket-summary-total">
            <strong>Total:</strong>

            <strong>
              {totalAmount.toLocaleString()} {event.currency || "NGN"}
            </strong>
          </div>
        </div>

        {checkoutError && (
          <Alert type="error" message={checkoutError} />
        )}

        <button
          type="button"
          className="checkout-button"
          onClick={handleCheckout}
          disabled={checkoutLoading}
        >
          {checkoutLoading ? "Redirecting to Paystack..." : "Proceed to Payment"}
        </button>
      </section>
    </div>

  );


}

export default EventDetails;
