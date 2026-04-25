import React from "react";
import ReactDOM from "react-dom/client";
import Visualfry from "./Visualfry";
import AdminApp from "./admin/AdminApp";
import "./index.css";

function Root() {
  const isAdmin = window.location.pathname.startsWith("/admin");
  return isAdmin ? <AdminApp /> : <Visualfry />;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);