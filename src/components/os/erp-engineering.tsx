'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import styles from './erp-engineering.module.css';

const stages = [
  { label: 'Sales', name: 'Sales order', model: 'sale.order', description: 'Confirm customer demand for the finished product.', x: 100, y: 105 },
  { label: 'BoM', name: 'Bill of materials', model: 'mrp.bom', description: 'Identify the components required for production.', x: 172, y: 159 },
  { label: 'MRP', name: 'Manufacturing', model: 'mrp.production', description: 'Process the manufacturing order and record component consumption.', x: 260, y: 99 },
  { label: 'Stock', name: 'Inventory', model: 'stock.move', description: 'Record finished goods and stock movements.', x: 348, y: 157 },
  { label: 'Delivery', name: 'Delivery', model: 'stock.picking', description: 'Validate the outgoing delivery to the customer.', x: 435, y: 105 },
  { label: 'Invoice', name: 'Accounting', model: 'account.move', description: 'Post the customer invoice according to the configured invoicing policy.', x: 269, y: 232 },
];

export default function ERPEngineering({ lab = false }: { lab?: boolean }) {
  const uid = useId().replace(/:/g, '');
  const route = useRef<SVGPathElement>(null);
  const vehicle = useRef<SVGGElement>(null);
  const traveled = useRef<SVGPathElement>(null);
  const [progress, setProgress] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [scrollEnabled, setScrollEnabled] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const t = track.current, s = sticky.current;
      if (!t || !s) return;
      const enabled = !media.matches && window.innerHeight >= 420;
      setReduced(media.matches);
      setScrollEnabled(enabled);
      if (!enabled) return;
      const distance = t.offsetHeight - s.offsetHeight;
      if (distance <= 0) return;
      const progress = Math.max(0, Math.min(1, (88 - t.getBoundingClientRect().top) / distance));
      const position = Math.min(5, progress * 5.5);
      setProgress(position);
      setActive(Math.min(5, Math.floor(position + 0.00001)));
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    if (sticky.current) observer.observe(sticky.current);
    if (track.current) observer.observe(track.current);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    media.addEventListener('change', schedule);
    schedule();
    return () => { window.cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); media.removeEventListener('change', schedule); };
  }, []);
  function choose(index: number) {
    setActive(index);
    setProgress(index);
    const t = track.current, s = sticky.current;
    if (!scrollEnabled || !t || !s) return;
    const distance = t.offsetHeight - s.offsetHeight;
    const top = window.scrollY + t.getBoundingClientRect().top - 88;
    // Jump to the exact arrival position so manual and scroll selections agree.
    window.scrollTo({ top: top + distance * (index / 5.5), behavior: 'instant' });
  }
  useEffect(() => {
    const path = route.current, truck = vehicle.current, line = traveled.current;
    if (!path || !truck || !line) return;
    const points = [[100,169],[172,223],[260,163],[348,221],[435,169],[269,286]];
    const segment = Math.min(4, Math.floor(progress));
    const fraction = Math.min(1, progress - segment);
    const lengths = points.slice(1).map((p,i)=>Math.hypot(p[0]-points[i][0],p[1]-points[i][1]));
    const distance = lengths.slice(0,segment).reduce((a,b)=>a+b,0) + lengths[segment]*fraction;
    const total = path.getTotalLength();
    const pt = path.getPointAtLength(Math.min(total,distance));
    const next = points[segment+1], prev = points[segment];
    const angle = Math.atan2(next[1]-prev[1],next[0]-prev[0])*180/Math.PI;
    truck.setAttribute('transform',`translate(${pt.x} ${pt.y}) rotate(${angle})`);
    line.style.strokeDasharray = `${distance} ${total+1}`;
  }, [progress]);
  const stage = stages[active];
  return <section className={`section wrap ${styles.section}`} aria-label="ERP engineering workflow">
    <div className={styles.kicker}><span className="eyebrow">{lab ? '01 / ERP LAB' : '03 / BEYOND THE INTERFACE'}</span><span className="mono">ERP ENGINEERING</span></div>
    <h2 className={styles.title}>Inside the<br/><span>business.</span></h2>
    <div ref={track} className={`${styles.track} ${scrollEnabled ? styles.scrollEnabled : ''}`}>
      <div ref={sticky} className={styles.sticky}>
        <div className={styles.factory}>
          <svg viewBox="8 12 524 306" role="img" aria-label={`Isometric ERP workflow. Active stage: ${stage.name}`}>
            <defs><filter id={`${uid}-glow`} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
            <path d="M20 150 270 25 520 150 270 275Z" fill="var(--erp-floor)" stroke="var(--erp-grid)"/>
            <g fill="none" stroke="var(--erp-grid)" strokeWidth=".7">{Array.from({length:9},(_,i)=><path key={i} d={`M${20+i*31.25} ${150-i*15.625} ${270+i*31.25} ${275-i*15.625} M${20+i*31.25} ${150+i*15.625} ${270+i*31.25} ${25+i*15.625}`}/>)}</g>
            <path ref={route} d="M100 169 172 223 260 163 348 221 435 169 269 286" stroke="var(--erp-path)" strokeWidth="1.4" fill="none" strokeDasharray="4 5"/>
            <path ref={traveled} d="M100 169 172 223 260 163 348 221 435 169 269 286" stroke="#CBEF4A" strokeWidth="2.1" fill="none" strokeLinecap="round" strokeDasharray="0 1000"/>
            {stages.map((s,i)=><g key={s.label} className={`${styles.zone} ${i===active?styles.active:''}`} transform={`translate(${s.x} ${s.y})`}>
              <path d="M-38 0 0-22 38 0 0 22Z" fill="#849d51" stroke="#b4d77c"/>
              <path d="M-38 0V34L0 56V22Z" fill="#3f552e" stroke="#607f40"/>
              <path d="M38 0V34L0 56V22Z" fill="#253b1e" stroke="#607f40"/>
              <path d="M-28 12-13 20V32L-28 24Z" fill="#cbef4a"/>
              <path d="M10 28 29 17V32L10 43Z" fill="#172511" stroke="#819b4a"/>
              <text x="0" y="-32" fontSize="12" fontWeight="600" fill="var(--erp-label)" textAnchor="middle" fontFamily="var(--jetbrains), monospace">{s.label.toUpperCase()}</text>
            </g>)}
            <g ref={vehicle} transform="translate(100 169)" aria-hidden="true" filter={`url(#${uid}-glow)`}>
              <path d="M-28 0H-16" stroke="#CBEF4A" strokeWidth="1.5" strokeDasharray="3 3"/>
              <rect x="-13" y="-7" width="17" height="14" rx="2" fill="#CBEF4A" stroke="#EFFFC0" strokeWidth=".8"/>
              <path d="M4-6H10L15-2V6H4Z" fill="#A5C738" stroke="#EFFFC0" strokeWidth=".8"/>
              <path d="M8-4H10L12-1H8Z" fill="#253518"/>
              <path d="M-10-8V-6M-10 6V8M9-8V-6M9 6V8" stroke="#08090A" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M18-4 24 0 18 4" stroke="#CBEF4A" strokeWidth="1.5" fill="none"/>
            </g>
          </svg>
          <div className={styles.scrollCue} aria-hidden="true">{active===5?'✓':'↓'}</div>
        </div>
        <div className={styles.progress} aria-hidden="true"><div style={{width:`${progress/5*100}%`}}/></div>
        <div className={styles.steps} aria-label="Workflow stages">{stages.map((s,i)=><button type="button" key={s.label} aria-pressed={active===i} className={active===i?styles.selected:''} onClick={()=>choose(i)}><span>0{i+1}</span>{s.label}</button>)}</div>
        <div className={styles.details}>
          <div><span className="mono" style={{color:'var(--act)'}}>STEP 0{active+1} / 06</span><h3>{stage.name}</h3><span className="mono">{stage.model}</span></div>
          <div><p>{stage.description}</p><span className="mono">{reduced || !scrollEnabled ? 'SELECT A STAGE TO EXPLORE' : active===5?'WORKFLOW COMPLETE · SCROLL TO CONTINUE':'SCROLL TO ADVANCE · OR SELECT A STAGE'}</span></div>
        </div>
      </div>
    </div>
    <p className={styles.note}>Illustrative manufacturing workflow, not connected to a live Odoo database.</p>
    {!lab&&<div className="actions"><Link className="btn primary" href="/erp-lab">Enter the ERP Lab →</Link></div>}
  </section>;
}
