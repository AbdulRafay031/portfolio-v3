import type { Metadata } from 'next';
import { Bricolage_Grotesque, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { Shell, Footer } from '@/components/os/shell';
const display=Bricolage_Grotesque({subsets:['latin'],variable:'--bricolage',display:'swap'});
const mono=JetBrains_Mono({subsets:['latin'],variable:'--jetbrains',display:'swap'});
export const metadata:Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||'https://portfolio-v3-sage-delta.vercel.app'),title:'Abdul Rafay — Odoo Consultant, Full-stack & AI Developer',description:'Odoo Techno-Functional Consultant at TechHub, full-stack developer and AI solutions builder based in Karachi.',openGraph:{type:'website',images:['/work/fatimaz-live-v6.webp']},twitter:{card:'summary_large_image'}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning className={`${display.variable} ${mono.variable}`}><body><ThemeProvider><a className="skip-link" href="#main-content">Skip to content</a><Shell/><main id="main-content">{children}</main><Footer/></ThemeProvider></body></html>}
