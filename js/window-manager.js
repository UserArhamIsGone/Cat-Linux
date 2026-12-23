import {$$} from './dom.js';
export function refreshWindowAccessibility(){ $$('.window').forEach((win,index)=>{win.setAttribute('role','dialog');win.setAttribute('aria-label',win.querySelector('.wtitle')?.textContent||'Cat Linux window');win.dataset.windowIndex=String(index+1)}) }
export function installWindowObserver(){const root=document.querySelector('#windows');if(!root)return;const observer=new MutationObserver(refreshWindowAccessibility);observer.observe(root,{childList:true,subtree:true});refreshWindowAccessibility();return()=>observer.disconnect()}
