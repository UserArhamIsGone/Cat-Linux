/* Cat Linux 2006 application suite upgrades. No external dependencies. */
(()=>{
'use strict';
const $=(root,sel)=>sel===undefined?document.querySelector(root):root?.querySelector(sel);
const storageGet=(key,fallback)=>{try{return localStorage.getItem(key)??fallback}catch{return fallback}};
const storageSet=(key,value)=>{try{localStorage.setItem(key,value)}catch{}}
const themes={blue:'linear-gradient(145deg,#5d7d96,#42647f 38%,#1c3449)',green:'linear-gradient(145deg,#687b65,#405a43 48%,#263b2b)',slate:'linear-gradient(145deg,#78828a,#4b5963 48%,#29343c)',sand:'linear-gradient(145deg,#9b927e,#756c59 48%,#403b32)'};
const applyWallpaper=value=>{const desktop=document.querySelector('#desktop');if(desktop&&themes[value])desktop.style.background=themes[value];};
const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el};
const button=(label,fn)=>{const b=make('button','',label);b.type='button';b.addEventListener('click',fn);return b};
const enhanceFiles=w=>{
 const content=$ (w,'.content'),grid=$(content,'.filegrid'),bar=$(content,'.filebar');if(!grid||grid.dataset.enhanced)return;grid.dataset.enhanced='1';
 const entries=[...grid.children].map((el,i)=>({name:el.querySelector('span')?.textContent||'Item',icon:el.querySelector('img')?.getAttribute('src')||'',html:el.innerHTML,folder:i!==5}));
 let current='/home/user',query='',list=false;
 const toolbar=make('div','app-toolbar');const location=make('input');location.value=current;location.setAttribute('aria-label','Folder path');
 const search=make('input');search.placeholder='Search this folder';search.setAttribute('aria-label','Search files');
 const back=button('Back',()=>{current='/home/user';location.value=current;render()});
 const view=button('List view',()=>{list=!list;grid.classList.toggle('list-view',list);view.textContent=list?'Icon view':'List view'});
 const create=button('New folder',()=>{const name='New Folder '+(entries.filter(x=>x.name.startsWith('New Folder')).length+1);entries.push({name,folder:true,html:'<img src="assets/folder.svg" alt=""><span>'+name+'</span>'});render()});
 toolbar.append(back,location,search,create,view);bar.replaceWith(toolbar);
 const status=make('div','app-appstatus');content.append(status);
 const render=()=>{grid.replaceChildren();let shown=entries.filter(x=>x.name.toLowerCase().includes(query));shown.forEach(item=>{const tile=make('div','filetile');tile.innerHTML=item.html;tile.tabIndex=0;tile.setAttribute('role','button');tile.addEventListener('click',()=>{grid.querySelectorAll('.selected').forEach(n=>n.classList.remove('selected'));tile.classList.add('selected');if(item.folder){current=(current==='/'?'':current)+'/'+item.name;location.value=current;status.firstChild.textContent='Opened '+item.name}});tile.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tile.click()}});grid.append(tile)});if(!shown.length)grid.append(make('div','empty-state','No matching items'));status.replaceChildren(make('span','',shown.length+' items'),make('span','',current))};
 location.addEventListener('keydown',e=>{if(e.key==='Enter'){current=location.value||'/';render()}});
 search.addEventListener('input',()=>{query=search.value.toLowerCase();render()});grid.classList.add('app-filegrid');render();
};
const enhanceSettings=w=>{
 const content=$(w,'.content'),old=content.firstElementChild;if(!old||content.dataset.enhanced)return;content.dataset.enhanced='1';
 const layout=make('div','settings-layout'),nav=make('nav','settings-nav'),pane=make('section','settings-pane');
 const pages=[['Appearance',()=>{pane.replaceChildren(make('h3','','Appearance'));const group=make('div','settings-group');group.append(make('strong','','Desktop wallpaper'));const select=make('select');[['blue','Classic blue'],['green','Forest green'],['slate','Slate grey'],['sand','Warm sand']].forEach(([v,t])=>{const o=make('option','',t);o.value=v;select.append(o)});select.value=storageGet('catlinux-wallpaper','blue');select.addEventListener('change',()=>{applyWallpaper(select.value);storageSet('catlinux-wallpaper',select.value)});group.append(select,make('p','app-note','Changes apply immediately to the desktop.'));pane.append(group)}],
 ['Panel & clock',()=>{pane.replaceChildren(make('h3','','Panel & clock'));const group=make('div','settings-group');group.append(make('strong','','Clock format'));const label=make('label');const check=make('input');check.type='checkbox';check.checked=storageGet('catlinux-clock24','false')==='true';check.addEventListener('change',()=>{storageSet('catlinux-clock24',String(check.checked));window.dispatchEvent(new CustomEvent('catlinux:clock-format',{detail:check.checked}))});label.append(check,make('span','','Use 24-hour time'));group.append(label,make('p','app-note','The panel clock updates with this preference.'));pane.append(group)}],
 ['About',()=>{pane.replaceChildren(make('h3','','System information'));const group=make('div','settings-group');['Cat Linux 2006','Desktop environment: Cat Desktop','Architecture: i386 (simulated)','Theme: Classic Blue / GTK 2'].forEach(t=>group.append(make('p','',t)));pane.append(group)}]];
 pages.forEach(([name,render],i)=>{const b=button(name,()=>{nav.querySelectorAll('button').forEach(x=>x.classList.remove('active'));b.classList.add('active');render()});if(!i)b.classList.add('active');nav.append(b)});
 layout.append(nav,pane);content.replaceChildren(layout);pages[0][1]();
 const wallpaper=localStorage.getItem('catlinux-wallpaper');if(wallpaper){const themes={blue:'linear-gradient(145deg,#5d7d96,#42647f 38%,#1c3449)',green:'linear-gradient(145deg,#687b65,#405a43 48%,#263b2b)',slate:'linear-gradient(145deg,#78828a,#4b5963 48%,#29343c)',sand:'linear-gradient(145deg,#9b927e,#756c59 48%,#403b32)'};$('#desktop').style.background=themes[wallpaper]||themes.blue}
};
const enhancePaint=w=>{
 const content=$(w,'.content'),canvas=$(content,'canvas');if(!canvas||content.dataset.enhanced)return;content.dataset.enhanced='1';
 const oldClear=$(content,'button[id^="clear"]'),color=$(content,'input[type=color]');const original=canvas.parentElement;
 const tools=make('div','paint-tools'),sizeLabel=make('label','','Brush');const size=make('input');size.type='range';size.min='1';size.max='32';size.value='3';sizeLabel.append(size);
 const eraserLabel=make('label');const eraser=make('input');eraser.type='checkbox';eraserLabel.append(eraser,make('span','','Eraser'));
 const save=button('Save PNG',()=>{const a=make('a');a.download='cat-linux-paint.png';a.href=canvas.toDataURL('image/png');a.click()});
 const undo=button('Undo',()=>{if(history.length){const snap=history.pop(),ctx=canvas.getContext('2d'),img=new Image();img.onload=()=>ctx.drawImage(img,0,0);img.src=snap}});
 const history=[];const clear=button('Clear',()=>{const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height)});
 tools.append(sizeLabel,color,eraserLabel,undo,clear,save);
 const workspace=make('div','paint-workspace');canvas.parentElement.replaceWith(workspace);workspace.append(canvas);
 const foot=make('div','paint-foot');foot.append(make('span','','Canvas: 640 × 360'),make('span','','PNG export'));content.replaceChildren(tools,workspace,foot);
 const ctx=canvas.getContext('2d');let down=false,last=null;
 const point=e=>({x:e.offsetX*canvas.width/canvas.clientWidth,y:e.offsetY*canvas.height/canvas.clientHeight});
 canvas.addEventListener('pointerdown',e=>{down=true;history.push(canvas.toDataURL());if(history.length>20)history.shift();last=point(e);canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!down)return;const p=point(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.strokeStyle=eraser.checked?'#ffffff':color.value;ctx.lineWidth=Number(size.value);ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();last=p});
 const stop=()=>{down=false;last=null};canvas.addEventListener('pointerup',stop);canvas.addEventListener('pointercancel',stop);canvas.addEventListener('lostpointercapture',stop);
};
const enhanceTerminal=w=>{const content=$(w,'.content'),term=$(content,'.term');if(!term||term.dataset.enhanced)return;term.dataset.enhanced='1';const input=$(term,'input'),out=$(term,'[id^="out"]');if(!input||!out)return;const history=[];let cursor=0;input.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();cursor=Math.max(0,Math.min(history.length,cursor+(e.key==='ArrowUp'?-1:1)));input.value=history[cursor]||'';return}if(e.key!=='Enter')return;const command=input.value.trim();if(!command)return;history.push(command);cursor=history.length;out.append(make('div','','user@catlinux:~$ '+command));const name=command.split(/\\s+/)[0].toLowerCase();let result='';if(name==='help')result='Commands: help, clear, date, uname, ls, whoami, neofetch, pwd, echo, history, exit';else if(name==='pwd')result='/home/user';else if(name==='echo')result=command.slice(4);else if(name==='history')result=history.map((v,i)=>(i+1)+'  '+v).join('\\n');else if(name==='neofetch')result='CAT LINUX 2006 | i386\\nKernel 2.6.18-cat\\nDesktop Cat Desktop 0.7\\nShell catsh 0.7\\nMemory 256 MiB (simulated)';else if(name==='clear'){out.replaceChildren();input.value='';return}else if(name==='date')result=new Date().toString();else if(name==='uname')result='Linux catlinux 2.6.18-cat i386 GNU/Linux';else if(name==='ls')result='Desktop  Documents  Downloads  Pictures  readme.txt';else if(name==='whoami')result='user';else if(name==='exit'){w.querySelector('[data-act="close"]')?.click();return}else result='catsh: command not found: '+name;if(result)out.append(make('div','',result));input.value='';term.scrollTop=term.scrollHeight});term.addEventListener('click',()=>input.focus())};
const enhanceAbout=w=>{
 const content=$(w,'.content'),old=content.firstElementChild;if(!old||content.dataset.enhanced)return;content.dataset.enhanced='1';
 const card=make('div','about-card'),logo=make('div','about-logo'),img=make('img');img.src='assets/cat-linux-mark.svg';img.alt='Cat Linux mark';logo.append(img);
 const intro=make('div');intro.append(make('h2','','Cat Linux 2006'),make('p','subtitle','A classic desktop environment concept'));
 const specs=make('div','about-specs');[['Release','0.7.0'],['Architecture','i386 · simulated'],['Desktop','Cat Desktop 0.7'],['Window manager','CatWM'],['Visual style','GTK 2 / classic Windows'],['Browser engine','Scramjet integration']].forEach(([k,v])=>{const box=make('div','about-spec');box.append(make('b','',k),make('span','',v));specs.append(box)});
 card.append(logo,intro,specs,make('p','app-note','Cat Linux is a browser-based desktop simulation. It does not install a kernel or modify your computer.'));content.replaceChildren(card);
};
const observe=()=>{
 const host=document.querySelector('#windows');if(!host)return;
 const scan=()=>host.querySelectorAll('.window').forEach(w=>{if(w.dataset.appSuite)return;const c=$(w,'.content');if(!c)return;try{const title=$(w,'.wtitle')?.textContent||'';if($(c,'.filegrid'))enhanceFiles(w);else if(title==='System Settings'||$(c,'[id^="wall"]'))enhanceSettings(w);else if($(c,'canvas'))enhancePaint(w);else if($(c,'.term'))enhanceTerminal(w);else if(title==='About Cat Linux'||$(c,'h2'))enhanceAbout(w);else return;w.dataset.appSuite='1'}catch(error){console.error('Cat Linux app initialization failed:',error)}});
 new MutationObserver(scan).observe(host,{childList:true,subtree:true});scan();
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe);else observe();
window.addEventListener('catlinux:clock-format',e=>{const clock=$('#clock');if(clock)clock.textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',hour12:!e.detail})});
const applyClock=()=>{const clock=$('#clock');if(clock)clock.textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',hour12:localStorage.getItem('catlinux-clock24')!=='true'})};
setInterval(applyClock,15000);window.addEventListener('storage',applyClock);
})();
