import * as React from "react";
import { useRef, useState } from "react";
export { useRef, useState };
export const useGrokTheme = () => ({
  text: { primary: "#111", secondary: "#666", tertiary: "#999", onColor: "#fff" },
  bg: { base: "#fff", subtle: "#eee", elevated: "#fff" },
  border: { default: "#ccc", subtle: "#ddd", focus: "#2563eb" },
  fill: { accentSubtle: "#e8f0fe" },
  font: { heading1: { fontSize: "28px" }, heading2: { fontSize: "22px" }, heading3: { fontSize: "16px" }, label: { fontSize: "13px" }, table: { fontSize: "14px" } },
});
export function Page(p: any) { return <div style={{ fontFamily: "system-ui, sans-serif", padding: 16, color: "#111" }}><h1 style={{ margin: 0, fontSize: 30 }}>{p.title}</h1><p style={{ color: "#666", margin: "4px 0 20px" }}>{p.summary}</p>{p.children}</div>; }
export function Section(p: any) { return <div style={{ marginBottom: 24 }}>{p.heading && <h2 style={{ fontSize: 20, margin: "0 0 14px" }}>{p.heading}</h2>}{p.children}</div>; }
export function Text(p: any) { return <p style={{ margin: "4px 0", fontSize: 15 }}>{p.children}</p>; }
export function Properties(p: any) { return <div>{p.items.map((it: any, i: number) => <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "8px 0", borderBottom: "1px solid #eee", fontSize: 15 }}><span>{it.label}</span><span style={{ whiteSpace: "nowrap" }}>{it.value}</span></div>)}</div>; }
export function Select(p: any) {
  const opts = p.options.map((o: any) => (typeof o === "string" ? { value: o, label: o } : o));
  return (<label style={{ display: "block", fontSize: 13, color: "#666" }}>{p.label}
    <select aria-label={p.label} value={p.value} onChange={(e: any) => p.onChange(e.target.value)} style={{ display: "block", width: "100%", height: 44, fontSize: 16, marginTop: 4 }}>
      <option value="">{p.placeholder ?? ""}</option>{opts.map((o: any) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>);
}
export function Button(p: any) { return <button disabled={p.disabled} onClick={p.onClick} style={{ height: 48, padding: "0 24px", fontSize: 16, borderRadius: 12, border: "1px solid #ccc", background: p.variant === "primary" ? "#111" : "#fff", color: p.variant === "primary" ? "#fff" : "#111", opacity: p.disabled ? 0.4 : 1 }}>{p.label}</button>; }
export function Input(p: any) {
  return (<label style={{ display: "block", fontSize: 13, color: "#666" }}>{p.label}
    <input aria-label={p.label} type={p.type} placeholder={p.placeholder} value={p.value} onChange={(e: any) => p.onChange(e.target.value)} style={{ display: "block", width: "100%", height: 44, fontSize: 16, boxSizing: "border-box", marginTop: 4 }} /></label>);
}
export function LinkCards(p: any) { return <div>{p.links.map((l: any, i: number) => <div key={i} style={{ padding: "6px 0", fontSize: 14 }}><a href={l.href}>{l.title}</a> <span style={{ color: "#999" }}>{l.site}</span></div>)}</div>; }
