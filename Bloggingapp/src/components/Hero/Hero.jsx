import "./Hero.css";
import { FaArrowRight, FaHeart } from "react-icons/fa";
import heroBackdrop from "../../assets/ChatGPT Image Jul 11, 2026, 10_40_31 PM.png";
import cameraSticker from "../../assets/download (11).jpg";


export default function Hero() {
  return (
    <section
      className="hero"
      style={{ "--hero-bg": `url("${heroBackdrop}")` }}
    >

      <img src={cameraSticker} alt="" className="hero-camera-sticker" />
      <div className="hero-copy">
        <p className="morning">
          <FaHeart /> good morning,
        </p>
        <h1>dreamer!</h1>
        <p className="subtitle">
          Welcome to your little corner of the internet.
          <br />
          Read. Write. Inspire. Repeat.
        </p>
        <button>
          Explore Blogs
          <FaArrowRight />
        </button>
      </div>
    </section>
  );
}
