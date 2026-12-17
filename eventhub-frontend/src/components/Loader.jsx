
import "./Loader.css";

function Loader({ message = "Please wait..." }) {
    return (
        <div className="loader-container">
            <div className="loader-spinner"></div>
            <p>{message}</p>
        </div>
    );
}

export default Loader;
