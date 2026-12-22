/* Browser address helpers; transport is configured separately */
export function normalizeAddress(value){let text=String(value||'').trim();if(!text)return null;if(!/^[a-z][a-z0-9+.-]*:/i.test(text))text='https://'+text;try{const url=new URL(text);return ['http:','https:'].includes(url.protocol)?url.href:null}catch{return null}}
