import "./FooterBanner.css";
import { FaPenNib } from "react-icons/fa";
import discoBall from "../../assets/Pink Stickers for Sale _ Redbubble.jpg";
import lilySticker from "../../assets/download (13).jpg";

export default function FooterBanner() {
  return (
    <section className="footer-banner">
      <img src={discoBall} alt="" className="disco" />
      <img src={lilySticker} alt="" className="banner-lily" />
      <div className="footer-copy">
        <h2>share your story with the world</h2>
        <p>
          Every story matters. Your words might be exactly what someone needs
          to hear today.
        </p>
        <button>
          Write your first post
          <FaPenNib />
        </button>
      </div>
    </section>
  );
}
