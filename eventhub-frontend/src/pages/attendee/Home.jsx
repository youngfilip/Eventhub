
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../../services/api";
import SearchBar from "../../components/SearchBar";
import EventGrid from "../../components/EventGrid";
import Button from "../../components/Button";
import Loader from "../../components/Loader";
import Alert from "../../components/Alert";

import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.get("/external-events/discover");
        setEvents(response.data.events || []);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load events. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents = events.filter((event) =>
    `${event.title || ""} ${event.location || ""} ${event.description || ""}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const formattedEvents = filteredEvents.map((event) => ({
    ...event,
    date: new Date(event.date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    })
  }));

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tagline">
            DISCOVER. CONNECT. EXPERIENCE.
          </span>

          <h1>
            Discover Events.
            <br />
            Create Memories.
          </h1>

          <p>
            Find exciting events around you, book your tickets
            and be part of unforgettable experiences.
          </p>

          <div className="hero-actions">
            <Link to="/register">
              <Button size="large">
                Get Started
              </Button>
            </Link>

            <a href="#featured-events">
              <Button variant="outline" size="large">
                Explore Events
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="search-section">
        <h2>Find Your Next Experience</h2>

        <p>
          Search for events by name, location or keywords.
        </p>

        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search events or locations..."
        />
      </section>

      {/* Featured Events */}
      <section
        className="featured-events-section"
        id="featured-events"
      >
        <div className="section-heading">
          <div>
            <h2>Explore Events</h2>
            <p>Discover experiences worth attending.</p>
          </div>
        </div>

        {loading && <Loader message="Loading events..." />}

        {!loading && error && (
          <Alert type="error" message={error} />
        )}

        {!loading && !error && (
          <EventGrid
            events={formattedEvents}
            onEventClick={(event) => {
              if (event.source === "eventhub" && event._id) {
                navigate(`/events/${event._id}`);
              }
            }}
          />
        )}
      </section>

      {/* Organiser Section */}
      <section className="organiser-section">
        <div>
          <h2>Have an Event to Host?</h2>

          <p>
            Bring your ideas to life. Create your event,
            manage ticket sales and connect with your audience
            using EventHub.
          </p>
        </div>

        <Link to="/register">
          <Button variant="secondary" size="large">
            Become an Organiser
          </Button>
        </Link>
      </section>

    </div>
  );
}

export default Home;
