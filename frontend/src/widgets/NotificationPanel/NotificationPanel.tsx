import { useEffect, useState } from "react";
import "./NotificationPanel.css";
import { apiFetch } from "../../shared/api/apiClient";
import NotificationItem from "../../entitites/NotificationItem/NotificationItem";
import type { Notification } from "../../shared/api/types";

const NotificationsPanel = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    async function getNotification() {
      const myNotifications = await apiFetch("/notifications");
      setNotifications(myNotifications);
    }
    getNotification();
  }, []);
  const newNotifications = notifications.filter(
    (notification) =>
      Date.now() - new Date(notification.createdAt).getTime() <
      24 * 60 * 60 * 1000,
  );

  const oldNotifications = notifications.filter(
    (notification) =>
      Date.now() - new Date(notification.createdAt).getTime() >=
      24 * 60 * 60 * 1000,
  );
  return (
    <div className="notifications-panel">
      <h2>Notifications</h2>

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
