
import "./Button.css";

function Button({
    children,
    type = "button",
    variant = "primary",
    size = "medium",
    onClick,
    disabled = false,
    className = ""
}) {
    return (
        <button
            type={type}
            className={`btn btn-${variant} btn-${size} ${className}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}

export default Button;
