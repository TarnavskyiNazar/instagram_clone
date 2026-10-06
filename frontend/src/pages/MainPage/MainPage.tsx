import { useEffect, useState } from "react";
import Sidebar from "../../widgets/Sidebar/Sidebar";
import "../MainPage/MainPage.css";
import { apiFetch } from "../../shared/api/apiClient";
import PostCard from "../../entitites/PostCard/PostCard";
import Post from "../../entitites/Post/Post";
import { useNavigate } from "react-router-dom";
import { follow } from "../../shared/api/followApi";
import type { Follow, PostData, User } from "../../shared/api/types";

const MainPage = () => {
  const [posts, setPosts] = useState<PostData[]>([]);
  const [user, setUser] = useState<User | undefined>();
  const [commentsVersion, setCommentsVersion] = useState(0);
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);
  const [followingsIds, setFollowingsIds] = useState<Set<number>>(new Set());
  const navigate = useNavigate();

  useEffect(() => {
    async function getPosts() {
      const getPosts = await apiFetch("/posts");
      setPosts(getPosts);
      const me = await apiFetch("/auth/me");
      setUser(me);
      const followingList = await apiFetch(`/users/${me.id}/following`);
      setFollowingsIds(
        new Set(followingList.map((f: Follow) => f.followingId)),
      );
    }

    getPosts();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  async function onToggleFollow(authorId: number) {
    const res = await follow(authorId);
    setFollowingsIds((prev) => {
      const updated = new Set(prev);
      if (res.followed) updated.add(authorId);
      else updated.delete(authorId);
      return updated;
    });
  }
  return (
    <div className="main-page">
      <Sidebar />

      <div className="main-content">
        <div className="top-bar">
          <button className="logout-btn" onClick={handleLogout}>
            Log out
          </button>
        </div>

        <div className="posts">
          {posts.toReversed().map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onOpen={() => setSelectedPostId(post.id)}
              onToggleFollow={() => onToggleFollow(post.userId)}
              isFollowing={followingsIds.has(post.userId)}
              commentVersion={commentsVersion}
            />
          ))}
          {selectedPostId && (
            <div
              className="post-overlay"
              onClick={() => setSelectedPostId(null)}
            >
              <div onClick={(e) => e.stopPropagation()}>
                <Post
                  postId={selectedPostId}
                  onClose={() => setSelectedPostId(null)}
                  onCommentAdded={() => setCommentsVersion((prev) => prev + 1)}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MainPage;
