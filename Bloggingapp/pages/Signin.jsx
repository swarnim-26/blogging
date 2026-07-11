import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SignIn from "../src/components/Auth/SignIn";

export default function Signin() {
  const navigate = useNavigate();
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    setSignedIn(localStorage.getItem("signedIn") === "true");
  }, []);

  useEffect(() => {
    if (signedIn) navigate("/profile");
  }, [signedIn, navigate]);

  return <SignIn onSignedIn={() => setSignedIn(true)} />;
}

