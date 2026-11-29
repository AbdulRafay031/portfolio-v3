"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Command, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const links = [
  ["/", "Home"], ["/about", "About"], ["/projects", "Projects"],
  ["/skills", "Skills"], ["/experience", "Experience"], ["/contact", "Contact"],
] as const;

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    addEventListener("scroll", update, { passive: true }); update();
    return () => removeEventListener("scroll", update);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <div ref={progress} className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <div className="shell header-inner">
          <Link href="/" className="brand" data-cursor="Open" aria-label="rafay.os home">
            <span className="brand-mark">AR</span><span className="brand-name">rafay.os_</span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {links.map(([href, label]) => <Link key={href} href={href} className="nav-link" data-active={isActive(href)}>{label}</Link>)}
          </nav>
          <div className="header-actions">
            <button className="command-button" type="button" aria-label="Open command palette" onClick={() => document.dispatchEvent(new CustomEvent("rafay:command"))}><Command size={15} /> K</button>
            <ThemeToggle />
            <Link href="/contact" className="lime-button hire-button" data-cursor="Open">Hire me <ArrowUpRight size={16} /></Link>
            <button className="menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        {open && <nav className="mobile-menu" aria-label="Mobile navigation">{links.map(([href, label]) => <Link key={href} href={href} className="nav-link" data-active={isActive(href)}>{label}</Link>)}<Link href="/contact" className="lime-button">Hire me <ArrowUpRight size={16} /></Link></nav>}
      </header>
    </>
  );
}
