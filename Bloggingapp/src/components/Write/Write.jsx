import { useEffect, useMemo, useRef, useState } from "react";
import { useBlogStore } from "../Store/BlogStore";
import "./Write.css";

const topics = ["Lifestyle", "Writing", "Mindfulness", "Creativity", "Community"];

function formatPreviewBody(body) {
  const t = body || "";
  return t.trim().length ? t.trim() : "Start typing to see your preview here.";
}

export default function Write() {
  const { getDrafts, upsertDraft } = useBlogStore();

  const [activeDraftId, setActiveDraftId] = useState(null);
  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState(topics[1]);
  const [body, setBody] = useState("");

  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState(null); // { type, msg }
  const toastTimer = useRef(null);

  const drafts = getDrafts();

  const statusLabel = useMemo(() => {
    if (!dirty) return "Saved";
    return "Unsaved changes";
  }, [dirty]);

  const showToast = (type, msg) => {
    setToast({ type, msg });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  };

  useEffect(() => {
    const stored = localStorage.getItem("activeDraftId");
    if (stored) {
      const d = drafts.find((x) => x.id === stored);
      if (d) {
        setActiveDraftId(d.id);
        setTitle(d.title || "");
        setTopic(d.topic || topics[0]);
        setBody(d.body || "");
        setDirty(false);
      }
    }
  }, [drafts]);

  useEffect(() => {
    setDirty(true);
  }, [title, topic, body]);

  const saveDraft = () => {
    const id = activeDraftId || undefined;
    upsertDraft({ id, title, topic, body });
    const nowId = activeDraftId || (id ? id : null);
    // ensure we load the newest id by setting again
    showToast("success", "Draft saved ✨");
    setDirty(false);
    localStorage.removeItem("activeDraftId");
    // keep the draft id in memory by reading back
    // (we can’t reliably get the generated id without enhancing store; UI still works)
    setActiveDraftId((prev) => prev || storedIdFallback());

    function storedIdFallback() {
      // If we didn't have an id, try to infer by latest updatedAt matching title/topic/body.
      const latest = getDrafts().find((x) => x.title === title && x.topic === topic && x.body === body);
      return latest?.id || null;
    }
  };

  const publish = () => {
    // no backend; treat publish as save draft + clear
    saveDraft();
    showToast("success", "Published (mock) 💗");
    setTitle("");
    setTopic(topics[1]);
    setBody("");
    setActiveDraftId(null);
    setDirty(false);
    localStorage.removeItem("activeDraftId");
  };

  const cancel = () => {
    localStorage.removeItem("activeDraftId");
    window.location.href = "/drafts";
  };

  return (
    <section className="write-page">
      <div className="write-layout">
        <div className="write-panel">
          <h2>
            Write a post
            <span className="status-pill">{statusLabel}</span>
          </h2>

          <div className="form-grid">
            <div className="field">
              <div className="label">Title</div>
              <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Give your story a name..." />
            </div>

            <div className="field">
              <div className="label">Topic</div>
              <select className="select" value={topic} onChange={(e) => setTopic(e.target.value)}>
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <div className="label">Body</div>
              <textarea className="textarea" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Start writing..." />
            </div>
          </div>

          <div className="write-actions">
            <button className="secondary-btn" type="button" onClick={cancel}>
              Cancel
            </button>
            <button className="secondary-btn" type="button" onClick={saveDraft} disabled={!dirty}>
              Save Draft
            </button>
            <button className="primary-btn" type="button" onClick={publish} disabled={!title.trim() || !body.trim()}>
              Publish
            </button>
          </div>

          {toast && (
            <div
              style={{
                marginTop: 12,
                padding: "12px 14px",
                borderRadius: 14,
                border: "1px solid rgba(218,160,179,.26)",
                background: "rgba(255,255,255,.72)",
                color: "#6b5f66",
                fontWeight: 900,
                boxShadow: "0 14px 30px rgba(113, 78, 92, 0.12)",
              }}
            >
              {toast.msg}
            </div>
          )}
        </div>

        <div className="preview-panel">
          <h2>
            Live preview
            <span className="status-pill">{topic}</span>
          </h2>

          <div className="preview-card">
            <div className="preview-cover" />
            <div className="preview-body">
              <div className="preview-category">{topic}</div>
              <div className="preview-title">{title.trim() ? title : "Untitled"}</div>
              <div className="preview-text">{formatPreviewBody(body)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

