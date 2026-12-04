// Offline authoring renderer: HTML/SVG typeset by a local Chromium, then rasterized.
// Run with Node 22.18+; the contest runner does not invoke this authoring tool.
import {spawn} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {setTimeout as sleep} from 'node:timers/promises';
import {pathToFileURL} from 'node:url';
import {page} from './design.mjs';

const [chrome,target]=process.argv.slice(2);
if(!chrome||!target) throw new Error('Usage: node render.mjs <Chromium executable> <output directory>');
const dest=resolve(target);
mkdirSync(dest,{recursive:true});
const temp=mkdtempSync(join(tmpdir(),'world-brief-render-'));
const svg=page();
writeFileSync(join(dest,'layout.svg'),svg,'utf8');
const html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;width:1024px;height:1024px;overflow:hidden}svg{display:block}</style>'+svg+'</html>';
const input=join(temp,'layout.html');
writeFileSync(input,html,'utf8');
const proc=spawn(chrome,['--headless=new','--disable-gpu','--disable-lcd-text','--force-color-profile=srgb','--disable-background-networking','--disable-component-update','--disable-sync','--no-first-run','--no-default-browser-check','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND','--remote-debugging-address=127.0.0.1','--remote-debugging-port=0',`--user-data-dir=${temp}`,'about:blank'],{stdio:'ignore',windowsHide:true});
let socket;
try{
 let port;
 for(let tries=0;tries<100&&!port;tries++){
  if(proc.exitCode!==null) throw new Error('Chromium closed before opening the renderer');
  await sleep(125);
  try{port=Number(readFileSync(join(temp,'DevToolsActivePort'),'utf8').split('\n')[0]);}catch{}
 }
 if(!port) throw new Error('No Chromium debugging port');
 const targets=await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
 socket=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise((ok,fail)=>{socket.addEventListener('open',ok,{once:true});socket.addEventListener('error',fail,{once:true});});
 let seq=0;
 const waiting=new Map();
 socket.addEventListener('message',({data})=>{
   const msg=JSON.parse(data);
   if(waiting.has(msg.id)){
     const [ok,fail]=waiting.get(msg.id); waiting.delete(msg.id);
     if(msg.error) fail(new Error(JSON.stringify(msg.error))); else ok(msg.result);
   }else if(waiting.has(msg.method)){
     waiting.get(msg.method)[0](msg.params); waiting.delete(msg.method);
   }
 });
 const cmd=(method,params={})=>new Promise((ok,fail)=>{
   const id=++seq; waiting.set(id,[ok,fail]); socket.send(JSON.stringify({id,method,params}));
 });
 const event=method=>new Promise(ok=>waiting.set(method,[ok]));
 await cmd('Page.enable');
 await cmd('Emulation.setDeviceMetricsOverride',{width:1024,height:1024,deviceScaleFactor:1,mobile:false});
 const loaded=event('Page.loadEventFired');
 await cmd('Page.navigate',{url:pathToFileURL(input).href});
 await loaded;
 const report=await cmd('Runtime.evaluate',{expression:`(async()=>{
  await document.fonts.ready;
  const all=[...document.querySelectorAll('svg text')];
  return {
   stories: document.querySelectorAll('g[id^="story-"]').length,
   illustrations: document.querySelectorAll('g[id^="illustration-"]').length,
   briefs: document.querySelectorAll('text[id^="brief-line-"]').length,
   links: [...document.querySelectorAll('a[id^="marker-"]')].map(a=>[a.id,a.getAttribute('href'),!!document.querySelector(a.getAttribute('href'))]),
   overflow: all.filter(t=>t.dataset.limit&&t.getBBox().width>+t.dataset.limit).map(t=>[t.id,t.textContent,+t.getBBox().width.toFixed(2),+t.dataset.limit]),
   offPage: all.filter(t=>{const b=t.getBoundingClientRect(); return b.left<0||b.top<0||b.right>1024||b.bottom>1024}).map(t=>t.textContent),
   measured: all.filter(t=>t.id).map(t=>{ const b=t.getBoundingClientRect(); return [t.id,...[b.left,b.top,b.width,b.height].map(x=>+x.toFixed(2))] })
  };
 })()`,returnByValue:true,awaitPromise:true});
 const diagnostics=report.result.value;
 await cmd('DOM.enable'); await cmd('CSS.enable');
 const {root}=await cmd('DOM.getDocument');
 diagnostics.fonts={};
 for(const id of ['world','edition-date','headline-01-0','headline-02-0','headline-06-0','deck-07-0']){
  const {nodeId}=await cmd('DOM.querySelector',{nodeId:root.nodeId,selector:'#'+id});
  const {fonts}=await cmd('CSS.getPlatformFontsForNode',{nodeId});
  diagnostics.fonts[id]=fonts;
 }
 const capture=await cmd('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
 writeFileSync(join(dest,'entry.png'),Buffer.from(capture.data,'base64'));
 const mini=await cmd('Runtime.evaluate',{expression:`(async()=>{
  const i=new Image(); i.src='data:image/png;base64,${capture.data}'; await i.decode();
  const canvas=document.createElement('canvas'); canvas.width=canvas.height=300;
  const context=canvas.getContext('2d'); context.imageSmoothingQuality='high'; context.drawImage(i,0,0,300,300);
  return canvas.toDataURL('image/png').split(',')[1];
 })()`,returnByValue:true,awaitPromise:true});
 writeFileSync(join(dest,'preview-300.png'),Buffer.from(mini.result.value,'base64'));
 writeFileSync(join(dest,'layout-check.json'),JSON.stringify(diagnostics,null,2)+'\n','utf8');
 console.log(JSON.stringify({stories:diagnostics.stories,illustrations:diagnostics.illustrations,markers:diagnostics.links.length,briefs:diagnostics.briefs,overflow:diagnostics.overflow,offPage:diagnostics.offPage,fonts:diagnostics.fonts},null,2));
}finally{
 if(socket) socket.close();
 proc.kill();
 for(let i=0;i<25;i++){
  try{rmSync(temp,{recursive:true,force:true});break;}catch{await sleep(100);}
 }
}
