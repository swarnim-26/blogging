import "./ProfileCard.css";
import profileSticker from "../../assets/Buy _matcha cat_ by baby-boba as a Sticker__.jpg";

export default function ProfileCard() {
  return (
    <aside className="profile-card">
      <h3>my profile <span>bloom</span></h3>

      <div className="profile-photo-wrap">
        <img
          src={profileSticker}
          alt="Aish"
          className="profile-image"
        />
      </div>

      <h4>aish</h4>
      <p className="username">daydreamer, overthinker, matcha lover & content creator</p>

      <div className="stats">
        <div>
          <strong>24</strong>
          <span>Posts</span>
        </div>
        <div>
          <strong>1.2k</strong>
          <span>Followers</span>
        </div>
        <div>
          <strong>320</strong>
          <span>Following</span>
        </div>
      </div>

      <button>View Profile</button>
    </aside>
  );
}
