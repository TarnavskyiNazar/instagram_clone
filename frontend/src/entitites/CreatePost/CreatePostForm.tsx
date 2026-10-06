import { useEffect, useRef, useState } from "react";
import createPost from "../../shared/assets/create-post.png";
import instLogo from "../../shared/assets/inst-logo.png";
import "./CreatePostForm.css";
import { uploadImageToCloudinary } from "../../shared/api/uploadImage";
import { apiFetch } from "../../shared/api/apiClient";
import EmojiPicker from "emoji-picker-react";
import type { Post as PostData, User } from "../../shared/api/types";

interface PostFormProps {
  onClose: () => void;
  existingPost?: PostData;
}

const CreatePostForm = ({ onClose, existingPost }: PostFormProps) => {
  const [caption, setCaption] = useState(
    existingPost ? existingPost.content : "",
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    existingPost?.image ?? null,
  );
  const [user, setUser] = useState<User | undefined>();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const onHandleClick = async (e: any) => {
    try {
      e.preventDefault();
      if (!caption.trim()) {
        setError("Please write something before sharing the post.");
        return;
      }
      setIsSubmitting(true);
      const imageURL = selectedFile
        ? await uploadImageToCloudinary(selectedFile)
        : undefined;
      let result;
      if (existingPost) {
        result = await apiFetch(`/posts/${existingPost.id}`, {
          method: "PATCH",
          body: { title: caption, content: caption, image: imageURL },
        });
      } else {
        result = await apiFetch("/posts", {
          method: "POST",
          body: { title: caption, content: caption, image: imageURL },
        });
      }
      onClose();
      window.location.reload();
      return result;
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };
  useEffect(() => {
    async function loadProfileData() {
      try {
        const me = await apiFetch("/auth/me");

        setUser(me);
      } catch (e) {
        setError((e as Error).message);
      }
    }
    loadProfileData();
  }, []);

  return (
    <div className="create-post-overlay" onClick={onClose}>
      <div className="create-post-form" onClick={(e) => e.stopPropagation()}>
        <div className="post-form-top">
          <h3>Create Post</h3>
          <span onClick={onClose}>✖</span>
        </div>
        <div className="post-form-left">
          <img
            onClick={() => fileInputRef.current?.click()}
            src={previewUrl || createPost}
            alt=""
          />
        </div>
        <div className="post-form-right">
          <div className="right-top">
            <div className="right-top-top">
              <input
                ref={fileInputRef}
                type="file"
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.target.files![0];
                  setSelectedFile(file);
                  setPreviewUrl(URL.createObjectURL(file));
                }}
              />{" "}
              <img src={user?.avatar || instLogo} alt="" />
              <p>{user?.username}</p>
            </div>
            <div className="right-top-center">
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Write a caption..."
              />
              {caption.length}/2200
            </div>
            {error && <p className="form-error">{error}</p>}

            <div className="right-top-bottom">
              <span onClick={() => setShowEmojiPicker((prev) => !prev)}>
                😊 Emoji
              </span>

              {showEmojiPicker && (
                <div className="emoji-popup">
                  <EmojiPicker
                    onEmojiClick={(emojiData) =>
                      setCaption((prev) => prev + emojiData.emoji)
                    }
                  />
                </div>
              )}
            </div>
          </div>
          <div className="right-bottom">
            <button disabled={isSubmitting} onClick={onHandleClick}>
              {existingPost ? "Save" : "Share"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePostForm;
