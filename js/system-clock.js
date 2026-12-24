import {$} from './dom.js';
import {formatClock} from './clock.js';

export function startClock(){
 const clock=$('#clock');
 if(!clock)return;
 const read=(key,fallback)=>{try{return localStorage.getItem('catlinux-'+key)??fallback}catch{return fallback}};
 const update=()=>{
  const use24=read('clock24','false')==='true';
  const showSeconds=read('clock-seconds','false')==='true';
  const visible=read('clock-visible','true')!=='false';
  const date=new Date();
  clock.textContent=visible?date.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',...(showSeconds?{second:'2-digit'}:{}),hour12:!use24}):'';
  clock.parentElement?.setAttribute('aria-hidden',String(!visible));
  clock.setAttribute('aria-label',use24?'24-hour clock':'12-hour clock');
 };
 update();
 const timer=setInterval(update,1000);
 window.addEventListener('catlinux:clock-format',update);
 window.addEventListener('storage',update);
 return()=>{clearInterval(timer);window.removeEventListener('catlinux:clock-format',update);window.removeEventListener('storage',update)};
}