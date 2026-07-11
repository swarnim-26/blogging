import { FaInfoCircle, FaHeart, FaRegBookmark, FaRegCommentDots } from "react-icons/fa";

export default function NotificationItem({ n, onMarkRead }) {
  const icon =
    n.type === "like" ? (
      <FaHeart />
    ) : n.type === "comment" ? (
      <FaRegCommentDots />
    ) : n.type === "bookmark" ? (
      <FaRegBookmark />
    ) : (
      <FaInfoCircle />
    );

  return (
    <div className="notification-item">
      <div className="notification-icon">{icon}</div>

      <div>
        <div className="notification-title">
          {n.unread && <span className="unread-dot" aria-hidden="true" />}
          {n.title}
        </div>
        <div className="notification-message">{n.message}</div>
      </div>

      <div className="row-actions">
        <div className="notification-time">{n.time}</div>
        {n.unread && (
          <button className="icon-btn" onClick={() => onMarkRead(n.id)} aria-label="Mark as read">
            ✓
          </button>
        )}
      </div>
    </div>
  );
}

