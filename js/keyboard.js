import {$,on} from './dom.js';
export function installKeyboardShortcuts(){return on(document,'keydown',event=>{if(event.key==='Escape')$('#menu')?.style.setProperty('display','none');if(event.ctrlKey&&event.altKey&&event.key.toLowerCase()==='t'){const terminal=$('#menuitems .menuitem:nth-child(2)');terminal?.click()}})}
