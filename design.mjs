import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {stories, briefs} from './news.mjs';
import {scenes, esc, rect, path, rule, circle, ink, mute, grey, sand, paper, rust} from './art.mjs';

const width=1024, m=24, edge=width-m;
const grid='#9d9d8d', cream='#eae4d6', head='Arial Narrow', serif='Georgia', body='Arial';
const text=(x,y,str,{size=16,font=body,weight=400,fill=ink,anchor='start',kerning=0,id='',limit=0,min=0}={})=>
 `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${kerning}"${id?` id="${id}"`:''}${limit?` data-limit="${limit}" data-min="${min}"`:''}>${esc(str)}</text>`;
const lines=(x,y,l,opt,step,prefix)=>l.map((s,i)=>text(x,y+i*step,s,{...opt,id:`${prefix}-${i}`})).join('');
function scene(n,x,y,w,h){
 const A=scenes[n];
 return `<g id="illustration-${n}" role="img" aria-label="${esc(A.alt)}" transform="translate(${x} ${y}) scale(${w/A.w} ${h/A.h})"><title>${esc(A.alt)}</title>${A.draw()}</g>`;
}
const heavy=(x,y,str,size,opt={})=>text(x,y,str,{font:head,weight:700,size,...opt});
const leadFact=[['KYIV','4 KILLED'],['EL NIÑO','EXPECTED THROUGH MAR 2027'],['INDIA','UP TO 850 SEATS']];
function masthead(){
 const groups=[[24,199],[223,488],[711,289]];
 return [
   text(23,64,'WORLD',{font:serif,weight:700,size:61,kerning:-3,id:'world'}),
   path('M292 67l24-54h12l-24 54z',rust),
   text(335,64,'BRIEF',{font:serif,weight:700,size:61,kerning:-3,id:'brief'}),
   heavy(edge,54,'THURSDAY 3 DECEMBER 2026',34,{anchor:'end',id:'edition-date',limit:423}),
   rect(m,78,edge-m,40,ink),
   ...groups.map(([x,w],i)=>{
     const [place,fact]=leadFact[i];
     return `<g aria-label="${esc(place+' · '+fact)}">`+heavy(x+w/2,105,`${place} · ${fact}`,[27,26,26][i],{anchor:'middle',fill:paper,id:`lead-fact-${i+1}`,limit:w-22})+'</g>'+(i?rule(x,85,x,111,'#8c9488',1):'');
   }),
 ].join('');
}
function lead(story,index){
 const {n,beat,title,deck}=story;
 const x=index?532:m, y=index===2?274:133;
 const kicker=heavy(x,y+5,`${n}  /  ${beat}`,15,{fill:rust,kerning:1.2,id:`kicker-${n}`});
 let panel;
 if(index===0){
  panel=kicker+lines(x-1,180,title,{font:serif,weight:700,size:48,kerning:-1.6,limit:482},46,`headline-${n}`)
    +scene(n,x,237,483,132)
    +lines(x,388,deck,{size:17,limit:482},18,`deck-${n}`);
 }else{
  panel=kicker+lines(x,169+y-133,title,{font:head,weight:700,size:37,kerning:-.38,limit:298},32,`headline-${n}`)
    +scene(n,838,y-3,162,119)
    +lines(x,y+96,deck,{size:15.4,limit:298},18,`deck-${n}`);
 }
 return `<g id="story-${n}">${panel}</g>`;
}
function supporting(story,index){
 const {n,title,deck}=story, row=index%5, col=Math.floor(index/5);
 const x=col?522:m, y=420+row*81, tx=x+142;
 return `<g id="story-${n}">`
  +scene(n,x,y+1,130,72)
  +rect(x,y+1,29,18,ink)+heavy(x+14.5,y+14,n,14,{anchor:'middle',fill:paper,id:`tile-number-${n}`})
  +lines(tx,y+22,title,{size:30,font:head,weight:700,kerning:-.26,limit:336},24,`headline-${n}`)
  +lines(tx,y+61,deck,{size:14.25,limit:336},14,`deck-${n}`)
  +(row<4?rule(x,y+78,x+130,y+78,grid,.55):'')+'</g>';
}

