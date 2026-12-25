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
  const showDate=read('clock-date','false')==='true';
  const dateFormat=read('date-format','short');
  const date=new Date();
  const dateOptions=dateFormat==='long'?{month:'long',day:'numeric',year:'numeric'}:dateFormat==='weekday'?{weekday:'long',month:'long',day:'numeric'}:{month:'numeric',day:'numeric',year:'numeric'};
  const dateText=new Intl.DateTimeFormat(undefined,dateOptions).format(date);
  clock.textContent=visible?formatClock(date,use24,showSeconds)+(showDate?'  ·  '+dateText:''):'';
  clock.parentElement?.setAttribute('aria-hidden',String(!visible));
  clock.setAttribute('aria-label',use24?'24-hour clock':'12-hour clock');
 };
 update();
 const timer=setInterval(update,1000);
 window.addEventListener('catlinux:clock-format',update);
 window.addEventListener('catlinux:date-format',update);
 window.addEventListener('storage',update);
 return()=>{clearInterval(timer);window.removeEventListener('catlinux:clock-format',update);window.removeEventListener('catlinux:date-format',update);window.removeEventListener('storage',update)};
}
