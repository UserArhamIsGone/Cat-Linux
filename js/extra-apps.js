/* Cat Linux 2006 — twenty additional desktop applications */
(()=> {
const q=(r,s)=>r.querySelector(s),el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!==undefined)n.textContent=x;return n};
const btn=(x,fn,c='classicbtn')=>{const b=el('button',c,x);b.type='button';b.onclick=fn;return b};
const bar=(...xs)=>{const n=el('div','extra-toolbar');xs.forEach(x=>n.append(x));return n};
const field=(t,v)=>{const n=el('input','extra-field');n.type=t;if(v!==undefined)n.value=v;return n};
const panel=(r,h,d)=>{const n=el('section','extra-panel');n.append(el('h3','',h));if(d)n.append(el('p','extra-muted',d));r.append(n);return n};
const status=(r,s='Ready')=>{const n=el('div','extra-status',s);r.append(n);return n};
const save=(name,data)=>{const u=URL.createObjectURL(new Blob([data],{type:'text/plain'})),a=el('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
const apps={
calculator(r){
 r.classList.add('extra-calculator','win7-calculator');
 const win=r.closest('.window');
 const menu=el('div','win7-calc-menu');
 const modeBtn=el('button','win7-calc-menuitem','Mode');
 const editBtn=el('button','win7-calc-menuitem','Edit');
 const optionsBtn=el('button','win7-calc-menuitem','Options');
 const helpBtn=el('button','win7-calc-menuitem','Help');
 const modePopup=el('div','win7-calc-mode-popup');
 const menuWrap=el('div','win7-calc-menu-wrap');
 const expression=el('div','win7-calc-expression','');
 const display=el('div','win7-calc-display','0');
 const memory=el('div','win7-calc-memory');
 const keys=el('div','win7-calc-keys');
 let current='0',stored=null,operator=null,waiting=false,memoryValue=0,lastExpression='',mode='Standard',angle='DEG';
 const pretty=n=>{if(!Number.isFinite(n))return 'Error';if(Math.abs(n)>=1e15)return n.toExponential(8);return String(Number(n.toPrecision(12)))};
 const render=()=>{display.textContent=current;expression.textContent=lastExpression};
 const calculate=(a,b,op)=>op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:op==='÷'?(b===0?NaN:a/b):op==='^'?Math.pow(a,b):b;
 const digit=v=>{if(current==='Error'||waiting){current=v;waiting=false}else current=current==='0'?v:current+v;render()};
 const decimal=()=>{if(waiting){current='0.';waiting=false}else if(!current.includes('.'))current+='.';render()};
 const choose=op=>{const n=Number(current);if(stored!==null&&operator&&!waiting){current=pretty(calculate(stored,n,operator));stored=Number(current)}else stored=n;operator=op;waiting=true;lastExpression=pretty(stored)+' '+op;render()};
 const equals=()=>{if(stored===null||!operator)return;const left=stored,right=Number(current),op=operator;lastExpression=pretty(left)+' '+op+' '+pretty(right)+' =';current=pretty(calculate(left,right,op));stored=null;operator=null;waiting=true;render()};
 const clear=all=>{current='0';waiting=false;if(all){stored=null;operator=null;lastExpression=''}render()};
 const unary=name=>{
  const x=Number(current),rad=angle==='DEG'?Math.PI/180:1;
  const funcs={
   '√':()=>Math.sqrt(x),'x²':()=>x*x,'x³':()=>x*x*x,'1/x':()=>1/x,
   'sin':()=>Math.sin(x*rad),'cos':()=>Math.cos(x*rad),'tan':()=>Math.tan(x*rad),
   'asin':()=>Math.asin(x)/rad,'acos':()=>Math.acos(x)/rad,'atan':()=>Math.atan(x)/rad,
   'sinh':()=>Math.sinh(x),'cosh':()=>Math.cosh(x),'tanh':()=>Math.tanh(x),
   'log':()=>Math.log10(x),'ln':()=>Math.log(x),'10ˣ':()=>10**x,'eˣ':()=>Math.exp(x),
   'n!':()=>{if(x<0||x>170||!Number.isInteger(x))return NaN;let n=1;for(let i=2;i<=x;i++)n*=i;return n},
   '±':()=>-x,'%':()=>x/100
  };
  if(name==='π')current=String(Math.PI);
  else if(name==='e')current=String(Math.E);
  else if(name==='DEG/RAD'){angle=angle==='DEG'?'RAD':'DEG';optionsBtn.textContent=angle;return}
  else if(funcs[name]){lastExpression=name+'('+current+')';current=pretty(funcs[name]())}
  waiting=true;render();
 };
 const action=name=>{
  if(name==='back'){if(!waiting)current=current.length>1?current.slice(0,-1):'0';render()}
  else if(name==='ce')clear(false);
  else if(name==='clear')clear(true);
  else if(name==='sign')unary('±');
  else if(name==='sqrt')unary('√');
  else if(name==='percent')unary('%');
  else if(name==='reciprocal')unary('1/x');
  else if(name==='equals')equals();
  else if(['+','−','×','÷','^'].includes(name))choose(name);
  else if(name==='decimal')decimal();
  else if(name==='pi')unary('π');
  else if(name==='econst')unary('e');
  else if(/^\d$/.test(name))digit(name);
  else unary(name);
 };
 const memoryAction=name=>{const n=Number(current);if(name==='MC')memoryValue=0;if(name==='MR'){current=pretty(memoryValue);waiting=true}if(name==='MS')memoryValue=n;if(name==='M+')memoryValue+=n;if(name==='M-')memoryValue-=n;render()};
 ['MC','MR','MS','M+','M-'].forEach(name=>memory.append(btn(name,()=>memoryAction(name),'win7-calc-memory-key')));
 const makeKey=(key,label,extra='')=>btn(label,()=>action(key),'win7-calc-key'+(extra?' '+extra:''));
 const drawKeys=()=>{
  keys.replaceChildren();
  if(mode==='Scientific'){
   const rows=[
    [['sin','sin'],['cos','cos'],['tan','tan'],['log','log'],['ln','ln']],
    [['asin','sin⁻¹'],['acos','cos⁻¹'],['atan','tan⁻¹'],['sinh','sinh'],['cosh','cosh']],
    [['x²','x²'],['x³','x³'],['^','xʸ'],['sqrt','√'],['reciprocal','1/x']],
    [['pi','π'],['econst','e'],['10ˣ','10ˣ'],['eˣ','eˣ'],['n!','n!']],
    [['7','7'],['8','8'],['9','9'],['÷','÷'],['percent','%']],
    [['4','4'],['5','5'],['6','6'],['×','×'],['sign','±']],
    [['1','1'],['2','2'],['3','3'],['−','−'],['back','←']],
    [['0','0'],['decimal','.'],['clear','C'],['+','+'],['equals','=']]
   ];
   keys.style.gridTemplateColumns='repeat(5,minmax(0,1fr))';keys.style.gridTemplateRows='repeat(8,minmax(0,1fr))';
   rows.forEach((row,ri)=>row.forEach(([key,label],ci)=>{const k=makeKey(key,label,['+','−','×','÷','^'].includes(key)?'win7-calc-operator':'');k.style.gridRow=String(ri+1);k.style.gridColumn=String(ci+1);keys.append(k)}));
  }else{
   keys.style.gridTemplateColumns='repeat(5,minmax(0,1fr))';keys.style.gridTemplateRows='repeat(5,minmax(0,1fr))';
   const rows=[
    [['back','←'],['ce','CE'],['clear','C'],['sign','±'],['sqrt','√']],
    [['7','7'],['8','8'],['9','9'],['÷','/'],['percent','%']],
    [['4','4'],['5','5'],['6','6'],['×','*'],['reciprocal','1/x']],
    [['1','1'],['2','2'],['3','3'],['−','−']]
   ];
   rows.forEach((row,ri)=>row.forEach(([key,label],ci)=>{const k=makeKey(key,label,['+','−','×','÷'].includes(key)?'win7-calc-operator':'');k.style.gridRow=String(ri+1);k.style.gridColumn=String(ci+1);keys.append(k)}));
   const zero=makeKey('0','0');zero.style.gridRow='5';zero.style.gridColumn='1 / span 2';keys.append(zero);
   const dot=makeKey('decimal','.');dot.style.gridRow='5';dot.style.gridColumn='3';keys.append(dot);
   const plus=makeKey('+','+','win7-calc-operator');plus.style.gridRow='5';plus.style.gridColumn='4';keys.append(plus);
   const eq=makeKey('equals','= ','win7-calc-equals');eq.style.gridColumn='5';eq.style.gridRow='4 / span 2';keys.append(eq);
  }
 };
 const setMode=value=>{mode=value;modePopup.classList.remove('open');modeBtn.textContent='Mode';if(win)win.classList.toggle('calculator-scientific',mode==='Scientific');drawKeys();render()};
 ['Standard','Scientific','Programmer'].forEach(name=>{const item=btn(name,()=>setMode(name),'win7-calc-mode-option');modePopup.append(item)});
 modeBtn.addEventListener('click',()=>modePopup.classList.toggle('open'));
 menuWrap.append(modeBtn,modePopup);
 [editBtn,optionsBtn,helpBtn].forEach(x=>menu.append(x));
 menu.prepend(menuWrap);
 optionsBtn.addEventListener('click',()=>{angle=angle==='DEG'?'RAD':'DEG';optionsBtn.textContent=angle});
 r.append(menu,expression,display,memory,keys);
 drawKeys();
},
calendar(r){let m=new Date();m.setDate(1);const now=new Date(),h=el('h3','calendar-heading'),g=el('div','calendar-grid'),st=status(r,now.toDateString());const draw=()=>{h.textContent=m.toLocaleDateString(undefined,{month:'long',year:'numeric'});g.replaceChildren();['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach(x=>g.append(el('b','calendar-dayname',x)));const first=m.getDay(),days=new Date(m.getFullYear(),m.getMonth()+1,0).getDate();for(let i=0;i<first;i++)g.append(el('span','calendar-empty'));for(let d=1;d<=days;d++){const date=new Date(m.getFullYear(),m.getMonth(),d),b=btn(String(d),()=>st.textContent=date.toDateString(),'calendar-date');if(date.toDateString()===now.toDateString())b.classList.add('today');g.append(b)}};r.append(bar(btn('Previous',()=>{m.setMonth(m.getMonth()-1);draw()}),btn('Today',()=>{m=new Date(now.getFullYear(),now.getMonth(),1);draw()}),btn('Next',()=>{m.setMonth(m.getMonth()+1);draw()})),h,g);draw()},
notes(r){const a=el('textarea','extra-editor');a.placeholder='Write a note…';a.value=localStorage.getItem('catlinux-notes')||'';const s=status(r,'Notes are stored in this browser.');r.append(bar(btn('Save',()=>{localStorage.setItem('catlinux-notes',a.value);s.textContent='Saved locally.'}),btn('Download',()=>save('cat-linux-notes.txt',a.value)),btn('Clear',()=>{a.value='';localStorage.removeItem('catlinux-notes');s.textContent='Cleared.'})),a)},
music(r){const p=panel(r,'Local Music Player','Select an audio file from your device. It is not uploaded.');const f=field('file');f.accept='audio/*';const a=el('audio','extra-audio');a.controls=true;const t=el('p','extra-muted','No track selected');f.onchange=()=>{if(f.files[0]){a.src=URL.createObjectURL(f.files[0]);t.textContent=f.files[0].name}};p.append(f,t,a)},
'image-viewer'(r){const f=field('file');f.accept='image/*';const img=el('img','image-preview');img.alt='Image preview';const s=status(r,'Choose an image to view it locally.');f.onchange=()=>{if(f.files[0]){img.src=URL.createObjectURL(f.files[0]);s.textContent=f.files[0].name}};r.append(bar(el('label','extra-label','Open image'),f),img)},
archives(r){const p=panel(r,'Archive Manager','Select an archive to inspect its name and size. Extraction is not included in this browser build.');const f=field('file');f.accept='.zip,.tar,.gz,.7z,.rar';const t=el('p','extra-muted','No archive selected.');f.onchange=()=>{if(f.files[0])t.textContent=f.files[0].name+' — '+f.files[0].size.toLocaleString()+' bytes'};p.append(f,t)},
'task-manager'(r){const l=el('div','extra-list');const draw=()=>{l.replaceChildren();document.querySelectorAll('#windows .window').forEach(w=>{const row=el('div','extra-row');row.append(el('span','',w.querySelector('.wtitle')?.textContent||'Application'),btn(w.style.display==='none'?'Restore':'Minimize',()=>{w.style.display=w.style.display==='none'?'flex':'none';draw()}));l.append(row)})};r.append(bar(btn('Refresh',draw)),l);draw()},
'system-monitor'(r){const p=panel(r,'System Monitor','Browser-reported environment information.');const l=el('div','extra-stats');const draw=()=>{l.replaceChildren();[['Platform',navigator.platform||'Browser'],['Logical CPU cores',navigator.hardwareConcurrency||'Not reported'],['Device memory',navigator.deviceMemory?navigator.deviceMemory+' GB reported':'Not reported'],['Network',navigator.onLine?'Online':'Offline'],['Screen',screen.width+' × '+screen.height]].forEach(([k,v])=>{const x=el('div','extra-row');x.append(el('span','',k),el('b','',String(v)));l.append(x)})};p.append(btn('Refresh',draw),l);draw()},
'disk-usage'(r){const p=panel(r,'Browser Storage','Usage for this site only, not your physical disk.');const l=el('div','extra-stats');const draw=async()=>{l.replaceChildren();try{const e=await navigator.storage?.estimate()||{};[['Used',((e.usage||0)/1048576).toFixed(2)+' MB'],['Quota',e.quota?(e.quota/1048576).toFixed(1)+' MB':'Not reported']].forEach(([k,v])=>{const x=el('div','extra-row');x.append(el('span','',k),el('b','',v));l.append(x)})}catch{l.textContent='Storage estimate unavailable'}};p.append(btn('Refresh',draw),l);draw()},
'network-tools'(r){const p=panel(r,'Network Tools','Basic details exposed by the browser.');const l=el('div','extra-stats');const draw=()=>{l.replaceChildren();[['Status',navigator.onLine?'Online':'Offline'],['Connection type',navigator.connection?.effectiveType||'Not exposed'],['Downlink',navigator.connection?.downlink?navigator.connection.downlink+' Mb/s':'Not exposed'],['Language',navigator.language||'Unknown']].forEach(([k,v])=>{const x=el('div','extra-row');x.append(el('span','',k),el('b','',String(v)));l.append(x)})};p.append(btn('Refresh',draw),l);draw();window.addEventListener('online',draw);window.addEventListener('offline',draw)},
'text-editor'(r){const a=el('textarea','extra-editor');a.spellcheck=false;const f=field('file');f.accept='.txt,.md,.html,.css,.js,.json,.xml,.yaml,.yml';f.onchange=async()=>{if(f.files[0])a.value=await f.files[0].text()};r.append(bar(el('label','extra-label','Open'),f,btn('Save as…',()=>save('document.txt',a.value)),btn('Clear',()=>a.value='')),a)},
'pdf-viewer'(r){const f=field('file');f.accept='application/pdf,.pdf';const frame=el('iframe','pdf-frame');frame.title='PDF viewer';const s=status(r,'Choose a PDF file.');f.onchange=()=>{if(f.files[0]){frame.src=URL.createObjectURL(f.files[0]);s.textContent=f.files[0].name}};r.append(bar(el('label','extra-label','Open PDF'),f),frame)},
screenshot(r){const p=panel(r,'Screenshot Tool','Use the browser print dialog to print or save the desktop view as PDF.');p.append(btn('Open print dialog',()=>window.print()),el('p','extra-muted','Close unrelated windows before printing for a cleaner result.'))},
'color-picker'(r){const p=panel(r,'Color Picker','Choose a color and copy its hexadecimal value.');const c=field('color','#42647d');c.className='color-large';const v=field('text','#42647D');v.readOnly=true;c.oninput=()=>v.value=c.value.toUpperCase();const s=status(r);p.append(c,v,btn('Copy color',async()=>{try{await navigator.clipboard.writeText(v.value);s.textContent='Copied '+v.value}catch{v.select();s.textContent='Select and copy the value.'}}))},
'font-viewer'(r){const p=panel(r,'Font Viewer','Preview common system font stacks.');const s=el('select','extra-field');[['Tahoma,Arial,sans-serif','Tahoma'],['Arial,sans-serif','Arial'],['Georgia,serif','Georgia'],['Verdana,sans-serif','Verdana'],['monospace','Monospace'],['serif','Serif']].forEach(([v,t])=>{const o=el('option','',t);o.value=v;s.append(o)});const v=el('div','font-preview','The quick brown fox jumps over the lazy dog. 0123456789');s.onchange=()=>v.style.fontFamily=s.value;p.append(s,v)},
packages(r){const p=panel(r,'Package Manager','Installed packages in the simulated Cat Linux environment.');const l=el('div','extra-list');['cat-desktop 0.7.0','catwm 0.7.0','cat-terminal 0.7.0','cat-files 0.7.0','scramjet-browser 1.x','gtk-theme-classic 2.24'].forEach(x=>l.append(el('div','extra-row',x)));p.append(l,el('p','extra-muted','Package operations are simulated; no system files are modified.'))},
software(r){const p=panel(r,'Software Center','Applications included with this desktop.');const l=el('div','software-grid');['Calculator','Calendar','Notes','Music Player','Image Viewer','Archive Manager','Task Manager','System Monitor','Disk Usage','Network Tools','Text Editor','PDF Viewer','Screenshot Tool','Color Picker','Font Viewer','Package Manager','Help Viewer','Stopwatch','File Search'].forEach(x=>{const c=el('div','software-card');c.append(el('b','',x),el('span','extra-muted','Included with Cat Linux'));l.append(c)});p.append(l)},
help(r){const p=panel(r,'Cat Linux Help','Quick reference for the desktop.');[['Launch apps','Double-click a desktop icon or select it from Cat Menu.'],['Move windows','Drag a window by its title bar.'],['Window controls','Minimize, maximize or close in the titlebar.'],['Terminal','Try help, date, uname, ls, whoami, neofetch and pwd.'],['Browser','Enter a web address; Scramjet must be available.'],['Local files','File apps read selected files locally in your browser.']].forEach(([h,t])=>{const x=el('p','help-entry');x.append(el('b','',h),el('span','',t));p.append(x)})},
stopwatch(r){const p=panel(r,'Stopwatch','Elapsed-time counter.');const read=el('div','stopwatch-readout','00:00.0');let start=0,elapsed=0,timer=null;const paint=()=>{const ms=elapsed+(timer?Date.now()-start:0);read.textContent=String(Math.floor(ms/60000)).padStart(2,'0')+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')+'.'+Math.floor(ms/100)%10};p.append(read,bar(btn('Start',()=>{if(!timer){start=Date.now();timer=setInterval(paint,100)}}),btn('Pause',()=>{if(timer){elapsed+=Date.now()-start;clearInterval(timer);timer=null;paint()}}),btn('Reset',()=>{if(timer)clearInterval(timer);timer=null;elapsed=0;paint()})))},
'file-search'(r){const p=panel(r,'File Search','Search sample entries in the simulated home folder.');const f=field('search');f.placeholder='Search files…';const l=el('div','extra-list'),entries=['Desktop','Documents','Downloads','Pictures','Music','Videos','readme.txt','notes.txt','welcome.html','projects'];const draw=()=>{l.replaceChildren();const hits=entries.filter(x=>x.toLowerCase().includes(f.value.toLowerCase()));hits.forEach(x=>l.append(el('div','extra-row',x)));if(!hits.length)l.append(el('p','extra-muted','No matching items.'))};f.oninput=draw;p.append(f,l);draw()}
};
window.initCatExtraApp=(id,w)=>{const r=q(w,'.extra-app-root');if(!r||!apps[id])return;try{apps[id](r,w)}catch(e){r.textContent='Application error: '+e.message;console.error('Cat Linux app:',e)}if(id!=='calculator'&&!r.querySelector('.extra-status'))status(r)};
})();