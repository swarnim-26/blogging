import "./Community.css";

import blogs from "../../../data/blog.js";
import BlogCard from "../BlogCard/BlogCard";
import { FaArrowRight } from "react-icons/fa";

export default function Community() {
  return (
    <section className="community">
      <div className="community-header">
        <h2>latest from the community <span>bloom</span></h2>
        <a href="#view-all">
          View all
          <FaArrowRight />
        </a>
      </div>

      <div className="tabs">
        <button className="active">For you</button>
        <button>Following</button>
        <button>Trending</button>
        <button>New</button>
      </div>

      <div className="blog-grid">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </section>
  );
}
