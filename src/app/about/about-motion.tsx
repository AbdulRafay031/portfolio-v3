'use client';
import { useEffect, useRef, type ReactNode, type PointerEvent } from 'react';
import Image from 'next/image';
import { FiAward, FiCalendar, FiCode, FiExternalLink, FiMapPin, FiMousePointer, FiChevronDown } from 'react-icons/fi';
import { FaGraduationCap, FaPython, FaReact } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi';

const milestones = [
  ['2022', 'BS CS', 'SMIU'],
  ['2023', 'Freelancing', 'Web development'],
  ['2023–24', 'Web & Mobile Apps', 'SMIT'],
  ['2025–26', 'Agentic AI', 'GIAIC'],
  ['Apr 2026', 'Frontend Engineer', 'KDYS Lab'],
  ['Now', 'Odoo Consultant', 'TechHub'],
];

export function AboutReveal({children}: {children: ReactNode}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const items = el.querySelectorAll<HTMLElement>('[data-about-reveal]');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('about-visible'); observer.unobserve(entry.target); }
    }), {threshold: 0.08});
    items.forEach(item => { item.classList.add('about-reveal-ready'); observer.observe(item); });
    return () => { observer.disconnect(); items.forEach(item => item.classList.remove('about-reveal-ready')); };
  }, []);
  return <div ref={root}>{children}</div>;
}

export function AboutHero({hasPhoto}: {hasPhoto: boolean}) {
  const stage = useRef<HTMLDivElement>(null);
  const timeline = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = timeline.current;
    if (!el || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { el.classList.add('about-timeline-on'); observer.disconnect(); } }, { threshold: 0.15 });
    el.classList.add('about-timeline-ready'); observer.observe(el);
    return () => { observer.disconnect(); el.classList.remove('about-timeline-ready'); };
  }, []);
  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = stage.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--tilt-x', `${((e.clientY-r.top)/r.height-.5)*-8}deg`);
    el.style.setProperty('--tilt-y', `${((e.clientX-r.left)/r.width-.5)*10}deg`);
  }
  function reset() { stage.current?.style.setProperty('--tilt-x','0deg'); stage.current?.style.setProperty('--tilt-y','0deg'); }
  return <section className="about-hero" aria-labelledby="about-title">
    <div className="about-floor" aria-hidden="true" />
    <div className="about-hero-inner">
      <div className="about-hero-grid">
        <div className="about-copy">
          <div className="about-kicker"><strong>01 / ABOUT</strong><i/><span>THE PERSON BEHIND THE CODE</span></div>
          <h1 id="about-title">Engineering with a <span>product mindset.</span></h1>
          <p className="about-lead">MERN stack developer turned Odoo Techno-Functional Consultant at TechHub. Connecting business processes with technical solutions.</p>
          <div className="about-stats">
            <div className="about-stat"><FiCode aria-hidden="true"/><div><b>5+</b><span>Freelance projects</span></div></div>
            <div className="about-stat"><FiCalendar aria-hidden="true"/><div><span>Since</span><b>2023</b></div></div>
          </div>
          <a className="about-credential" href="/certificates/micro1.jpg" target="_blank" rel="noreferrer"><FiAward aria-hidden="true"/><span><b>Micro1</b> Certified Frontend Engineer</span><FiExternalLink aria-hidden="true"/></a>
        </div>
        <div className="about-visual" ref={stage} onPointerMove={tilt} onPointerLeave={reset}>
          <div className="about-visual-glow" aria-hidden="true" />
          <div className="about-visual-world">
            <div className="about-platform" aria-hidden="true"><i/><b/></div>
            <div className="about-orbit about-orbit-back" aria-hidden="true"/>
            <div className="about-profile">
              <div className="about-profile-surface">
                <div className="about-photo-halo" aria-hidden="true"/>
                {hasPhoto ? <Image className="about-photo" src="/me.webp" alt="Abdul Rafay" width={528} height={660} priority/> : <div className="about-photo-fallback">AR</div>}
                <div className="about-photo-shade" aria-hidden="true"/>
                <div className="about-profile-meta"><div><FiMapPin aria-hidden="true"/> Karachi, Pakistan</div><div><FaGraduationCap aria-hidden="true"/> BS CS · SMIU 2026</div></div>
              </div>
            </div>
            <div className="about-orbit about-orbit-front" aria-hidden="true"/>
            <div className="about-tech about-tech-odoo"><strong>odoo</strong></div>
            <div className="about-tech about-tech-react"><FaReact aria-hidden="true"/> React</div>
            <div className="about-tech about-tech-python"><FaPython aria-hidden="true"/> Python</div>
            <div className="about-tech about-tech-ai"><HiSparkles aria-hidden="true"/> Agentic AI</div>
          </div>
        </div>
      </div>
      <div className="about-journey">
        <ol className="about-timeline" ref={timeline} aria-label="Career timeline">{milestones.map(([year, title, detail], i) => <li key={year} className={i===milestones.length-1?'about-now':''}><span className="about-node" aria-hidden="true">{i===milestones.length-1?'':'✓'}</span><b>{year}</b><span>{title}</span><small>{detail}</small></li>)}</ol>
        <a className="about-scroll" href="#about-details"><span className="about-scroll-icon"><FiMousePointer aria-hidden="true"/><FiChevronDown aria-hidden="true"/></span><span>SCROLL TO<br/>EXPLORE</span></a>
      </div>
    </div>
  </section>;
}
