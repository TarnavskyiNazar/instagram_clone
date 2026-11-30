
import { useEffect, useState } from "react";
import inst_logo from "../../shared/assets/inst-logo.png";
import { apiFetch } from "../../shared/api/apiClient";
import { toggleLike } from "../../shared/api/likeApi";
import "./PostCard.css";
import { formatTime } from "../../shared/utils/formatTime";
import { Link } from "react-router-dom";
import { AppRoute, RouterPath } from "../../shared/config/routesPaths";
import CommentItem from "../CommentItem/CommentItem";
import type { Comment, Like, Post, User } from "../../shared/api/types";

interface PostCardProps {
  post: Post;
  onOpen: () => void;
  isFollowing: boolean;
  onToggleFollow: () => void;
  commentVersion: number;
}

const PostCard = ({
  post,
  onOpen,
  onToggleFollow,
  isFollowing,
  commentVersion,
}: PostCardProps) => {
  const [user, setUser] = useState<User | undefined>();
  const [author, setAuthor] = useState<User | undefined>();
  const [likes, setLikes] = useState<Like[]>([]);
  const [likedByMe, setLikedByMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [showAllComments, setShowAllComments] = useState(false);
  const [lastCommentUser, setLastCommentUser] = useState<User | null>(null);

  useEffect(() => {
    async function loadProfileData() {
      try {
        const postAuthor = await apiFetch(`/users/${post.userId}`);
        setAuthor(postAuthor);

        const me = await apiFetch("/auth/me");
        setUser(me);

        const likesData = await apiFetch(`/posts/${post.id}/likes`);
        setLikes(likesData);

        const isLiked = likesData.some(
          (like: Like) => like.userId === me.id,
        );

        setLikedByMe(isLiked);

        const commentsData = await apiFetch(`/posts/${post.id}/comments`);
        setComments(commentsData);

        if (commentsData.length > 0) {
          const lastUser = await apiFetch(
            `/users/${commentsData[commentsData.length - 1].userId}`,
          );

          setLastCommentUser(lastUser);
        } else {
          setLastCommentUser(null);
        }
      } catch (e) {
        setError(
          e instanceof Error ? e.message : "Failed to load post",
        );
      }
    }

    loadProfileData();
  }, [post.id, post.userId, commentVersion]);

  async function onHandleClick() {
    try {
      setError(null);

      const res = await toggleLike(post.id);
      setLikedByMe(res.liked);

      const likesData = await apiFetch(`/posts/${post.id}/likes`);
      setLikes(likesData);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Failed to update like",
      );
    }
  }

  return (
    <div className="container">
      <article className="post-card">
        <div className="post-card-header">
          <Link
            to={
              user?.id === post.userId
                ? RouterPath[AppRoute.PROFILE]
                : RouterPath[AppRoute.OTHER_PROFILE].replace(
                  ":id",
                  String(post.userId),
                )
            }
            className="post-card-user-link"
          >
            <div className="post-card-user">
              <img src={author?.avatar || inst_logo} alt="" />

              <strong>
                {author?.username || author?.name || "username"}
              </strong>

              <span>•</span>
              <span>{formatTime(post.createdAt)}</span>
            </div>
          </Link>

          {!isFollowing && user?.id !== post.userId && (
            <button
              onClick={onToggleFollow}
              className="follow-button"
            >
              follow
            </button>
          )}
        </div>

        <div className="post-card-image">
          <img
            onClick={onOpen}
            src={post.image || inst_logo}
            alt={post.title}
          />
        </div>

        <div className="post-card-actions">
          <button className="like-button" onClick={onHandleClick}>
            {likedByMe ? "❤️" : "♡"}
          </button>
        </div>

        <div className="post-card-likes">
          {likes.length} likes
        </div>

        <div className="post-card-description">
          <span>{post.content}</span>
        </div>

        {showAllComments ? (
          <>
            <div className="comments-list">
              {comments.map((comment) => (
                <CommentItem
                  key={comment.id}
                  comment={comment}
                  currentUserId={user?.id}
                />
              ))}
            </div>

            <button
              className="comments-button"
              onClick={() => setShowAllComments(false)}
            >
              Hide all comments
            </button>
          </>
        ) : (
          <>
            {comments.length > 0 && (
              <div className="last-comment">
                <strong>
                  {lastCommentUser?.username || lastCommentUser?.name}
                </strong>

                <span>
                  {comments[comments.length - 1].content}
                </span>
              </div>
            )}

            {comments.length > 0 && (
              <button
                className="comments-button"
                onClick={() => setShowAllComments(true)}
              >
                View all comments ({comments.length})
              </button>
            )}
          </>
        )}

        <div className="post-card-time">
          {formatTime(post.createdAt)}
        </div>

        {error && (
          <p className="post-card-error" role="alert">
            {error}
          </p>
        )}
      </article>
    </div>
  );
};

export default PostCard;
