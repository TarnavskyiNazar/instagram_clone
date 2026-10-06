import { AppRoute, RouterPath } from "../../shared/config/routesPaths";
import Sidebar from "../../widgets/Sidebar/Sidebar";
import "../ProfilePage/ProfilePage.css";
import { Link, useParams } from "react-router-dom";
import instLogo from "../../shared/assets/inst-logo.png";
import { useEffect, useState } from "react";
import Post from "../../entitites/Post/Post";
import { apiFetch } from "../../shared/api/apiClient";
import { follow } from "../../shared/api/followApi";
import type { Follow, PostData, User } from "../../shared/api/types";

const ProfilePage = () => {
  const [user, setUser] = useState<User | undefined>();
  const [profileUser, setProfileUser] = useState<User | undefined>();
  const [followers, setFollowers] = useState<Follow[]>([]);
  const [following, setFollowing] = useState<Follow[]>([]);

  const [profilePosts, setProfilePosts] = useState<PostData[]>([]);
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    async function loadProfileData() {
      try {
        const me = await apiFetch("/auth/me");
        setUser(me);

        const profileId = id ?? String(me.id);

        const profileUser = await apiFetch(`/users/${profileId}`);
        setProfileUser(profileUser);

        const postsById = await apiFetch(`/users/${profileId}/posts`);
        setProfilePosts(postsById);

        const followers = await apiFetch(`/users/${profileId}/followers`);
        setFollowers(followers);

        const following = await apiFetch(`/users/${profileId}/following`);
        setFollowing(following);

        const amIFollowing = followers.some(
          (follower: Follow) => follower.followerId === me.id,
        );

        setIsFollowing(amIFollowing);
      } catch (e) {
        setError((e as Error).message);
      }
    }

    loadProfileData();
  }, [id]);
  const onHandleClick = async () => {
    try {
      if (!profileUser) return;

      const res = await follow(profileUser.id);
      setIsFollowing(res.followed);
    } catch (e) {
      setError((e as Error).message);
    }
  };
  return (
    <div className="profile">
      <div>
        <Sidebar />
      </div>
      <div className="profile-main">
        <div className="profile-main-top">
          <div className="profile-main-top-left">
            <img src={profileUser?.avatar || instLogo} alt="" />
          </div>
          <div className="profile-main-right">
            <div className="main-right-top">
              <p>{profileUser?.username || profileUser?.name || "username"}</p>

              {user && profileUser && user.id === profileUser.id && (
                <button>
                  <Link to={RouterPath[AppRoute.EDIT_PROFILE]}>
                    EditProfile
                  </Link>
                </button>
              )}

              {user && profileUser && user.id !== profileUser.id && (
                <button onClick={onHandleClick}>
                  {isFollowing ? "Unfollow" : "Follow"}
                </button>
              )}
              {user && profileUser && user.id !== profileUser.id && (
                <button className="message-btn">
                  <Link
                    to={`${RouterPath[AppRoute.MESSAGE]}/${profileUser.id}`}
                  >
                    Message
                  </Link>
                </button>
              )}
            </div>
            <div className="main-right-center">
              <p>{profilePosts.length} posts</p>

              <p>{followers.length} followers</p>
              <p>{following.length} following</p>
              {error && <p className="form-error">{error}</p>}
            </div>
            <div className="main-right-bottom">
              {profileUser?.about && <p>{profileUser.about}</p>}
              {profileUser?.website && (
                <a href={profileUser.website} target="_blank" rel="noreferrer">
                  {profileUser.website}
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="profile-main-botom">
          {profilePosts.map((profilePost) => (
            <img
              onClick={() => setSelectedPostId(profilePost.id)}
              key={profilePost.id}
              src={profilePost.image || instLogo}
              alt=""
            />
          ))}
        </div>
      </div>
      {selectedPostId && (
        <div className="post-overlay" onClick={() => setSelectedPostId(null)}>
          <div onClick={(e) => e.stopPropagation()}>
            <Post
              postId={selectedPostId}
              onClose={() => setSelectedPostId(null)}
              onCommentAdded={() => {}}
              onRefreshFeed={() => {}}
            />
          </div>
        </div>
      )}
    </div>
  );
};
export default ProfilePage;
