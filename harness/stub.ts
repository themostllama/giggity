import { useRef, useState } from "react";
export { useRef, useState };
export const useGrokTheme = () => ({
  text: { primary: "#111", secondary: "#555", tertiary: "#999", onColor: "#fff" },
  bg: { base: "#fff", subtle: "#eee", elevated: "#fff" },
  border: { default: "#ccc", subtle: "#ddd" },
  dataviz: { categorical: ["#1f77b4", "#ffbf00", "#17becf"] },
  font: { heading3: { fontSize: 16 }, label: { fontSize: 12 } },
});
