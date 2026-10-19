import { createRoot, hydrateRoot } from "react-dom/client";
import { EditorialApp } from "./editorial/app";
import "./styles.css";
import "./editorial/editorial.css";
const root = document.getElementById("app");
const app = (
	<EditorialApp path={window.location.pathname.replace(/\/$/, "") || "/"} />
);
if (root) {
	if (root.hasChildNodes()) hydrateRoot(root, app);
	else createRoot(root).render(app);
}
