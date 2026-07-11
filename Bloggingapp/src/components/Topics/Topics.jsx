import "./Topics.css";
import { FaCameraRetro, FaCoffee, FaHeart, FaPlane, FaSeedling } from "react-icons/fa";

const topics = [
  { name: "Lifestyle", count: 124, icon: <FaHeart /> },
  { name: "Thoughts", count: 98, icon: <FaSeedling /> },
  { name: "Travel", count: 76, icon: <FaPlane /> },
  { name: "Food & Drinks", count: 64, icon: <FaCoffee /> },
  { name: "Personal", count: 53, icon: <FaCameraRetro /> },
];

export default function Topics() {
  return (
    <aside className="topics">
      <h3>popular topics <span>bloom</span></h3>
      <div className="topic-list">
        {topics.map((topic) => (
          <button key={topic.name}>
            {topic.icon}
            <span>{topic.name}</span>
            <small>({topic.count})</small>
          </button>
        ))}
      </div>
      <a href="#explore">Explore all <span>{">"}</span></a>
    </aside>
  );
}
