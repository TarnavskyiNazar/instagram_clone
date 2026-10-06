import { useEffect, useState } from "react";
import "./SearchPanel.css";
import { apiFetch } from "../../shared/api/apiClient";
import { useNavigate } from "react-router-dom";
import instLogo from "../../shared/assets/inst-logo.png";
import { AppRoute, RouterPath } from "../../shared/config/routesPaths"; // Імпортуємо конфіги шляхів
import type { Search } from "../../shared/api/types";

interface SearchPanelProps {
  onClose: () => void;
}

const SearchPanel = ({ onClose }: SearchPanelProps) => {
  const [searchText, setSearchText] = useState("");
  const [users, setUsers] = useState<Search[]>([]);
  const [recentSearches, setRecentSearches] = useState<Search[]>([]);
  const [myId, setMyId] = useState<number | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadMyProfile() {
      try {
        const me = await apiFetch("/auth/me");
        setMyId(me.id);
      } catch (e) {
        console.error("Не вдалося завантажити ID поточного користувача", e);
      }
    }
    loadMyProfile();
  }, []);

  useEffect(() => {
    async function searchUser() {
      if (searchText === "") {
        setUsers([]);
        return;
      }
      const getUser = await apiFetch(`/users/search?text=${searchText}`);
      setUsers(getUser);
    }
    searchUser();
  }, [searchText]);

  useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  const onHandleClick = (user: Search) => {
    const updated = [
      user,
      ...recentSearches.filter((u) => u.id !== user.id),
    ].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));

    onClose();

    if (myId === user.id) {
      navigate(RouterPath[AppRoute.PROFILE]);
    } else {
      navigate(
        RouterPath[AppRoute.OTHER_PROFILE].replace(":id", String(user.id)),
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
        onChange={(e) => setSearchText(e.target.value)}
      />

      {searchText !== "" && (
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
      )}

      {searchText === "" && (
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
