import "./HomeContent.css";

import Community from "../Community/Community";
import ProfileCard from "../ProfileCard/ProfileCard";
import Topics from "../Topics/Topics";

export default function HomeContent() {

  return (

    <div className="home-layout">

      <div className="left">

        <Community />

      </div>

      <div className="right">

        <ProfileCard />

        <Topics />

      </div>

    </div>

  );

}