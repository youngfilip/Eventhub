
import "./Input.css";

function Input({
    label,
    type = "text",
    name,
    placeholder,
    value,
    onChange,
    required = false,
    error,
    disabled = false
}) {
    return (
        <div className="form-group">
            {label && (
                <label htmlFor={name}>
                    {label}
                    {required && <span className="required">*</span>}
                </label>
            )}

            <input
                type={type}
                id={name}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                disabled={disabled}
                className={error ? "input-error" : ""}
            />

            {error && <small className="input-error-message">{error}</small>}
        </div>
    );
}

export default Input;
