import "./BlogCard.css";

import { FaHeart, FaRegBookmark, FaRegComment } from "react-icons/fa";

export default function BlogCard({ blog }) {
  return (
    <article className="blog-card">
      <div className="blog-image-wrap">
        <img src={blog.image} alt={blog.title} className="blog-image" />
        <span className="category">{blog.category}</span>
      </div>

      <div className="blog-content">
        <h3>{blog.title}</h3>
        <p>{blog.description}</p>
        <div className="author">
          <img src={blog.avatar} alt="" />
          <span>by {blog.author}</span>
        </div>

        <div className="blog-footer">
          <span>
            <FaHeart />
            {blog.likes}
          </span>
          <span>
            <FaRegComment />
            {blog.comments}
          </span>
          <FaRegBookmark className="bookmark" />
        </div>
      </div>
    </article>
  );
}
