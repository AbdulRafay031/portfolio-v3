'use client';
import {useEffect,useRef,useState} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {modules} from './content';
import {Tags} from './shared';
import './erp-stack.css';

function ModuleIcon({index}:{index:number}) {
 const paths=[<><path d="M2 3h3l3 13h12l3-10H6"/><circle cx="9" cy="21" r="1"/><circle cx="19" cy="21" r="1"/></>,<><path d="m12 2 10 5v10l-10 5-10-5V7zM2 7l10 5 10-5M12 12v10M7 4.5l10 5"/></>,<><path d="M3 21V11l6-4v5l6-5v5l5-3v12zM18 10V3h3v18M7 16v2m5-2v2m5-2v2"/></>,<><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 10h2m4 0h2m-8 4h2m4 0h2m-8 4h2m4 0h2"/></>,<><path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7zM20 2v4m-2-2h4"/></>];
 return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[index]}</svg>;
}
const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export default function Stack(){
 const root=useRef<HTMLElement>(null), visual=useRef<HTMLDivElement>(null), trigger=useRef<ScrollTrigger|null>(null);
 const [active,setActive]=useState(0);
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const mm=gsap.matchMedia();
  mm.add('(min-width: 850px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)',()=>{
   const scene=visual.current; if(!scene||!root.current)return;
   const cards=Array.from(scene.querySelectorAll<HTMLElement>('[data-stack-card]'));
   let last=-1;
   const render=(progress:number)=>{
    const phase=progress*5;
    const current=Math.min(4,Math.floor(phase));
    cards.forEach((card,i)=>{
     const t=clamp((phase-i)/.8), eased=1-Math.pow(1-t,3);
     card.style.setProperty('--drop',`${-110*(1-eased)}px`);
     card.style.setProperty('--arrival',String(eased));
     card.dataset.state=i<current?'landed':i===current?'active':'pending';
    });
    scene.style.setProperty('--energy',String(.45+.55*clamp(phase-current)));
    if(last!==current){last=current;setActive(current);}
   };
   render(0);
   const st=ScrollTrigger.create({trigger:root.current,pin:true,start:'top 76px',end:()=>`+=${Math.max(1800,window.innerHeight*3.2)}`,invalidateOnRefresh:true,onUpdate:s=>render(s.progress),onRefresh:s=>render(s.progress)});
   trigger.current=st;
   return()=>{st.kill();trigger.current=null;cards.forEach(card=>{card.style.removeProperty('--drop');card.style.removeProperty('--arrival');delete card.dataset.state;});scene.style.removeProperty('--energy');};
  });
  return()=>mm.revert();
 },[]);
 function select(index:number){const st=trigger.current;if(st){window.scrollTo({top:st.start+(st.end-st.start)*(index+.85)/5,behavior:'smooth'});}else setActive(index);}
 const module=modules[active];
 return <section ref={root} id="erp-stack" className="section erp-assembly">
  <div className="wrap assembly-wrap">
   <div className="assembly-copy">
    <div className="assembly-kicker"><span>02 / THE ERP STACK</span><i/><span>ODOO ERP MODULES</span></div>
    <h2>Business meets<br/><span>engineering.</span></h2>
    <p className="assembly-intro">A modular ERP stack built on Odoo to run your entire business in one connected system.</p>
    <article className="assembly-details" key={active}>
     <div className="assembly-meta"><span><b>MODULE</b> 0{active+1} / 05</span><div className="assembly-dots" aria-hidden="true">{modules.map((m,i)=><i key={m.name} data-active={i===active}/>)}</div></div>
     <div className="assembly-detail-row"><span className="assembly-icon"><ModuleIcon index={active}/></span><div><h3>{module.name}</h3><p>{module.description}</p><Tags items={module.tags}/></div></div>
    </article>
    <div className="assembly-progress" aria-label="Select ERP module">{modules.map((m,i)=><button key={m.name} aria-label={`Show ${m.name}`} aria-pressed={active===i} data-status={i<active?'complete':i===active?'current':'future'} onClick={()=>select(i)}><span>{i<active?'✓':''}</span><b>0{i+1}</b></button>)}</div>
   </div>
   <div className="assembly-visual" ref={visual} aria-hidden="true">
    <div className="assembly-floor"/><div className="assembly-pool"/><div className="assembly-beams"/>
    <div className="assembly-tower">{modules.map((m,i)=><div key={m.name} className="assembly-slot" style={{'--level':i} as React.CSSProperties}><div className="assembly-ghost"><span className="assembly-icon"><ModuleIcon index={i}/></span><small>0{i+1}</small><strong>{m.name}</strong></div><div data-stack-card className="assembly-card" data-selected={i===active} style={{'--fallback-arrival':i<=active?1:0} as React.CSSProperties}><div className="assembly-top"/><div className="assembly-side"/><div className="assembly-front"><span className="assembly-icon"><ModuleIcon index={i}/></span><small>0{i+1}</small><strong>{m.name}</strong></div><div className="assembly-shine"/></div></div>)}</div>
    <div className="assembly-hint"><span className="assembly-mouse"/><span>SCROLL TO ASSEMBLE<br/>THE ERP STACK</span></div>
   </div>
   <div className="assembly-mobile">{modules.map((m,i)=><article key={m.name}><span className="assembly-icon"><ModuleIcon index={i}/></span><div><small>MODULE 0{i+1} / 05</small><h3>{m.name}</h3><p>{m.description}</p><Tags items={m.tags}/></div></article>)}</div>
  </div>
 </section>;
}
