function Name({ employees, search }) {
    const filtered = employees.filter((emp) =>
        emp.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            {filtered.map((emp, index) => (
                <p key={index}>{emp}</p>
            ))}
        </>
    );
}

export default Name;