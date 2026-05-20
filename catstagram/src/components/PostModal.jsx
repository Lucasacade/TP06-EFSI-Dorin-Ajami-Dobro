function PostModal({ post, closeModal }) {
  if (!post) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <button
          className="close-btn"
          onClick={closeModal}
        >
          X
        </button>

        <img src={post.image} alt="" />

        <div className="modal-info">
          <h2>{post.username}</h2>

          <p>{post.caption}</p>

          <p>❤️ {post.likes} likes</p>

          <p>📅 2 hours ago</p>

          <div className="comments">
            <p>
              <strong>catfan:</strong> Amazing 😍
            </p>

            <p>
              <strong>kittylover:</strong> So cute!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostModal;