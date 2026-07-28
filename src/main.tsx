import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { SiteErrorBoundary } from "./components/SiteErrorBoundary";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SiteErrorBoundary>
      <App />
    </SiteErrorBoundary>
  </StrictMode>,
);
