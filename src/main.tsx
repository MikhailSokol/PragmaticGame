import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app";
import { withProviders } from "./app/providers/withProviders";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element not found");
}

createRoot(root).render(<StrictMode>{withProviders(<App />)}</StrictMode>);
