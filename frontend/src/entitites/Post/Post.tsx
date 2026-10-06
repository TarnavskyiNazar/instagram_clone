import { useEffect, useState } from "react";
import instLogo from "../../shared/assets/inst-logo.png";
import "./Post.css";
import { apiFetch } from "../../shared/api/apiClient";
import { toggleLike } from "../../shared/api/likeApi";
import PostActions from "../../features/PostActions/PostActions";
import { deletePost } from "../../shared/api/postApi";
import CreatePostForm from "../CreatePost/CreatePostForm";
import { Link } from "react-router-dom";
import { AppRoute, RouterPath } from "../../shared/config/routesPaths";
import type {
  Comment,
  Like,
  Post as PostData,
  User,
} from "../../shared/api/types";

interface PostProps {
  onClose: () => void;
  postId: number;
  onCommentAdded: () => void;
  onRefreshFeed?: () => void;
}

interface CommentUser {
  id: number;
  name: string;
  username: string | null;
  avatar: string | null;
}

const Post = ({
  onClose,
  postId,
  onCommentAdded,
  onRefreshFeed,
}: PostProps) => {
  const [error, setError] = useState("");
  const [user, setUser] = useState<User | undefined>();
  const [author, setAuthor] = useState<User | undefined>();

  const [isActionsOpen, setIsActionsOpen] = useState(false);
  const [isEditForm, setIsEditForm] = useState(false);

  const [likedByMe, setLikedByMe] = useState(false);
  const [newComment, setNewComment] = useState("");

  const [post, setPost] = useState<PostData | undefined>();
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentUsers, setCommentUsers] = useState<Record<number, CommentUser>>(
    {},
  );
  const [likes, setLikes] = useState<Like[]>([]);

  useEffect(() => {
    async function loadPost() {
      try {
        const res = await apiFetch(`/posts/${postId}`);
        setPost(res);

        const postAuthor = await apiFetch(`/users/${res.userId}`);
        setAuthor(postAuthor);
      } catch (e) {
        setError((e as Error).message);
      }
    }

    async function loadComments() {
      try {
        const res = await apiFetch(`/posts/${postId}/comments`);
        setComments(res);

        const usersMap: Record<number, CommentUser> = {};
        for (const comment of res) {
          if (!usersMap[comment.userId]) {
            const commentUser = await apiFetch(`/users/${comment.userId}`);
            usersMap[comment.userId] = commentUser;
          }
        }
        setCommentUsers(usersMap);
      } catch (e) {
        setError((e as Error).message);
      }
    }

    async function loadLikes() {
      try {
        const me = await apiFetch("/auth/me");
        setUser(me);

        const res = await apiFetch(`/posts/${postId}/likes`);
        const amILiked = res.some((like: Like) => like.userId === me.id);

        setLikedByMe(amILiked);
        setLikes(res);
      } catch (e) {
        setError((e as Error).message);
      }
    }

    loadPost();
    loadComments();
    loadLikes();
  }, [postId]);

  async function onHandleClick() {
    try {
      const res = await toggleLike(postId);
      setLikedByMe(res.liked);

      const likesData = await apiFetch(`/posts/${postId}/likes`);
      setLikes(likesData);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function sendForm() {
    try {
      if (!newComment.trim()) {
        return;
      }

      await apiFetch(`/posts/${postId}/comments`, {
        method: "POST",
        body: {
          content: newComment,
        },
      });

      const updatedComments = await apiFetch(`/posts/${postId}/comments`);
      setComments(updatedComments);

      const usersMap: Record<number, CommentUser> = {};
      for (const comment of updatedComments) {
        if (!usersMap[comment.userId]) {
          const commentUser = await apiFetch(`/users/${comment.userId}`);
          usersMap[comment.userId] = commentUser;
        }
      }
      setCommentUsers(usersMap);

      setNewComment("");
      onCommentAdded();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function onDeletePost() {
    try {
      await deletePost(postId);
      setIsActionsOpen(false);
      onClose();
      window.location.reload();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  if (isEditForm) {
    return (
      <CreatePostForm
        existingPost={post}
        onClose={() => setIsEditForm(false)}
      />
    );
  }

  return (
    <div className="post" onClick={(e) => e.stopPropagation()}>
      <div className="post-left">
        <img src={post?.image || instLogo} alt="" />
      </div>

      <div className="post-right">
        <div className="post-top">
          <Link
            to={
              user?.id === post?.userId
                ? RouterPath[AppRoute.PROFILE]
                : RouterPath[AppRoute.OTHER_PROFILE].replace(
                    ":id",
                    String(post?.userId),
                  )
            }
            className="post-header-author-link"
            onClick={onClose}
          >
            <div className="top-left">
              <img src={author?.avatar || instLogo} alt="" />
              <h3>{author?.username || author?.name || "username"}</h3>
            </div>
          </Link>

          {user?.id === post?.userId && (
            <button
              className="more-button"
              onClick={() => setIsActionsOpen(true)}
            >
              ...
            </button>
          )}
        </div>

        <div className="post-center">
          {comments.map((comment) => {
            const commentAuthorPath =
              user?.id === comment.userId
                ? RouterPath[AppRoute.PROFILE]
                : RouterPath[AppRoute.OTHER_PROFILE].replace(
                    ":id",
                    String(comment.userId),
                  );

            return (
              <div key={comment.id} className="center-left">
                <Link
                  to={commentAuthorPath}
                  className="post-comment-author-link"
                  onClick={onClose}
                >
                  <img
                    src={commentUsers[comment.userId]?.avatar || instLogo}
                    alt=""
                  />

                  <div className="center-right">
                    <strong>
                      {commentUsers[comment.userId]?.username ||
                        commentUsers[comment.userId]?.name ||
                        "username"}
                    </strong>
                    <p>{comment.content}</p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        <div className="post-main">
          <div className="main-top">
            <span onClick={onHandleClick}>{likedByMe ? "❤️" : "♡"}</span>
          </div>

          <div className="main-bottom">
            <p>{likes.length} likes</p>
            <p>1 day</p>
          </div>

          {error && <p className="form-error">{error}</p>}
        </div>

        <div className="post-bottom">
          <div className="bootom-left">
            <img src={user?.avatar || instLogo} alt="" />

            <input
              type="text"
              placeholder="Add comment"
              value={newComment}
              onChange={(e) => {
                setNewComment(e.target.value);
                setError("");
              }}
            />
          </div>

          <div className="bottom-right">
            <button onClick={sendForm}>Send</button>
          </div>
        </div>
      </div>

      {isActionsOpen && (
        <PostActions
          onClose={() => setIsActionsOpen(false)}
          onEdit={() => {
            setIsActionsOpen(false);
            setIsEditForm(true);
          }}
          onDelete={onDeletePost}
          onGoToPost={() => {
            setIsActionsOpen(false);
          }}
          onCopyLink={() => {
            const link = `${window.location.origin}/post/${postId}`;
            navigator.clipboard.writeText(link);
            alert("Link copied");
            setIsActionsOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default Post;
