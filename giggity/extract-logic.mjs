// Regenerates giggity-logic.ts from the logic block inside the canvas source, so tests run the app's own math.
import { readFileSync, writeFileSync } from "node:fs";
const src = readFileSync(new URL("./app.canvas.tsx", import.meta.url), "utf8");
const block = src.split("// ==== GIGGITY LOGIC START ====")[1].split("// ==== GIGGITY LOGIC END ====")[0];
const out = "// GENERATED from app.canvas.tsx by extract-logic.mjs. Do not edit by hand.\n" +
  block.replace(/^(const|function|type) /gm, "export $1 ");
writeFileSync(new URL("./giggity-logic.ts", import.meta.url), out);
console.log("wrote giggity-logic.ts");
