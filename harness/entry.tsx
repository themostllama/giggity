import { useRef, useState, useGrokTheme } from "./stub";
import * as React from "react";
import { createRoot } from "react-dom/client";
// Dual-handle range slider (pointer events with capture, track click, keyboard). Used for the Rent/Lease MPG range.
function RangeSlider(props: { min: number; max: number; lo: number; hi: number; isSet: boolean; locked: boolean; label: string; onChange: (lo: number, hi: number) => void }) {
  const theme = useGrokTheme();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const drag = useRef<"" | "lo" | "hi">("");
  const tied = useRef<boolean>(false);
  const span = props.max - props.min;
  const clampV = (v: number) => Math.min(props.max, Math.max(props.min, Math.round(v)));
  const pct = (v: number) => ((Math.min(props.max, Math.max(props.min, v)) - props.min) / span) * 100;
  const valueAt = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return props.min;
    const r = el.getBoundingClientRect();
    const f = r.width > 0 ? (clientX - r.left) / r.width : 0;
    return clampV(props.min + Math.min(1, Math.max(0, f)) * span);
  };
  const setHandle = (which: "lo" | "hi", v: number) => {
    if (!props.isSet) { props.onChange(v, v); return; }
    if (which === "lo") props.onChange(Math.min(v, props.hi), props.hi);
    else props.onChange(props.lo, Math.max(v, props.lo));
  };
  const startDrag = (which: "lo" | "hi") => (e: any) => {
    if (props.locked) return;
    e.preventDefault();
    drag.current = which;
    tied.current = !props.isSet || props.lo === props.hi;
    if (e.currentTarget && e.currentTarget.setPointerCapture) e.currentTarget.setPointerCapture(e.pointerId);
    if (e.currentTarget && e.currentTarget.focus) e.currentTarget.focus();
    if (!props.isSet) { const v = valueAt(e.clientX); props.onChange(v, v); }
  };
  const moveDrag = (e: any) => {
    if (props.locked || drag.current === "") return;
    const v = valueAt(e.clientX);
    let which: "lo" | "hi" = drag.current;
    // When both handles sit on the same value they overlap; the drag direction decides which one moves.
    if (tied.current && props.isSet && v !== props.lo) { which = v > props.lo ? "hi" : "lo"; tied.current = false; }
    drag.current = which;
    setHandle(which, v);
  };
  const endDrag = (e: any) => {
    drag.current = "";
    tied.current = false;
    if (e.currentTarget && e.currentTarget.releasePointerCapture) { try { e.currentTarget.releasePointerCapture(e.pointerId); } catch (err) { /* already released */ } }
  };
  const onTrackDown = (e: any) => {
    if (props.locked) return;
    const v = valueAt(e.clientX);
    if (!props.isSet) { props.onChange(v, v); return; }
    const which: "lo" | "hi" = v <= props.lo ? "lo" : v >= props.hi ? "hi" : v - props.lo <= props.hi - v ? "lo" : "hi";
    setHandle(which, v);
  };
  const onKey = (which: "lo" | "hi") => (e: any) => {
    if (props.locked) return;
    let d = 0;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") d = -1;
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") d = 1;
    if (d === 0) return;
    e.preventDefault();
    if (!props.isSet) { const v = clampV(30 + d); props.onChange(v, v); return; }
    setHandle(which, clampV((which === "lo" ? props.lo : props.hi) + d));
  };
  const shown = props.isSet;
  const lo = shown ? props.lo : Math.round(props.min + span / 2);
  const hi = shown ? props.hi : lo;
  const handle = (which: "lo" | "hi", v: number) => (
    <div
      key={which}
      role="slider"
      tabIndex={0}
      aria-label={which === "lo" ? `${props.label}, low` : `${props.label}, high`}
      aria-valuemin={which === "lo" ? props.min : lo}
      aria-valuemax={which === "lo" ? hi : props.max}
      aria-valuenow={v}
      aria-disabled={props.locked}
      onPointerDown={startDrag(which)}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={onKey(which)}
      style={{ position: "absolute", top: -9, left: `calc(${pct(v)}% - 12px)`, width: 24, height: 24, borderRadius: 12, boxSizing: "border-box", background: theme.dataviz.categorical[0], border: `3px solid ${theme.bg.base}`, boxShadow: `0 0 0 1px ${theme.border.default}`, cursor: props.locked ? "not-allowed" : "grab", touchAction: "none", opacity: shown ? 1 : 0.35, zIndex: which === "hi" ? 2 : 3 }}
    />
  );
  const lbl = (v: number, align: number) => (
    <div style={{ position: "absolute", top: 0, left: `${pct(v)}%`, transform: `translateX(${align}%)`, fontWeight: 700, fontSize: theme.font.heading3.fontSize, color: shown ? theme.text.primary : theme.text.tertiary, whiteSpace: "nowrap" }}>{shown ? v : "–"}</div>
  );
  return (
    <div style={{ width: "100%", maxWidth: 520, margin: "0 auto" }}>
      <div style={{ position: "relative", height: 26 }} data-testid="mpg-labels">
        {!shown ? lbl(lo, -50) : props.lo === props.hi ? lbl(props.lo, -50) : <>{lbl(props.lo, -100)}{lbl(props.hi, 0)}</>}
      </div>
      <div style={{ padding: "10px 12px", touchAction: "none" }} onPointerDown={onTrackDown}>
        <div ref={trackRef} data-testid="mpg-track" style={{ position: "relative", height: 6, borderRadius: 3, background: theme.border.default }}>
          {shown && <div style={{ position: "absolute", top: 0, bottom: 0, left: `${pct(props.lo)}%`, width: `${pct(props.hi) - pct(props.lo)}%`, background: theme.dataviz.categorical[0], borderRadius: 3 }} />}
          {handle("lo", lo)}
          {handle("hi", hi)}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: theme.font.label.fontSize, color: theme.text.secondary, padding: "0 4px" }}>
        <span>{props.min}</span>
        <span>{props.max}</span>
      </div>
    </div>
  );
}

function Harness() {
  const [lo, setLo] = useState<number>(30);
  const [hi, setHi] = useState<number>(30);
  const [isSet, setIsSet] = useState<boolean>(false);
  const [locked, setLocked] = useState<boolean>(false);
  (window as any).__state = { lo, hi, isSet };
  return (
    <div style={{ width: 400, padding: 20 }}>
      <RangeSlider min={15} max={60} lo={lo} hi={hi} isSet={isSet} locked={locked} label="MPG" onChange={(l: number, h: number) => { setLo(l); setHi(h); setIsSet(true); }} />
      <button id="snap" onClick={() => { setLo(34); setHi(34); setIsSet(true); }}>snap</button>
      <button id="lock" onClick={() => setLocked(true)}>lock</button>
    </div>
  );
}
createRoot(document.getElementById("root") as HTMLElement).render(<Harness />);