const land=JSON.parse(gunzipSync(readFileSync(new URL('map-land.json.gz',import.meta.url))));
const mapW=305, mapH=136, mx=24, my=869, mapGutter=9;
function project(lon,lat){return [mx+4+(lon+180)*297/360,my+8+(83-lat)*110/140];}
function landPaths(){
 return land.features.filter(f=>f.geometry.coordinates.flat(1).some(p=>Array.isArray(p)&&p[1]>-60)).map(f=>{
  const g=f.geometry;
  if(g.type!=='Polygon') throw new Error('Expected Natural Earth land polygons');
  return g.coordinates.map(r=>r.map(([lon,lat],i)=>`${i?'L':'M'}${project(lon,lat).map(v=>v.toFixed(1)).join(' ')}`).join('')+'Z').join('');
 }).map(d=>path(d,'#a8b2a5',mute,.45)).join('');
}
function diffuse(n,x,y){
 if(n==='10'){
   return `<rect x="${x-12}" y="${y-5}" width="32" height="13" rx="4" fill="#f1d5bf" fill-opacity=".62" stroke="${rust}" stroke-width="1" stroke-dasharray="2 2"/>`;
 }
 const [rw,rh]=n==='02'?[26,6.3]:[14,8];
 return `<ellipse cx="${x}" cy="${y}" rx="${rw}" ry="${rh}" fill="#f1d5bf" fill-opacity=".66" stroke="${rust}" stroke-width="1.3" stroke-dasharray="2.5 2"/>`;
}
function marker(story){
 const [x,y]=project(...story.loc), {tag:[dx,dy],n,place}=story;
 const X=x+dx,Y=y+dy, isArea=['02','10','11'].includes(n);
 return `<a href="#story-${n}" id="marker-${n}" aria-label="${esc(n+' '+place)}"><title>${esc(n+' '+place)}</title>`
  +(isArea?diffuse(n,x,y):circle(x,y,2.15,rust,paper,.5))
  +(dx||dy?rule(isArea?x-8:x,isArea?y-4:y,X,Y,ink,.85):'')
  +circle(X,Y,8.2,isArea?rust:ink,paper,.65)+heavy(X,Y+3.7,n,11.7,{anchor:'middle',fill:paper})+'</a>';
}
function map(){
 const eq=project(0,0)[1];
 return `<g id="day-map">`+heavy(mx,857,'THE DAY ON THE MAP',29,{id:'map-title'})
  +rect(mx,my,mapW,mapH,cream)
  +`<defs><clipPath id="map-clip"><rect x="${mx}" y="${my}" width="${mapW}" height="${mapH}"/></clipPath></defs><g clip-path="url(#map-clip)">`
  +landPaths()+`<g stroke-dasharray="2 4">${rule(mx,eq,mx+mapW,eq,grey,.6)}</g>`
  +stories.map(marker).join('')+'</g>'
  +heavy(mx+7,my+mapH-6,'EQUIRECTANGULAR / REGIONS SCHEMATIC',9.4,{kerning:.55,fill:mute})
  +stories.map((s,i)=>{
    const x=mx+mapW+mapGutter,y=my+9.8+i*10.28;
    return `<a href="#story-${s.n}" aria-label="${esc(s.n+' '+s.place)}">`+heavy(x,y,s.n,11.2,{fill:rust})
      +text(x+19,y,s.place,{size:10.65,limit:147,id:`map-label-${s.n}`})+'</a>';
  }).join('')+'</g>';
}
function newsBriefs(){
 const x=522,y=857;
 return `<g id="also-on">`+heavy(x,y,'ALSO ON 3 DECEMBER',29,{id:'briefs-title'})
   +briefs.filter(b=>b.print).map(({place,line},i)=>{
     const yy=880+i*17.3;
     return `<text id="brief-line-${i+1}" data-limit="478" x="${x}" y="${yy}" fill="${ink}" font-family="${body}" font-size="13.3"><tspan font-weight="700">${esc(place)}</tspan><tspan> — ${esc(line)}</tspan></text>`
        +(i===7?'':rule(x,yy+5,edge,yy+5,grid,.5));
   }).join('')+'</g>';
}
export function page(){
 return `<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="page-title page-desc"><title id="page-title">WORLD / BRIEF — Thursday 3 December 2026</title><desc id="page-desc">A one-day newspaper with three leads, ten illustrated dispatches, a numbered world map and short briefs.</desc>`
   +rect(0,0,width,width,paper)+masthead()
   +stories.slice(0,3).map(lead).join('')+rule(518,131,518,406,grid,.85)+rule(532,260,edge,260,grid,.85)
   +rule(m,414,edge,414,ink,2)
   +stories.slice(3).map(supporting).join('')+rule(513,420,513,819,grid,.75)
   +rule(m,829,edge,829,ink,2)+map()+rule(513,840,513,1005,grid,.8)+newsBriefs()
   +'</svg>';
}
