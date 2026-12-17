
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        Event<span>Hub</span>
                    </Link>

                    <p>
                        Discover events. Book tickets.
                        Create unforgettable experiences.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Create Account</Link>
                </div>

                <div className="footer-contact">
                    <h3>Get in Touch</h3>
                    <p>Have questions? We're here to help.</p>
                    <a href="mailto:support@eventhub.com">
                        support@eventhub.com
                    </a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} EventHub.
                    All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
