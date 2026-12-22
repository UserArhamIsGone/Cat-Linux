/* Basic window focus and stacking */
let topZ=100;export function focusWindow(win){if(!win)return;win.style.zIndex=String(++topZ)}export function initWindowManager(){document.addEventListener('pointerdown',event=>{const win=event.target.closest?.('.cat-window');if(win)focusWindow(win)})}
