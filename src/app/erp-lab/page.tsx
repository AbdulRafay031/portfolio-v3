import type { Metadata } from 'next';
import Link from 'next/link';
import ERPEngineering from '@/components/os/erp-engineering';
export const metadata: Metadata = { title: 'ERP Lab | Abdul Rafay', description: 'Explore a scroll-driven manufacturing workflow from sales to invoicing.' };
export default function ERPLab() { return <><ERPEngineering lab/><section className="section wrap"><Link href="/case-studies/odoo" className="btn">Explore the Odoo case study →</Link></section></>; }
