import {$} from './dom.js';
export function startClock(){const clock=$('#clock');if(!clock)return;const update=()=>{clock.textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})};update();const timer=setInterval(update,15000);return()=>clearInterval(timer)}
