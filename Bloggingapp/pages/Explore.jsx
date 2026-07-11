import { useMemo, useState } from "react";
import blogs from "../data/blog";
import BlogCard from "../src/components/BlogCard/BlogCard";
import { FaSearch } from "react-icons/fa";

export default function Explore() {
  const categories = useMemo(() => {
    const set = new Set(blogs.map((b) => b.category));
    return Array.from(set);
  }, []);

  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs.filter((b) => {
      const matchCat = active === "All" ? true : b.category === active;
      const matchQ =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [active, query]);

  return (
    <section className="notifications-page" style={{ gap: 14 }}>
      <div className="notifications-toolbar">
        <div className="notifications-left">
          <div className="chip">
            <FaSearch />
            <span>
              Explore: <strong>{filtered.length}</strong> posts
            </span>
          </div>
          <div className="segment" role="tablist" aria-label="Explore category">
            <button className={active === "All" ? "active" : ""} onClick={() => setActive("All")} type="button">
              All
            </button>
            {categories.slice(0, 3).map((c) => (
              <button key={c} className={active === c ? "active" : ""} onClick={() => setActive(c)} type="button">
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="notifications-search" style={{ flex: 1, maxWidth: 520 }}>
          <FaSearch />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title, author, description..." />
        </div>
      </div>

      <div
        className="blog-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 18,
        }}
      >
        {filtered.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>

      {filtered.length === 0 && <div className="notifications-empty">No posts found.</div>}
    </section>
  );
}

