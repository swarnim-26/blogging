import "./Sidebar.css";

import {
  FaBell,
  FaBookmark,
  FaCog,
  FaCompass,
  FaEnvelope,
  FaFileAlt,
  FaHome,
  FaMoon,
  FaPen,
  FaStar,
  FaSun,
  FaThLarge,
  FaUser,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
import matchaCat from "../../assets/Buy _matcha cat_ by baby-boba as a Sticker__.jpg";

const links = [
  { to: "/", icon: <FaHome />, label: "Home", badge: <FaStar /> },
  { to: "/explore", icon: <FaCompass />, label: "Explore" },
  { to: "/categories", icon: <FaThLarge />, label: "Categories" },
  { to: "/bookmarks", icon: <FaBookmark />, label: "Bookmarks" },
  { to: "/write", icon: <FaPen />, label: "Write a Post", highlight: true },
  { to: "/drafts", icon: <FaFileAlt />, label: "Drafts" },
  { to: "/messages", icon: <FaEnvelope />, label: "Messages", count: 3 },
  { to: "/notifications", icon: <FaBell />, label: "Notifications", count: 5 },
  { to: "/profile", icon: <FaUser />, label: "Profile" },
  { to: "/settings", icon: <FaCog />, label: "Settings" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <span className="logo-flower">*</span>
        <h1>sweet journal</h1>
        <p>share your story</p>
      </div>

      <nav>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={link.highlight ? "nav-write" : undefined}
          >
            {link.icon}
            <span>{link.label}</span>
            {link.count && <b>{link.count}</b>}
            {link.badge && <i>{link.badge}</i>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <img
          src={matchaCat}
          alt="Rest break"
        />
        <p>Take a break, you deserve it!</p>
        <div className="theme-switch">
          <FaSun />
          <span>Light</span>
          <button aria-label="Theme toggle" />
          <span>Dark</span>
          <FaMoon />
        </div>
      </div>
    </aside>
  );
}
