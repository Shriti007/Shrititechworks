import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export default function AIAvatar(){
 const stage=useRef<HTMLDivElement>(null);
 const reduced=useReducedMotion();
 const x=useMotionValue(0), y=useMotionValue(0);
 const rx=useMotionValue(0), ry=useMotionValue(0);
 const spring={stiffness:110,damping:22,mass:.8};
 const sx=useSpring(x,spring), sy=useSpring(y,spring), srx=useSpring(rx,spring), sry=useSpring(ry,spring);
 useEffect(()=>{
  const reset=()=>{x.set(0);y.set(0);rx.set(0);ry.set(0)};
  const move=(e:PointerEvent)=>{
   if(reduced||e.pointerType==='touch'||!stage.current)return;
   const r=stage.current.getBoundingClientRect();
   const clamp=(n:number)=>Math.max(-1,Math.min(1,n));
   const dx=clamp((e.clientX-r.left-r.width/2)/(window.innerWidth/2));
   const dy=clamp((e.clientY-r.top-r.height/2)/(window.innerHeight/2));
   x.set(dx*24);y.set(dy*18);rx.set(-dy*10);ry.set(dx*14);
  };
  reset();window.addEventListener('pointermove',move,{passive:true});document.addEventListener('pointerleave',reset);window.addEventListener('blur',reset);
  return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',reset);window.removeEventListener('blur',reset)};
 },[reduced,x,y,rx,ry]);
 return <div ref={stage} className="ai-avatar illustrated-avatar">
  <div className="portrait-halo" aria-hidden="true"/>
  <motion.div className="portrait-tilt" style={{x:sx,y:sy,rotateX:srx,rotateY:sry}}>
   <div className="portrait-float"><img src={`${import.meta.env.BASE_URL}avatar.webp`} alt="AI illustrated portrait of Shriti Srivastava" width="1248" height="1248" draggable={false}/><div className="portrait-shine" aria-hidden="true"/></div>
  </motion.div>
  <span className="avatar-caption">AI PORTRAIT / INTERACTIVE</span>
 </div>;
}
