import {$} from './dom.js';
import {formatClock} from './clock.js';

export function startClock(){
  const clock=$('#clock');
  if(!clock)return;
  const readPreference=()=>{try{return localStorage.getItem('catlinux-clock24')==='true'}catch{return false}};
  const update=()=>{
    const use24=readPreference();
    clock.textContent=formatClock(new Date(),use24);
    clock.setAttribute('aria-label',use24?'24-hour clock':'12-hour clock');
  };
  update();
  const timer=setInterval(update,1000);
  window.addEventListener('catlinux:clock-format',update);
  window.addEventListener('storage',update);
  return()=>{clearInterval(timer);window.removeEventListener('catlinux:clock-format',update);window.removeEventListener('storage',update)};
}
