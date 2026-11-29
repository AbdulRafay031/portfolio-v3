"use client";
import { useEffect,useState } from "react";
const steps=["Sales order","BoM","Manufacturing order","Stock move","Delivery","Invoice"];
export function OdooFlow(){const[active,setActive]=useState(0);useEffect(()=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;const timer=setInterval(()=>setActive(value=>(value+1)%steps.length),1200);return()=>clearInterval(timer)},[]);return <div className="flow" aria-label="Odoo order to invoice flow">{steps.map((step,index)=><span key={step} data-active={index===active}>{step}</span>)}</div>}
