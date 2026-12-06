import {CTA} from '@/components/os/shared';
import {Gallery} from '@/components/os/projects';
import {FlagshipProject} from '@/components/os/flagship-project';
export const metadata={title:'Projects | Abdul Rafay'};
export default function Projects(){return <><FlagshipProject/><section className="section wrap" id="all-projects"><div className="eyebrow">PROJECT ARCHIVE / 08 RECORDS</div><h2 style={{marginBottom:28}}>Built to solve.</h2><Gallery/></section><CTA/></>}
