const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const elements=new Map();const make=id=>({id,value:({mode:'classic',topic:'0',difficulty:'12',zoom:'1',libraryCategory:'all'})[id]||'',hidden:false,disabled:false,textContent:'',style:{},clientWidth:1200,clientHeight:800,width:1200,height:1000,children:[],parentElement:{hidden:false},classList:{contains:()=>false,toggle:()=>false},events:{},addEventListener(k,f){this.events[k]=f},replaceChildren(...a){this.children=a},append(x){this.children.push(x)},querySelector(){return{disabled:false}},setAttribute(){},removeAttribute(){},focus(){},setPointerCapture(){},click(){},getBoundingClientRect(){return{left:0,top:0,width:1200,height:this.height}},getContext(){return context}});
const context=new Proxy({isPointInPath:()=>true},{get:(o,k)=>k in o?o[k]:()=>{}});
const document={getElementById:id=>{if(!elements.has(id))elements.set(id,make(id));return elements.get(id)},body:make('body'),documentElement:{},querySelectorAll(){return[]},createElement:make,addEventListener(){}};
class Image{constructor(){this.width=1200;this.height=800}set src(x){this._src=x;Promise.resolve().then(()=>this.onload?.())}get src(){return this._src}}
class Path2D{moveTo(){}lineTo(){}bezierCurveTo(){}closePath(){}}
const sandbox={window:{scrollY:0,scrollTo(){},addEventListener(){}},location:{hash:""},document,Image,Path2D,Option:function(text,value){this.text=text;this.value=value},localStorage:{getItem(){return null},setItem(){}},requestAnimationFrame(){return 1},cancelAnimationFrame(){},Date,setInterval(){},setTimeout,Blob,URL,confirm:()=>true,console};vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(__dirname+'/../image-library.js','utf8'),sandbox);
vm.runInContext([...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n'),sandbox);
const run=s=>vm.runInContext(s,sandbox);
(async()=>{await new Promise(setImmediate);let checks=0;
for(const n of [6,12,24,48]){await run(`$('difficulty').value='${n}';start()`);assert.equal(run('pieces.length'),n);assert(run('pieces.every(p=>p.x>=0&&p.y>=0&&p.x+pw<=1200&&p.y+ph<=canvas.height)'));assert(run('pieces.every(p=>(p.row===0||p.e[0]===-pieces[p.id-cols].e[2])&&(p.col===0||p.e[3]===-pieces[p.id-1].e[1]))'));checks+=3;}
await run(`$('difficulty').value='12';$('mode').value='mystery';start()`);assert.equal(run('released'),1);assert(run("$('topic').parentElement.hidden"));assert(run("$('referenceBtn').disabled"));run("$('prediction').value='I think it is a cell because of the boundary';release()");assert.equal(run('released'),4);assert.equal(run('notes.length'),1);checks+=5;
run("$('hint').onclick()");assert.equal(run('pieces.filter(p=>p.locked).length'),1);run("$('undo').onclick()");assert.equal(run('pieces.filter(p=>p.locked).length'),0);assert.equal(run('released'),4);checks+=3;
await run("$('mode').value='classic';start()");
// Exercise the pointer pipeline for touch, near snap, far drop and cancellation.
run(`selected=pieces.find(p=>visible(p)&&!p.locked);globalThis.testId=selected.id;let p=selected;const tx=board.x+p.col*pw,ty=board.y+p.row*ph;canvas.events.pointerdown({button:0,pointerId:7,pointerType:'touch',clientX:p.x+10,clientY:p.y+10,preventDefault(){}});canvas.events.pointermove({pointerId:7,clientX:tx+12,clientY:ty+12});canvas.events.pointerup({pointerId:7});`);assert(run('pieces[testId].locked'));assert.equal(run('moves'),1);checks+=2;
run("$('undo').onclick();selected=pieces.find(p=>visible(p)&&!p.locked);canvas.events.pointerdown({button:0,pointerId:8,clientX:selected.x+10,clientY:selected.y+10,preventDefault(){}});canvas.events.pointermove({pointerId:8,clientX:100,clientY:100});canvas.events.pointercancel();");assert.equal(run('drag'),null);assert.equal(run('moves'),0);checks+=2;
run("$('solution').onclick()");assert(run('finished>0&&assisted&&pieces.every(p=>p.locked)'));run("$('undo').onclick()");assert(run('finished===0&&!assisted&&pieces.every(p=>!p.locked)'));checks+=2;
// Notebook survives a reset; draft is preserved separately from submitted predictions.
run("$('prediction').value='Unfinished evidence';persistNotebook()");assert.equal(run('archives.at(-1).draft'),'Unfinished evidence');await run('start()');assert.equal(run('archives.at(-1).draft'),'Unfinished evidence');checks+=2;
// Every loose piece is reachable through tray pages; codes do not expose row order.
assert.equal(run('new Set(pieces.map(p=>p.code)).size'),run('pieces.length'));run('trayPage=1;layoutTray()');assert(run('pieces.filter(p=>visible(p)).length<=cols'));checks+=2;
// All loose pieces are reachable, including pages beyond the first.
run('globalThis.reachable=new Set();for(let i=0;i<Math.ceil(trayPieces().length/cols);i++){trayPage=i;layoutTray();pieces.filter(p=>visible(p)).forEach(p=>reachable.add(p.id))}');assert.equal(run('reachable.size'),run('pieces.length'));checks++;
// Refuse a reset if notes cannot be saved and the user declines losing them.
run("$('prediction').value='Keep this draft'");const prior=run('started');sandbox.localStorage.setItem=()=>{throw Error('storage blocked')};sandbox.confirm=()=>false;await run('start()');assert.equal(run('started'),prior);assert.equal(run("$('prediction').value"),'Keep this draft');checks+=2;sandbox.localStorage.setItem=()=>{};sandbox.confirm=()=>true;
// Tap placement follows the same near-snap rule without a drag.
run(`tapMode=true;selected=pieces.find(p=>visible(p));const tp=selected;canvas.events.pointerdown({button:0,pointerId:10,clientX:board.x+(tp.col+.5)*pw,clientY:board.y+(tp.row+.5)*ph,preventDefault(){}})`);assert(run('selected.locked'));checks++;
// Fullscreen fallback preserves game state and fits the board/tray together.
run('globalThis.beforeFullscreen=JSON.stringify(pieces);');await run("$('puzzleFullscreen').onclick()");assert(run('puzzleFocus'));assert.equal(run('JSON.stringify(pieces)'),run('beforeFullscreen'));run('fitPuzzle()');assert(run("parseFloat($('canvasWrap').style.width)<=1200"));await run("$('puzzleFullscreen').onclick()");assert(run('!puzzleFocus'));checks+=4;
// An explicitly blocked native fullscreen request still provides expanded puzzle view.
run("stage.requestFullscreen=()=>Promise.reject(Error('blocked'))");await run("$('fullscreen').onclick()");assert(run('puzzleFocus&&!nativePuzzleFullscreen'));await run("$('puzzleFullscreen').onclick()");checks++;
assert.equal(run('diffractionIntensity(0)'),1);assert(run('Math.abs(diffractionIntensity(1))<1e-20&&Math.abs(diffractionIntensity(2))<1e-20'));assert(run('Math.abs(diffractionIntensity(.5)-diffractionIntensity(-.5))<1e-12'));checks+=3;
// Native fullscreen success and exit retain the same game.
run('stage.requestFullscreen=async()=>{document.fullscreenElement=stage};document.exitFullscreen=async()=>{document.fullscreenElement=null}');await run("$('puzzleFullscreen').onclick()");assert(run('puzzleFocus&&nativePuzzleFullscreen'));await run("$('puzzleFullscreen').onclick()");assert(run('!puzzleFocus&&!document.fullscreenElement'));checks+=2;
// Sample every rotated mitochondrial boundary against the inner cell membrane.
assert(run('[[260,350],[350,220],[810,230],[940,400],[820,600],[400,620],[240,500],[700,640]].every(([cx,cy],i)=>Array.from({length:72},(_,j)=>{const t=j*Math.PI/36,a=i*32*Math.PI/180;const x=cx+65*Math.cos(t)*Math.cos(a)-27*Math.sin(t)*Math.sin(a),y=cy+65*Math.cos(t)*Math.sin(a)+27*Math.sin(t)*Math.cos(a);return ((x-600)/509)**2+((y-400)/309)**2<1}).every(Boolean))'));checks++;
assert.equal(run('topics.length'),36);assert.equal(run('science.length'),36);checks+=2;
for(const category of ['Space','Biology','Chemistry','Physics','Earth Science','Ecology']){assert.equal(run(`topics.filter(t=>t.category===${JSON.stringify(category)}).length`),6);checks++;}
for(let i=0;i<36;i++){await run(`$('libraryCategory').value='all';$('topic').value='${i}';$('mode').value='classic';start()`);assert.equal(run('topic'),i);assert(run('image.src.startsWith("data:image/svg+xml")'));assert(run('topics[topic].question.length>30&&science[topic].note.length>80&&science[topic].url.startsWith("https://")'));checks+=3;}
await run("$('libraryCategory').value='Chemistry';$('mode').value='mystery';start()");assert.equal(run('topics[topic].category'),'Chemistry');assert(run("$('browseImages').disabled"));checks+=2;
console.log(JSON.stringify({passed:checks,note:'Local integration tests with a stub drawing surface; visual rendering and native input checked separately in browser.'},null,2));})().catch(e=>{console.error(e);process.exit(1)});
