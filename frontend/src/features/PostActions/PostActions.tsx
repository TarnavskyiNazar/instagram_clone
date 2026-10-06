import "./PostActions.css";

interface PostActionsProps {
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onGoToPost: () => void;
  onCopyLink: () => void;
}

const PostActions = ({
  onClose,
  onEdit,
  onDelete,
  onGoToPost,
  onCopyLink,
}: PostActionsProps) => {
  return (
    <div className="post-actions-overlay" onClick={onClose}>
      <div className="post-actions-modal" onClick={(e) => e.stopPropagation()}>
        <button className="post-action delete" onClick={onDelete}>
          Delete
        </button>

        <button className="post-action" onClick={onEdit}>
          Edit
        </button>

        <button className="post-action" onClick={onGoToPost}>
          Go to post
        </button>

        <button className="post-action" onClick={onCopyLink}>
          Copy link
        </button>

        <button className="post-action" onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default PostActions;
