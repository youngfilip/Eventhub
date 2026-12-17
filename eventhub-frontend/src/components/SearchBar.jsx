
import { useState } from "react";
import "./SearchBar.css";

function SearchBar({
    value,
    onChange,
    onSearch,
    placeholder = "Search for events..."
}) {
    const [searchValue, setSearchValue] = useState(value || "");

    const handleChange = (event) => {
        setSearchValue(event.target.value);
        onChange?.(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        onSearch?.(searchValue);
    };

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <input
                type="search"
                placeholder={placeholder}
                value={value !== undefined ? value : searchValue}
                onChange={handleChange}
            />

            <button type="submit">
                Search
            </button>
        </form>
    );
}

export default SearchBar;
