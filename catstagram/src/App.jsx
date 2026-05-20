import { useEffect, useState } from "react";

import axios from "axios";

import Header from "./components/Header";
import Feed from "./components/Feed";
import Profile from "./components/Profile";
import PostModal from "./components/PostModal";

import user from "./data/user";

function App() {
  const [posts, setPosts] = useState([]);

  const [selectedPost, setSelectedPost] =
    useState(null);

  const [view, setView] =
    useState("feed");

  useEffect(() => {
    axios
      .get(
        "https://api.thecatapi.com/v1/images/search?limit=10"
      )
      .then((response) => {
        const formattedPosts =
          response.data.map(
            (cat, index) => ({
              id: index,

              image: cat.url,

              username: "catlover",

              caption:
                "Living the cat life 🐱",

              likes:
                Math.floor(
                  Math.random() * 500
                ) + 1,

              profilePic:
                user.profilePic,
            })
          );

        setPosts(formattedPosts);
      });
  }, []);

  const handleLike = (id) => {
    const updatedPosts = posts.map(
      (post) =>
        post.id === id
          ? {
              ...post,
              likes: post.likes + 1,
            }
          : post
    );

    setPosts(updatedPosts);
  };

  return (
    <div>
      <Header setView={setView} />

      {view === "feed" ? (
        <Feed
          posts={posts}
          onSelect={setSelectedPost}
          onLike={handleLike}
        />
      ) : (
        <Profile
          user={user}
          posts={posts}
        />
      )}

      <PostModal
        post={selectedPost}
        closeModal={() =>
          setSelectedPost(null)
        }
      />
    </div>
  );
}

export default App;