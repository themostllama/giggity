import * as React from "react";
import { createRoot } from "react-dom/client";
import App from "../app.canvas.tsx";
createRoot(document.getElementById("root") as HTMLElement).render(<div style={{ width: 390 }}><App /></div>);
