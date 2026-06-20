/**
 * @file src/main.jsx
 * Application entry point.
 *
 * Vite loads this file from index.html (via <script type="module">), it mounts
 * the React tree into the #root <div> and pulls in the global stylesheet.
 * Nothing else in the app should call createRoot — there is only one root.
 */
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css"; // imported for its side effect — Vite injects it into the page

// createRoot is the React 18+ way to attach a component tree to the DOM.
// StrictMode runs extra dev-time checks (double-invokes effects/renders) so
// bugs like missing cleanups surface early. It has no effect in production.
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
