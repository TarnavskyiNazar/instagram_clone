import Sidebar from "../../widgets/Sidebar/Sidebar";
import "../EditProfilePage/EditProfilePage.css";
import inst_logo from "../../shared/assets/inst-logo.png";
import { useEffect, useRef, useState } from "react";
import { apiFetch } from "../../shared/api/apiClient";
import { uploadImageToCloudinary } from "../../shared/api/uploadImage";
import type { User } from "../../shared/api/types";

const EditProfilePage = () => {
  const [user, setUser] = useState<User | undefined>();
  const [username, setUsername] = useState("");
  const [website, setWebsite] = useState("");
  const [about, setAbout] = useState("");
  const [success, setSuccess] = useState<boolean>(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>();
  const [previewUrl, setPreviewUrl] = useState<string | null>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    async function editProfile() {
      const me = await apiFetch("/auth/me");
      setUser(me);
      setUsername(me.username ?? "");
      setWebsite(me.website ?? "");
      setAbout(me.about ?? "");
    }
    editProfile();
  }, []);
  const onHandleClick = async (e: any) => {
    try {
      e.preventDefault();
      setIsSubmitting(true);

      const avatarURL = selectedFile
        ? await uploadImageToCloudinary(selectedFile)
        : undefined;
      const result = await apiFetch("/auth/me", {
        method: "PATCH",
        body: { username, website, about, avatar: avatarURL },
      });
      setSuccess(true);
      return result;
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="edit-profile">
      <div>
        <Sidebar />
      </div>
      <div className="edit-profile-main">
        <h3>Edit Profile</h3>
        <div className="edit-profile-main-top">
          <div className="top-left">
            <div className="top-left-left">
              <img src={previewUrl || user?.avatar || inst_logo} alt="" />
            </div>
            <div className="top-left-right">
              <h2>{user?.username || user?.name}</h2>
              <p>• {user?.about}</p>
            </div>
          </div>
          <div className="top-right">
            <button onClick={() => fileInputRef.current?.click()}>
              New Photo
            </button>
          </div>
        </div>
        <form className="edit-profile-form" onSubmit={onHandleClick}>
          <label htmlFor="">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <label htmlFor="">Website</label>
          <input
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
          <label htmlFor="">About</label>
          <input
            type="text"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
          />
          <input
            ref={fileInputRef}
            type="file"
            style={{ display: "none" }}
            onChange={(e) => {
              const file = e.target.files![0];
              (setSelectedFile(file), setPreviewUrl(URL.createObjectURL(file)));
            }}
          />{" "}
          {error && <p className="form-error">{error}</p>}
          {success && <p className="form-success">Saved</p>}
          <button className="save-btn" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save"}
          </button>
        </form>
      </div>
    </div>
  );
};
export default EditProfilePage;
