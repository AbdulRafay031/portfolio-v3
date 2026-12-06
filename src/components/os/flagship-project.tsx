'use client';

import { useRef, useState, useEffect, type CSSProperties } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FiArrowUpRight,
  FiShoppingCart,
  FiLayers,
  FiCode,
  FiClipboard,
  FiCheckCircle,
  FiBox,
  FiUsers,
  FiGrid,
  FiCpu,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi';
import { projects, type Project } from '@/data/projects';
import './flagship-project.css';

const steps = [
  {
    title: 'Business discovery',
    short: 'Department-wise',
    detail:
      'Gathered client requirements in focused department-wise chunks to understand operations before writing code.',
    icon: FiClipboard,
  },
  {
    title: 'Functional analysis',
    short: 'Process mapping',
    detail:
      'Translated business requirements into connected workflows and functional requirements.',
    icon: FiGrid,
  },
  {
    title: 'Modules & phases',
    short: 'Solution planning',
    detail:
      'Divided the solution into modules and implementation phases to organize delivery.',
    icon: FiLayers,
  },
  {
    title: 'AI-assisted development',
    short: 'Technical execution',
    detail:
      'Used AI to support development while translating the functional scope into a working product.',
    icon: FiCode,
  },
  {
    title: 'Implementation',
    short: 'Complete ecosystem',
    detail:
      'Implemented a complete multi-vendor e-commerce ecosystem for the client.',
    icon: FiCheckCircle,
  },
];

const capabilities = [
  { icon: FiUsers, title: 'Multi-vendor ecosystem', sub: 'Connected seller and commerce experience' },
  { icon: FiShoppingCart, title: 'E-commerce storefront', sub: 'Product discovery and customer portal' },
  { icon: FiBox, title: 'Inventory & orders', sub: 'Centralized operational workflows' },
  { icon: FiCpu, title: 'AI-enabled experiences', sub: 'AI Stylist and virtual try-on' },
];

function railCardBackground(project: Project): CSSProperties {
  const cover = project.image || '/work/fatimaz-live-v6.webp';
  return {
    backgroundImage: `linear-gradient(90deg, rgba(8,9,10,0.94) 6%, rgba(8,9,10,0.78) 46%, rgba(8,9,10,0.30) 100%), url('${cover}')`,
    backgroundPosition: 'center right',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
  };
}

