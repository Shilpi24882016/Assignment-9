function Status({ isAdmin }) {
    return (
        <h2 className="status">
            {isAdmin ? "Welcome Admin 👑" : "Welcome"}
        </h2>
    );
}

export default Status;