
import Sidebar from "../../widgets/Sidebar/Sidebar";
import "../EditProfilePage/EditProfilePage.css";
import inst_logo from "../../shared/assets/inst-logo.png";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { apiFetch } from "../../shared/api/apiClient";
import { uploadImageToCloudinary } from "../../shared/api/uploadImage";
import type { User } from "../../shared/api/types";

const EditProfilePage = () => {
  const [user, setUser] = useState<User | undefined>();
  const [username, setUsername] = useState("");
  const [website, setWebsite] = useState("");
  const [about, setAbout] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        const me = await apiFetch("/auth/me");

        setUser(me);
        setUsername(me.username ?? "");
        setWebsite(me.website ?? "");
        setAbout(me.about ?? "");
      } catch (e) {
        setError(
          e instanceof Error ? e.message : "Failed to load profile",
        );
      }
    }

    loadProfile();
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const onHandleClick = async (
    e: FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setIsSubmitting(true);

    try {
      const avatarURL = selectedFile
        ? await uploadImageToCloudinary(selectedFile)
        : undefined;

      await apiFetch("/auth/me", {
        method: "PATCH",
        body: {
          username,
          website,
          about,
          avatar: avatarURL,
        },
      });

      const updatedUser = await apiFetch("/auth/me");

      setUser(updatedUser);
      setSelectedFile(null);
      setPreviewUrl(null);
      setSuccess(true);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Failed to update profile",
      );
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
              <img
                src={previewUrl || user?.avatar || inst_logo}
                alt="Profile"
              />
            </div>

            <div className="top-left-right">
              <h2>{user?.username || user?.name}</h2>
              <p>• {user?.about}</p>
            </div>
          </div>

          <div className="top-right">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
            >
              New Photo
            </button>
          </div>
        </div>

        <form className="edit-profile-form" onSubmit={onHandleClick}>
          <label htmlFor="username">Username</label>

          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setSuccess(false);
            }}
          />

          <label htmlFor="website">Website</label>

          <input
            id="website"
            type="text"
            value={website}
            onChange={(e) => {
              setWebsite(e.target.value);
              setSuccess(false);
            }}
          />

          <label htmlFor="about">About</label>

          <input
            id="about"
            type="text"
            value={about}
            onChange={(e) => {
              setAbout(e.target.value);
              setSuccess(false);
            }}
          />

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={(e) => {
              const file = e.target.files?.[0];

              if (!file) return;

              if (!file.type.startsWith("image/")) {
                setError("Please select an image.");
                return;
              }

              setError("");
              setSuccess(false);
              setSelectedFile(file);
              setPreviewUrl(URL.createObjectURL(file));
            }}
          />

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          {success && (
            <p className="form-success">Saved</p>
          )}

          <button
            type="submit"
            className="save-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Save"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfilePage;
