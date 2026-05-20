import Post from "./Post";

function Feed({ posts, onSelect, onLike }) {
  return (
    <div className="feed">
      {posts.map((post) => (
        <Post
          key={post.id}
          post={post}
          onSelect={onSelect}
          onLike={onLike}
        />
      ))}
    </div>
  );
}

export default Feed;