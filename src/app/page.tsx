import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ErpStack } from "@/components/home/erp-stack";
import { HomeHero } from "@/components/home/home-hero";
import { ProjectCard } from "@/components/home/project-card";
import "./home.css";

const marquee=["Odoo","Manufacturing","Inventory","Purchase & Sales","Accounting","Next.js","React","Node.js","MongoDB","Agentic AI"];
const work=[
  {slug:"fatimaz",title:"FatimaZ",description:"AI-enabled fashion commerce with storefront, customer portal and centralized admin.",image:"/work/fatimaz-live-v6.webp",video:"/work/fatimaz-showcase.mp4"},
  {slug:"retail-ledger",title:"ERP Management App",description:"Cloud financial automation, expense tracking, balance management and live dashboards.",image:"/work/system-ribbon.webp"},
  {slug:"personal-ai-employee-ftes",title:"Personal AI Employee",description:"Python agent exploring tool-calling, memory simulation and multi-step work.",image:"/work/orbital-portal.webp"},
  {slug:"ai-powered-grocery-planner",title:"AI Grocery Planner",description:"Personalized shopping lists, meal recommendations and budget-aware plans."},
];
export default function Home(){return <>
  <HomeHero/>
  <div className="marquee" aria-label={marquee.join(", ")}><div>{[...marquee,...marquee].map((item,index)=><span key={`${item}-${index}`}>{item} ✦</span>)}</div></div>
  <ErpStack/>
  <section className="home-section shell"><div className="section-heading"><div><p className="mono-label">02 / Projects · 4 records</p><h2>Selected work.</h2></div><Link href="/projects">All projects <ArrowUpRight size={17}/></Link></div><div className="work-grid">{work.map((project,index)=><ProjectCard key={project.slug} {...project} index={index}/>)}</div></section>
  <section className="home-section shell"><Link href="/case-studies/odoo" className="odoo-teaser" data-cursor="Read"><div><p className="mono-label">03 / Odoo case study</p><h2>Problem → Process →<br/>Solution → Impact.</h2><p>An anonymised implementation showing how functional discovery and technical delivery connect sales, manufacturing, inventory and accounting.</p></div><span>Read case study <ArrowUpRight size={18}/></span></Link></section>
  <section className="stats-row shell" aria-label="Career statistics"><div><strong>5+</strong><span>Freelance projects</span></div><div><strong>08</strong><span>Projects</span></div><div><strong>03</strong><span>Certifications</span></div><div><strong>’23</strong><span>Shipping since</span></div></section>
  <section className="home-section shell"><div className="section-heading"><div><p className="mono-label">04 / GitHub activity</p><h2>Building in public.</h2></div><a href="https://github.com/AbdulRafay031" target="_blank" rel="noreferrer">@AbdulRafay031 <ArrowUpRight size={17}/></a></div><div className="github-panel"><div className="heatmap-placeholder"><p className="mono-label">Live contribution heatmap</p><p>Connect <code>GITHUB_TOKEN</code> to load private-rate-limit-safe contribution data.</p></div>{["Personal-AI-Employee-FTEs","AI-Powered_Grocery-Planner","LedgerApp","Fatimaz-Clothing-Store_E-commerce-"].map(repo=><a key={repo} href={`https://github.com/AbdulRafay031/${repo}`} target="_blank" rel="noreferrer">{repo}<ArrowUpRight size={15}/></a>)}</div></section>
  <section className="home-section shell"><div className="section-heading"><div><p className="mono-label">05 / Client signals</p><h2>Work that earns trust.</h2></div></div><div className="testimonial-grid">{["UK · Fiverr","UAE · Fiverr","US · Fiverr"].map(place=><article key={place}><span className="mono-label">{place}</span><p>TODO / Add real testimonial approved by the client.</p><strong>★★★★★</strong></article>)}</div></section>
  <section className="final-cta grid-field"><div className="shell"><p className="mono-label">06 / Start a conversation</p><h2>Let’s build<br/><span>something real.</span></h2><Link href="/contact" className="round-cta" data-cursor="Open">Say hello <ArrowUpRight/></Link></div></section>
  </>}
