/* Non-intrusive desktop status messages */
export function setStatus(message,element=document.querySelector('[data-cat-status]')){if(element)element.textContent=String(message)}
