export const $=(selector,root=document)=>root.querySelector(selector);
export const $$=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
export function on(target,type,handler,options){target?.addEventListener(type,handler,options);return()=>target?.removeEventListener(type,handler,options)}
