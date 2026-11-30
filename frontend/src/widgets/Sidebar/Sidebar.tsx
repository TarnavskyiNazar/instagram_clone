
import { useEffect, useState } from "react";
import { AppRoute, RouterPath } from "../../shared/config/routesPaths";
import "../Sidebar/Sidebar.css";
import { Link } from "react-router-dom";
import NotificationPanel from "../NotificationPanel/NotificationPanel";
import SearchPanel from "../SearchPanel/SearchPanel";
import CreatePostForm from "../../entitites/CreatePost/CreatePostForm";
import { apiFetch } from "../../shared/api/apiClient";
import instLogo from "../../shared/assets/inst-logo.png";
import type { User } from "../../shared/api/types";

type Panel = "notifications" | "search" | null;

const Sidebar = () => {
  const [activePanel, setActivePanel] = useState<Panel>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<User | undefined>();
  const [error, setError] = useState("");

  const togglePanel = (panel: Panel) => {
    setActivePanel((current) => (current === panel ? null : panel));
  };

  useEffect(() => {
    async function loadData() {
      try {
        const me = await apiFetch("/auth/me");
        setUser(me);
      } catch (e) {
        setError((e as Error).message);
      }
    }

    loadData();
  }, []);

  return (
    <>
      <div className="sidebar">
        <h3>ICHGRAM</h3>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <ul>
          <li>
            <Link
              to={RouterPath[AppRoute.MAIN]}
              onClick={() => setActivePanel(null)}
            >
              Home
            </Link>
          </li>

          <li onClick={() => togglePanel("search")}>
            Search
          </li>

          <li>
            <Link
              to={RouterPath[AppRoute.EXPLORE]}
              onClick={() => setActivePanel(null)}
            >
              Explore
            </Link>
          </li>

          <li>
            <Link
              to={RouterPath[AppRoute.MESSAGE]}
              onClick={() => setActivePanel(null)}
            >
              Messages
            </Link>
          </li>

          <li
            className={activePanel === "notifications" ? "active" : ""}
            onClick={() => togglePanel("notifications")}
          >
            Notifications
          </li>

          <li onClick={() => setIsOpen(true)}>
            Create
          </li>

          <li className="profile-li">
            <Link
              to={RouterPath[AppRoute.PROFILE]}
              onClick={() => setActivePanel(null)}
            >
              <div className="sidebar-avatar-wrapper">
                <img
                  className="sidebar-avatar"
                  src={user?.avatar || instLogo}
                  alt="Profile"
                />
                <span>Profile</span>
              </div>
            </Link>
          </li>
        </ul>
      </div>

      {isOpen && (
        <div className="create-post-overlay">
          <CreatePostForm onClose={() => setIsOpen(false)} />
        </div>
      )}

      {activePanel && (
        <div
          className="panel-overlay"
          onClick={() => setActivePanel(null)}
        >
          <div
            className="side-panel"
            onClick={(e) => e.stopPropagation()}
          >
            {activePanel === "notifications" && (
              <NotificationPanel />
            )}

            {activePanel === "search" && (
              <SearchPanel onClose={() => setActivePanel(null)} />
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
