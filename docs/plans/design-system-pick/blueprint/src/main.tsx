import { createRoot } from "react-dom/client";
import "@blueprintjs/core/lib/css/blueprint.css";
import "./index.css";
import App from "./App";
const pick = () => { document.documentElement.dataset.theme = location.hash.slice(1); };
pick();
window.addEventListener("hashchange", pick);
createRoot(document.getElementById("root")!).render(<App />);
