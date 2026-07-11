import ProfileCard from "../src/components/ProfileCard/ProfileCard";

export default function Profile() {
  const name = localStorage.getItem("profileName") || "bloom";
  const signedIn = localStorage.getItem("signedIn") === "true";

  if (!signedIn) {
    return (
      <section className="simple-page">
        <h1>Sign in to view your profile</h1>
      </section>
    );
  }

  return (
    <section className="home-layout" style={{ marginTop: 10 }}>
      <div className="left">
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="community" style={{ marginTop: 0 }}>
            <div className="community-header" style={{ marginBottom: 10 }}>
              <h2 style={{ fontSize: 26 }}>
                my profile <span>bloom</span>
              </h2>
            </div>
            <div style={{ color: "#6d5864", fontWeight: 800, lineHeight: 1.7 }}>
              Signed in as <span style={{ color: "#f26f9f" }}>{name}</span>. Manage your posts,
              drafts, and bookmarks from the sidebar.
            </div>
          </div>
        </div>
      </div>

      <div className="right">
        <ProfileCard />

        <div style={{ height: 16 }} />

        <button
          className="secondary-btn"
          type="button"
          onClick={() => {
            localStorage.removeItem("signedIn");
            localStorage.removeItem("profileName");
            window.location.href = "/signin";
          }}
        >
          Sign out
        </button>
      </div>
    </section>
  );
}

