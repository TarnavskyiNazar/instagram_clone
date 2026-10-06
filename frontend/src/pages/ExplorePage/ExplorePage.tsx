import Sidebar from "../../widgets/Sidebar/Sidebar";
import "../ExplorePage/ExplorePage.css";
import inst_logo from "../../shared/assets/inst-logo.png";
import { useEffect, useState } from "react";
import { apiFetch } from "../../shared/api/apiClient";
import Post from "../../entitites/Post/Post";

interface PostProps {
  id: number;
  title: string;
  content: string;
  userId: number;
  image: string | null;
  createdAt: string;
  updatedAt: string;
  onRefreshFeed?: () => void;
}

const ExplorePage = () => {
  const [posts, setPosts] = useState<PostProps[]>([]);
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);

  useEffect(() => {
    async function getPosts() {
      const getPosts = await apiFetch("/posts");
      setPosts(getPosts);
    }
    getPosts();
  }, []);

  return (
    <div className="explore">
      <Sidebar />

      <div className="explore-main">
        <div className="explore-grid">
          {posts.map((post) => (
            <div
              key={post.id}
              className="explore-item"
              onClick={() => setSelectedPostId(post.id)}
            >
              <img src={post.image ? post.image : inst_logo} alt={post.title} />
              <div className="explore-item-overlay">
                <span>🔍 Show</span>
              </div>
            </div>
          ))}
        </div>

        {selectedPostId && (
          <div className="post-overlay" onClick={() => setSelectedPostId(null)}>
            <div onClick={(e) => e.stopPropagation()}>
              <Post
                postId={selectedPostId}
                onClose={() => setSelectedPostId(null)}
                onRefreshFeed={() => {}}
                onCommentAdded={() => {}}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExplorePage;
