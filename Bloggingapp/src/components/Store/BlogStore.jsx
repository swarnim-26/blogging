import { createContext, useContext, useMemo, useState } from "react";

const BlogStoreContext = createContext(null);

function makeId() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

const initialDrafts = [
  {
    id: "d1",
    title: "My morning rituals",
    topic: "Lifestyle",
    body: "A short note on how I keep my mornings calm, bright, and focused.",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
  },
  {
    id: "d2",
    title: "A tiny guide to journal prompts",
    topic: "Writing",
    body: "Try these journal prompts when you’re stuck: start with a feeling, end with a small action.",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
  },
];

export function BlogStoreProvider({ children }) {
  const [drafts, setDrafts] = useState(initialDrafts);

  const api = useMemo(() => {
    return {
      getDrafts: () => drafts,
      upsertDraft: ({ id, title, topic, body }) => {
        const now = new Date().toISOString();
        setDrafts((prev) => {
          const existing = prev.find((d) => d.id === id);
          if (existing) {
            return prev.map((d) =>
              d.id === id
                ? {
                    ...d,
                    title,
                    topic,
                    body,
                    updatedAt: now,
                  }
                : d
            );
          }
          return [
            {
              id: id || makeId(),
              title,
              topic,
              body,
              updatedAt: now,
            },
            ...prev,
          ];
        });
      },
      deleteDraft: (id) => {
        setDrafts((prev) => prev.filter((d) => d.id !== id));
      },
      duplicateDraft: (id) => {
        const source = drafts.find((d) => d.id === id);
        if (!source) return;
        const now = new Date().toISOString();
        const copy = {
          ...source,
          id: makeId(),
          title: `${source.title} (copy)`,
          updatedAt: now,
        };
        setDrafts((prev) => [copy, ...prev]);
      },
    };
  }, [drafts]);

  return (
    <BlogStoreContext.Provider value={api}>
      {children}
    </BlogStoreContext.Provider>
  );
}

export function useBlogStore() {
  const ctx = useContext(BlogStoreContext);
  if (!ctx) throw new Error("useBlogStore must be used within BlogStoreProvider");
  return ctx;
}

