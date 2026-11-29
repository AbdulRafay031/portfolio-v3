"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const modules = [
  {name:"Sales & Purchase",desc:"Purchase and sales workflows with business process mapping.",tags:["Sales","Purchase","Process mapping"]},
  {name:"Inventory",desc:"Inventory and stock movements, configuration, testing and traceability.",tags:["Stock","Warehouses","Testing"]},
  {name:"Manufacturing",desc:"MRP, bills of materials, manufacturing orders and work centers.",tags:["MRP","BoM","Work centers"]},
  {name:"Accounting",desc:"Accounting workflows tied to sales, purchase and stock.",tags:["Invoices","Ledgers","Integration"]},
  {name:"Custom & AI layer",desc:"Python, Odoo ORM, custom modules, QWeb, XML, APIs and AI agents.",tags:["Python","Odoo ORM","AI agents"]},
];

export function ErpStack() {
  const root = useRef<HTMLElement>(null); const [active,setActive] = useState(0);
  useEffect(() => {
    if (!root.current || matchMedia("(max-width:900px), (prefers-reduced-motion:reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const plates = gsap.utils.toArray<HTMLElement>("[data-plate]");
      const timeline = gsap.timeline({scrollTrigger:{trigger:root.current,start:"top top",end:"+=240%",pin:true,scrub:.5,onUpdate:self=>setActive(Math.min(4,Math.floor(self.progress*5)) )}});
      plates.forEach((plate,index) => timeline.to(plate,{z:index*72,y:-index*20,duration:1},index*.28));
    },root);
    return () => context.revert();
  },[]);
  return <section ref={root} className="erp-section shell" id="erp-stack"><div className="erp-copy"><p className="mono-label">01 / The ERP stack</p><h2>Business meets engineering.</h2><div className="module-panel"><span className="mono-label">Module 0{active+1} / 05</span><h3>{modules[active].name}</h3><p>{modules[active].desc}</p><div className="tag-row">{modules[active].tags.map(tag=><span key={tag}>{tag}</span>)}</div></div><div className="erp-dots">{modules.map((item,index)=><button key={item.name} aria-label={`Show ${item.name}`} data-active={index===active} onClick={()=>setActive(index)}/>)}</div></div><div className="erp-visual" aria-label="Five-layer ERP technology stack">{modules.map((item,index)=><article key={item.name} data-plate data-active={index===active} style={{"--index":index} as React.CSSProperties}><span>0{index+1}</span><strong>{item.name}</strong><p>{item.desc}</p></article>)}</div></section>;
}
