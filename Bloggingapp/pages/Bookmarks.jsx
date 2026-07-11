import { useMemo, useState } from "react";
import blogs from "../data/blog";
import BlogCard from "../src/components/BlogCard/BlogCard";

export default function Bookmarks() {
  const defaultIds = useMemo(() => new Set([1, 3]), []);
  const [ids, setIds] = useState(defaultIds);

  const bookmarked = useMemo(() => {
    return blogs.filter((b) => ids.has(b.id));
  }, [ids]);

  return (
    <section className="notifications-page" style={{ gap: 14 }}>
      <div className="community-header" style={{ marginBottom: 0 }}>
        <h2 style={{ fontSize: 26 }}>
          bookmarks <span>bloom</span>
        </h2>
        <div style={{ color: "#6d5864", fontWeight: 900 }}>{bookmarked.length} saved</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 18 }}>
        {bookmarked.map((blog) => (
          <div key={blog.id}>
            <BlogCard blog={blog} />
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
              <button
                className="small-btn danger-btn"
                type="button"
                onClick={() => {
                  const next = new Set(ids);
                  next.delete(blog.id);
                  setIds(next);
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {bookmarked.length === 0 && <div className="notifications-empty">No bookmarks yet.</div>}
    </section>
  );
}

