"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { useEffect, useState } from "react";

const roles=["Odoo workflows","ERP systems","AI agents","web products"];
export function HomeHero(){
  const [role,setRole]=useState(0); const [time,setTime]=useState("");
  useEffect(()=>{const rotate=setInterval(()=>setRole(value=>(value+1)%roles.length),2200);const clock=()=>setTime(new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Karachi",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date()));clock();const timer=setInterval(clock,1000);return()=>{clearInterval(rotate);clearInterval(timer)}} ,[]);
  const move=(event:React.PointerEvent<HTMLElement>)=>{const rect=event.currentTarget.getBoundingClientRect();event.currentTarget.style.setProperty("--x",`${event.clientX-rect.left}px`);event.currentTarget.style.setProperty("--y",`${event.clientY-rect.top}px`)};
  return <section className="home-hero grid-field" onPointerMove={move}><div className="shell hero-layout"><div className="hero-content"><p className="status-pill mono-label"><i/>Odoo Techno-Functional Consultant @ TechHub</p><div className="hero-name" aria-label="Abdul Rafay"><span className="outline-name">ABDUL<br/>RAFAY</span><span className="fill-name" aria-hidden="true">ABDUL<br/>RAFAY</span></div><p className="hero-rotator">I build <span>{roles[role]} →</span></p><p className="hero-deck">I connect business processes, ERP and intelligent software to build systems that work in the real world.</p><div className="hero-actions"><Link href="/projects" className="lime-button" data-cursor="View">Explore my work <ArrowUpRight size={17}/></Link><a href="/Abdul-Rafay-Odoo-Techno-Functional-Consultant.pdf" className="secondary-button" download data-cursor="CV">Download CV <Download size={17}/></a></div></div><div className="portrait-placeholder"><div className="portrait-monogram">AR</div><span className="photo-todo mono-label">TODO / add /public/me.webp</span><div className="float-chip chip-one">● Odoo · TechHub</div><div className="float-chip chip-two">Micro1 certified</div><div className="float-chip chip-three">5+ freelance projects · UK · UAE · US</div></div></div><div className="shell system-bar mono-label"><span>● System online · Karachi</span><span>{time} PKT</span><span>Remote + on-site</span><a href="#erp-stack">Scroll <ArrowDown size={14}/></a></div></section>
}
