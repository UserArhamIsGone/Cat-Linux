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
paint(r){
 r.classList.add('paint-app');
 const menu=el('div','paint-menubar'),layout=el('div','paint-layout'),tools=el('aside','paint-tools-panel'),main=el('main','paint-main'),options=el('div','paint-options'),actions=el('div','paint-actions'),stage=el('div','paint-stage'),canvas=el('canvas','paint-canvas');
 canvas.width=1200;canvas.height=780;const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#fff';ctx.fillRect(0,0,1200,780);
 let tool='Pencil',fg='#244f75',bg='#ffffff',size=3,down=false,start=null,last=null,base=null,undoStack=[],redoStack=[],filled=false;
 const status=el('div','paint-status','1200 × 780 px · Pencil · Ready'),toolGrid=el('div','paint-tool-grid'),buttons=new Map();
 const toolNames=['Select','Pencil','Brush','Airbrush','Line','Curve','Rectangle','Ellipse','Polygon','Fill','Eyedropper','Eraser','Text'];
 const choose=n=>{tool=n;buttons.forEach((b,k)=>b.classList.toggle('active',k===n));status.textContent=n+' tool · 1200 × 780 px'};
 const toolSvgs={"Select":"<path d=\"M8 3 23 25 26 17 34 14Z\" fill=\"#fff\" stroke=\"#243b4a\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"m23 25 5 7 4-3-5-7\" fill=\"#e2b85d\" stroke=\"#243b4a\" stroke-width=\"1.6\"/>","Pencil":"<path d=\"m8 27 3 5 20-20-5-5Z\" fill=\"#e4b95c\" stroke=\"#5b4930\" stroke-width=\"1.5\"/><path d=\"m26 7 5 5 3-3-5-5Z\" fill=\"#d7e0e4\" stroke=\"#526674\" stroke-width=\"1.4\"/><path d=\"m8 27-2 7 7-2Z\" fill=\"#d6b18a\" stroke=\"#5b4930\" stroke-width=\"1.4\"/>","Brush":"<path d=\"m7 28 4 4 13-13-4-4Z\" fill=\"#c58d4d\" stroke=\"#60452e\" stroke-width=\"1.5\"/><path d=\"m19 16 5 5 9-10-5-5Z\" fill=\"#6b9aab\" stroke=\"#385b6a\" stroke-width=\"1.5\"/><path d=\"m28 6 4 4 3-4-3-3Z\" fill=\"#e8d8b8\" stroke=\"#7a674a\"/>","Airbrush":"<path d=\"M7 10h18l7 6-7 6H7Z\" fill=\"#b6cbd4\" stroke=\"#385769\" stroke-width=\"1.6\"/><path d=\"M25 13h7v6h-7\" fill=\"#6c91a3\" stroke=\"#385769\" stroke-width=\"1.4\"/><g fill=\"#477d9a\"><circle cx=\"34\" cy=\"8\" r=\"1.4\"/><circle cx=\"37\" cy=\"14\" r=\"1.2\"/><circle cx=\"34\" cy=\"22\" r=\"1.5\"/><circle cx=\"38\" cy=\"28\" r=\"1.1\"/></g>","Line":"<path d=\"M7 30 33 6\" stroke=\"#395d70\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"7\" cy=\"30\" r=\"3\" fill=\"#e9f0f2\" stroke=\"#395d70\" stroke-width=\"1.5\"/><circle cx=\"33\" cy=\"6\" r=\"3\" fill=\"#e9f0f2\" stroke=\"#395d70\" stroke-width=\"1.5\"/>","Curve":"<path d=\"M6 29 C8 5 31 5 34 29\" fill=\"none\" stroke=\"#477e9b\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"6\" cy=\"29\" r=\"2.5\" fill=\"#f6f8f8\" stroke=\"#36596c\"/><circle cx=\"34\" cy=\"29\" r=\"2.5\" fill=\"#f6f8f8\" stroke=\"#36596c\"/><circle cx=\"20\" cy=\"9\" r=\"2.5\" fill=\"#e6bd62\" stroke=\"#775d2c\"/>","Rectangle":"<rect x=\"6\" y=\"8\" width=\"29\" height=\"23\" rx=\"1\" fill=\"#d8e8ef\" stroke=\"#315d73\" stroke-width=\"2\"/><path d=\"M10 12h21\" stroke=\"#fff\" stroke-width=\"2\"/>","Ellipse":"<ellipse cx=\"20\" cy=\"20\" rx=\"14\" ry=\"11\" fill=\"#d8e8ef\" stroke=\"#315d73\" stroke-width=\"2\"/><path d=\"M11 15c4-6 14-7 19-2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\"/>","Polygon":"<path d=\"m20 4 15 12-6 18H11L5 16Z\" fill=\"#d7e8ee\" stroke=\"#315d73\" stroke-width=\"2\" stroke-linejoin=\"round\"/><circle cx=\"20\" cy=\"4\" r=\"2\" fill=\"#e6bd62\" stroke=\"#765d31\"/><circle cx=\"35\" cy=\"16\" r=\"2\" fill=\"#e6bd62\" stroke=\"#765d31\"/>","Fill":"<path d=\"M10 17 21 5l12 12-12 12Z\" fill=\"#d8e4e8\" stroke=\"#385b6d\" stroke-width=\"1.8\"/><path d=\"M7 30c0-3 4-6 7-6s7 3 7 6-3 5-7 5-7-2-7-5Z\" fill=\"#6e9cb1\" stroke=\"#385b6d\" stroke-width=\"1.4\"/><path d=\"m23 24 9 9\" stroke=\"#c08d3f\" stroke-width=\"2\"/>","Eyedropper":"<path d=\"m10 28 18-18 6 6-18 18H9Z\" fill=\"#d9e4e8\" stroke=\"#395a6b\" stroke-width=\"1.7\"/><path d=\"m25 13 6 6M8 30l-1 5 5-1\" stroke=\"#395a6b\" stroke-width=\"1.5\"/><path d=\"M9 26 5 22l5-5 5 5Z\" fill=\"#7eaf91\" stroke=\"#395a6b\" stroke-width=\"1.2\"/>","Eraser":"<path d=\"m7 23 15-16 13 12-15 16Z\" fill=\"#e2a4a0\" stroke=\"#704f55\" stroke-width=\"1.7\"/><path d=\"m14 16 13 12\" stroke=\"#fff0ed\" stroke-width=\"2\"/><path d=\"m7 23 13 12h-7L5 28Z\" fill=\"#d3dce0\" stroke=\"#704f55\" stroke-width=\"1.4\"/>","Text":"<path d=\"M7 8h27v6H23v21h-6V14H7Z\" fill=\"#4b7186\" stroke=\"#294a5d\" stroke-width=\"1.4\"/><path d=\"M10 9h21\" stroke=\"#dcebf0\" stroke-width=\"1.5\"/>"};
 toolNames.forEach(n=>{const b=btn('',()=>choose(n),'paint-tool-button'),icon=document.createElement('span');icon.className='paint-tool-icon-wrap';icon.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true">'+toolSvgs[n]+'</svg>';b.append(icon,el('span','paint-tool-name',n));b.title=n+' tool';b.setAttribute('aria-label',n+' tool');buttons.set(n,b);toolGrid.append(b)});
 const fgInput=field('color',fg),bgInput=field('color',bg);
 const fgValue=el('span','paint-color-value',fg.toUpperCase()),bgValue=el('span','paint-color-value',bg.toUpperCase());
 fgInput.addEventListener('input',()=>{fg=fgInput.value;fgValue.textContent=fg.toUpperCase()});
 bgInput.addEventListener('input',()=>{bg=bgInput.value;bgValue.textContent=bg.toUpperCase()});
 const palette=el('div','paint-palette');
 const paletteColors=[['Black','#000000'],['White','#ffffff'],['Gray','#808080'],['Silver','#c0c0c0'],['Maroon','#800000'],['Red','#ff0000'],['Olive','#808000'],['Yellow','#ffff00'],['Green','#008000'],['Lime','#00ff00'],['Teal','#008080'],['Cyan','#00ffff'],['Navy','#000080'],['Blue','#0000ff'],['Purple','#800080'],['Magenta','#ff00ff'],['Brown','#663300'],['Orange','#ff9900'],['Lime green','#99cc00'],['Sky blue','#3399ff'],['Rose','#cc6699'],['Turquoise','#66cccc'],['Violet','#9966cc'],['Cream','#f2d5a3']];
 paletteColors.forEach(([name,color])=>{const b=btn('',()=>{fg=color;fgInput.value=color;fgValue.textContent=color.toUpperCase();choose(tool)},'paint-color-chip'),swatch=el('span','paint-color-chip-swatch'),label=el('span','paint-color-chip-name',name);swatch.style.backgroundColor=color;b.append(swatch,label);b.title=name+' · '+color.toUpperCase();b.setAttribute('aria-label','Set foreground color to '+name+' '+color);palette.append(b)});
 const sizeInput=field('range','3');sizeInput.min='1';sizeInput.max='80';sizeInput.addEventListener('input',()=>{size=+sizeInput.value;sizeText.textContent=size+' px'});const sizeText=el('span','paint-size-value','3 px');
 const fill=field('checkbox');fill.addEventListener('change',()=>filled=fill.checked);
 const record=()=>{undoStack.push(ctx.getImageData(0,0,1200,780));if(undoStack.length>25)undoStack.shift();redoStack=[];refresh()},refresh=()=>{undo.disabled=!undoStack.length;redo.disabled=!redoStack.length};
 const undo=btn('Undo',()=>{if(!undoStack.length)return;redoStack.push(ctx.getImageData(0,0,1200,780));ctx.putImageData(undoStack.pop(),0,0);refresh()}),redo=btn('Redo',()=>{if(!redoStack.length)return;undoStack.push(ctx.getImageData(0,0,1200,780));ctx.putImageData(redoStack.pop(),0,0);refresh()});
 const save=btn('Save PNG',()=>{const a=document.createElement('a');a.download='cat-linux-paint.png';a.href=canvas.toDataURL();a.click()});
 const clear=btn('Clear',()=>{if(confirm('Clear the canvas?')){record();ctx.fillStyle=bg;ctx.fillRect(0,0,1200,780)}});
 const open=field('file');open.accept='image/*';open.addEventListener('change',async()=>{const f=open.files?.[0];if(!f)return;try{const im=await createImageBitmap(f);record();ctx.fillStyle=bg;ctx.fillRect(0,0,1200,780);const k=Math.min(1200/im.width,780/im.height),w=im.width*k,h=im.height*k;ctx.drawImage(im,(1200-w)/2,(780-h)/2,w,h);im.close?.();status.textContent='Opened '+f.name}catch(e){status.textContent='Could not open image'}open.value=''});
 const openLabel=el('label','paint-open-button','Open image');openLabel.append(open);
 const grid=btn('Grid',()=>stage.classList.toggle('show-grid'));
 actions.append(undo,redo,clear,openLabel,save,grid);
 const menus=[['File',[['Open',()=>open.click()],['Save PNG',()=>save.click()],['Clear',()=>clear.click()]]],['Edit',[['Undo',()=>undo.click()],['Redo',()=>redo.click()]]],['View',[['Toggle grid',()=>grid.click()]]],['Help',[['About Paint',()=>status.textContent='Cat Linux Paint · Full drawing workspace']]]];
 menus.forEach(([name,items])=>{const wrap=el('div','paint-menu-wrap'),trigger=btn(name,()=>wrap.classList.toggle('open'),'paint-menu-trigger'),pop=el('div','paint-menu-popup');items.forEach(([label,fn])=>pop.append(btn(label,()=>{wrap.classList.remove('open');fn()},'paint-menu-item')));wrap.append(trigger,pop);menu.append(wrap)});
 const point=e=>{const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*1200/r.width,y:(e.clientY-r.top)*780/r.height}};
 const shape=(a,b)=>{ctx.beginPath();ctx.strokeStyle=fg;ctx.fillStyle=fg;ctx.lineWidth=size;if(tool==='Line'){ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y)}else if(tool==='Rectangle')ctx.rect(a.x,a.y,b.x-a.x,b.y-a.y);else if(tool==='Ellipse')ctx.ellipse((a.x+b.x)/2,(a.y+b.y)/2,Math.abs(b.x-a.x)/2,Math.abs(b.y-a.y)/2,0,0,Math.PI*2);if(filled&&tool!=='Line')ctx.fill();else ctx.stroke()};
 const drawline=(a,b,erase=false)=>{ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=erase?bg:fg;ctx.lineWidth=erase?size*4:size;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke()};
 canvas.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;e.preventDefault();canvas.setPointerCapture(e.pointerId);record();down=true;start=point(e);last=start;base=ctx.getImageData(0,0,1200,780);if(tool==='Text'){const v=prompt('Text to add:');if(v){ctx.fillStyle=fg;ctx.font=(size*6)+'px sans-serif';ctx.fillText(v,start.x,start.y)}down=false}});
 canvas.addEventListener('pointermove',e=>{const p=point(e);if(!down){status.textContent='1200 × 780 px · '+Math.round(p.x)+', '+Math.round(p.y);return}if(['Pencil','Brush','Airbrush','Eraser'].includes(tool)){drawline(last,p,tool==='Eraser');if(tool==='Airbrush'){ctx.globalAlpha=.15;ctx.fillStyle=fg;ctx.beginPath();ctx.arc(p.x,p.y,size*3,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1}last=p}else if(['Line','Rectangle','Ellipse'].includes(tool)){ctx.putImageData(base,0,0);shape(start,p)}});
 const finish=e=>{if(!down)return;const p=point(e);if(['Line','Rectangle','Ellipse'].includes(tool)){ctx.putImageData(base,0,0);shape(start,p)}down=false;start=last=base=null;status.textContent='1200 × 780 px · '+tool+' · Ready'};
 canvas.addEventListener('pointerup',finish);canvas.addEventListener('pointercancel',finish);canvas.addEventListener('lostpointercapture',()=>{down=false;start=last=base=null});
 const fgWrap=el('label','paint-swatch-label','Foreground'),bgWrap=el('label','paint-swatch-label','Background');fgWrap.append(fgInput,fgValue);bgWrap.append(bgInput,bgValue);
 tools.append(el('h4','paint-panel-title','Tools'),toolGrid,el('h4','paint-panel-title','Colors'),fgWrap,bgWrap,palette);
 const sizeWrap=el('label','paint-option-label','Brush size');sizeWrap.append(sizeInput,sizeText);const fillWrap=el('label','paint-option-label','Filled shapes');fillWrap.append(fill);options.append(sizeWrap,fillWrap);
 stage.append(canvas);main.append(options,actions,stage);layout.append(tools,main);r.append(menu,layout,status);choose('Pencil');refresh();
},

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
 r.classList.add('calendar-app');let selected=new Date(),month=new Date(selected.getFullYear(),selected.getMonth(),1),events={};const key='catlinux-calendar-events-v1';try{events=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
 const label=el('div','calendar-selected-date'),toolbar=bar(),heading=el('h3','calendar-heading'),grid=el('div','calendar-grid'),eventList=el('div','extra-list'),input=field('text');input.placeholder='Add an event for this date';input.maxLength=100;
 const fmt=d=>d.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'}),keyOf=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),same=(a,b)=>keyOf(a)===keyOf(b);
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(events))}catch{status(r,'Calendar storage is full; event was not saved.')}};
 const drawEvents=()=>{label.textContent=fmt(selected);eventList.replaceChildren();const list=events[keyOf(selected)]||[];if(!list.length)eventList.append(el('p','extra-muted','No events for this date.'));list.forEach((v,i)=>{const row=el('div','extra-row');row.append(el('span','',v),btn('Remove',()=>{list.splice(i,1);if(!list.length)delete events[keyOf(selected)];save();drawEvents()}));eventList.append(row)})};
 const add=()=>{const v=input.value.trim();if(!v)return;(events[keyOf(selected)]||(events[keyOf(selected)]=[])).push(v);save();input.value='';drawEvents()};
 const draw=()=>{heading.textContent=month.toLocaleDateString(undefined,{month:'long',year:'numeric'});grid.replaceChildren();['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach(x=>grid.append(el('b','calendar-dayname',x)));const first=month.getDay(),count=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();for(let i=0;i<first;i++)grid.append(el('span','calendar-empty'));for(let d=1;d<=count;d++){const date=new Date(month.getFullYear(),month.getMonth(),d),b=btn(String(d),()=>{selected=date;draw();drawEvents()},'calendar-date');if(same(date,new Date()))b.classList.add('today');if(same(date,selected))b.classList.add('selected');if(events[keyOf(date)]?.length)b.classList.add('has-events');b.setAttribute('aria-pressed',String(same(date,selected)));grid.append(b)}drawEvents()};
 toolbar.classList.add('calendar-toolbar');toolbar.append(btn('‹ Previous',()=>{month=new Date(month.getFullYear(),month.getMonth()-1,1);draw()},'calendar-nav'),btn('Today',()=>{selected=new Date();month=new Date(selected.getFullYear(),selected.getMonth(),1);draw()},'calendar-today'),btn('Next ›',()=>{month=new Date(month.getFullYear(),month.getMonth()+1,1);draw()},'calendar-nav'));
 const addbar=bar(input,btn('Add event',add));input.addEventListener('keydown',e=>{if(e.key==='Enter')add()});r.append(label,toolbar,heading,grid,el('h3','','Events'),addbar,eventList);draw();
},
notes(r){const a=el('textarea','extra-editor');a.placeholder='Write a note…';a.value=localStorage.getItem('catlinux-notes')||'';const s=status(r,'Notes are stored in this browser.');r.append(bar(btn('Save',()=>{localStorage.setItem('catlinux-notes',a.value);s.textContent='Saved locally.'}),btn('Download',()=>save('cat-linux-notes.txt',a.value)),btn('Clear',()=>{a.value='';localStorage.removeItem('catlinux-notes');s.textContent='Cleared.'})),a)},
music(r){const p=panel(r,'Local Music Player','Select an audio file from your device. It is not uploaded.');const f=field('file');f.accept='audio/*';const a=el('audio','extra-audio');a.controls=true;const t=el('p','extra-muted','No track selected');f.onchange=()=>{if(f.files[0]){a.src=URL.createObjectURL(f.files[0]);t.textContent=f.files[0].name}};p.append(f,t,a)},
'image-viewer'(r){const f=field('file');f.accept='image/*';const img=el('img','image-preview');img.alt='Image preview';const s=status(r,'Choose an image to view it locally.');f.onchange=()=>{if(f.files[0]){img.src=URL.createObjectURL(f.files[0]);s.textContent=f.files[0].name}};r.append(bar(el('label','extra-label','Open image'),f),img)},
archives(r){
 const p=panel(r,'Archive Manager','Inspect local archive metadata and list ZIP directory entries. Extraction is not supported in this browser build.');
 const f=field('file');f.accept='.zip,.tar,.gz,.7z,.rar,application/zip';const info=el('div','extra-stats'),entries=el('div','extra-list'),s=status(r,'Choose an archive to inspect.');
 const inspect=async()=>{info.replaceChildren();entries.replaceChildren();const file=f.files?.[0];if(!file)return;const row=(k,v)=>{const x=el('div','extra-row');x.append(el('span','',k),el('b','',v));info.append(x)};row('File',file.name);row('Size',(file.size/1024).toFixed(1)+' KB');row('Type',file.type||'Unknown');row('Modified',new Date(file.lastModified).toLocaleString());if(!file.name.toLowerCase().endsWith('.zip')){s.textContent='Metadata inspected. ZIP directory browsing is available for .zip files.';return}
 const data=new Uint8Array(await file.arrayBuffer()),view=new DataView(data.buffer);let end=-1;for(let i=data.length-22;i>=Math.max(0,data.length-65558);i--)if(view.getUint32(i,true)===0x06054b50){end=i;break}if(end<0){s.textContent='ZIP directory not found; archive may be incomplete.';return}
 const count=view.getUint16(end+10,true);let pos=view.getUint32(end+16,true),total=0,shown=0;for(let i=0;i<count&&pos+46<=data.length;i++){if(view.getUint32(pos,true)!==0x02014b50)break;const size=view.getUint32(pos+24,true),nl=view.getUint16(pos+28,true),xl=view.getUint16(pos+30,true),cl=view.getUint16(pos+32,true),name=new TextDecoder().decode(data.slice(pos+46,pos+46+nl));total+=size;const row=el('div','extra-row');row.append(el('span','',name),el('b','',name.endsWith('/')?'Folder':(size/1024).toFixed(1)+' KB'));entries.append(row);shown++;pos+=46+nl+xl+cl}row('Entries',String(shown));row('Uncompressed size',(total/1024).toFixed(1)+' KB');s.textContent='ZIP directory listed. No files were extracted.'};
 f.addEventListener('change',()=>inspect().catch(e=>s.textContent='Archive inspection failed: '+e.message));p.append(bar(el('label','extra-label','Open archive'),f),info,entries,s);
},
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
packages(r){
 const p=panel(r,'Package Manager','Manage the installed-package list in this Cat Linux simulation; no software is installed on your computer.');
 const catalog=[['cat-desktop','Cat Desktop','Desktop shell'],['catwm','CatWM','Window manager'],['cat-files','File Manager','Virtual file manager'],['cat-terminal','Terminal','Simulated shell'],['cat-calculator','Calculator','Calculator modes'],['cat-calendar','Calendar','Local events'],['cat-notes','Notes','Local notes'],['cat-browser','Web Browser','Scramjet front end'],['cat-paint','Paint','Canvas drawing'],['gtk2-clearlooks','Clearlooks Theme','Classic desktop theme']];
 const key='catlinux-installed-packages-v1';let installed;try{installed=JSON.parse(localStorage.getItem(key)||'null')}catch{}if(!Array.isArray(installed))installed=catalog.slice(0,8).map(x=>x[0]);const search=field('search');search.placeholder='Find packages…';const list=el('div','extra-list'),s=status(r);
 const draw=()=>{list.replaceChildren();const rows=catalog.filter(x=>x.join(' ').toLowerCase().includes(search.value.toLowerCase()));rows.forEach(([id,name,desc])=>{const row=el('div','extra-row'),info=el('div');info.append(el('b','',name),el('p','extra-muted',id+' · '+desc));const has=installed.includes(id);row.append(info,btn(has?'Remove':'Install',()=>{installed=has?installed.filter(x=>x!==id):[...installed,id];try{localStorage.setItem(key,JSON.stringify(installed));draw()}catch{s.textContent='Could not save package state.'}},'classicbtn'));list.append(row)});s.textContent=installed.length+' packages marked installed · simulated'};
 search.addEventListener('input',draw);p.append(search,list,s);draw();
},
software(r){
 const p=panel(r,'Software Center','Find and launch the applications included with Cat Linux.');
 const apps=[['File Manager','files','Browse and edit the virtual home folder.'],['Terminal','terminal','Run supported simulated shell commands.'],['Web Browser','browser','Browse using configured Scramjet transport.'],['System Settings','settings','Configure desktop preferences.'],['Paint','paint','Draw and export PNG images.'],['Calculator','calculator','Standard, scientific and programmer modes.'],['Calendar','calendar','Create local events.'],['Notes','notes','Save notes in this browser.'],['Music Player','music','Play a local audio file.'],['Image Viewer','image-viewer','View local images.'],['Archive Manager','archives','Inspect archives and ZIP directories.'],['Task Manager','task-manager','Switch or close app windows.'],['System Monitor','system-monitor','View browser-reported system information.'],['Disk Usage','disk-usage','Inspect website storage.'],['Network Tools','network-tools','View browser network information.'],['Text Editor','text-editor','Edit local text files.'],['PDF Viewer','pdf-viewer','View a local PDF.'],['Screenshot Tool','screenshot','Print or save the view as PDF.'],['Color Picker','color-picker','Copy hexadecimal colors.'],['Font Viewer','font-viewer','Preview font families.'],['Package Manager','packages','Manage simulated package state.'],['Help Viewer','help','Search desktop help.'],['Stopwatch','stopwatch','Measure and record laps.'],['File Search','file-search','Search the virtual home folder.']];
 const search=field('search');search.placeholder='Search applications…';const grid=el('div','software-grid'),s=status(r);const draw=()=>{grid.replaceChildren();const matches=apps.filter(a=>a.join(' ').toLowerCase().includes(search.value.toLowerCase()));matches.forEach(([name,id,desc])=>{const card=el('section','software-card');card.append(el('b','',name),el('span','extra-muted',desc),btn('Open',()=>{if(typeof window.openApp==='function')window.openApp(id);else s.textContent='Desktop launcher unavailable.'},'classicbtn'));grid.append(card)});if(!matches.length)grid.append(el('p','extra-muted','No matching applications.'));s.textContent=matches.length+' applications found'};
 search.addEventListener('input',draw);p.append(search,grid,s);draw();
},
help(r){
 const p=panel(r,'Cat Linux Help','Search practical instructions for desktop features and apps.');
 const topics=[['Getting started','Click or press a key on the startup screen. Launch apps from the Applications menu or desktop.'],['Window controls','Drag title bars to move windows. Use the titlebar buttons to minimize, maximize or close.'],['File Manager','Browse the virtual home folder, create folders, rename items, edit text files and use Trash. Changes stay in this browser.'],['Terminal','Try help, ls, pwd, date, uname, whoami, echo, history and neofetch. This is a simulated shell, not a real OS terminal.'],['Web Browser','Enter an HTTP or HTTPS address. Scramjet and its Wisp endpoint must be reachable.'],['Calculator','Choose Standard, Scientific or Programmer from Mode. Keyboard digits, arithmetic keys, Enter, Backspace and Escape work.'],['Calendar','Select a date, add events and remove them later. Events are saved locally.'],['Notes and Text Editor','Notes are stored in browser storage. Text Editor opens local files and downloads edited documents.'],['Music and Image Viewer','Select local media files. They are processed in this browser and are not uploaded.'],['Archive Manager','Inspect archive metadata and list ZIP directory entries. Extraction is not supported.'],['Task Manager','Select an open application to switch to it or close it. Browser security prevents per-process CPU/RAM readings.'],['Disk and Network tools','Disk Usage reports this website’s storage. Network Tools reports only information exposed by the browser.'],['Paint and Screenshot','Draw and export a PNG. Screenshot Tool opens the browser print dialog.'],['Limitations','Cat Linux is a browser simulation. It cannot change real hardware, install OS packages or access the full computer filesystem.']];
 const search=field('search');search.placeholder='Search help topics…';const list=el('div','extra-list'),s=status(r);const draw=()=>{list.replaceChildren();const found=topics.filter(x=>x.join(' ').toLowerCase().includes(search.value.toLowerCase()));found.forEach(([h,t])=>{const box=el('section','extra-panel');box.append(el('h3','',h),el('p','',t));list.append(box)});if(!found.length)list.append(el('p','extra-muted','No matching help topics.'));s.textContent=found.length+' topics'};
 search.addEventListener('input',draw);p.append(search,list,s);draw();
},
stopwatch(r){
 const p=panel(r,'Stopwatch','Measure elapsed time, pause, resume and record lap times.');
 const read=el('div','stopwatch-readout','00:00.00'),laps=el('div','extra-list'),s=status(r,'Ready');let started=0,elapsed=0,running=false,timer=null,n=0;
 const fmt=ms=>String(Math.floor(ms/60000)).padStart(2,'0')+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')+'.'+String(Math.floor(ms/10)%100).padStart(2,'0'),value=()=>elapsed+(running?Date.now()-started:0),paint=()=>read.textContent=fmt(value());
 const start=()=>{if(running)return;started=Date.now();running=true;timer=setInterval(paint,30);s.textContent='Running'},pause=()=>{if(!running)return;elapsed+=Date.now()-started;running=false;clearInterval(timer);timer=null;paint();s.textContent='Paused'},reset=()=>{pause();elapsed=0;n=0;laps.replaceChildren();paint();s.textContent='Reset'},lap=()=>{if(!running)return;const row=el('div','extra-row');row.append(el('span','','Lap '+(++n)),el('b','',fmt(value())));laps.prepend(row)};
 p.append(read,bar(btn('Start',start),btn('Pause',pause),btn('Lap',lap),btn('Reset',reset)),laps,s);const cleanup=new MutationObserver(()=>{if(!r.isConnected){clearInterval(timer);cleanup.disconnect()}});cleanup.observe(document.body,{childList:true,subtree:true});
},
'file-search'(r){
 const p=panel(r,'File Search','Search saved file and folder names or text contents in the Cat Linux virtual home folder.');
 const name=field('search'),textQuery=field('text');name.placeholder='File or folder name…';textQuery.placeholder='Text contained in a file (optional)';const results=el('div','extra-list'),s=status(r);
 const scan=()=>{results.replaceChildren();let root;try{root=JSON.parse(localStorage.getItem('catlinux-vfs-v1')||'null')?.home}catch{}if(!root){results.append(el('p','extra-muted','No virtual home folder is saved yet. Open File Manager first.'));s.textContent='No indexed virtual files';return}
 const nq=name.value.trim().toLowerCase(),tq=textQuery.value.trim().toLowerCase(),hits=[];const walk=(node,path)=>{if(!node)return;const full=path+'/'+(node.name||'');if((!nq||(node.name||'').toLowerCase().includes(nq))&&(!tq||(node.type==='file'&&String(node.content||'').toLowerCase().includes(tq))))hits.push({node,path:full});if(node.type==='dir'&&Array.isArray(node.children))node.children.forEach(x=>walk(x,full))};
 (root.children||[]).forEach(x=>walk(x,'/home/user'));hits.slice(0,100).forEach(({node,path})=>{const row=el('div','extra-row'),detail=el('div');detail.append(el('b','',node.name),el('p','extra-muted',path+(node.type==='dir'?' · Folder':' · File')));row.append(detail,btn('Open File Manager',()=>window.openApp?.('files'),'classicbtn'));results.append(row)});if(!hits.length)results.append(el('p','extra-muted','No matching files or folders.'));s.textContent=hits.length+' results'+(hits.length>100?' · first 100 shown':'')};
 name.addEventListener('input',scan);textQuery.addEventListener('input',scan);p.append(name,textQuery,bar(btn('Refresh index',scan)),results,s);scan();
}
};
window.initCatExtraApp=(id,w)=>{const r=q(w,'.extra-app-root');if(!r||!apps[id])return;try{apps[id](r,w)}catch(e){r.textContent='Application error: '+e.message;console.error('Cat Linux app:',e)}if(id!=='calculator'&&!r.querySelector('.extra-status'))status(r)};
})();