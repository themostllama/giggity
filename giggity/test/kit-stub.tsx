// Minimal stand-in for grok/canvas so the real page source can render in Chrome for UI tests.
import * as React from "react";
import { useState, useEffect, useMemo, useRef } from "react";
export { useState, useEffect, useMemo, useRef };
export const useGrokTheme = () => ({
  text: { primary: "#111", secondary: "#666", tertiary: "#999", onColor: "#fff", danger: "#b91c1c" },
  bg: { base: "#fff", subtle: "#eee", elevated: "#fff" },
  border: { default: "#ccc", subtle: "#ddd", strong: "#888", focus: "#2563eb" },
  fill: { accentSubtle: "#e8f0fe" },
  font: { heading1: { fontSize: "28px" }, heading2: { fontSize: "22px" }, heading3: { fontSize: "16px" }, label: { fontSize: "13px" } },
});
export function Page(p: any) { return <div style={{ fontFamily: "system-ui", padding: 16 }}><h1>{p.title}</h1><p>{p.summary}</p>{p.children}</div>; }
export function Section(p: any) { return <section data-id={p.id} style={{ marginBottom: 20 }}><h2 style={{ fontSize: 18 }}>{p.heading}</h2>{p.actions}{p.children}</section>; }
export function Text(p: any) { return <p>{p.children}</p>; }
export function Button(p: any) { return <button disabled={p.disabled} onClick={p.onClick} style={{ padding: "8px 14px", background: p.variant === "primary" ? "#111" : "#fff", color: p.variant === "primary" ? "#fff" : "#111" }}>{p.label}</button>; }
export function Input(p: any) { return <label style={{ display: "block", fontSize: 12 }}>{p.label}<input aria-label={p.label} placeholder={p.placeholder} value={p.value} onChange={(e: any) => p.onChange(e.target.value)} style={{ display: "block", width: 80, height: 32 }} /></label>; }
export function Select(p: any) { const o = (p.placeholder !== undefined ? [{ value: "", label: p.placeholder }] : []).concat(p.options.map((x: any) => (typeof x === "string" ? { value: x, label: x } : x))); return <label style={{ display: "block", fontSize: 12 }}>{p.label}<select aria-label={p.label} value={p.value} onChange={(e: any) => p.onChange(e.target.value)}>{o.map((x: any) => <option key={x.value} value={x.value}>{x.label}</option>)}</select></label>; }
export function Grid(p: any) { return <div style={{ display: "flex", gap: 8 }}>{p.children}</div>; }
export function Metrics(p: any) { return <div style={{ display: "flex", gap: 12 }}>{p.metrics.map((m: any) => <div key={m.label} data-metric={m.label}><b>{m.value}</b><div>{m.label}</div><small>{m.detail}</small></div>)}</div>; }
export function Table(p: any) { return <table><thead><tr>{p.columns.map((c: string) => <th key={c}>{c}</th>)}</tr></thead><tbody>{p.rows.map((r: any[], i: number) => <tr key={i}>{r.map((c: any, j: number) => <td key={j}>{c && typeof c === "object" && "text" in c ? c.text : c}</td>)}</tr>)}</tbody></table>; }
export function Callout(p: any) { return <div><b>{p.lead}</b> {p.children}</div>; }
export function Segmented(p: any) { return <div>{p.options.map((o: any) => <button key={o.value} onClick={() => p.onChange(o.value)}>{o.label}</button>)}</div>; }
export function Diagram(p: any) { return <div data-diagram={JSON.stringify({ nodes: p.nodes, edges: p.edges })}>{p.nodes.map((n: any) => <span key={n.id}>[{n.label}] </span>)}</div>; }
