import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { BlogStoreProvider } from "./components/Store/BlogStore";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BlogStoreProvider>
      <App />
    </BlogStoreProvider>
  </React.StrictMode>
);

