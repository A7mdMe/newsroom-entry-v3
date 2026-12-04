// Original editorial vectors. The news copy and layout live outside this module.
export const ink='#162524', mute='#465b58', grey='#76867d', sand='#dcd6c6', paper='#f8f3e7';
const pale='#ebe5d7', haze='#b7bab0', water='#b7c7c3', blue='#729493', deep='#395857';
export const rust='#a23423';
const ember='#c36a4d', blush='#dca58b', green='#35574a';
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
export const rect=(x,y,w,h,fill,stroke='none',sw=1,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
export const path=(d,fill,stroke='none',sw=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
export const rule=(x,y,X,Y,col=ink,sw=1)=>path(`M${x} ${y}L${X} ${Y}`,'none',col,sw);
export const circle=(x,y,r,fill,stroke='none',sw=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const oval=(x,y,rx,ry,fill)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const note=(x,y,s,str,fill=ink,anchor='start')=>`<text x="${x}" y="${y}" fill="${fill}" text-anchor="${anchor}" font-family="Arial" font-weight="700" font-size="${s}">${esc(str)}</text>`;
const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const dashed=(d,color,sw=1,dash='3 3')=>`<g stroke-dasharray="${dash}">${path(d,'none',color,sw)}</g>`;

// 01: The facade is a reconstruction, not a site drawing. Broad dark glass bays,
// an irregular break at the right, and a fire engine at the street establish the scene.
function kyiv(){
 const bay=each(10,i=>{
   const x=19+i*29;
   return rect(x,43,25,48,i%3===1?deep:mute)+path(`M${x+2} 56l16 -12h6l-22 19z`,grey)+rule(x+13,43,x+13,90,haze,.65)+rule(x,68,x+25,68,haze,.8);
 });
 const debris=each(35,i=>{
   const x=273+(i*37)%185,y=99+(i*17)%24;
   return path(`M${x} ${y}l${2+i%7} ${-i%4-1}l${1-i%5} ${4+i%3}Z`,[mute,haze,grey,sand][i%4]);
 });
 return rect(0,0,480,136,sand)+path('M0 23H480M0 39H480M0 55H480', 'none',pale,1)
   +path('M304 53Q290 40 309 27Q299 15 331 12Q352 12 354 0H403Q406 12 382 18Q381 30 352 30Q366 41 339 53Z',haze)
   +path('M348 58Q326 48 349 40Q374 38 373 28Q401 23 405 16Q432 19 422 33Q417 43 391 45Q394 48 380 54Z',grey)
   +path('M0 62L13 41H75V100H0Z',haze)+path('M11 32L288 24L361 44V101L11 105Z',ink)
   +path('M11 32L288 24L297 32L323 35L330 51L348 54L340 65L359 70L351 80L361 92L351 103L10 105Z',pale,ink,2)
   +path('M9 33L288 24L306 33L303 41L9 49Z',ink)+bay
   +path('M19 45L282 37', 'none',haze,.8)+rect(24,53,90,20,ink)+note(30,67,12,'SHOPPING MALL',paper)
   +path('M22 92H281L293 87L303 91L320 77L327 89L344 83L351 101H12V94Z',grey)
   +path('M280 28L288 38L283 49L300 54L291 61L302 67L297 82L321 76L329 86L350 78L343 70L351 63L335 57L331 48L314 44L311 34Z',ink)
   +path('M302 40l7 12l-7 13l15 5m4-22l-1 9l13 10m-59-5l10 1l-4 10l11 11m39 3l9 5','none',haze,1.3)
   +path('M0 111L272 96L310 100L335 94L349 101L380 102L422 115L480 116V136H0Z',grey)
   +path('M0 117L277 103L294 102M0 126L288 114M289 132H478', 'none',sand,1.4)+debris
   +path('M20 131h27l22-2H43zM62 126h12l13-1H77z',paper)
   +oval(368,124,95,8,deep)+path('M274 86H398L420 92L435 107V121H273Z',rust,ink,2)
   +rect(277,82,119,8,ink)+rule(294,84,391,84,paper,1.5)+each(10,i=>rule(299+9*i,82,299+9*i,87,haze,1))
   +rect(282,94,20,21,sand,ink)+rect(307,94,32,21,sand,ink)+rect(344,94,32,21,sand,ink)
   +each(5,i=>path(`M284 ${97+3*i}h16m9 0h28m9 0h28`,'none',grey,.75))
   +path('M399 92h17l13 13h-30z',ink)+path('M401 94h14l9 9h-23z',water)+rule(413,94,413,103,ink,1)
   +rect(397,84,19,4,ember,ink)+rule(387,91,387,117,ink,1)+rule(381,108,434,108,paper,2)
   +circle(302,121,10,ink)+circle(302,121,4,haze)+circle(411,121,10,ink)+circle(411,121,4,haze)
   +rect(432,113,7,4,paper)+path('M274 117h-12q-12 0-19 5t-24 1l-18-3','none',ink,2.4);
}

// 02: No measured contours: this is a labelled schematic of the warm band.
function nino(){
 return rect(0,0,160,116,water)+path('M0 16H160M0 38H160M0 62H160M0 86H160M35 0V92M77 0V92M119 0V92','none',pale,.8)
   +path('M0 49C20 42 42 52 65 44S106 36 139 45L145 66C105 74 71 69 53 72S21 66 0 72Z',blush)
   +path('M22 56C55 60 79 46 106 47S133 49 141 51V63C114 66 100 57 69 63S35 65 22 62Z',ember)
   +dashed('M0 58H160',ink,.9,'4 3')
   +path('M0 2H15L22 8L13 14L10 24L0 28ZM0 28L7 34L1 40L11 47L8 52L0 49ZM4 79L21 74L31 77L36 87L30 93H0L0 85ZM160 0H126L125 9L132 16L133 24L141 30L138 38L146 45L137 49L134 58L138 66L145 72L147 84L153 94H160Z',ink)
   +note(17,32,8,'EQUATORIAL PACIFIC')+note(43,84,8,'SCHEMATIC WARM BAND')
   +rect(0,94,160,22,ink)+note(80,108,9.4,'FORECAST THROUGH MAR 2027',paper,'middle');
}

// 03: Points evoke seats, not a one-point-per-seat count.
function india(){
 const seats=each(5,k=>each(10+3*k,i=>{
  const r=30+9*k,a=Math.PI*(.07+.86*i/(9+3*k));
  return circle((80-r*Math.cos(a)).toFixed(2),(79-r*Math.sin(a)).toFixed(2),k===4?2.05:1.8,k===4?rust:mute);
 }));
 return rect(0,0,160,116,sand)+path('M8 78a72 72 0 0 1 144 0M19 78a61 61 0 0 1 122 0','none',pale,2)
  +seats+path('M65 73h30v8H65z',ink)+note(80,56,11,'PROPOSED',ink,'middle')
  +rect(0,83,160,33,ink)+note(80,107,22,'UP TO 850',paper,'middle');
}

function gaza(){
 return rect(0,0,140,84,sand)+path('M0 41l19-6l18 7l33-10l20 5l16-2l34 9v37H0z',haze)
  +path('M4 58l24-31h29l28 31zM69 57l21-24h27l19 24z',pale,ink,1.7)
  +path('M32 27l18 31H4zM94 33l10 24H69z',grey,ink,1.3)
  +path('M26 54l9-17l6 18m44 1l8-15l5 15',ink)+path('M0 59q16-5 35 0t35 0q26-4 47 1t23-1v25H0z',deep)
  +path('M0 65q10 3 31 0t35 0t40 0t35 0M0 75q13-4 28-1t32 0t35-1t48 0M14 80h23m55 0h35','none',water,1.3)
  +path('M56 48l18 17m40-20l19 17','none',ink,1);
}
function tianjin(){
 const crane=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${path('M0 67L9 28L39 4H60M9 28h36v39M9 28l30-24l6 24L9 43l36 17M45 29l11-24v30','none',deep,3)}${rect(50,33,12,6,mute)}</g>`;
 return rect(0,0,140,84,water)+rect(0,45,140,16,sand)+crane(8,2,.72)+crane(68,2,.91)
  +path('M0 61L140 54V84H0Z',haze)+path('M0 77H140m-140 5h140','none',ink,1.6)
  +path('M0 47H97Q126 48 138 67V75H0Z',green,ink,2)
  +path('M115 52q11 4 16 12h-16z',ink)+each(6,i=>rect(4+17*i,52,12,11,paper,ink,1,1))
  +path('M0 68h140', 'none',paper,1.7)+each(5,i=>circle(12+23*i,75,3,ink));
}
function nvidia(){
 return rect(0,0,140,84,sand)+path('M0 65H140V84H0Z',grey)+oval(72,70,36,8,mute)
  +path('M9 73h23m-12 0V35L44 17m65 56h23m-10 0V34L97 17','none',ink,3)
  +path('M39 20l12-8m49 8l-12-8','none',ink,6)
  +each(6,i=>path(`M${50+i*8} 34v-7m0 39v8M43 ${35+i*5}h-8m62 0h8`,'none',ink,2))
  +rect(43,33,54,35,ink)+rect(49,39,42,23,ember)+rect(54,43,32,15,rust)
  +path('M58 52h7l3-4h12m-12 7h12','none',paper,1.2);
}
function nepal(){
 const house=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${path('M0 8l12-8l15 8h-7l5 13l-25 1z',pale,ink,1.5)}${path('M-3 8L12 0l17 8H9z',ink)}${path('M12 22v-8h5v8m4-13l-4 5l5 3','none',ink,1.5)}</g>`;
 return rect(0,0,140,84,water)+path('M0 55L32 15L50 29L70 7L118 53L140 30V84H0Z',haze)
  +path('M0 63L25 32L55 42L71 29L97 47L117 34L140 42V84H0Z',grey)
  +path('M140 47c-29-1-49 4-65 10c-13 5-13 9 1 9c10 0 17 1 8 7L63 84H17l42-14c-15-2-19-8-8-13c18-9 55-13 89-14z',deep)
  +path('M140 45C118 46 61 51 58 61s45 1 10 17l-17 6','none',water,1.3)
  +house(21,39,.82)+house(88,34,.72)+house(103,61,.85)+path('M0 74l16-6l14 2m67 12l14-3m10-35l11-4','none',ink,1.4);
}
function congo(){
 const walker=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${circle(0,-19,4.1,ink)}${path('M-4-14l8-1l5 15H-6z',ink)}${path('M-3-2l-3 12m10-10l5 10m-4-21l7 5','none',ink,2.3)}${rect(-10,-11,7,9,rust,ink,1,1)}</g>`;
 return rect(0,0,140,84,sand)+path('M0 48l28-18l23 15l39-23l36 24l14-6v44H0z',haze)
  +path('M140 58L104 53L18 84H100Z',pale)+rule(0,65,140,65,grey,1)
  +path('M92 65V25h36v31','none',deep,3)+rect(94,27,32,10,ink)+note(110,34.7,6.5,'BURUNDI',paper,'middle')
  +walker(26,71,1.13)+walker(47,74,.74)+walker(61,67,.86)+walker(76,66,.62)+walker(87,62,.78)
  +path('M112 52h19m-4-3l4 3l-4 3','none',rust,1.6);
}
function brazil(){
 return rect(0,0,140,84,water)+path('M0 67H140V84H0Z',grey)
  +rect(61,14,10,44,ink)+rect(73,14,10,44,ink)+path('M15 61q3-14 20-14q15 0 19 14zM93 52H129q-3 10-18 10q-16 0-18-10zM8 61h123v7H8z',ink)
  +path('M18 73H122m-89 0v-6m38 6v-6m39 6v-6','none',pale,1.3)
  +circle(33,74,3.4,rust)+circle(71,74,3.4,rust)+circle(110,74,3.4,rust)
  +rule(64,18,64,53,water,1)+rule(76,18,76,53,water,1);
}
function claims(){
 const v=[191000,181000], ys=[27,55], sw=112;
 return rect(0,0,140,84,sand)+note(133,13,8.5,'INITIAL CLAIMS',ink,'end')
  +ys.map((y,i)=>rect(13,y,sw*v[i]/191000,8,i?rust:deep)
    +note(17,y+18,8.1,`${i?'LATEST':'REVISED'} · ${v[i].toLocaleString('en-US')}`)).join('')
  +rule(13,23,13,76,ink,1.1)+note(5,72,7,'0');
}
function clipper(){
 const wing=(x)=>rect(x,-9,38,18,blue,paper,.65)+each(5,i=>rule(x+6+i*6,-9,x+6+i*6,9,ink,.7))+rule(x,0,x+38,0,ink,.7);
 return rect(0,0,140,84,ink)+path('M0 62q45-25 100 22H0z',blue)+path('M0 66q45-25 95 18','none',water,2)
  +path('M20 84q3-9 15-12l12 2l-6 5l10 5zM57 84q6-7 17-5l16 5z',deep)
  +dashed('M14 55Q59 70 127 13',paper,1.05,'4 3')+path('M120 14l7-1l-2 7','none',paper,1.2)
  +`<g transform="translate(73 37) rotate(-17)">${wing(-47)}${wing(9)}${rect(-11,-8,22,16,sand,ink)}${oval(4,-8,10,5,paper)}${rule(5,-8,9,-15,paper,1)}</g>`
  +note(134,77,6.6,'SCHEMATIC PATH',paper,'end');
}
function quake(){
 return rect(0,0,140,84,water)+path('M0 0H46l3 8l-7 13l4 6l17 9l-6 7l14 7l-4 5l21 14l16 15H0Z',deep)
  +path('M46 0l3 8l-7 13l4 6l17 9l-6 7l14 7l-4 5l21 14l16 15','none',paper,1.35)
  +circle(65,54,2.5,paper)+note(57,64.5,7,'MACKAY',paper,'end')
  +circle(88,39,13,'none',rust,1.3)+circle(88,39,8,'none',rust,1.3)+circle(88,39,3.8,rust)
  +path('M97 31l9-12h26','none',ink,1.1)+note(130,16,11,'M5.3',ink,'end')
  +path('M91 63h10l4-5l3 12l5-16l5 9h17','none',ink,1.1);
}
function haiti(){
 return rect(0,0,140,84,sand)+path('M0 39L29 24L49 26L62 19L92 36L140 38V63H0Z',haze)
  +path('M0 56h140v28H0z',blue)+path('M0 71h140M5 78h54m38 0h40','none',water,1.1)
  +path('M0 44h17l4-7l16 7l13-6l12 6v16H0zM42 44l3-23h8l3 23M22 43l2-15h7l2 15',ink)
  +path('M1 54h66l-9 9H0z',deep)+each(4,i=>rect(7+i*11,48,6,3,sand))
  +path('M70 52h26l16 12h21v5H101L88 58H70z',ink)+path('M81 58v10m20-5v11m24-7v9','none',ink,1.7)
  +path('M69 45h7V33m0 0h12l-2 5H76','none',rust,1.8)+path('M111 55h20l5-4h-22z',deep);
}

export const scenes={
 '01':{w:480,h:136,draw:kyiv,alt:'Editorial reconstruction: a damaged shopping mall facade with broken glass and a fire engine.'},
 '02':{w:160,h:116,draw:nino,alt:'Schematic equatorial Pacific warm band with WMO forecast through March 2027.'},
 '03':{w:160,h:116,draw:india,alt:'An expanding parliamentary semicircle, labelled proposed, up to 850.'},
 '04':{w:140,h:84,draw:gaza,alt:'A dark floodwater line across displaced families’ tents.'},
 '05':{w:140,h:84,draw:tianjin,alt:'A green train passes cargo cranes.'},
 '06':{w:140,h:84,draw:nvidia,alt:'A generic chip beneath two hearing microphones.'},
 '07':{w:140,h:84,draw:nepal,alt:'The Trishuli bends between damaged hillside houses.'},
 '08':{w:140,h:84,draw:congo,alt:'Adults and children carry belongings toward the Burundi border.'},
 '09':{w:140,h:84,draw:brazil,alt:'The Congress in Brasília with a three-node link indicating coordination.'},
 '10':{w:140,h:84,draw:claims,alt:'Two initial claims bars: 191,000 revised and 181,000 latest, starting at zero.'},
 '11':{w:140,h:84,draw:clipper,alt:'Europa Clipper above a blue Earth limb; the curved path is schematic.'},
 '12':{w:140,h:84,draw:quake,alt:'A marked shallow offshore epicentre near Mackay; schematic coast and trace.'},
 '13':{w:140,h:84,draw:haiti,alt:'Carrefour power station on shore and a harbour pier.'},
};
