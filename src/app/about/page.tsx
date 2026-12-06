import { CVs, Tags } from '@/components/os/shared';
import { bio } from '@/components/os/content';
import { certifications } from '@/data/certifications';
import Image from 'next/image';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { AboutHero, AboutReveal } from './about-motion';
import './about.css';

export const metadata = { title: 'About | Abdul Rafay' };

export default function About() {
  const hasPhoto = existsSync(join(process.cwd(), 'public/me.webp'));
  const hasIntro = existsSync(join(process.cwd(), 'public/intro.mp4'));
  return <div className="about-page">
    <AboutHero hasPhoto={hasPhoto} />
    <AboutReveal>
      <div className="wrap about-more" id="about-details">
        <section className="about-detail-section" data-about-reveal>
          <div className="eyebrow">02 / BACKGROUND</div><h2>Beyond the code<span>.</span></h2>
          <div className="about-background"><p>{bio}</p><div className="about-availability"><span className="dot" />Remote &amp; on-site<br/>Odoo Consultant, TechHub</div></div>
          {hasIntro && <video controls preload="none" src="/intro.mp4" className="about-intro-video" />}
        </section>
        <section className="about-detail-section" id="about-certifications" data-about-reveal>
          <div className="eyebrow">03 / CREDENTIALS</div><h2>Certifications<span>.</span></h2>
          <div className="about-certs">{certifications.map((c, i) => <article className="about-cert" key={c.id}>
            <div className="about-cert-top"><span className="about-cert-index">0{i + 1}</span><span className="mono">{c.period}</span></div>
            <div className="eyebrow">{c.issuer}</div><h3>{c.title}</h3><p>{c.detail}</p>
            {c.id === 'micro1' && <a href="/certificates/micro1.jpg" target="_blank" rel="noreferrer"><Image src="/certificates/micro1.jpg" alt="Micro1 frontend engineering certificate" width={600} height={400}/></a>}
            {c.id === 'giaic' && <a className="about-cert-link" href={c.link} target="_blank" rel="noreferrer">Explore GitHub projects ↗</a>}
          </article>)}</div>
        </section>
        <section className="about-detail-section" data-about-reveal>
          <div className="eyebrow">04 / EDUCATION</div><h2>Built on fundamentals<span>.</span></h2>
          <div className="panel about-education"><h3>BS Computer Science — SMIU</h3><p>2022–2026</p><Tags items={['Software engineering','Data structures','Algorithms','Databases','Operating systems','Networks']}/></div>
        </section>
        <section className="about-detail-section" data-about-reveal>
          <div className="eyebrow">05 / RESUME</div><h2>Choose your CV<span>.</span></h2><div className="about-cv"><CVs/></div>
        </section>
      </div>
    </AboutReveal>
  </div>;
}
