function Profile({ user, posts }) {
  return (
    <div className="profile">
      <div className="profile-top">
        <img
          src={user.profilePic}
          alt=""
        />

        <div>
          <h2>{user.username}</h2>

          <button>Edit Profile</button>

          <div className="stats">
            <span>{user.posts} posts</span>

            <span>
              {user.followers} followers
            </span>

            <span>
              {user.following} following
            </span>
          </div>

          <p>{user.bio}</p>
        </div>
      </div>

      <div className="profile-grid">
        {posts.map((post) => (
          <img
            key={post.id}
            src={post.image}
            alt=""
          />
        ))}
      </div>
    </div>
  );
}

export default Profile;