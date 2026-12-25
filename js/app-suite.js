/* Cat Linux application suite upgrades. No external dependencies. */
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
 const get=(key,fallback)=>storageGet('catlinux-'+key,fallback);
 let dimTimer=null;
 const applyPreferences=()=>{
  applyWallpaper(get('wallpaper','blue'));
  const root=document.documentElement,desktop=document.querySelector('#desktop');
  const put=(attr,key,fallback)=>root.dataset[attr]=get(key,fallback);
  put('fontScale','font-scale','normal');
  put('contrast','contrast','normal');
  put('motion','reduce-motion','false')==='true'?(root.dataset.motion='reduced'):(root.dataset.motion='normal');
  put('windowShadow','window-shadows','true');
  put('panelSize','panel-size','standard');
  put('clockVisible','clock-visible','true');
  put('clockSeconds','clock-seconds','false');
  put('iconScale','icon-scale','normal');
  put('desktopIcons','desktop-icons','true');
  put('taskButtons','task-buttons','true');
  put('menuButton','menu-button','true');
  put('focusRing','focus-ring','false')==='true'?(root.dataset.focusRing='high'):(root.dataset.focusRing='normal');
  put('powerSaving','power-saving','false');
  put('networkEnabled','network-enabled','true');
  put('networkType','network-type','wired');
  put('audioVolume','audio-volume','75');
  put('soundMuted','sound-muted','false');
  put('mediaNotifications','media-notifications','true');
  put('pointerSpeed','pointer-speed','normal');
  put('doubleClickSpeed','double-click-speed','normal');
  put('tapToClick','tap-to-click','true');
  put('naturalScroll','natural-scroll','false');
  put('keyRepeat','key-repeat','normal');
  put('keyRepeatDelay','key-repeat-delay','medium');
  if(desktop)desktop.dataset.logoVisible=get('desktop-logo','true');
  const network=document.querySelector('#gnome-network');
  if(network){const online=get('network-enabled','true')==='true'&&navigator.onLine;network.classList.toggle('offline',!online);network.title=online?'Simulated network enabled · '+get('network-type','wired'):'Network disabled';network.setAttribute('aria-label',network.title)}
  const volume=document.querySelector('#gnome-volume');
  if(volume){const muted=get('sound-muted','false')==='true'||get('audio-volume','75')==='0';volume.classList.toggle('muted',muted);volume.setAttribute('aria-pressed',String(muted));volume.title=muted?'Sound muted':'Volume '+get('audio-volume','75')+'%';volume.setAttribute('aria-label',volume.title);volume.style.setProperty('--cat-volume',get('audio-volume','75')+'%')}
  if(dimTimer)clearTimeout(dimTimer);
  root.dataset.screenDimmed='false';
  const delay=get('screen-dim-delay','never');
  if(delay!=='never'&&get('keep-awake','true')!=='true'){
   dimTimer=setTimeout(()=>{root.dataset.screenDimmed='true'},Number(delay)*60000);
  }
  window.dispatchEvent(new Event('catlinux:clock-format'));
 };
 const set=(key,value)=>{storageSet('catlinux-'+key,String(value));applyPreferences()};
 const resetDim=()=>{const root=document.documentElement;root.dataset.screenDimmed='false';if(dimTimer)clearTimeout(dimTimer);const delay=get('screen-dim-delay','never');if(delay!=='never'&&get('keep-awake','true')!=='true')dimTimer=setTimeout(()=>{root.dataset.screenDimmed='true'},Number(delay)*60000)};
 ['pointerdown','pointermove','keydown','wheel','touchstart'].forEach(type=>window.addEventListener(type,resetDim,{passive:true}));
 applyPreferences();
 const layout=make('div','settings-layout'),nav=make('nav','settings-nav'),pane=make('section','settings-pane');
 const group=(heading,description)=>{const box=make('div','settings-group');box.append(make('strong','',heading));if(description)box.append(make('p','app-note',description));pane.append(box);return box};
 const selectControl=(box,label,key,options,fallback)=>{const wrap=make('label','settings-control'),name=make('span','',label),select=make('select');options.forEach(([value,text])=>{const option=make('option','',text);option.value=value;select.append(option)});select.value=get(key,fallback);select.addEventListener('change',()=>set(key,select.value));wrap.append(name,select);box.append(wrap);return select};
 const checkControl=(box,label,key,fallback)=>{const wrap=make('label','settings-check'),input=make('input');input.type='checkbox';input.checked=get(key,String(fallback))==='true';input.addEventListener('change',()=>set(key,input.checked));wrap.append(input,make('span','',label));box.append(wrap);return input};
 const pages=[
  ['Appearance',()=>{
   pane.replaceChildren(make('h3','','Appearance'),make('p','settings-intro','Choose the desktop finish and interface scale.'));
   const wall=group('Desktop wallpaper','Changes are applied immediately and saved on this device.');
   selectControl(wall,'Wallpaper','wallpaper',[['blue','Classic blue'],['green','Forest green'],['slate','Slate grey'],['sand','Warm sand']],'blue');
   const ui=group('Interface','Adjust the size of text throughout Cat Linux.');
   selectControl(ui,'Interface text','font-scale',[['small','Small'],['normal','Normal'],['large','Large']],'normal');
  }],
  ['Desktop',()=>{
   pane.replaceChildren(make('h3','','Desktop'),make('p','settings-intro','Control the desktop surface and launcher appearance.'));
   const icons=group('Desktop icons','These options affect the desktop launchers.');
   selectControl(icons,'Icon size','icon-scale',[['compact','Compact'],['normal','Normal'],['large','Large']],'normal');
   checkControl(icons,'Show the Cat Linux desktop watermark','desktop-logo',true);
  }],
  ['Panel & clock',()=>{
   pane.replaceChildren(make('h3','','Panel & clock'),make('p','settings-intro','Customize the bottom panel and its clock.'));
   const panel=group('Panel','Choose the panel height and clock visibility.');
   selectControl(panel,'Panel size','panel-size',[['compact','Compact'],['standard','Standard'],['large','Large']],'standard');
   checkControl(panel,'Show the panel clock','clock-visible',true);
   const clock=group('Clock format','The clock updates continuously and keeps this preference.');
   checkControl(clock,'Use 24-hour time','clock24',false);
   checkControl(clock,'Show seconds','clock-seconds',false);
  }],
  ['Windows',()=>{
   pane.replaceChildren(make('h3','','Windows'),make('p','settings-intro','Tune the classic CatWM window presentation.'));
   const win=group('Window appearance','Apply these changes to open and future windows.');
   checkControl(win,'Enable window shadows','window-shadows',true);
  }],
  ['Accessibility',()=>{
   pane.replaceChildren(make('h3','','Accessibility'),make('p','settings-intro','Make the interface easier to read and more comfortable to use.'));
   const access=group('Display options','These settings are applied across the desktop.');
   selectControl(access,'Contrast','contrast',[['normal','Standard'],['high','High contrast']],'normal');
   checkControl(access,'Reduce interface motion','reduce-motion',false);
  }],
  ['Network',()=>{
   pane.replaceChildren(make('h3','','Network'),make('p','settings-intro','Manage the simulated network connection for this Cat Linux session.'));
   const net=group('Connection','These controls change the desktop simulation only; they do not configure your real network adapter.');
   checkControl(net,'Enable network connection','network-enabled',true);
   selectControl(net,'Connection type','network-type',[['wired','Wired connection'],['wireless','Wireless connection']],'wired');
   const host=group('Computer identity','Set the display name used by the simulated network.');
   const wrap=make('label','settings-control'),name=make('span','','Computer name'),field=make('input');field.type='text';field.maxLength=32;field.value=get('hostname','catlinux');field.className='extra-field';field.addEventListener('change',()=>{field.value=field.value.trim().replace(/[^a-zA-Z0-9-]/g,'').slice(0,32)||'catlinux';set('hostname',field.value)});wrap.append(name,field);host.append(wrap);
  }],
  ['Devices',()=>{
   pane.replaceChildren(make('h3','','Devices'),make('p','settings-intro','Configure the simulated audio and connected-device preferences.'));
   const audio=group('Audio output','Choose the output profile and system volume.');
   selectControl(audio,'Output device','audio-output',[['speakers','Built-in speakers'],['headphones','Headphones'],['hdmi','HDMI output']],'speakers');
   selectControl(audio,'System volume','audio-volume',[['0','Muted'],['25','25%'],['50','50%'],['75','75%'],['100','100%']],'75');
   const devices=group('Device behavior','Preferences are stored locally in this browser.');
   checkControl(devices,'Mute system sounds','sound-muted',false);
   checkControl(devices,'Show removable-media notifications','media-notifications',true);
  }],
  ['Power Management',()=>{
   pane.replaceChildren(make('h3','','Power Management'),make('p','settings-intro','Set power-saving behavior for the simulated desktop.'));
   const power=group('Power saving','These options affect the Cat Linux interface, not your computer hardware.');
   checkControl(power,'Enable power-saving mode','power-saving',false);
   selectControl(power,'Dim desktop after','screen-dim-delay',[['never','Never'],['5','5 minutes'],['10','10 minutes'],['15','15 minutes'],['30','30 minutes']],'never');
   checkControl(power,'Keep display awake while an app is open','keep-awake',true);
  }],
  ['Keyboard',()=>{
   pane.replaceChildren(make('h3','','Keyboard'),make('p','settings-intro','Adjust keyboard behavior and review desktop shortcuts.'));
   const keys=group('Typing','Preferences are saved locally; browser and operating-system shortcuts remain unchanged.');
   selectControl(keys,'Key repeat','key-repeat',[['off','Off'],['slow','Slow'],['normal','Normal'],['fast','Fast']],'normal');
   selectControl(keys,'Repeat delay','key-repeat-delay',[['long','Long'],['medium','Medium'],['short','Short']],'medium');
   const shortcuts=group('Desktop shortcuts','Available Cat Linux shortcuts.');
   [['Ctrl + Alt + T','Open Terminal'],['Alt + Shift + A','Toggle larger accessibility interface'],['Esc','Close the Applications menu']].forEach(([key,desc])=>{const row=make('div','settings-info-row');row.append(make('span','',key),make('b','',desc));shortcuts.append(row)});
  }],
  ['Mouse & Touchpad',()=>{
   pane.replaceChildren(make('h3','','Mouse & Touchpad'),make('p','settings-intro','Customize pointer and touchpad preferences for the desktop simulation.'));
   const pointer=group('Pointer','Choose a comfortable pointer profile.');
   selectControl(pointer,'Pointer speed','pointer-speed',[['slow','Slow'],['normal','Normal'],['fast','Fast']],'normal');
   selectControl(pointer,'Double-click speed','double-click-speed',[['slow','Slow'],['normal','Normal'],['fast','Fast']],'normal');
   const touch=group('Touchpad','Touchpad options are stored as desktop preferences.');
   checkControl(touch,'Enable tap-to-click','tap-to-click',true);
   checkControl(touch,'Natural scrolling','natural-scroll',false);
  }],
  ['Date & Time',()=>{
   pane.replaceChildren(make('h3','','Date & Time'),make('p','settings-intro','Choose how dates and time are displayed in Cat Linux.'));
   const time=group('Time display','The clock uses your browser’s local time.');
   checkControl(time,'Use 24-hour time','clock24',false);
   checkControl(time,'Show seconds','clock-seconds',false);
   selectControl(time,'Date format','date-format',[['short','Short (12/24/2026)'],['long','Long (Dec 24, 2026)'],['weekday','Weekday and date']],'short');
   selectControl(time,'First day of week','week-start',[['sunday','Sunday'],['monday','Monday']],'sunday');
  }],
  ['About',()=>{
   pane.replaceChildren(make('h3','','About Cat Linux'));
   const info=group('System information','A browser-based desktop simulation with a classic i386-era interface.');
   [['Release','0.7.0'],['Architecture','i386 (simulated)'],['Desktop','Cat Desktop 0.7'],['Window manager','CatWM'],['Browser engine','Scramjet integration'],['Storage','Local browser storage']].forEach(([key,value])=>{const line=make('div','settings-info-row');line.append(make('span','',key),make('b','',value));info.append(line)});
  }]
 ];
 pages.forEach(([name,render],index)=>{const b=button(name,()=>{nav.querySelectorAll('button').forEach(x=>x.classList.remove('active'));b.classList.add('active');render()});if(index===0)b.classList.add('active');nav.append(b)});
 layout.append(nav,pane);content.replaceChildren(layout);pages[0][1]();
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
 const intro=make('div');intro.append(make('h2','','Cat Linux'),make('p','subtitle','A classic desktop environment concept'));
 const specs=make('div','about-specs');[['Release','0.7.0'],['Architecture','i386 · simulated'],['Desktop','Cat Desktop 0.7'],['Window manager','CatWM'],['Visual style','GTK 2 / classic Windows'],['Browser engine','Scramjet integration']].forEach(([k,v])=>{const box=make('div','about-spec');box.append(make('b','',k),make('span','',v));specs.append(box)});
 card.append(logo,intro,specs,make('p','app-note','Cat Linux is a browser-based desktop simulation. It does not install a kernel or modify your computer.'));content.replaceChildren(card);
};
const observe=()=>{
 const host=document.querySelector('#windows');if(!host)return;
 const scan=()=>host.querySelectorAll('.window').forEach(w=>{if(w.dataset.appSuite)return;const c=$(w,'.content');if(!c)return;try{const title=$(w,'.wtitle')?.textContent||'';if($(c,'.filegrid'))enhanceFiles(w);else if(title==='System Settings'||$(c,'[id^="wall"]'))enhanceSettings(w);else if($(c,'canvas'))enhancePaint(w);else if($(c,'.term'))enhanceTerminal(w);else if(title==='About Cat Linux'||$(c,'h2'))enhanceAbout(w);else return;w.dataset.appSuite='1'}catch(error){console.error('Cat Linux app initialization failed:',error)}});
 new MutationObserver(scan).observe(host,{childList:true,subtree:true});scan();
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe);else observe();
})();
