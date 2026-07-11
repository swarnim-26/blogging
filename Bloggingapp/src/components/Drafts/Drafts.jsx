import { useMemo, useState } from "react";
import { FaPen, FaRegCopy, FaTrash } from "react-icons/fa";
import "./Drafts.css";
import { useBlogStore } from "../Store/BlogStore";

export default function Drafts() {
  const { getDrafts, deleteDraft, duplicateDraft, upsertDraft } = useBlogStore();
  const drafts = getDrafts();

  const [sortBy, setSortBy] = useState("updatedAt"); // updatedAt | title

  const sorted = useMemo(() => {
    const arr = [...drafts];
    arr.sort((a, b) => {
      if (sortBy === "title") return (a.title || "").localeCompare(b.title || "");
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });
    return arr;
  }, [drafts, sortBy]);

  return (
    <section className="drafts-page">
      <div className="drafts-toolbar">
        <div className="drafts-controls">
          <button
            className="write-btn"
            type="button"
            onClick={() => (window.location.href = "/write")}
          >
            + New draft
          </button>

          <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="updatedAt">Sort: Last edited</option>
            <option value="title">Sort: Title</option>
          </select>
        </div>

        <div className="chip" style={{ gap: 10 }}>
          <span style={{ fontWeight: 900, color: "#ff4f95" }}>{drafts.length}</span>
          <span>drafts</span>
        </div>
      </div>

      <div className="drafts-grid">
        {sorted.map((d) => (
          <div key={d.id} className="draft-card">
            <div className="draft-title">
              <h3>{d.title || "Untitled"}</h3>
            </div>

            <div className="draft-meta">
              <span className="draft-topic">{d.topic}</span>
              <span>•</span>
              <span>Updated {new Date(d.updatedAt).toLocaleString()}</span>
            </div>

            <div className="draft-snippet">{d.body || ""}</div>

            <div className="draft-actions">
              <div className="action-row">
                <button
                  className="small-btn"
                  type="button"
                  onClick={() => {
                    // Set draft to localStorage so /write can load it
                    localStorage.setItem("activeDraftId", d.id);
                    window.location.href = "/write";
                  }}
                >
                  <FaPen style={{ marginRight: 8 }} /> Edit
                </button>

                <button
                  className="small-btn"
                  type="button"
                  onClick={() => duplicateDraft(d.id)}
                >
                  <FaRegCopy style={{ marginRight: 8 }} /> Duplicate
                </button>
              </div>

              <button className="small-btn danger-btn" type="button" onClick={() => deleteDraft(d.id)}>
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {drafts.length === 0 && (
        <div className="notifications-empty">
          No drafts yet. Create one from the “+ New draft” button.
        </div>
      )}
    </section>
  );
}

