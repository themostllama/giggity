import * as React from "react";
import { createRoot } from "react-dom/client";
import App from "../t22.tsx";
createRoot(document.getElementById("root") as HTMLElement).render(<div style={{ width: "var(--w, 420px)" }}><App /></div>);
