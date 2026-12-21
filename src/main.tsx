import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import Privacy from "./pages/Privacy.tsx";
import Terms from "./pages/Terms.tsx";
import { LanguageProvider } from "./i18n.tsx";
import "./index.css";

function normalizePath(pathname: string) {
  return pathname.replace(/\/index\.html$/, "").replace(/\/$/, "") || "/";
}

const path = normalizePath(window.location.pathname);
const page =
  path === "/privacy" || path.endsWith("/privacy") ? (
    <Privacy />
  ) : path === "/terms" || path.endsWith("/terms") ? (
    <Terms />
  ) : (
    <App />
  );

createRoot(document.getElementById("root")!).render(
  <LanguageProvider>{page}</LanguageProvider>,
);
