
import { Link, NavLink } from "react-router-dom";
import Button from "./Button";
import "./Navbar.css";

function Navbar() {
    return (
        <header className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    Event<span>Hub</span>
                </Link>

                <nav className="navbar-links">
                    <NavLink to="/" end>
                        Home
                    </NavLink>

                    <NavLink to="/login">
                        Login
                    </NavLink>

                    <NavLink to="/my-tickets">
                        My Tickets
                    </NavLink>

                    <Button
                        onClick={() => window.location.href = "/register"}
                        size="medium"
                    >
                        Get Started
                    </Button>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;
