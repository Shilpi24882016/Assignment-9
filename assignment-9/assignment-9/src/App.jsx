import { useState, useEffect } from "react";

function LiveSearch() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (query) {
                fetchData(query);
            } else {
                setResults([]);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [query]);

    const fetchData = async (searchText) => {
        try {
            const res = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await res.json();

            const filtered = data.filter((item) =>
                item.name.toLowerCase().includes(searchText.toLowerCase())
            );

            setResults(filtered);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <h2>Live Search (Debounced)</h2>

            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type something..."
            />

            <ul>
                {results.map((item) => (
                    <li key={item.id}>{item.name}</li>
                ))}
            </ul>
        </div>
    );
}

export default LiveSearch;