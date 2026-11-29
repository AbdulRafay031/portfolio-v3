"use client";
import dynamic from "next/dynamic";
const BootIntro=dynamic(()=>import("./boot-intro").then(m=>m.BootIntro),{ssr:false});
const CommandPalette=dynamic(()=>import("./command-palette").then(m=>m.CommandPalette),{ssr:false});
const AgentChat=dynamic(()=>import("./agent-chat").then(m=>m.AgentChat),{ssr:false});
const Scramble=dynamic(()=>import("./scramble").then(m=>m.Scramble),{ssr:false});
export function ClientFeatures(){return <><BootIntro/><CommandPalette/><AgentChat/><Scramble/></>}
