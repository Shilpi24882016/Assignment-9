import PostItem from "./PostItem";

function PostList({ data, isAdmin }) {

    if (data.length === 0) {
        return <h2>No Data Found</h2>;
    }

    return (
        <div className="grid">
            {data.map((item) => (
                <PostItem key={item.id} item={item} isAdmin={isAdmin} />
            ))}
        </div>
    );
}

export default PostList;