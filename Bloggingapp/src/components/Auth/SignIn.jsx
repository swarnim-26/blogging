import { useMemo, useState } from "react";
import { FaArrowRight, FaUser } from "react-icons/fa";
import "./SignIn.css";

export default function SignIn({ onSignedIn, mode: initialMode }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState(initialMode === "signup" ? "signup" : "signin"); // signin | signup


  const [toast, setToast] = useState(null);

  const canSubmit = useMemo(() => {
    if (!email.trim()) return false;
    if (password.trim().length < 4) return false;
    return true;
  }, [email, password]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const submit = async (e) => {

    e.preventDefault();
    if (!canSubmit) return;

    try {
      const endpoint = mode === "signin" ? "/api/auth/login" : "/api/auth/register";

      const resp = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          // backend expects `name` on register; we can derive a simple default
          name: email.split("@")[0] || "user",
        }),
      });

      const data = await resp.json();
      if (!resp.ok) throw new Error(data?.message || "Request failed");

      localStorage.setItem("signedIn", "true");
      localStorage.setItem("token", data?.token || "");
      localStorage.setItem(
        "profileName",
        data?.user?.name || email.split("@")[0] || "bloom"
      );

      showToast(mode === "signin" ? "Signed in ✨" : "Account created ✨");
      onSignedIn?.();
    } catch (err) {
      showToast(err?.message || "Authentication failed");
    }
  };


  return (
    <div className="signin-page">
      <div className="signin-hero">
        <div className="signin-badge">
          <span className="dot" />
          sweet journal
        </div>
        <h1>Welcome back</h1>
        <p>
          Sign in to save drafts, manage bookmarks, and keep your stories safe.
        </p>
      </div>

      <form className="signin-card" onSubmit={submit}>
        <div className="signin-head">
          <div>
            <h2>{mode === "signin" ? "Sign in" : "Create account"}</h2>
            <div className="sub">{mode === "signin" ? "Pick up right where you left" : "Grow your reading habit"}</div>
          </div>
          <div className="avatar-circle">
            <FaUser />
          </div>
        </div>

        <div className="field">
          <label>Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            type="email"
            required
          />
        </div>

        <div className="field">
          <label>Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••"
            type="password"
            required
          />
        </div>

        <div className="signin-row">
          <button
            className="ghost"
            type="button"
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          >

            {mode === "signin" ? "Create account" : "I already have an account"}
          </button>

          <button className="primary" type="submit" disabled={!canSubmit}>
            {mode === "signin" ? "Sign in" : "Sign up"}
            <FaArrowRight />
          </button>
        </div>

        {toast && <div className="signin-toast">{toast}</div>}

        <div className="fineprint">
          This is a demo sign-in flow (no server). Your session is stored in localStorage.
        </div>
      </form>
    </div>
  );
}

