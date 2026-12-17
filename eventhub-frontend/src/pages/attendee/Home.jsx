
import { useState } from "react";
import { Link } from "react-router-dom";

import SearchBar from "../../components/SearchBar";
import EventGrid from "../../components/EventGrid";
import Button from "../../components/Button";

import "./Home.css";

function Home() {
    const [searchTerm, setSearchTerm] = useState("");

    const sampleEvents = [
        {
            id: 1,
            title: "EventHub Technology Summit 2027",
            date: "April 15, 2027",
            location: "Lagos, Nigeria",
            description: "Explore technology, innovation and the future of digital transformation."
        },
        {
            id: 2,
            title: "Business Growth Conference",
            date: "May 20, 2027",
            location: "Abuja, Nigeria",
            description: "Connect with entrepreneurs and discover new business opportunities."
        },
        {
            id: 3,
            title: "Creative Arts Festival",
            date: "June 10, 2027",
            location: "Ibadan, Nigeria",
            description: "Celebrate creativity, music, art and cultural expression."
        }
    ];

    const filteredEvents = sampleEvents.filter((event) =>
        `${event.title} ${event.location} ${event.description}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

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

                <EventGrid events={filteredEvents} />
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
