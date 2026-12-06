'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { drawERP } from './erp-scene';
import styles from './erp-engineering.module.css';
const stages = [
 {label:'Sales',name:'Sales order',model:'sale.order',description:'Confirm customer demand for the finished product.'},
 {label:'BoM',name:'Bill of materials',model:'mrp.bom',description:'Identify the components required for production.'},
 {label:'MRP',name:'Manufacturing',model:'mrp.production',description:'Process the manufacturing order and record component consumption.'},
 {label:'Stock',name:'Inventory',model:'stock.move',description:'Record finished goods and stock movements.'},
 {label:'Delivery',name:'Delivery',model:'stock.picking',description:'Validate the outgoing delivery to the customer.'},
 {label:'Invoice',name:'Accounting',model:'account.move',description:'Post the customer invoice according to the configured invoicing policy.'},
];
export default function ERPEngineering({lab=false}:{lab?:boolean}){
 const track=useRef<HTMLDivElement>(null), sticky=useRef<HTMLDivElement>(null), canvas=useRef<HTMLCanvasElement>(null);
 const [progress,setProgress]=useState(0),[enabled,setEnabled]=useState(false);
 const active=Math.min(5,Math.floor(progress+0.0001));const stage=stages[active];
 useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');let frame=0;
 const update=()=>{frame=0;const t=track.current,s=sticky.current;if(!t||!s)return;const can=!media.matches&&window.innerHeight>s.offsetHeight+96;setEnabled(can);if(!can)return;const distance=t.offsetHeight-s.offsetHeight;if(distance>0)setProgress(Math.max(0,Math.min(5,(88-t.getBoundingClientRect().top)/distance*5)));};
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};const observer=new ResizeObserver(schedule);if(track.current)observer.observe(track.current);if(sticky.current)observer.observe(sticky.current);window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);media.addEventListener('change',schedule);schedule();return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);media.removeEventListener('change',schedule);};},[]);
 useEffect(()=>{const c=canvas.current;if(!c)return;const ctx=c.getContext('2d');if(!ctx)return;ctx.setTransform(2,0,0,2,0,0);drawERP(ctx,progress,active);},[progress,active]);
 function choose(index:number){setProgress(index);const t=track.current,s=sticky.current;if(enabled&&t&&s)window.scrollTo({top:window.scrollY+t.getBoundingClientRect().top-88+(t.offsetHeight-s.offsetHeight)*index/5,behavior:'instant'});}
 return <section className={`section wrap ${styles.section}`} aria-label="ERP engineering workflow"><div className={styles.kicker}><span className="eyebrow">{lab?'01 / ERP LAB':'03 / BEYOND THE INTERFACE'}</span><span className="mono">ERP ENGINEERING</span></div><div className={styles.heading}><h2>Inside the <span>business.</span></h2><p>A 3D interactive look at how a business runs on Odoo ERP — from sales to invoicing.</p></div><div ref={track} className={`${styles.track} ${enabled?styles.enabled:''}`}><div ref={sticky} className={styles.sticky}><div className={styles.layout}><div className={styles.scene}><canvas ref={canvas} width={1880} height={1020} role="img" aria-label={`3D ERP workflow. Active stage: ${stage.name}`}/></div><aside className={styles.details} aria-live="polite"><span className={styles.counter}>STEP 0{active+1} / 06</span><h3>{stage.name}</h3><code>{stage.model}</code><p>{stage.description}</p><div className={styles.cue}>{!enabled?'SELECT A STAGE TO EXPLORE':active===5?'WORKFLOW COMPLETE · SCROLL TO CONTINUE':'SCROLL TO ADVANCE · OR SELECT A STAGE'}</div></aside></div><div className={styles.steps} aria-label="Workflow stages"><div className={styles.rail}><div style={{width:`${progress/5*100}%`}}/></div>{stages.map((s,i)=><button type="button" key={s.label} aria-pressed={i===active} data-current={i===active} data-complete={i<active} onClick={()=>choose(i)}><span className={styles.dot}>{i<active?'✓':''}</span><span className={styles.stepLabel}><b>0{i+1}</b> {s.label}</span></button>)}</div></div></div><p className={styles.note}>Illustrative manufacturing workflow, not connected to a live Odoo database.</p>{!lab&&<div className="actions"><Link className="btn primary" href="/erp-lab">Enter the ERP Lab →</Link></div>}</section>;
}
