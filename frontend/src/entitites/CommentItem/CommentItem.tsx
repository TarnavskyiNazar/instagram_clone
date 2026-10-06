import { useEffect, useState } from "react";
import { apiFetch } from "../../shared/api/apiClient";
import "./CommentItem.css";
import { Link } from "react-router-dom";
import { AppRoute, RouterPath } from "../../shared/config/routesPaths";
import instLogo from "../../shared/assets/inst-logo.png";
import type { Comment, User } from "../../shared/api/types";

interface CommentItemProps {
  comment: Comment;
  currentUserId: number | undefined;
  onClose?: () => void;
}

const CommentItem = ({ comment, currentUserId, onClose }: CommentItemProps) => {
  const [user, setUser] = useState<User | undefined>();

  useEffect(() => {
    async function loadProfileData() {
      const me = await apiFetch(`/users/${comment.userId}`);
      setUser(me);
    }
    loadProfileData();
  }, [comment.userId]);

  const commentAuthorPath =
    currentUserId === comment.userId
      ? RouterPath[AppRoute.PROFILE]
      : RouterPath[AppRoute.OTHER_PROFILE].replace(
          ":id",
          String(comment.userId),
        );

  return (
    <div className="comment-item">
      <Link
        to={commentAuthorPath}
        className="comment-item-link"
        onClick={onClose}
      >
        <img className="comment-avatar" src={user?.avatar || instLogo} alt="" />

        <div className="comment-content-block">
          <strong>{user?.username || user?.name || "username"}</strong>{" "}
          <span>{comment.content}</span>
        </div>
      </Link>
    </div>
  );
};

export default CommentItem;
