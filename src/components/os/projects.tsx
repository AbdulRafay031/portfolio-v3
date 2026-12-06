'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { projects, type Project } from '@/data/projects';
import { Tags } from './shared';

export function ProjectMedia({ project }: { project: Project }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();
  const fat = project.slug === 'fatimaz';

  const startPreview = () => {
    if (fat && !reduce && matchMedia('(pointer:fine)').matches) {
      setPlaying(true);
      video.current?.play().catch(() => setPlaying(false));
    }
  };

  const stopPreview = () => {
    video.current?.pause();
    setPlaying(false);
  };

  return (
    <>
      <div className="browserbar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="media" onMouseEnter={startPreview} onMouseLeave={stopPreview}>
        {project.image ? (
          <>
            <Image
              src={project.image}
              alt={`${project.title} project preview`}
              fill
              sizes="(max-width:650px) 90vw, 45vw"
            />
            {fat ? (
              <video
                ref={video}
                src="/work/fatimaz-showcase.mp4"
                muted
                loop
                playsInline
                preload="none"
                poster="/work/fatimaz-live-v6.webp"
                aria-hidden="true"
                style={{ opacity: playing ? 1 : 0 }}
              />
            ) : null}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(8,9,10,0.08) 0%, rgba(8,9,10,0.3) 55%, rgba(8,9,10,0.82) 100%)',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 16,
                right: 16,
                bottom: 14,
                display: 'grid',
                gap: 6,
                zIndex: 2,
                pointerEvents: 'none',
              }}
            >
              <div className="eyebrow" style={{ marginBottom: 0 }}>
                PROJECT / PREVIEW
              </div>
              {!fat ? (
                <div className="mono" style={{ color: 'var(--tx)' }}>
                  {project.title}
                </div>
              ) : null}
            </div>
          </>
        ) : (
          <div style={{ padding: 24 }}>
            <div className="eyebrow">PROJECT / PREVIEW</div>
            <div className="media-placeholder">{project.title.split(' — ')[0]}</div>
            <div className="mono">Explore the project case study</div>
          </div>
        )}
      </div>
    </>
  );
}

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: reduce ? 0 : Math.min(index, 4) * 0.07 }}
      className="panel"
    >
      <ProjectMedia project={project} />
      <div className="eyebrow">{project.categories.join(' / ')}</div>
      <h3>{project.title}</h3>
      <p style={{ marginTop: 12 }}>{project.description}</p>
      <p className="mono" style={{ marginTop: 10, color: 'var(--act)' }}>
        {project.impact || 'Project record'}
      </p>
      <Tags items={project.tech} />
      <div className="actions">
        <Link href={`/projects/${project.slug}`} className="btn primary" data-cursor="View">
          Case study →
        </Link>
        {project.links.live ? (
          <a className="btn" href={project.links.live} target="_blank" rel="noreferrer">
            Live ↗
          </a>
        ) : null}
        {project.links.github ? (
          <a className="btn" href={project.links.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        ) : null}
      </div>
    </motion.article>
  );
}

export function Gallery() {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'E-Commerce', 'Finance', 'Full-Stack', 'AI/ML', 'Frontend'];
  const filtered = projects.filter(
    (p) => filter === 'All' || p.categories.some((category) => category === filter)
  );

  return (
    <>
      <div className="actions" style={{ marginBottom: 28 }}>
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={f === filter}
            className={`btn ${f === filter ? 'filter-active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f} · {projects.filter((p) => f === 'All' || p.categories.some((c) => c === f)).length}
          </button>
        ))}
      </div>
      <div className="grid2">
        {filtered.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </>
  );
}
