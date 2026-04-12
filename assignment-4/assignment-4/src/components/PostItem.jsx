function PostItem({ item, isAdmin }) {
    return (
        <div className="card">
            <h3>{item.title}</h3>
            <p>{item.body.slice(0, 80)}...</p>

            {isAdmin && <span className="badge">Admin</span>}
        </div>
    );
}

export default PostItem;