import * as React from "react";
import { createRoot } from "react-dom/client";
import App from "../v3.tsx";
createRoot(document.getElementById("root") as HTMLElement).render(<div style={{ width: 390 }}><App /></div>);
