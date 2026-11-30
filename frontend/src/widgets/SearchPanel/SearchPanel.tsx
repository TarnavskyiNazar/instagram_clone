
import { useEffect, useState } from "react";
import "./SearchPanel.css";
import { apiFetch } from "../../shared/api/apiClient";
import { useNavigate } from "react-router-dom";
import instLogo from "../../shared/assets/inst-logo.png";
import { AppRoute, RouterPath } from "../../shared/config/routesPaths";
import type { Search } from "../../shared/api/types";

interface SearchPanelProps {
  onClose: () => void;
}

const SearchPanel = ({ onClose }: SearchPanelProps) => {
  const [searchText, setSearchText] = useState("");
  const [users, setUsers] = useState<Search[]>([]);

  const [recentSearches, setRecentSearches] = useState<Search[]>(() => {
    try {
      const saved = localStorage.getItem("recentSearches");

      if (!saved) return [];

      const parsed = JSON.parse(saved);

      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [myId, setMyId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    async function loadMyProfile() {
      try {
        const me = await apiFetch("/auth/me");
        setMyId(me.id);
      } catch (e) {
        console.error("Failed to load current user", e);
      }
    }

    loadMyProfile();
  }, []);

  useEffect(() => {
    const query = searchText.trim();

    if (!query) return;

    let cancelled = false;

    const timeoutId = window.setTimeout(async () => {
      try {
        const result = await apiFetch(
          `/users/search?text=${encodeURIComponent(query)}`,
        );

        if (!cancelled) {
          setUsers(result);
          setError("");
        }
      } catch (e) {
        if (!cancelled) {
          setUsers([]);
          setError(
            e instanceof Error ? e.message : "Search failed",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [searchText]);

  const onHandleClick = (user: Search) => {
    const updated = [
      user,
      ...recentSearches.filter((u) => u.id !== user.id),
    ].slice(0, 5);

    setRecentSearches(updated);

    try {
      localStorage.setItem(
        "recentSearches",
        JSON.stringify(updated),
      );
    } catch (e) {
      console.error("Failed to save recent searches", e);
    }

    onClose();

    if (myId === user.id) {
      navigate(RouterPath[AppRoute.PROFILE]);
    } else {
      navigate(
        RouterPath[AppRoute.OTHER_PROFILE].replace(
          ":id",
          String(user.id),
        ),
      );
    }
  };

  return (
    <div className="search-panel">
      <h2>Search</h2>

      <input
        type="text"
        placeholder="Search"
        value={searchText}
        onChange={(e) => {
          const value = e.target.value;

          if (value === searchText) return;

          setSearchText(value);
          setUsers([]);
          setError("");
          setIsLoading(Boolean(value.trim()));
        }}
      />

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      {searchText.trim() !== "" && (
        <>
          {isLoading && <p>Searching...</p>}

          {!isLoading && !error && users.length === 0 && (
            <p>No users found.</p>
          )}

          <ul>
            {users.map((user) => (
              <li
                className="search-item"
                key={user.id}
                onClick={() => onHandleClick(user)}
              >
                <img src={user.avatar || instLogo} alt="" />
                <span>{user.username || user.name}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      {searchText.trim() === "" && (
        <>
          <h3>Recent</h3>

          <ul>
            {recentSearches.map((user) => (
              <li
                className="recent-item"
                key={user.id}
                onClick={() => onHandleClick(user)}
              >
                <img src={user.avatar || instLogo} alt="" />
                <span>{user.username || user.name}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default SearchPanel;
