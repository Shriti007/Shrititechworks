import { useEffect } from 'react';
export default function PortfolioMotion(){
 useEffect(()=>{
 const media=window.matchMedia('(prefers-reduced-motion: reduce)');
 const root=document.documentElement;
 const nodes=Array.from(document.querySelectorAll<HTMLElement>('.project,.bubble,.socials a,.timeline-row,.section-head,.bubble-field'));
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('motion-visible');observer.unobserve(e.target)}}),{threshold:.12});
 nodes.forEach((el,i)=>{el.style.setProperty('--delay',`${(i%6)*65}ms`);observer.observe(el)});
 let frame=0,x=0,y=0;
 const update=()=>{frame=0;root.style.setProperty('--pointer-x',`${x}px`);root.style.setProperty('--pointer-y',`${y}px`)};
 const pointer=(e:PointerEvent)=>{if(media.matches||e.pointerType==='touch')return;x=(e.clientX/window.innerWidth-.5)*36;y=(e.clientY/window.innerHeight-.5)*36;if(!frame)frame=requestAnimationFrame(update)};
 const reset=()=>{x=0;y=0;if(!frame)frame=requestAnimationFrame(update)};
 window.addEventListener('pointermove',pointer,{passive:true});document.addEventListener('pointerleave',reset);
 root.classList.add('motion-ready');
 return()=>{observer.disconnect();window.removeEventListener('pointermove',pointer);document.removeEventListener('pointerleave',reset);cancelAnimationFrame(frame);root.classList.remove('motion-ready');nodes.forEach(el=>el.classList.remove('motion-visible'))};
 },[]);
 return <div className="ambient-motion" aria-hidden="true"><span/><span/><span/></div>;
}
