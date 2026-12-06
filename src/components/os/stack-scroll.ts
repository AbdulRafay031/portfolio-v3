const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export function mountStackScroll(root:HTMLElement,scene:HTMLElement,onActive:(index:number)=>void){
 const frame=root.querySelector<HTMLElement>('.assembly-wrap')!;
 const cards=Array.from(scene.querySelectorAll<HTMLElement>('[data-stack-card]'));
 const media=window.matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)');
 let raf=0, last=-1;
 const metrics=()=>({start:root.getBoundingClientRect().top+window.scrollY-76,travel:Math.max(1,root.clientHeight-frame.offsetHeight)});
 function render(){
  raf=0;if(!media.matches)return;
  const {start,travel}=metrics();const phase=clamp((window.scrollY-start)/travel)*5;
  const current=Math.min(4,Math.floor(phase));
  cards.forEach((card,i)=>{const t=clamp((phase-i)/.72),e=1-Math.pow(1-t,3);
   card.style.setProperty('--drop',`${-110*(1-e)}px`);card.style.setProperty('--arrival',String(e));
   card.dataset.state=i<current?'landed':i===current?'active':'pending';
  });
  scene.style.setProperty('--energy',String(.55+.45*clamp((phase-current)/.72)));
  if(last!==current){last=current;onActive(current);}
 }
 function queue(){if(!raf)raf=requestAnimationFrame(render);}
 function change(){last=-1;if(!media.matches){cards.forEach(c=>{c.style.removeProperty('--drop');c.style.removeProperty('--arrival');delete c.dataset.state;});scene.style.removeProperty('--energy');onActive(0);}else render();}
 window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);media.addEventListener('change',change);change();
 return {select(index:number){if(!media.matches){onActive(index);return;}const {start,travel}=metrics();window.scrollTo({top:start+travel*(index+.85)/5,behavior:'smooth'});},destroy(){window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);media.removeEventListener('change',change);cancelAnimationFrame(raf);}};
}
