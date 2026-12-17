
import "./Alert.css";

function Alert({ type = "info", message, onClose }) {
    if (!message) return null;

    return (
        <div className={`alert alert-${type}`} role="alert">
            <span>{message}</span>

            {onClose && (
                <button
                    type="button"
                    className="alert-close"
                    onClick={onClose}
                    aria-label="Close message"
                >
                    &times;
                </button>
            )}
        </div>
    );
}

export default Alert;
