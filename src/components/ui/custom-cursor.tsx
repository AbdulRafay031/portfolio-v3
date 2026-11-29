"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null); const ring = useRef<HTMLDivElement>(null);
  const target = useRef({x:0,y:0}); const current = useRef({x:0,y:0});
  const [label, setLabel] = useState(""); const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!matchMedia("(pointer:fine)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    setEnabled(true); let frame = 0;
    const move = (event: PointerEvent) => { target.current = {x:event.clientX,y:event.clientY}; };
    const over = (event: PointerEvent) => { const element = (event.target as HTMLElement).closest<HTMLElement>("[data-cursor]"); setLabel(element?.dataset.cursor || ""); };
    const tick = () => { current.current.x += (target.current.x-current.current.x)*.14; current.current.y += (target.current.y-current.current.y)*.14; if(dot.current) dot.current.style.transform=`translate3d(${target.current.x}px,${target.current.y}px,0)`; if(ring.current) ring.current.style.transform=`translate3d(${current.current.x}px,${current.current.y}px,0)`; frame=requestAnimationFrame(tick); };
    addEventListener("pointermove",move,{passive:true}); addEventListener("pointerover",over,{passive:true}); frame=requestAnimationFrame(tick);
    return () => { removeEventListener("pointermove",move); removeEventListener("pointerover",over); cancelAnimationFrame(frame); };
  }, []);
  if (!enabled) return null;
  return <><div ref={dot} className="cursor-dot" aria-hidden="true"/><div ref={ring} className="cursor-ring" data-active={Boolean(label)} aria-hidden="true">{label}</div></>;
}
