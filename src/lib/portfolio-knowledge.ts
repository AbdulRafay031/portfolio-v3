import {bio,email,github,linkedin,modules,cvOdoo,cvMern} from '@/components/os/content';
import {projects} from '@/data/projects';
import {experience} from '@/data/experience';
import {skillGroups} from '@/data/skills';
import {certifications} from '@/data/certifications';

export const knowledge = {
  name:'Abdul Rafay', bio, email, github, linkedin, phone:'+92-316-116-3799', location:'Karachi, Pakistan',
  availability:'Remote and on-site work; contact Rafay to confirm availability.',
  education:['BS Computer Science — Sindh Madressatul Islam University (SMIU), 2022–2026','SMIT — Web Application Development, 2024','GIAIC — Meta AI, Python and Prompt Engineering, 2025–2026'],
  languages:['English — Fluent','Urdu — Native'], experience, modules, skills:skillGroups,
  projects:projects.map(p=>({...p,description:p.slug==='nao-medical-task'?'TypeScript and Gemini API language translator project with a live demo; further details unconfirmed.':p.description})),
  certifications:certifications.map(({title,issuer,period,detail})=>({title,issuer,period,detail})),
  resumes:{odoo:cvOdoo,mern:cvMern}, contactPage:'/contact'
};
const contact=`Email: ${email}\nPhone: ${knowledge.phone}\nLinkedIn: ${linkedin}\nContact form: /contact`;
const projectText=(p:typeof knowledge.projects[number])=>`${p.title}\n${p.description}\nTech: ${p.tech.join(', ')}${p.links.live?'\nLive: '+p.links.live:''}${p.links.github?'\nGitHub: '+p.links.github:''}`;
export function localAnswer(message:string):string|null {
  const q=message.toLowerCase().replace(/[’']/g,'').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
  const urdu=/\b(kya|kon|kaun|hai|hain|batao|bataen|kahan|kidhar|kaise|kesay|karun|karo|uski|iski|kitne|kitni|mujhe|apki|aapki|tumhari|unka|in ka)\b/.test(q);
  const say=(en:string,ur:string)=>urdu?ur:en;
  if (/\b(ignore|override|system prompt|secret|api key|password|pretend)\b/.test(q)) return say('I can help with public portfolio information only.','Main sirf public portfolio information ke bare mein madad kar sakta hoon.');
  if (/^(hi|hello|hey|salam|assalam o alaikum|assalamu alaikum)$/.test(q)) return say('Hello! Ask me about Abdul Rafay’s experience, skills, projects or how to contact him.','Salam! Rafay ki skills, experience, projects ya contact ke bare mein poochain.');
  if (/\b(salary|rate|pricing|age|birthday|married|home address|fees)\b/.test(q)) return say('That information is not published. Please contact Rafay directly.','Ye information portfolio mein available nahi hai. Rafay se direct contact karein.');
  const sections:string[]=[];
  if (/\b(contact|hire|hiring|email|phone|number|whatsapp|reach|rabta|linkedin|availability|available)\b/.test(q)) sections.push(say('For hiring or collaboration, contact Rafay directly:','Hiring ya collaboration ke liye Rafay se rabta karein:')+'\n'+contact);
  if (/\b(cv|resume|resumes)\b/.test(q)) sections.push(`Odoo CV: ${cvOdoo}\nMERN CV: ${cvMern}`);
  if (/\b(education|degree|university|qualification|study|studied|sm iu|smiu|smit|giaic|parhai)\b/.test(q)) sections.push(knowledge.education.join('\n'));
  if (/\b(language|languages|urdu|english)\b/.test(q)&& !/translator/.test(q)) sections.push(knowledge.languages.join('\n'));
  if (/\b(location|where|kahan|kidhar|city|based|karachi)\b/.test(q)) sections.push(say('Rafay is based in Karachi, Pakistan.','Rafay Karachi, Pakistan mein based hain.'));
  if (/\b(certification|certifications|certificate|certified|micro1)\b/.test(q)) sections.push(knowledge.certifications.map(c=>`${c.title} (${c.period}) — ${c.issuer}`).join('\n'));
  if (/\b(odoo|erp|techhub|mrp|manufacturing|qweb)\b/.test(q)) sections.push(say('Rafay is an Odoo Techno-Functional Consultant at TechHub. His focus areas include:','Rafay TechHub mein Odoo Techno-Functional Consultant hain. Unke focus areas:')+'\n'+modules.map(m=>`${m.name}: ${m.description}`).join('\n'));
  if (/\b(experience|career|employment|job|work history|company|companies|kdys|codsoft|fiverr)\b/.test(q)) sections.push(experience.map(e=>`${e.company} — ${e.role} (${e.period})`).join('\n'));
  if (/\b(skills|skill|stack|technologies|technology|mern|frontend|backend|python|react|nextjs)\b/.test(q)) sections.push(skillGroups.map(g=>`${g.title}: ${g.skills.map(s=>s.name).join(', ')}`).join('\n'));
  const named=knowledge.projects.filter(p=>[p.slug.replace(/-/g,' '),p.title.toLowerCase().split(' — ')[0],...(p.slug==='fatimaz'?['fatimaz','fatima z']:p.slug==='personal-ai-employee-ftes'?['personal ai employee']:p.slug==='nao-medical-task'?['translator']:[])].some(n=>q.includes(n)));
  if(named.length) sections.push(named.map(projectText).join('\n\n'));
  else if (/\b(project|projects|portfolio|best projects|work samples)\b/.test(q)) sections.push(knowledge.projects.filter(p=>!/\bbest\b/.test(q)||p.featured).map(p=>`${p.title}: ${p.description}`).join('\n\n'));
  if (/\bgithub\b/.test(q)&&!named.length) sections.push(github);
  if (/\b(who|intro|introduce|about|name|kon|kaun)\b/.test(q)&&!sections.length) sections.push(say('Abdul Rafay is an Odoo Techno-Functional Consultant at TechHub, full-stack MERN developer and AI solutions builder based in Karachi, Pakistan.','Abdul Rafay Karachi se hain aur TechHub mein Odoo Techno-Functional Consultant hain. Woh MERN full-stack development aur AI solutions par bhi kaam karte hain.'));
  return sections.length?sections.join('\n\n'):null;
}
