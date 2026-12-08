import * as React from "react";
import { useRef, useState } from "react";
export { useRef, useState };
export const useGrokTheme = () => ({
  text: { primary: "#111", secondary: "#555", tertiary: "#999", onColor: "#fff" },
  bg: { base: "#fff", subtle: "#eee", elevated: "#fff" },
  border: { default: "#ccc", subtle: "#ddd" },
  fill: { accentSubtle: "#e8f0fe" },
  dataviz: { categorical: ["#1f77b4", "#ffbf00", "#17becf"] },
  font: { heading1: { fontSize: 28 }, heading2: { fontSize: 22 }, heading3: { fontSize: 16 }, label: { fontSize: 12 }, table: { fontSize: 13 } },
});
export function Page(p: any) { return <div style={{ fontFamily: "system-ui, sans-serif", padding: 12, color: "#111" }}>{p.children}</div>; }
export function Section(p: any) { return <div>{p.children}</div>; }
export function Text(p: any) { return <p style={{ margin: "4px 0", fontSize: 13, wordBreak: "break-word" }}>{p.children}</p>; }
export function Properties(p: any) { return <table data-testid="props"><tbody>{p.items.map((it: any, i: number) => <tr key={i}><td>{it.label}</td><td>{it.value}</td></tr>)}</tbody></table>; }
export function Select(p: any) {
  const opts = p.options.map((o: any) => (typeof o === "string" ? { value: o, label: o } : o));
  return (
    <label style={{ display: "block", fontSize: 12, color: "#555" }}>{p.label}
      <select aria-label={p.label} disabled={p.disabled} value={p.value} onChange={(e: any) => p.onChange(e.target.value)} style={{ display: "block", width: "100%", height: 30, fontSize: 14, opacity: p.disabled ? 0.45 : 1 }}>
        <option value="">{p.placeholder ?? ""}</option>
        {opts.map((o: any) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}
export function Button(p: any) { return <button onClick={p.onClick}>{p.label}</button>; }
export function Input(p: any) {
  return (
    <label style={{ display: "block", fontSize: 12, color: "#555" }}>{p.label}
      <input aria-label={p.label} type={p.type} placeholder={p.placeholder} value={p.value} onChange={(e: any) => p.onChange(e.target.value)} style={{ display: "block", width: "100%", height: 28, fontSize: 14, boxSizing: "border-box" }} />
    </label>
  );
}
export function LinkCards(p: any) { return <ul style={{ fontSize: 10 }}>{p.links.slice(0, 2).map((l: any, i: number) => <li key={i}>{l.title}</li>)}</ul>; }
export function Toggle(p: any) {
  return <label style={{ fontSize: 13 }}><input type="checkbox" aria-label={p.label} checked={p.value} onChange={(e: any) => p.onChange(e.target.checked)} /> {p.label}</label>;
}
