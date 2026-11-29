'use client';
import {useRef} from 'react';
import {cvOdoo,cvMern} from './content';
export default function CVPicker(){
 const dialog=useRef<HTMLDialogElement>(null);
 return <><button className="btn" type="button" data-cursor="CV" aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>Download CV <span aria-hidden="true">⌄</span></button><dialog ref={dialog} className="cv-picker" aria-labelledby="cv-picker-title" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}><div className="cv-picker-inner"><div className="cv-picker-header"><span className="eyebrow">SELECT PROFILE / 02 OPTIONS</span><button type="button" className="btn" aria-label="Close CV selection" onClick={()=>dialog.current?.close()}>×</button></div><h3 id="cv-picker-title">Choose your CV.</h3><p>Select a profile to download its PDF.</p>{[[cvOdoo,'Odoo Techno-Functional Consultant','ERP · Functional & Technical'],[cvMern,'MERN Stack Developer','Full-stack · Web Engineering']].map(([href,title,detail])=><a key={href} className="cv-picker-option" href={href} download onClick={()=>dialog.current?.close()}><span><strong>{title}</strong><small>{detail}</small></span><span aria-hidden="true">↓</span></a>)}</div></dialog></>;
}
