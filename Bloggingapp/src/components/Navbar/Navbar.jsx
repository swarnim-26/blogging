import "./Navbar.css";

import {
  FaBell,
  FaChevronDown,
  FaCommentDots,
  FaHeart,
  FaSearch,
} from "react-icons/fa";
import profileSticker from "../../assets/Buy _matcha cat_ by baby-boba as a Sticker__.jpg";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="search-box">
        <FaSearch />
        <input type="text" placeholder="Search blogs, topics, people..." />
        <kbd>/</kbd>
      </div>

      <div className="nav-right">
        <button className="auth-btn" onClick={() => (window.location.href = "/signin")}>Sign in</button>
        <button className="auth-btn auth-btn-primary" onClick={() => (window.location.href = "/signup")}>Sign up</button>

        <button className="write-btn" onClick={() => (window.location.href = "/write")}>+ Write</button>


        <FaCommentDots className="icon" onClick={() => (window.location.href = "/messages")} />
        <FaBell className="icon" onClick={() => (window.location.href = "/notifications")} />
        <img
          src={profileSticker}
          alt="Aish"
          className="avatar"
        />
        <span className="nav-name">{localStorage.getItem("profileName") || "aish"}</span>
        <FaHeart className="tiny-icon" onClick={() => (window.location.href = "/bookmarks")} />
        <FaChevronDown className="tiny-icon" onClick={() => (window.location.href = "/profile")} />
      </div>
    </header>
  );
}
