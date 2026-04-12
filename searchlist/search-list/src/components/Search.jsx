function Search({ search, setSearch }) {
    return (
        <>
            <h1>Employees Directory</h1>
            <input type="text" placeholder="Enter the name" value={search} onChange={(e) => setSearch(e.target.value)}
            />
        </>
    );
}

export default Search;