import { useMemo, useState } from "react";
import { FaBell, FaSearch } from "react-icons/fa";
import NotificationItem from "./NotificationItem";
import "./Notifications.css";

const mockNotifications = [
  {
    id: "n1",
    type: "like",
    title: "Someone liked your post",
    message: "Sam loved your entry about cozy mornings. 💗",
    time: "2h ago",
    unread: true,
  },
  {
    id: "n2",
    type: "comment",
    title: "New comment",
    message: "Taylor: “This is such a vibe. Adding this to my journal rotation!”",
    time: "6h ago",
    unread: true,
  },
  {
    id: "n3",
    type: "bookmark",
    title: "Saved to bookmarks",
    message: "Aish bookmarked your post for later reads.",
    time: "1d ago",
    unread: false,
  },
  {
    id: "n4",
    type: "info",
    title: "Weekly sweet journal digest",
    message: "Fresh prompts and stories are waiting. Open Explore to see what’s new.",
    time: "3d ago",
    unread: false,
  },
];

export default function Notifications() {
  const [items, setItems] = useState(mockNotifications);
  const [filter, setFilter] = useState("unread"); // all | unread
  const [query, setQuery] = useState("");

  const unreadCount = useMemo(() => items.filter((x) => x.unread).length, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((n) => {
      const matchesFilter = filter === "all" ? true : n.unread;
      const matchesQuery =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.message.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [items, filter, query]);

  const markAllRead = () => {
    setItems((prev) => prev.map((x) => ({ ...x, unread: false })));
  };

  const markRead = (id) => {
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, unread: false } : x)));
  };

  return (
    <section className="notifications-page">
      <div className="notifications-toolbar">
        <div className="notifications-left">
          <div className="chip">
            <FaBell />
            <span>
              Unread: <strong>{unreadCount}</strong>
            </span>
          </div>

          <div className="segment" role="tablist" aria-label="Notification filter">
            <button
              className={filter === "all" ? "active" : ""}
              onClick={() => setFilter("all")}
              type="button"
            >
              All
            </button>
            <button
              className={filter === "unread" ? "active" : ""}
              onClick={() => setFilter("unread")}
              type="button"
            >
              Unread
            </button>
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button className="write-btn" type="button" style={{ height: 46 }} onClick={markAllRead}>
            Mark all as read
          </button>
        </div>
      </div>

      <div className="notifications-search">
        <FaSearch />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search notifications..." />
      </div>

      {filtered.length === 0 ? (
        <div className="notifications-empty">
          No notifications match your search.
        </div>
      ) : (
        <div className="notifications-list">
          {filtered.map((n) => (
            <NotificationItem key={n.id} n={n} onMarkRead={markRead} />
          ))}
        </div>
      )}
    </section>
  );
}

