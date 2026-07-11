import { useMemo } from "react";

export default function Settings() {
  const signedIn = localStorage.getItem("signedIn") === "true";
  const name = localStorage.getItem("profileName") || "bloom";

  const sections = useMemo(
    () => [
      { title: "Account", items: ["Profile info", "Password", "Login sessions"] },
      { title: "Preferences", items: ["Theme", "Notifications", "Reading list"] },
      { title: "Privacy", items: ["Visibility", "Blocked users", "Data export"] },
    ],
    []
  );

  if (!signedIn) {
    return (
      <section className="simple-page">
        <h1>Sign in to update settings</h1>
      </section>
    );
  }

  return (
    <section className="notifications-page" style={{ gap: 14 }}>
      <div className="community-header" style={{ marginBottom: 0 }}>
        <h2 style={{ fontSize: 26 }}>
          settings <span>bloom</span>
        </h2>
        <div style={{ color: "#6d5864", fontWeight: 900 }}>Signed in as {name}</div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 14,
        }}
      >
        {sections.map((s) => (
          <div
            key={s.title}
            style={{
              borderRadius: 18,
              background: "rgba(255,255,255,.78)",
              border: "1px solid rgba(218,160,179,.24)",
              boxShadow: "0 14px 34px rgba(113, 78, 92, 0.06)",
              padding: 16,
            }}
          >
            <div style={{ fontWeight: 1000, color: "#302a33", marginBottom: 10 }}>{s.title}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {s.items.map((it) => (
                <div key={it} style={{ color: "#6f646d", fontWeight: 800, fontSize: 13 }}>
                  • {it}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