export function FlagshipProject({ home = false }: { home?: boolean }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);
  const flow = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = flow.current;
    if (!el || manual || reduced) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const fraction = (window.innerHeight * 0.87 - r.top) / (r.height + window.innerHeight * 0.35);
        setActive(Math.max(0, Math.min(4, Math.floor(fraction * 5))));
      });
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [manual, reduced]);

  const Title = home ? 'h2' : 'h1';
  const enter = {
    initial: reduced ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: 0.55 },
  } as const;

  return (
    <section className="fp wrap" aria-label="Featured project: Fatimaz">
      <div className="fp-kicker mono">
        {home ? '04 / SELECTED WORK' : '03 / PROJECTS'} <span /> REAL-WORLD IMPLEMENTATIONS
      </div>

      <div className="fp-hero">
        <motion.div className="fp-intro" {...enter}>
          <div className="fp-label">
            <span /> FLAGSHIP CLIENT PROJECT
          </div>
          <Title>
            A complete<br />e-commerce ecosystem<br />for <em>Fatimaz.</em>
          </Title>
          <p>
            My largest client project to date. From department-wise business discovery and functional analysis to phased,
            AI-assisted development and implementation of a complete multi-vendor e-commerce product.
          </p>
          <div className="fp-tags">
            <span>
              <FiShoppingCart /> Multi-vendor
            </span>
            <span>
              <FiLayers /> Full-stack
            </span>
            <span>
              <FiCpu /> AI-assisted
            </span>
          </div>
          <div className="fp-actions">
            <Link className="btn primary" href="/projects/fatimaz">
              Explore case study <FiArrowUpRight />
            </Link>
            <a className="btn" href="https://fatimaz.vercel.app/" target="_blank" rel="noreferrer">
              Live project <FiArrowUpRight />
            </a>
          </div>
        </motion.div>

        <motion.div className="fp-scene" {...enter}>
          <div className="fp-floor" />
          <div className="fp-orbit" />
          <div className="fp-laptop">
            <div className="fp-screen">
              <Image src="/work/fatimaz-live-v6.webp" alt="Actual Fatimaz storefront screenshot" fill sizes="(max-width: 760px) 85vw, 45vw" priority />
              <i />
            </div>
            <div className="fp-keyboard" />
          </div>
          <div className="fp-phone">
            <div className="fp-phone-screen">
              <Image src="/work/fatimaz-live-v6.webp" alt="Storefront detail in a phone-shaped mockup" fill sizes="160px" />
              <span>Fatimaz</span>
            </div>
          </div>
          <div className="fp-float fp-ai">
            <FiCpu /> AI
          </div>
          <div className="fp-float fp-stack">
            <FiCode /> Full-stack
          </div>
        </motion.div>

        <motion.div className="fp-capabilities" {...enter}>
          {capabilities.map(({ icon: Icon, title, sub }, i) => (
            <motion.div
              key={title}
              initial={reduced ? false : { opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Icon />
              <div>
                <strong>{title}</strong>
                <small>{sub}</small>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div className="fp-flow" ref={flow} {...enter}>
        <div className="fp-flow-head">
          <div>
            <h2>My approach</h2>
            <p>From business understanding to a complete product.</p>
          </div>
          <span className="mono">STEP 0{active + 1} / 05</span>
        </div>
        <div className="fp-steps">
          {steps.map(({ title, short, icon: Icon }, i) => (
            <button
              type="button"
              key={title}
              onClick={() => {
                setManual(true);
                setActive(i);
              }}
              aria-pressed={i === active}
              className={`fp-step ${i === active ? 'is-active' : ''} ${i < active ? 'is-done' : ''}`}
            >
              <span className="fp-step-icon">
                <Icon />
              </span>
              <span>
                <strong>{title}</strong>
                <small>{short}</small>
              </span>
              <span className="fp-step-num">0{i + 1}</span>
            </button>
          ))}
        </div>
        <div className="fp-flow-progress">
          <motion.span animate={{ width: `${(active + 1) * 20}%` }} transition={{ duration: reduced ? 0 : 0.35 }} />
        </div>
        <div className="fp-detail">
          <p aria-live="polite">{steps[active].detail}</p>
          {manual ? (
            <button type="button" onClick={() => setManual(false)}>
              Follow scroll ↗
            </button>
          ) : null}
        </div>
      </motion.div>

      <motion.div className="fp-role" {...enter}>
        <div>
          <h3>My role &amp; skills</h3>
          <div className="fp-tags">
            {['Business analysis', 'Functional consulting', 'Solution design', 'Full-stack engineering', 'AI-assisted development'].map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
        <div>
          <h3>Product outcome</h3>
          <div className="fp-tags">
            <span>
              <FiShoppingCart /> Marketplace
            </span>
            <span>
              <FiLayers /> Multi-module solution
            </span>
          </div>
        </div>
      </motion.div>

      {!home ? (
        <motion.div className="fp-rail-wrap" {...enter}>
          <div className="fp-rail-head">
            <h3>Explore my work</h3>
            <div>
              <button type="button" aria-label="Previous projects" onClick={() => rail.current?.scrollBy({ left: -300, behavior: reduced ? 'auto' : 'smooth' })}>
                <FiChevronLeft />
              </button>
              <button type="button" aria-label="Next projects" onClick={() => rail.current?.scrollBy({ left: 300, behavior: reduced ? 'auto' : 'smooth' })}>
                <FiChevronRight />
              </button>
            </div>
          </div>
          <div className="fp-rail" ref={rail}>
            {[...projects]
              .sort((a, b) => Number(b.slug === 'fatimaz') - Number(a.slug === 'fatimaz'))
              .map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className={p.slug === 'fatimaz' ? 'fp-selected' : ''}
                  style={railCardBackground(p)}
                >
                  <span className="mono">{p.categories[0]}</span>
                  <strong>{p.slug === 'fatimaz' ? 'Fatimaz' : p.title}</strong>
                  <FiArrowUpRight />
                </Link>
              ))}
          </div>
        </motion.div>
      ) : null}
    </section>
  );
}
