'use client';

import { useEffect, useRef, useState } from 'react';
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
      const enabled = !media.matches && s.offsetHeight <= window.innerHeight - 92;
      setReduced(media.matches);
      setScrollEnabled(enabled);
      if (!enabled) return;
      const distance = t.offsetHeight - s.offsetHeight;
      if (distance <= 0) return;
      const progress = Math.max(0, Math.min(1, (88 - t.getBoundingClientRect().top) / distance));
      setActive(Math.min(stages.length - 1, Math.floor(progress * stages.length)));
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
    const t = track.current, s = sticky.current;
    if (!scrollEnabled || !t || !s) return;
    const distance = t.offsetHeight - s.offsetHeight;
    const top = window.scrollY + t.getBoundingClientRect().top - 88;
    // Use the midpoint of the stage so the scroll and manual selections agree.
    window.scrollTo({ top: top + distance * ((index + 0.5) / stages.length), behavior: 'instant' });
  }
  const stage = stages[active];
  return <section className={`section wrap ${styles.section}`} aria-label="ERP engineering workflow">
    <div className={styles.kicker}><span className="eyebrow">{lab ? '01 / ERP LAB' : '03 / BEYOND THE INTERFACE'}</span><span className="mono">ERP ENGINEERING</span></div>
    <h2 className={styles.title}>Inside the<br/><span>business.</span></h2>
    <div ref={track} className={`${styles.track} ${scrollEnabled ? styles.scrollEnabled : ''}`}>
      <div ref={sticky} className={styles.sticky}>
        <div className={styles.factory}>
          <svg viewBox="0 0 540 300" role="img" aria-label={`Isometric ERP workflow. Active stage: ${stage.name}`}>
            <path d="M20 150 270 25 520 150 270 275Z" fill="var(--erp-floor)" stroke="var(--erp-grid)"/>
            <g fill="none" stroke="var(--erp-grid)" strokeWidth=".7">{Array.from({length:9},(_,i)=><path key={i} d={`M${20+i*31.25} ${150-i*15.625} ${270+i*31.25} ${275-i*15.625} M${20+i*31.25} ${150+i*15.625} ${270+i*31.25} ${25+i*15.625}`}/>)}</g>
            <path d="M100 132 172 186 260 126 348 184 435 132 269 250" stroke="var(--erp-path)" fill="none" strokeDasharray="4 6"/>
            {stages.map((s,i)=><g key={s.label} className={`${styles.zone} ${i===active?styles.active:''}`} transform={`translate(${s.x} ${s.y})`}>
              <path d="M-38 0 0-22 38 0 0 22Z" fill="#849d51" stroke="#b4d77c"/>
              <path d="M-38 0V34L0 56V22Z" fill="#3f552e" stroke="#607f40"/>
              <path d="M38 0V34L0 56V22Z" fill="#253b1e" stroke="#607f40"/>
              <path d="M-28 12-13 20V32L-28 24Z" fill="#cbef4a"/>
              <path d="M10 28 29 17V32L10 43Z" fill="#172511" stroke="#819b4a"/>
              <text x="0" y="-32" fontSize="10" fill="var(--erp-label)" textAnchor="middle" fontFamily="var(--jetbrains), monospace">{s.label.toUpperCase()}</text>
            </g>)}
          </svg>
          <div className={styles.scrollCue} aria-hidden="true">{active===5?'✓':'↓'}</div>
        </div>
        <div className={styles.progress} aria-hidden="true"><div style={{width:`${(active+1)/stages.length*100}%`}}/></div>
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
