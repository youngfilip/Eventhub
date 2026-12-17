
import { Link } from "react-router-dom";

function Home() {
    return (
        <div>
            <h1>Welcome to EventHub</h1>
            <p>Discover events. Book tickets. Create experiences.</p>

            <nav>
                <Link to="/login">Login</Link>
                {" | "}
                <Link to="/register">Create an Account</Link>
            </nav>
        </div>
    );
}

export default Home;
