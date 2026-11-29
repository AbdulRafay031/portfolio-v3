"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { pages, cvOdoo, cvMern, email, github, linkedin } from "@/components/os/content";
import { projects } from "@/data/projects";

// Dependency-free replacement for older cmdk-based portfolio versions.
export function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const open = () => { setQuery(""); setNotice(""); if (!dialog.current?.open) dialog.current?.showModal(); };
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault(); open();
      }
    };
    window.addEventListener("keydown", key);
    window.addEventListener("rafay:palette", open);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("rafay:palette", open); };
  }, []);
  const download = (href: string) => { const a = document.createElement("a"); a.href = href; a.download = ""; a.click(); };
  const commands = [
    ...pages.map(([label, href]) => ({ label, run: () => router.push(href) })),
    ...projects.map(project => ({ label: project.title, run: () => router.push(`/projects/${project.slug}`) })),
    { label: "Odoo case study", run: () => router.push("/case-studies/odoo") },
    { label: "Download Odoo CV", run: () => download(cvOdoo) },
    { label: "Download MERN CV", run: () => download(cvMern) },
    { label: "Toggle theme", run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark") },
    { label: "Copy email", run: () => { void navigator.clipboard.writeText(email).then(() => setNotice("Email copied")).catch(() => setNotice("Copy unavailable")); } },
    { label: "GitHub", run: () => window.open(github, "_blank", "noopener,noreferrer") },
    { label: "LinkedIn", run: () => window.open(linkedin, "_blank", "noopener,noreferrer") },
  ].filter(item => item.label.toLowerCase().includes(query.trim().toLowerCase()));
  const execute = (item: (typeof commands)[number]) => { item.run(); dialog.current?.close(); };
  return <><dialog ref={dialog} className="dialog palette-dialog" aria-label="Command palette">
    <input autoFocus aria-label="Search commands" placeholder="Search commands…" value={query} onChange={event => setQuery(event.target.value)} onKeyDown={event => { if (event.key === "Enter" && commands[0]) { event.preventDefault(); execute(commands[0]); } }} />
    <div className="gap">{commands.map(item => <button type="button" className="btn" key={item.label} onClick={() => execute(item)}>{item.label}</button>)}{!commands.length && <p>No matching commands.</p>}</div>
    <button type="button" className="btn" onClick={() => dialog.current?.close()}>Close / Esc</button>
  </dialog>{notice && <div className="toast" role="status" onClick={() => setNotice("")}>{notice}</div>}</>;
}
export default CommandPalette;
