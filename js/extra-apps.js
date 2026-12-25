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
 const makeMenu=(label)=>btn(label,()=>{},'win7-calc-menuitem');
 const modeBtn=makeMenu('Mode'),editBtn=makeMenu('Edit'),optionsBtn=makeMenu('Options'),helpBtn=makeMenu('Help');
 const pop=(cls)=>el('div',cls);
 const modePopup=pop('win7-calc-popup'),editPopup=pop('win7-calc-popup'),optionsPopup=pop('win7-calc-popup'),helpPopup=pop('win7-calc-popup');
 const menuItems=[['Standard',()=>setMode('Standard')],['Scientific',()=>setMode('Scientific')],['Programmer',()=>setMode('Programmer')]];
 const wrap=(button,popup,items)=>{const holder=el('div','win7-calc-menu-wrap');holder.append(button,popup);items.forEach(([label,fn])=>popup.append(btn(label,()=>{popup.classList.remove('open');fn()},'win7-calc-popup-item')));button.addEventListener('click',()=>{[modePopup,editPopup,optionsPopup,helpPopup].forEach(p=>{if(p!==popup)p.classList.remove('open')});popup.classList.toggle('open')});menu.append(holder)};
 const expression=el('div','win7-calc-expression',''),display=el('div','win7-calc-display','0'),memory=el('div','win7-calc-memory'),keys=el('div','win7-calc-keys');
 const extras=el('div','win7-calc-extras'),status=el('div','win7-calc-status','Ready');
 let current='0',stored=null,operator=null,waiting=false,memoryValue=0,lastExpression='',mode='Standard',angle='DEG',base=10,bits=64,progStored=null,progOperator=null,progWaiting=false;
 const pretty=n=>{if(typeof n==='bigint')return formatBig(n);if(!Number.isFinite(n))return 'Error';if(Math.abs(n)>=1e15)return n.toExponential(8);return String(Number(n.toPrecision(12)))};
 const render=()=>{display.textContent=current;expression.textContent=lastExpression};
 const formatBig=n=>{let value=n;if(base!==10){const mask=(1n<<BigInt(bits))-1n;value=BigInt.asUintN(bits,value)&mask;return value.toString(base).toUpperCase()}return BigInt.asIntN(bits,value).toString(10)};
 const parseBig=()=>{try{const value=(current||'0').replace(/\s/g,'');return base===16?BigInt('0x'+value):base===8?BigInt('0o'+value):base===2?BigInt('0b'+value):BigInt(value)}catch{return 0n}};
 const digit=v=>{if(current==='Error'||waiting){current=v;waiting=false}else current=current==='0'?v:current+v;render()};
 const decimal=()=>{if(mode==='Programmer')return;if(waiting){current='0.';waiting=false}else if(!current.includes('.'))current+='.';render()};
 const calculate=(a,b,op)=>op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:op==='÷'?(b===0?NaN:a/b):op==='^'?Math.pow(a,b):b;
 const choose=op=>{const n=Number(current);if(stored!==null&&operator&&!waiting){current=pretty(calculate(stored,n,operator));stored=Number(current)}else stored=n;operator=op;waiting=true;lastExpression=pretty(stored)+' '+op;render()};
 const equals=()=>{if(stored===null||!operator)return;const left=stored,right=Number(current),op=operator;lastExpression=pretty(left)+' '+op+' '+pretty(right)+' =';current=pretty(calculate(left,right,op));stored=null;operator=null;waiting=true;render()};
 const clear=all=>{current='0';waiting=false;if(all){stored=null;operator=null;lastExpression=''}render()};
 const unary=name=>{
  const x=Number(current),rad=angle==='DEG'?Math.PI/180:1;
  const funcs={'√':()=>Math.sqrt(x),'x²':()=>x*x,'x³':()=>x*x*x,'1/x':()=>1/x,'sin':()=>Math.sin(x*rad),'cos':()=>Math.cos(x*rad),'tan':()=>Math.tan(x*rad),'asin':()=>Math.asin(x)/rad,'acos':()=>Math.acos(x)/rad,'atan':()=>Math.atan(x)/rad,'sinh':()=>Math.sinh(x),'cosh':()=>Math.cosh(x),'tanh':()=>Math.tanh(x),'log':()=>Math.log10(x),'ln':()=>Math.log(x),'10ˣ':()=>10**x,'eˣ':()=>Math.exp(x),'n!':()=>{if(x<0||x>170||!Number.isInteger(x))return NaN;let n=1;for(let i=2;i<=x;i++)n*=i;return n},'±':()=>-x,'%':()=>x/100};
  if(name==='π')current=String(Math.PI);else if(name==='e')current=String(Math.E);else if(funcs[name]){lastExpression=name+'('+current+')';current=pretty(funcs[name]())}
  waiting=true;render();
 };
 const programmerAction=name=>{
  if(/^[0-9A-F]$/.test(name)){const n=parseInt(name,16);if(n<base){if(progWaiting||current==='0'){current=name;progWaiting=false}else current+=name}render();return}
  if(name==='back'){if(!progWaiting)current=current.length>1?current.slice(0,-1):'0';render();return}
  if(name==='CE'){current='0';progWaiting=false;render();return}
  if(name==='C'){current='0';progStored=null;progOperator=null;progWaiting=false;lastExpression='';render();return}
  if(name==='NOT'){current=formatBig(~parseBig());progWaiting=true;lastExpression='NOT';render();return}
  if(name==='RoL'||name==='RoR'){const mask=(1n<<BigInt(bits))-1n,x=BigInt.asUintN(bits,parseBig()),shift=1n;const v=name==='RoL'?((x<<shift)|(x>>(BigInt(bits)-shift)))&mask:((x>>shift)|(x<<(BigInt(bits)-shift)))&mask;current=formatBig(v);progWaiting=true;render();return}
  if(name==='('||name===')'){status.textContent='Parentheses are not used in programmer mode.';return}
  if(['AND','OR','XOR','Mod','Lsh','Rsh','+','−','×','÷'].includes(name)){progStored=parseBig();progOperator=name;progWaiting=true;lastExpression=current+' '+name;render();return}
  if(name==='='){if(progStored===null||!progOperator)return;const x=progStored,y=parseBig();let v=0n;switch(progOperator){case'AND':v=x&y;break;case'OR':v=x|y;break;case'XOR':v=x^y;break;case'Mod':v=y===0n?0n:x%y;break;case'Lsh':v=x<<BigInt(Number(y%BigInt(bits)));break;case'Rsh':v=x>>BigInt(Number(y%BigInt(bits)));break;case'+':v=x+y;break;case'−':v=x-y;break;case'×':v=x*y;break;case'÷':v=y===0n?0n:x/y;break}lastExpression=formatBig(x)+' '+progOperator+' '+formatBig(y)+' =';current=formatBig(v);progStored=null;progOperator=null;progWaiting=true;render();return}
 };
 const action=name=>{
  if(mode==='Programmer'){programmerAction(name);return}
  if(name==='back'){if(!waiting)current=current.length>1?current.slice(0,-1):'0';render()}
  else if(name==='ce')clear(false);else if(name==='clear')clear(true);
  else if(name==='sign')unary('±');else if(name==='sqrt')unary('√');else if(name==='percent')unary('%');else if(name==='reciprocal')unary('1/x');
  else if(name==='equals'||name==='=')equals();else if(['+','−','×','÷','^'].includes(name))choose(name);else if(name==='decimal')decimal();else if(name==='pi')unary('π');else if(name==='econst')unary('e');else if(/^\d$/.test(name))digit(name);else unary(name);
 };
 const memoryAction=name=>{const n=Number(current);if(name==='MC')memoryValue=0;if(name==='MR'){current=pretty(memoryValue);waiting=true}if(name==='MS')memoryValue=n;if(name==='M+')memoryValue+=n;if(name==='M-')memoryValue-=n;render();status.textContent='Memory '+name};
 ['MC','MR','MS','M+','M-'].forEach(name=>memory.append(btn(name,()=>memoryAction(name),'win7-calc-memory-key')));
 const makeKey=(key,label,extra='')=>btn(label,()=>action(key),'win7-calc-key'+(extra?' '+extra:''));
 const drawKeys=()=>{
  keys.replaceChildren();extras.replaceChildren();keys.style.gridTemplateColumns='repeat(5,minmax(0,1fr))';keys.style.gridTemplateRows='repeat(5,minmax(0,1fr))';
  if(mode==='Programmer'){
   win?.classList.add('calculator-programmer');win?.classList.remove('calculator-scientific');
   const bases=el('div','win7-calc-base');[['HEX',16],['DEC',10],['OCT',8],['BIN',2]].forEach(([label,value])=>{const b=btn(label,()=>{const oldValue=parseBig();base=value;current=formatBig(oldValue);bases.querySelectorAll('button').forEach(x=>x.classList.toggle('selected',x===b));render()},'win7-calc-mode-option');if(base===value)b.classList.add('selected');bases.append(b)});
   const widths=el('div','win7-calc-width');[['Qword',64],['Dword',32],['Word',16],['Byte',8]].forEach(([label,value])=>{const b=btn(label,()=>{const oldValue=parseBig();bits=value;widths.querySelectorAll('button').forEach(x=>x.classList.toggle('selected',x===b));current=formatBig(oldValue);render()},'win7-calc-mode-option');if(bits===value)b.classList.add('selected');widths.append(b)});
   extras.append(bases,widths);
   const rows=[[['RoL','RoL'],['RoR','RoR'],['NOT','Not'],['AND','And'],['OR','Or']], [['7','7'],['8','8'],['9','9'],['Mod','Mod'],['XOR','Xor']], [['4','4'],['5','5'],['6','6'],['Lsh','Lsh'],['Rsh','Rsh']], [['1','1'],['2','2'],['3','3'],['−','−'],['×','×']], [['A','A'],['B','B'],['C','C'],['D','D'],['÷','÷']], [['E','E'],['F','F'],['0','0'],['+','+'],['=','=']]];
   keys.style.gridTemplateRows='repeat(6,minmax(0,1fr))';
   rows.forEach((row,ri)=>row.forEach(([key,label],ci)=>{const k=makeKey(key,label,['AND','OR','XOR','Mod','Lsh','Rsh','+','−','×','÷'].includes(key)?'win7-calc-operator':'');k.style.gridRow=String(ri+1);k.style.gridColumn=String(ci+1);keys.append(k)}));
   return;
  }
  win?.classList.remove('calculator-programmer');
  if(mode==='Scientific'){
   win?.classList.add('calculator-scientific');
   const rows=[[['sin','sin'],['cos','cos'],['tan','tan'],['log','log'],['ln','ln']],[['asin','sin⁻¹'],['acos','cos⁻¹'],['atan','tan⁻¹'],['sinh','sinh'],['cosh','cosh']],[['x²','x²'],['x³','x³'],['^','xʸ'],['sqrt','√'],['reciprocal','1/x']],[['pi','π'],['econst','e'],['10ˣ','10ˣ'],['eˣ','eˣ'],['n!','n!']],[['7','7'],['8','8'],['9','9'],['÷','÷'],['percent','%']],[['4','4'],['5','5'],['6','6'],['×','×'],['sign','±']],[['1','1'],['2','2'],['3','3'],['−','−'],['back','←']],[['0','0'],['decimal','.'],['clear','C'],['+','+'],['equals','=']]];
   keys.style.gridTemplateRows='repeat(8,minmax(0,1fr))';rows.forEach((row,ri)=>row.forEach(([key,label],ci)=>{const k=makeKey(key,label,['+','−','×','÷','^'].includes(key)?'win7-calc-operator':'');k.style.gridRow=String(ri+1);k.style.gridColumn=String(ci+1);keys.append(k)}));
  }else{
   win?.classList.remove('calculator-scientific');
   const rows=[[['back','←'],['ce','CE'],['clear','C'],['sign','±'],['sqrt','√']],[['7','7'],['8','8'],['9','9'],['÷','/'],['percent','%']],[['4','4'],['5','5'],['6','6'],['×','*'],['reciprocal','1/x']],[['1','1'],['2','2'],['3','3'],['−','−']]];
   keys.style.gridTemplateRows='repeat(5,minmax(0,1fr))';rows.forEach((row,ri)=>row.forEach(([key,label],ci)=>{const k=makeKey(key,label,['+','−','×','÷'].includes(key)?'win7-calc-operator':'');k.style.gridRow=String(ri+1);k.style.gridColumn=String(ci+1);keys.append(k)}));
   const zero=makeKey('0','0');zero.style.gridRow='5';zero.style.gridColumn='1 / span 2';keys.append(zero);
   const dot=makeKey('decimal','.');dot.style.gridRow='5';dot.style.gridColumn='3';keys.append(dot);
   const plus=makeKey('+','+','win7-calc-operator');plus.style.gridRow='5';plus.style.gridColumn='4';keys.append(plus);
   const eq=makeKey('equals','= ','win7-calc-equals');eq.style.gridColumn='5';eq.style.gridRow='4 / span 2';keys.append(eq);
  }
 };
 const setMode=value=>{mode=value;[modePopup,editPopup,optionsPopup,helpPopup].forEach(p=>p.classList.remove('open'));drawKeys();status.textContent=value+' mode';render()};
 wrap(modeBtn,modePopup,menuItems);
 wrap(editBtn,editPopup,[['Copy',()=>{navigator.clipboard?.writeText(current).then(()=>status.textContent='Copied result').catch(()=>status.textContent='Clipboard unavailable')}],['Paste',async()=>{try{const v=await navigator.clipboard.readText();if(/^[0-9A-Fa-f.+-]+$/.test(v)){current=v;waiting=false;render()}}catch{status.textContent='Clipboard permission denied'}}],['Clear',()=>clear(true)]]);
 wrap(optionsBtn,optionsPopup,[['Degrees (DEG)',()=>{angle='DEG';status.textContent='Angle unit: degrees'}],['Radians (RAD)',()=>{angle='RAD';status.textContent='Angle unit: radians'}]]);
 wrap(helpBtn,helpPopup,[['Keyboard shortcuts',()=>status.textContent='Digits, + − * /, Enter, Backspace, Escape (clear)'],['About Calculator',()=>status.textContent='Cat Linux Calculator · Standard, Scientific and Programmer modes']]);
 r.append(menu,expression,display,memory,extras,keys,status);
 drawKeys();render();
 const onKey=e=>{
  if(!r.isConnected||e.ctrlKey||e.metaKey||e.altKey)return;
  if(/^\d$/.test(e.key)||mode==='Programmer'&&/^[a-f]$/i.test(e.key)){e.preventDefault();action(e.key.toUpperCase())}
  else if(e.key==='.'||e.key===','){e.preventDefault();action('decimal')}
  else if(e.key==='Enter'||e.key==='='){e.preventDefault();action(mode==='Programmer'?'=':'equals')}
  else if(e.key==='Backspace'){e.preventDefault();action('back')}
  else if(e.key==='Escape'){e.preventDefault();action('clear')}
  else if(e.key==='+')action('+');else if(e.key==='-')action('−');else if(e.key==='*')action('×');else if(e.key==='/'){e.preventDefault();action('÷')}
 };
 document.addEventListener('keydown',onKey);
 const observer=new MutationObserver(()=>{if(!r.isConnected){document.removeEventListener('keydown',onKey);observer.disconnect()}});
 observer.observe(document.body,{childList:true,subtree:true});
},
calendar(r){
 r.classList.add('calendar-app');
 let selected=new Date(),month=new Date(selected.getFullYear(),selected.getMonth(),1);
 const selectedLabel=el('div','calendar-selected-date'),toolbar=bar(),h=el('h3','calendar-heading'),g=el('div','calendar-grid');
 const fmt=d=>d.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'});
 const same=(a,b)=>a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
 const previous=btn('‹ Previous',()=>{month=new Date(month.getFullYear(),month.getMonth()-1,1);draw()},'calendar-nav');
 const today=btn('Today',()=>{selected=new Date();month=new Date(selected.getFullYear(),selected.getMonth(),1);draw()},'calendar-today');
 const next=btn('Next ›',()=>{month=new Date(month.getFullYear(),month.getMonth()+1,1);draw()},'calendar-nav');
 toolbar.classList.add('calendar-toolbar');toolbar.append(previous,today,next);
 const draw=()=>{
  h.textContent=month.toLocaleDateString(undefined,{month:'long',year:'numeric'});
  selectedLabel.textContent=fmt(selected);
  g.replaceChildren();
  ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach((day,i)=>{const name=el('b','calendar-dayname',day);name.setAttribute('aria-label',['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][i]);g.append(name)});
  const first=month.getDay(),count=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
  for(let i=0;i<first;i++)g.append(el('span','calendar-empty'));
  for(let day=1;day<=count;day++){
   const date=new Date(month.getFullYear(),month.getMonth(),day);
   const b=btn(String(day),()=>{selected=date;draw()},'calendar-date');
   b.setAttribute('aria-label',fmt(date));b.setAttribute('aria-pressed',String(same(date,selected)));
   if(same(date,new Date()))b.classList.add('today');
   if(same(date,selected))b.classList.add('selected');
   g.append(b);
  }
 };
 r.append(selectedLabel,toolbar,h,g);draw();
},
notes(r){const a=el('textarea','extra-editor');a.placeholder='Write a note…';a.value=localStorage.getItem('catlinux-notes')||'';const s=status(r,'Notes are stored in this browser.');r.append(bar(btn('Save',()=>{localStorage.setItem('catlinux-notes',a.value);s.textContent='Saved locally.'}),btn('Download',()=>save('cat-linux-notes.txt',a.value)),btn('Clear',()=>{a.value='';localStorage.removeItem('catlinux-notes');s.textContent='Cleared.'})),a)},
music(r){const p=panel(r,'Local Music Player','Select an audio file from your device. It is not uploaded.');const f=field('file');f.accept='audio/*';const a=el('audio','extra-audio');a.controls=true;const t=el('p','extra-muted','No track selected');f.onchange=()=>{if(f.files[0]){a.src=URL.createObjectURL(f.files[0]);t.textContent=f.files[0].name}};p.append(f,t,a)},
'image-viewer'(r){const f=field('file');f.accept='image/*';const img=el('img','image-preview');img.alt='Image preview';const s=status(r,'Choose an image to view it locally.');f.onchange=()=>{if(f.files[0]){img.src=URL.createObjectURL(f.files[0]);s.textContent=f.files[0].name}};r.append(bar(el('label','extra-label','Open image'),f),img)},
archives(r){const p=panel(r,'Archive Manager','Select an archive to inspect its name and size. Extraction is not included in this browser build.');const f=field('file');f.accept='.zip,.tar,.gz,.7z,.rar';const t=el('p','extra-muted','No archive selected.');f.onchange=()=>{if(f.files[0])t.textContent=f.files[0].name+' — '+f.files[0].size.toLocaleString()+' bytes'};p.append(f,t)},
'task-manager'(r){
 const tabs=el('div','tm-tabs'),toolbar=el('div','tm-toolbar'),body=el('div','tm-body'),footer=el('div','tm-footer','Ready');
 const appsTab=btn('Applications',()=>showTab('Applications'),'tm-tab active'),perfTab=btn('Performance',()=>showTab('Performance'),'tm-tab');
 const list=el('div','tm-process-list'),perf=el('div','tm-performance');
 let selected=null,tab='Applications',switchBtn,endBtn;
 const refresh=btn('Refresh',()=>draw(),'tm-action');
 const getWindows=()=>[...document.querySelectorAll('#windows .window')].filter(w=>w!==r.closest('.window'));
 const label=w=>w.querySelector('.wtitle')?.textContent?.trim()||w.dataset.app||'Application';
 function draw(){
  list.replaceChildren();const windows=getWindows();
  windows.forEach((w,i)=>{const row=btn('',()=>{selected=w;draw()},'tm-process-row'+(selected===w?' selected':''));const name=el('span','tm-process-name',label(w));const state=el('span','tm-process-state',w.style.display==='none'?'Minimized':'Running');row.append(name,state);row.dataset.index=String(i);list.append(row)});
  if(!windows.length)list.append(el('div','tm-empty','No open applications.'));
  if(switchBtn)switchBtn.disabled=!selected||!selected.isConnected;
  if(endBtn)endBtn.disabled=!selected||!selected.isConnected;
  footer.textContent=windows.length+' application window'+(windows.length===1?'':'s')+' · Browser simulation';
 }
 const showTab=value=>{tab=value;appsTab.classList.toggle('active',tab==='Applications');perfTab.classList.toggle('active',tab==='Performance');body.replaceChildren();if(tab==='Applications'){body.append(list);draw()}else{const p=el('div','tm-perf-grid');[['Processor',navigator.hardwareConcurrency?navigator.hardwareConcurrency+' logical cores':'Not reported'],['Memory',navigator.deviceMemory?navigator.deviceMemory+' GB device memory reported':'Not exposed by browser'],['Platform',navigator.platform||'Browser'],['Network',navigator.onLine?'Online':'Offline'],['Screen',screen.width+' × '+screen.height]].forEach(([k,v])=>{const card=el('section','tm-perf-card');card.append(el('span','',k),el('strong','',v));p.append(card)});p.append(el('p','tm-note','Browser security does not expose live per-process CPU or RAM usage.'));perf.replaceChildren(p);body.append(perf)}};
 const switchSelected=()=>{if(!selected?.isConnected)return;selected.style.display='flex';selected.style.zIndex=String(Date.now());selected.querySelector('.titlebar')?.dispatchEvent(new MouseEvent('mousedown',{bubbles:true}));footer.textContent='Switched to '+label(selected)};
 const endSelected=()=>{if(!selected?.isConnected)return;const name=label(selected);selected.querySelector('[data-act="close"]')?.click();if(selected?.isConnected)selected.remove();selected=null;draw();footer.textContent='Closed '+name};
 switchBtn=btn('Switch To',switchSelected,'tm-action');
 endBtn=btn('End Task',endSelected,'tm-action tm-danger');
 toolbar.append(refresh,switchBtn,endBtn);tabs.append(appsTab,perfTab);r.append(tabs,toolbar,body,footer);showTab('Applications');
 const observer=new MutationObserver(()=>{if(tab==='Applications')draw()});observer.observe(document.querySelector('#windows')||document.body,{childList:true});
 const cleanup=new MutationObserver(()=>{if(!r.isConnected){observer.disconnect();cleanup.disconnect()}});cleanup.observe(document.body,{childList:true,subtree:true});
},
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