import { useMemo } from "react";
import blogs from "../data/blog";

export default function Categories() {
  const categories = useMemo(() => {
    const map = new Map();
    for (const b of blogs) {
      map.set(b.category, (map.get(b.category) || 0) + 1);
    }
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, []);

  return (
    <section className="notifications-page" style={{ gap: 14 }}>
      <div className="community-header" style={{ marginBottom: 0 }}>
        <h2 style={{ fontSize: 26 }}>
          categories <span>bloom</span>
        </h2>
        <div style={{ color: "#6d5864", fontWeight: 900 }}>{categories.length} topics</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 14 }}>
        {categories.map((c) => (
          <div
            key={c.name}
            style={{
              borderRadius: 18,
              background: "rgba(255,255,255,.78)",
              border: "1px solid rgba(218,160,179,.24)",
              boxShadow: "0 14px 34px rgba(113, 78, 92, 0.06)",
              padding: 16,
              cursor: "pointer",
            }}
            onClick={() => (window.location.href = "/explore")}
          >
            <div style={{ fontWeight: 1000, color: "#302a33", fontSize: 16, marginBottom: 8 }}>{c.name}</div>
            <div style={{ color: "#6f646d", fontWeight: 900, fontSize: 13 }}>~ {c.count} posts</div>
          </div>
        ))}
      </div>
    </section>
  );
}

