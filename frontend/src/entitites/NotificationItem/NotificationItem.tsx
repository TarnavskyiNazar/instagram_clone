import { useEffect, useState } from "react";
import "./NotificationItem.css";
import { apiFetch } from "../../shared/api/apiClient";
import { formatTime } from "../../shared/utils/formatTime";
import { Link } from "react-router-dom"; // 1. Імпортуємо Link
import { AppRoute, RouterPath } from "../../shared/config/routesPaths"; // 2. Імпортуємо конфіги роутів
import type { Notification, Post, User } from "../../shared/api/types";

interface NotificationItemProps {
  notification: Notification;
}

const actionText: Record<"like" | "comment" | "follow", string> = {
  like: "liked your photo",
  comment: "commented on your photo",
  follow: "started following you",
};

const NotificationItem = ({ notification }: NotificationItemProps) => {
  const [error, setError] = useState("");
  const [author, setAuthor] = useState<User | undefined>();
  const [post, setPost] = useState<Post | undefined>();

  useEffect(() => {
    async function getNotificationAuthor() {
      try {
        const res = await apiFetch(`/users/${notification.actorId}`);
        setAuthor(res);
      } catch (e) {
        setError((e as Error).message);
      }
    }
    getNotificationAuthor();
  }, [notification.actorId]);

  useEffect(() => {
    if (notification.postId === null) return;
    async function getNotificationPost() {
      try {
        const res = await apiFetch(`/posts/${notification.postId}`);
        setPost(res);
      } catch (e) {
        setError((e as Error).message);
      }
    }
    getNotificationPost();
  }, [notification.postId]);

  if (error) return null;

  const actorProfilePath = RouterPath[AppRoute.OTHER_PROFILE].replace(
    ":id",
    String(notification.actorId),
  );

  return (
    <li className="notification-item">
      <Link to={actorProfilePath} className="notification-user-link">
        {author?.avatar ? (
          <img
            className="notification-avatar"
            src={author.avatar}
            alt={author.username || author.name}
          />
        ) : (
          <div className="notification-avatar-placeholder" />
        )}
      </Link>

      <p className="notification-text">
        <Link to={actorProfilePath} className="notification-username-link">
          <strong>{author?.username || author?.name}</strong>
        </Link>{" "}
        {actionText[notification.type]}
        <span className="time">{formatTime(notification.createdAt)}</span>
      </p>

      {post?.image && (
        <img className="notification-preview" src={post.image} alt="" />
      )}
    </li>
  );
};

export default NotificationItem;
