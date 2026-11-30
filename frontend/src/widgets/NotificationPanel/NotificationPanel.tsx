
import { useEffect, useState } from "react";
import "./NotificationPanel.css";
import { apiFetch } from "../../shared/api/apiClient";
import NotificationItem from "../../entitites/NotificationItem/NotificationItem";
import type { Notification } from "../../shared/api/types";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

const NotificationsPanel = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [currentTime, setCurrentTime] = useState(() => Date.now());
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getNotifications() {
      try {
        const myNotifications = await apiFetch("/notifications");
        setNotifications(myNotifications);
      } catch (e) {
        setError(
          e instanceof Error
            ? e.message
            : "Failed to load notifications",
        );
      } finally {
        setIsLoading(false);
      }
    }

    getNotifications();
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentTime(Date.now());
    }, 60_000);

    return () => window.clearInterval(intervalId);
  }, []);

  const newNotifications = notifications.filter(
    (notification) =>
      currentTime - new Date(notification.createdAt).getTime() <
      DAY_IN_MS,
  );

  const oldNotifications = notifications.filter(
    (notification) =>
      currentTime - new Date(notification.createdAt).getTime() >=
      DAY_IN_MS,
  );

  return (
    <div className="notifications-panel">
      <h2>Notifications</h2>

      {isLoading && <p>Loading...</p>}

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      {!isLoading && !error && notifications.length === 0 && (
        <p>No notifications yet.</p>
      )}

      {newNotifications.length > 0 && (
        <>
          <p className="notifications-section">New</p>

          {newNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
            />
          ))}
        </>
      )}

      {oldNotifications.length > 0 && (
        <>
          <p className="notifications-section">Earlier</p>

          {oldNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
            />
          ))}
        </>
      )}
    </div>
  );
};

export default NotificationsPanel;
