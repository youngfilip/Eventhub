
import "./FormContainer.css";

function FormContainer({
    title,
    subtitle,
    children,
    onSubmit,
    className = ""
}) {
    return (
        <div className="form-container">
            <div className={`form-card ${className}`}>
                <div className="form-header">
                    <h2>{title}</h2>
                    {subtitle && <p>{subtitle}</p>}
                </div>

                <form onSubmit={onSubmit}>
                    {children}
                </form>
            </div>
        </div>
    );
}

export default FormContainer;
