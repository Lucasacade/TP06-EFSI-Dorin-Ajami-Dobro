function Post({ post, onSelect, onLike }) {
  return (
    <div className="post">
      <div className="post-header">
        <img
          src={post.profilePic}
          alt=""
        />

        <span>{post.username}</span>
      </div>

      <img
        className="post-image"
        src={post.image}
        alt=""
        onClick={() => onSelect(post)}
      />

      <div className="post-content">
        <button onClick={() => onLike(post.id)}>
          ❤️ {post.likes}
        </button>

        <p>
          <strong>{post.username}</strong>{" "}
          {post.caption}
        </p>
      </div>
    </div>
  );
}

export default Post;