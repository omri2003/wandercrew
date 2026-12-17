{
const K=window.TRIP_SLUG||'thai27';
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ---------- language ---------- */
let lang='en';try{lang=localStorage.getItem('wc-lang')||((navigator.language||'').startsWith('he')?'he':'en')}catch(e){}
const T=(s,o)=>{let t=lang==='he'&&HE.ui[s]||s;if(o)for(const k in o)t=t.split('{'+k+'}').join(o[k]);return t};
const EN0=JSON.parse(JSON.stringify({P,R,S,C}));
function overlay(){const he=lang==='he'?HE:null;
 for(const[k,p]of Object.entries(P)){const o=EN0.P[k],h=he?.places?.[k];p.n=h?.n||o.n;p.d=h?.d||o.d;if(o.pt)p.pt=h?.pt||o.pt}
 R.forEach(r=>{const o=EN0.R.find(x=>x.id===r.id),h=he?.routes?.[r.id];r.name=h?.name||o.name;r.sub=h?.sub||o.sub;if(o.warn)r.warn=h?.warn||o.warn;r.days.forEach((d,i)=>{d.t=h?.days?.[i]?.t||o.days[i].t;d.x=h?.days?.[i]?.x||o.days[i].x})});
 for(const[k,s]of Object.entries(S)){const h=he?.safety?.[k];s.n=h?.n||EN0.S[k].n;s.r=h?.r||EN0.S[k].r}
 for(const[k,c]of Object.entries(C))c.l=he?.cats?.[k]||EN0.C[k].l}
const tk=k=>lang==='he'&&HE.tracks?.[k]||k;
const SKIP='#routes,#summary,#days,#stay,#sheet,#map,#levels,#c_acts,#t_bk,#cur,#t_pp,#t_grp,#hpp,#c_rn,#fct,#lang,#grid,#exchips,#friends,#curstyle,#s_pp,#exhint,#dayadd,#toast,#abt,[data-th],script,style';
const oT=new Map(),oA=new Map(),oH={};
function i18nStatic(){
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest(SKIP)||!n.nodeValue.trim()?2:1});let n;
 while(n=w.nextNode()){if(!oT.has(n))oT.set(n,n.nodeValue);const o=oT.get(n),k=o.trim();n.nodeValue=lang==='he'&&HE.ui[k]?o.replace(k,HE.ui[k]):o}
 document.querySelectorAll('[placeholder],[aria-label]').forEach(e=>{if(e.closest(SKIP))return;for(const a of['placeholder','aria-label']){if(!e.hasAttribute(a))continue;if(!oA.has(e))oA.set(e,{});const m=oA.get(e);m[a]??=e.getAttribute(a);e.setAttribute(a,T(m[a]))}});
 document.querySelectorAll('[data-th]').forEach(e=>{const k=e.dataset.th;oH[k]??=e.innerHTML;e.innerHTML=lang==='he'&&HE.html?.[k]||oH[k]});
 document.documentElement.lang=lang;document.documentElement.dir=lang==='he'?'rtl':'ltr';document.title=T('Thailand trip planner');
 $('#lang').textContent=lang==='he'?'English':'עברית';$('#lang').lang=lang==='he'?'en':'he'}

const IC={adv:'<path d="M9 1L3 9h4l-1 6 6-8H8l1-6z"/>',nature:'<path d="M8 1C4.5 4 3 7.5 4.8 10.6 5.6 12 6.8 12.8 7.5 13v2h1v-2c1-.3 2.2-1 3-2.4C13 7.5 11.5 4 8 1z"/>',sight:'<path d="M8 1l2.5 3h-5zM4.5 5h7v1.2h-7zM3.5 7h9v1.2h-9zM4.5 9h1.4v4H4.5zm2.8 0h1.4v4H7.3zm2.8 0h1.4v4h-1.4zM2.5 13.5h11V15h-11z"/>',kosher:'<text x="8" y="12.5" text-anchor="middle" font-size="12" font-weight="700" font-family="Arial" fill="#fff">כ</text>',veg:'<path d="M14 2C7 2 3 6 3 12l-1.5 1.5 1 1L4 13c6 0 10-4 10-11z"/>',hotel:'<path d="M1 4h2v5h11a1 1 0 011 1v4h-2v-2H3v2H1zM4 6h4v2H4z"/>',spa:'<path d="M8 1.5s4.5 5 4.5 8.2a4.5 4.5 0 01-9 0C3.5 6.5 8 1.5 8 1.5z"/>',party:'<path d="M12 1v9.5A2.5 2.5 0 119.5 8H11V4L6.5 5.2v7.3A2.5 2.5 0 114 10H5.5V3z"/>'};
const svg=c=>`<svg viewBox="0 0 16 16" aria-hidden="true">${IC[c]}</svg>`;
const nmh=s=>esc(s).replace(/\(([^()]*[A-Za-z][^()]*)\)/g,'<bdi>($1)</bdi>');
const CK='<svg class="ck" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>',STAR='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.6l1.9 4 4.4.5-3.3 3 .9 4.3L8 11.2l-3.9 2.2.9-4.3-3.3-3 4.4-.5z"/></svg>',OK='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>';
const DC=['#0071E3','#30B158','#FF9500','#AF52DE','#FF2D55','#00A6B4','#8E6E53'];
const ALL=Object.keys(C);
let st={r:'squad',d:null,cats:new Set(ALL),all:false,safe:false,q:'',cur:'USD',tab:'plan'};
let picks=new Set(),notes='',acts={},myRoute=null,me='',plans={};
let firstVisit=true;try{const s=JSON.parse(localStorage.getItem(K+'')||'{}');firstVisit=!s.r;picks=new Set(s.picks||[]);notes=s.notes||'';if(s.r&&(s.r==='custom'||R.some(x=>x.id===s.r)))st.r=s.r;acts=s.acts||{};myRoute=s.vote||null;me=s.me||'';plans=s.plans||{}}catch(e){}
const save=()=>{try{localStorage.setItem(K+'',JSON.stringify({picks:[...picks],notes,r:st.r,acts,vote:myRoute,me,plans}))}catch(e){}};

/* ---------- durations and travel time ---------- */
const HRS={khaolak:13,seacanoe:9,phangnga:8,phiphi:8,angthong:8,kohtao:9,khaosok:24,gibbon:6,maetaeng:4,inthanon:8,ent:7,balloon:3,railay:4,tigercave:2,hanuman:3,wake:2,banyan:3,letsrelax:2,tamarind:3,haadrin:6,hong:4,racha:6,emerald:3,samuiatv:3,phiphidive:3,andamanda:4,crazyhorse:5,cookcm:4,muaythai:3,simon:2,bangla:3,ark:3,nimman:3,phiphiparty:4,sametnangshe:1.5,promthep:1,bigbuddha:1,oldtown:2,nightbazaar:2,sticky:2,doisuthep:2,bottle:3,namuang:2,tarnim:1.5,samuibuddha:1,fisherman:2,nangyuan:2,phranang:2,railayview:1.5,phiphiview:1,tigermt:2};
const CATH={adv:3,nature:2,sight:1.5,kosher:1.5,veg:1,hotel:.5,spa:2,party:3};
const dur=it=>it.h??HRS[it.id]??CATH[P[it.id]?.cat]??1.5;
const ISL=new Set(['phiphi','samui','phangan','tao','andaman']);
const hav=(a,b)=>{const r=Math.PI/180,d1=(b[0]-a[0])*r,d2=(b[1]-a[1])*r,x=Math.sin(d1/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(d2/2)**2;return 12742*Math.asin(Math.sqrt(x))};
function leg(a,b){const A=P[a],B=P[b],km=hav(A.ll,B.ll);let mode='car',min;
 if(km<.4){mode='walk';min=5}
 else if(km>350){mode='plane';min=210}
 else if(A.z!==B.z&&(ISL.has(A.z)||ISL.has(B.z))){mode='boat';min=km/28*60+45}
 else if(ISL.has(A.z)&&km>1.5&&A.z!=='samui'){mode='boat';min=km/25*60+15}
 else if(km<1.5){mode='walk';min=km*1.3/4.5*60}
 else min=km*1.3/(km<15?28:50)*60+5;
 return{km,mode,min:Math.max(5,Math.round(min/5)*5)}}
const LEGI={car:'🚗',boat:'⛴',plane:'✈',walk:'🚶'};
const hm=m=>{m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(Math.round(m%60)).padStart(2,'0')};
const toMin=s=>{const[a,b]=(s||'08:30').split(':').map(Number);return a*60+(b||0)};
const fmtD=m=>m<60?T('{m} min',{m}):m%60?T('{h}h {m}m',{h:Math.floor(m/60),m:m%60}):T('{h}h',{h:m/60});
const gmaps=(a,b,mode)=>`https://www.google.com/maps/dir/?api=1&origin=${P[a].ll.join(',')}&destination=${P[b].ll.join(',')}&travelmode=${mode==='walk'?'walking':'driving'}`;

/* ---------- plans: every route is an editable copy ---------- */
const REG={andaman:{n:'Andaman',z:['phuket','krabi','phiphi','andaman','khaosok'],ch:'chabadPhuket',ht:'patongHotel'},gulf:{n:'Gulf islands',z:['samui','phangan','tao'],ch:'chabadSamui',ht:'centara'},north:{n:'Chiang Mai',z:['cm'],ch:'chabadCM',ht:'shangrila'}};
const VIBES=['adv','nature','sight','spa','party'];
let cust={reg:'andaman',vib:['adv','nature','spa']};
try{const c=JSON.parse(localStorage.getItem(K+'c')||'null');if(c&&REG[c.reg])cust={reg:c.reg,vib:c.vib||cust.vib}}catch(e){}
const saveC=()=>{try{localStorage.setItem(K+'c',JSON.stringify(cust))}catch(e){}};
function genCustom(){const g=REG[cust.reg],by={};
 Object.entries(P).forEach(([id,p])=>{if(g.z.includes(p.z)&&cust.vib.includes(p.cat))(by[p.cat]??=[]).push(id)});
 for(const k in by)by[k].sort((a,b)=>(P[b].pr||0)-(P[a].pr||0));
 const seq=[];let more=true;while(more){more=false;for(const k of cust.vib){if(by[k]?.length){seq.push(by[k].shift());more=true}}}
 const party=seq.filter(id=>P[id].cat==='party'),rest=seq.filter(id=>P[id].cat!=='party'),big=rest.filter(id=>(P[id].pr||0)>=60),small=rest.filter(id=>(P[id].pr||0)<60);
 const days=[[g.ht,g.ch],[g.ch],[],[],[],[],[]];
 for(let d=2;d<7;d++){const b=big.shift();if(b)days[d].push(b);const z=b?P[b].z:null,i=small.findIndex(id=>!z||P[id].z===z);if(i>-1)days[d].push(...small.splice(i,1))}
 for(let d=2;d<7&&small.length;d++)if(days[d].length<2)days[d].push(small.shift());
 party.slice(0,2).forEach((id,i)=>days[[4,2][i]].push(id));
 plans.custom={days:days.map((a,i)=>({start:i===0?'14:00':'08:30',items:a.map(id=>({id}))}))};save()}
const baseRoute=id=>R.find(x=>x.id===id);
function seedPlan(id){const r=baseRoute(id);return{days:r.days.map((d,i)=>({start:i===0?'14:00':'08:30',items:[...(d.tg||[]).map(x=>({id:x})),...Object.entries(d.tr||{}).flatMap(([k,v])=>v.map(x=>({id:x,tr:k})))]}))}}
function plan(id=st.r){if(!plans[id]){if(id==='custom')genCustom();else plans[id]=seedPlan(id)}plans[id].days.forEach(d=>d.items=d.items.filter(it=>P[it.id]));return plans[id]}
const edited=id=>id!=='custom'&&plans[id]&&JSON.stringify(plans[id])!==JSON.stringify(seedPlan(id));
function route(){const p=plan();
 if(st.r==='custom'){const g=REG[cust.reg],all=p.days.flatMap(d=>d.items.map(i=>i.id)),cnt=k=>all.filter(id=>P[id]?.cat===k).length;
  return{id:'custom',custom:1,name:T('Build your own'),sub:T('Your own mix: choose a region and vibes, build the week, then add, move or remove any stop.'),
   fit:{Adventure:Math.min(5,cnt('adv')),Nature:Math.min(5,cnt('nature')),Party:Math.min(5,cnt('party')*2),Chill:Math.min(5,cnt('spa')*2+1),Kosher:5},zones:g.z.filter(z=>S[z]),stay:[g.ht],
   days:p.days.map((d,i)=>({t:i===0?T('Friday: arrive'):i===1?T('Shabbat'):(d.items[0]?P[d.items[0].id].n:T('Free day')),sh:i===1?1:0,x:'',...split(d)}))}}
 const r=baseRoute(st.r);return{...r,days:r.days.map((d,i)=>({...d,...split(p.days[i])}))}}
function split(d){const tg=d.items.filter(i=>!i.tr).map(i=>i.id),tr={};d.items.filter(i=>i.tr).forEach(i=>(tr[i.tr]??=[]).push(i.id));return{tg,tr}}
const routeName=id=>id==='custom'?T('Build your own'):baseRoute(id)?.name||id;
function roles(){const m={};route().days.forEach((d,i)=>{(d.tg||[]).forEach(id=>(m[id]??=[]).push({day:i+1,tr:null}));for(const[k,v]of Object.entries(d.tr||{}))v.forEach(id=>(m[id]??=[]).push({day:i+1,tr:k}))});return m}

/* ---------- undo + toast ---------- */
let undoSnap=null,toastT;
function snap(){undoSnap={r:st.r,p:JSON.stringify(plans[st.r])}}
/* ---------- open / close motion for every popover, menu and fold ---------- */
const EASE='cubic-bezier(.22,1,.36,1)',calmQ=matchMedia('(prefers-reduced-motion:reduce)');
const isOpen=el=>!el.hidden&&!el._closing;
function reveal(el,on,from='translateY(-6px) scale(.97)',base=''){
 if(on?isOpen(el):(el.hidden||el._closing))return;
 el.getAnimations().forEach(a=>a.cancel());el._closing=false;
 if(calmQ.matches){el.hidden=!on;return}
 if(on){el.hidden=false;el.animate([{opacity:0,transform:`${base} ${from}`},{opacity:1,transform:base||'none'}],{duration:240,easing:EASE})}
 else{el._closing=true;const a=el.animate([{opacity:1,transform:base||'none'},{opacity:0,transform:`${base} ${from}`}],{duration:150,easing:'cubic-bezier(.4,0,1,1)'});a.onfinish=()=>{if(el._closing){el.hidden=true;el._closing=false}}}}
function fold(d,open){
 const s=d.querySelector(':scope>summary');if(open===(d._anim?d._to:d.open))return;
 d._anim?.cancel();d._anim=null;d._to=open;const start=d.offsetHeight;
 if(calmQ.matches){d.open=open;return}
 d.open=true;const full=d.offsetHeight;d.open=false;const shut=d.offsetHeight;d.open=true;
 d.style.overflow='hidden';
 const a=d._anim=d.animate({height:[start+'px',(open?full:shut)+'px']},{duration:open?340:240,easing:open?EASE:'cubic-bezier(.4,0,.2,1)'});
 if(open)[...d.children].filter(c=>c!==s).forEach(c=>c.animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],{duration:300,delay:60,easing:EASE,fill:'backwards'}));
 a.onfinish=()=>{d._anim=null;d.open=open;d.style.overflow=''};a.oncancel=()=>{d.style.overflow=''};
 s.setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>{const s=e.target.closest('details>summary');if(!s||e.target.closest('summary button'))return;const d=s.parentElement;e.preventDefault();fold(d,!(d._anim?d._to:d.open))});
function toast(msg,undo){const t=$('#toast');t.innerHTML=`<span>${msg}</span>${undo?`<button type="button" id="undo">${T('Undo')}</button>`:''}`;reveal(t,true,'translateY(18px) scale(.96)','translateX(-50%)');clearTimeout(toastT);toastT=setTimeout(()=>reveal(t,false,'translateY(18px) scale(.96)','translateX(-50%)'),5000)}
$('#toast').addEventListener('click',e=>{if(e.target.id==='undo'&&undoSnap){plans[undoSnap.r]=JSON.parse(undoSnap.p);undoSnap=null;changed();reveal($('#toast'),false,'translateY(18px) scale(.96)','translateX(-50%)')}});
function changed(){save();pushPlan();refreshAll()}
function addTo(id,day){snap();const p=plan();if(p.days[day].items.some(i=>i.id===id&&!i.tr)){toast(T('Already in Day {n}',{n:day+1}));return}p.days[day].items.push({id});st.d=day+1;st.flash=id;changed();setTimeout(()=>st.flash=null,1400);toast(T('Added {p} to Day {n}',{p:esc(P[id].n),n:day+1}),1)}
function removeAt(day,idx){snap();const p=plan(),it=p.days[day].items.splice(idx,1)[0];changed();toast(T('Removed {p}',{p:esc(P[it.id].n)}),1)}

/* ---------- group (Supabase when configured, else this device only) ---------- */
const CFG=Object.assign({},window.TRIP_CONFIG||{}),qs=new URLSearchParams(location.search);if(qs.get('trip'))CFG.tripId=qs.get('trip');
const G={live:false,rows:[],sb:null,err:''};
async function gInit(){if(!(CFG.supabaseUrl&&CFG.supabaseKey&&CFG.tripId))return;
 try{await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js';s.onload=ok;s.onerror=no;document.head.append(s)});
  G.sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey);G.live=true;await gLoad();
  G.sb.channel('trip-'+CFG.tripId).on('postgres_changes',{event:'*',schema:'public',table:'trip_votes',filter:'trip_id=eq.'+CFG.tripId},gLoad).subscribe();
  if(me)gPushMine();$('#livepill').hidden=false}catch(e){G.live=false;G.err=String(e?.message||e)}
 friends()}
async function gLoad(){const{data,error}=await G.sb.from('trip_votes').select('member,kind,item,value').eq('trip_id',CFG.tripId);if(error){G.err=error.message;return}G.rows=data||[];friends();if(st.tab==='explore')explore();panel()}
async function gPut(kind,item,value){if(!G.live||!me)return;const k={trip_id:CFG.tripId,member:me,kind,item};
 const{error}=value==null?await G.sb.from('trip_votes').delete().match(k):await G.sb.from('trip_votes').upsert({...k,value:String(value),updated_at:new Date().toISOString()});if(error)G.err=error.message}
let pushT;const pushPlan=()=>{clearTimeout(pushT);pushT=setTimeout(()=>gPut('plan',st.r,JSON.stringify(plans[st.r])),800)};
function gPushMine(){picks.forEach(id=>gPut('place',id,'1'));if(myRoute)gPut('route','vote',myRoute);Object.keys(plans).forEach(r=>gPut('plan',r,JSON.stringify(plans[r])))}
function gRows(){const who=me||T('You'),mine=[...picks].map(item=>({member:who,kind:'place',item})).concat(myRoute?[{member:who,kind:'route',item:'vote',value:myRoute}]:[]);
 return(G.live?G.rows.filter(r=>r.member!==me):[]).concat(mine)}
const initials=n=>n.trim().split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
const likers=id=>gRows().filter(r=>r.kind==='place'&&r.item===id).map(r=>r.member);
function routeVotes(){const m={};gRows().filter(r=>r.kind==='route').forEach(r=>(m[r.value]??=[]).push(r.member));return m}

/* ---------- photos: Wikipedia lead image + Commons credit, cached ---------- */
const PH={};try{Object.assign(PH,JSON.parse(localStorage.getItem(K+'ph2')||'{}'))}catch(e){}
const savePH=()=>{try{localStorage.setItem(K+'ph2',JSON.stringify(PH))}catch(e){}};
const titles=id=>[W[id],W._zone[P[id].z]].filter(Boolean);
async function wiki(t){if(PH[t]!==undefined)return PH[t];
 let r;try{r=await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(t))}catch(e){photoOff=true;return null}
 try{if(!r.ok)throw 0;const j=await r.json(),src=j.thumbnail?.source;if(!src)throw 0;
  const clean=u=>u.split('?')[0],file=decodeURIComponent(clean(j.originalimage?.source||src).split('/').pop()||'').replace(/^\d+px-/,'');
  let credit='Wikipedia';
  try{const m=await (await fetch(`https://commons.wikimedia.org/w/api.php?action=query&titles=File:${encodeURIComponent(file)}&prop=imageinfo&iiprop=extmetadata&format=json&origin=*`)).json(),x=Object.values(m.query.pages)[0].imageinfo[0].extmetadata;
   const txt=h=>new DOMParser().parseFromString(h||'','text/html').body.textContent.trim();credit=[txt(x.Artist?.value),txt(x.LicenseShortName?.value)].filter(Boolean).join(', ')}catch(e){}
  PH[t]={src:clean(src).replace(/\/\d+px-/,'/500px-'),fb:clean(src),credit,page:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file)}}catch(e){PH[t]=null}
 savePH();return PH[t]}
let photoOff=false;
async function photoFor(id){if(photoOff)return null;for(const t of titles(id)){const p=await wiki(t);if(p)return p}return null}
const io=new IntersectionObserver(es=>es.forEach(async e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const p=await photoFor(e.target.dataset.ph);if(!p)return;
 const img=new Image();img.alt='';img.loading='lazy';img.onload=()=>{e.target.prepend(img);const cr=e.target.querySelector('.cr');if(cr)cr.textContent='© '+p.credit};img.onerror=()=>{if(p.fb&&img.src!==p.fb)img.src=p.fb};img.src=p.src}),{rootMargin:'200px'});
// photos already known are written straight into the HTML, so re-renders keep them
const known=id=>{for(const t of titles(id)){if(PH[t]===undefined)return undefined;if(PH[t])return PH[t]}return null};
const imgHTML=id=>{const p=known(id);return p?`<img src="${esc(p.src)}" alt="" loading="lazy" onerror="if(this.src!=='${esc(p.fb||'')}'&&'${esc(p.fb||'')}')this.src='${esc(p.fb||'')}'">`:''};
const unent=s=>{const t=document.createElement('textarea');t.innerHTML=s||'';return t.value};
const credHTML=id=>{const p=known(id);return p?'© '+esc(unent(p.credit)):''};
const watchPhotos=root=>root.querySelectorAll('[data-ph]').forEach(el=>{if(known(el.dataset.ph)===undefined&&!photoOff)io.observe(el)});

/* ---------- map ---------- */
const map=L.map('map',{zoomSnap:0,zoomDelta:.5,wheelPxPerZoomLevel:110,wheelDebounceTime:12,attributionControl:false,minZoom:5,maxZoom:15,zoomControl:false});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
L.control.zoom({position:'bottomright'}).addTo(map);
L.geoJSON(GEO,{style:f=>({className:f.properties.n==='Thailand'?'th':'nb',weight:1,fillOpacity:1}),interactive:false}).addTo(map);
const lbl=L.layerGroup().addTo(map);
function labels(){lbl.clearLayers();[['Andaman Sea',[8.6,97.2],'sealbl'],['Gulf of Thailand',[10.6,100.6],'sealbl'],['Myanmar',[17.2,97.4],'ctlbl'],['Laos',[19.6,102.3],'ctlbl'],['Cambodia',[12.9,104.4],'ctlbl'],['Malaysia',[5.6,101.8],'ctlbl'],['Bangkok',[13.75,100.5],'ctlbl']].forEach(([t,ll,c])=>L.marker(ll,{icon:L.divIcon({className:c,html:esc(T(t)),iconSize:null}),interactive:false}).addTo(lbl))}
const lay=L.layerGroup().addTo(map),line=L.layerGroup().addTo(map),safe=L.layerGroup();
const LV=['','Calm','Normal care','Extra care','Avoid'],LC=['','#30B158','#FF9F0A','#FF6B2C','#FF3B30'],lv=i=>T(LV[i]);
function safety(){safe.clearLayers();for(const[k,s]of Object.entries(S))L.circle(s.ll,{radius:k==='south'?90000:30000,color:LC[s.lv],weight:1.5,fillColor:LC[s.lv],fillOpacity:.14}).bindTooltip(`${esc(s.n)}: ${lv(s.lv)}`,{className:'sz',direction:'top'}).bindPopup(`<div class="pp" dir="auto"><div class="cat l${s.lv}">${lv(s.lv)}</div><h3>${esc(s.n)}</h3><p>${esc(s.r)}</p></div>`).addTo(safe)}
const dayChips=id=>`<div class="dg">${plan().days.map((_,j)=>`<button type="button" data-addto="${id}" data-day="${j}" style="--dc:${DC[j]}">${j+1}</button>`).join('')}</div>`;
function popup(id,rl){const p=P[id],c=C[p.cat];const where=(rl||[]).map(x=>`${T('Day {n}',{n:x.day})}${x.tr?' · '+tk(x.tr):''}`).join(', '),lk=likers(id);
 return `<div class="pp" dir="${lang==='he'?'rtl':'ltr'}" style="--c:${c.c}"><div class="cat">${esc(c.l)}</div><h3>${nmh(p.n)}</h3>${where?`<div class="meta">${esc(where)}</div>`:''}<p>${esc(p.d)}</p>${p.pt?`<p><b>${esc(p.pt)}</b></p>`:''}<p class="meta">${T('About {h} there',{h:fmtD(Math.round(dur({id})*60))})}${S[p.z]?` · ${T('Area:')} <span class="l${S[p.z].lv}">${lv(S[p.z].lv)}</span>`:''}</p>${lk.length?`<p class="likes">★ ${esc(lk.join(', '))}</p>`:''}<div class="ppadd"><b>${T('Add to day')}</b>${dayChips(id)}</div><button class="btn alt" data-pick="${id}" type="button">${picks.has(id)?'★ '+T('Liked'):'☆ '+T('Like')}</button></div>`}
const mk={};let shown=0;
function draw(){
 lay.clearLayers();line.clearLayers();const rl=roles(),q=st.q.toLowerCase(),pts=[],cell={};shown=0;
 for(const[id,p]of Object.entries(P)){
  const r=rl[id];if(!st.cats.has(p.cat))continue;
  if(!r&&!st.all&&!route().stay.includes(id))continue;
  if(q&&!(p.n+' '+p.d+' '+EN0.P[id].n+' '+EN0.P[id].d).toLowerCase().includes(q))continue;
  const inDay=st.d&&r?.some(x=>x.day===st.d);
  let cls=r?(r.every(x=>x.tr)?'track':'stop'):'extra';if(dropNext)cls+=' drop';
  if(st.d&&!inDay)cls+=' dim';
  if(picks.has(id))cls+=' picked';
  const fd=r?.[0]?.day,col=fd?DC[fd-1]:C[p.cat].c;
  const dd=r?[...new Set(r.map(x=>x.day))]:[],num=r&&!st.d?dd.slice(0,2).join(',')+(dd.length>2?'+':''):(inDay?st.d:'');
  const sz=cls.startsWith('stop')?32:cls.startsWith('extra')?18:26,pt=map.project(p.ll,map.getZoom()),ck=Math.round(pt.x/28)+','+Math.round(pt.y/28),ci=cell[ck]=(cell[ck]||0)+1,off=ci>1?[Math.cos(ci*2.4)*15*Math.sqrt(ci-1),Math.sin(ci*2.4)*15*Math.sqrt(ci-1)]:[0,0];
  const m=L.marker(p.ll,{icon:L.divIcon({className:'',html:`<div class="pin ${cls}" style="--c:${C[p.cat].c};--pd:${Math.min(shown*22,500)}ms">${svg(p.cat)}${num?`<b style="background:${col}">${num}</b>`:''}</div>`,iconSize:[sz,sz],iconAnchor:[sz/2-off[0],sz/2-off[1]]}),zIndexOffset:inDay?1000:r?500:0,title:p.n,keyboard:true}).bindPopup(()=>popup(id,r),{maxWidth:300});
  m.addTo(lay);mk[id]=m;shown++;
  if(!st.d||inDay)pts.push(p.ll);
 }
 // one coloured line per day, through that day's main stops in order
 route().days.forEach((d,i)=>{if(st.d&&st.d!==i+1)return;const s=d.tg.map(id=>P[id].ll);if(s.length>1)L.polyline(s,{color:DC[i],weight:3,opacity:.85,dashArray:'1 7',lineCap:'round',interactive:false}).addTo(line)});
 filterBadge();dropNext=false;
 return pts;
}
let dropNext=false;
function fit(first){dropNext=!calm;const pts=draw();if(!pts.length)return;const b=L.latLngBounds(pts).pad(.2),o={maxZoom:st.d?14:12,paddingTopLeft:[10,60],paddingBottomRight:[10,60]};first||calm?map.fitBounds(b,o):map.flyToBounds(b,{...o,duration:.9,easeLinearity:.15})}
map.getContainer().addEventListener('click',e=>{const a=e.target.closest('[data-addto]');if(a){addTo(a.dataset.addto,+a.dataset.day);map.closePopup();return}const b=e.target.closest('.leaflet-popup [data-pick]');if(b){like(b.dataset.pick);b.textContent=picks.has(b.dataset.pick)?'★ '+T('Liked'):'☆ '+T('Like')}});

/* ---------- filters sheet ---------- */
function changedN(){return (st.cats.size<ALL.length?1:0)+(st.all?1:0)+(st.safe?1:0)}
function filterBadge(){const n=changedN(),b=$('#fct');b.hidden=!n;b.textContent=n;const s=$('#shn');if(s)s.textContent=shown?T('{n} on the map',{n:shown}):T('Nothing matches')}
function sheet(){
 const rl=roles(),n={};for(const[id,p]of Object.entries(P))if(st.all||rl[id]||route().stay.includes(id))n[p.cat]=(n[p.cat]||0)+1;
 $('#sheet').innerHTML=`<header><h3>${T('Filters')}</h3><span class="note" id="shn"></span></header>
 <div class="seg" role="group" aria-label="${T('Which places')}"><button type="button" data-scope="route" aria-pressed="${!st.all}">${T('This route')}</button><button type="button" data-scope="all" aria-pressed="${st.all}">${T('All places')}</button></div>
 <div class="types" role="group" aria-label="${T('Place types')}">${ALL.map(k=>`<div class="ty"><button type="button" data-cat="${k}" aria-pressed="${st.cats.has(k)}"${n[k]?'':' disabled'}><span class="ic" style="--c:${C[k].c}">${svg(k)}</span><span class="nm">${esc(C[k].l)}</span><span class="n">${n[k]||0}</span>${CK}</button><button class="only" type="button" data-only="${k}"${n[k]?'':' disabled'} aria-label="${T('Show only {t}',{t:esc(C[k].l)})}">${T('Only')}</button></div>`).join('')}</div>
 <label class="sw">${T('Safety zones')}<input type="checkbox" id="swsafe" ${st.safe?'checked':''}></label>
 ${st.safe?`<div class="lgd">${[1,2,3,4].map(i=>`<span class="l${i}">${lv(i)}</span>`).join('')}</div>`:''}
 <div class="btns"><button class="btn alt" type="button" data-reset ${changedN()||st.q?'':'disabled'}>${T('Reset')}</button><button class="btn" type="button" data-done>${T('Done')}</button></div>`;
 filterBadge();
}
const openSheet=o=>{reveal($('#sheet'),o,matchMedia('(max-width:860px)').matches?'translateY(24px) scale(.98)':undefined);$('#fb').setAttribute('aria-expanded',o);if(o){sheet();$('#sheet button')?.focus()}};
$('#fb').onclick=()=>openSheet(!isOpen($('#sheet')));
$('#sheet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.cat){const k=b.dataset.cat;st.cats.has(k)?st.cats.delete(k):st.cats.add(k);if(!st.cats.size)st.cats=new Set(ALL)}
 if(b.dataset.only)st.cats=new Set([b.dataset.only]);
 if(b.dataset.scope)st.all=b.dataset.scope==='all';
 if('reset'in b.dataset){st.cats=new Set(ALL);st.all=false;st.q='';$('#q').value='';$('#exq').value='';if(st.safe){st.safe=false;safe.remove()}}
 if('done'in b.dataset){openSheet(false);$('#fb').focus();return}
 const f=b.dataset.cat?`[data-cat="${b.dataset.cat}"]`:b.dataset.scope?`[data-scope="${b.dataset.scope}"]`:null;
 sheet();draw();if(st.tab==='explore')explore();if(f)$('#sheet '+f)?.focus()});
$('#sheet').addEventListener('change',e=>{if(e.target.id==='swsafe'){st.safe=e.target.checked;st.safe?safe.addTo(map):safe.remove();sheet();$('#swsafe').focus()}});
$('#exq').addEventListener('input',e=>{$('#q').value=e.target.value;$('#q').dispatchEvent(new Event('input'))});
$('#q').addEventListener('input',e=>{st.q=e.target.value;if($('#exq').value!==st.q)$('#exq').value=st.q;if(st.q&&!st.all)st.all=true;if(!st.q)st.all=false;draw();if(!$('#sheet').hidden)sheet();if(st.tab==='explore')explore()});
document.addEventListener('click',e=>{if(!e.target.isConnected)return;if(isOpen($('#sheet'))&&!e.target.closest('#sheet,#fb'))openSheet(false);if(isOpen($('#dayadd'))&&!e.target.closest('#dayadd,[data-pickday]'))reveal($('#dayadd'),false)});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(isOpen($('#dayadd'))){reveal($('#dayadd'),false);return}if(isOpen($('#sheet'))){openSheet(false);$('#fb').focus()}});

/* ---------- sliding segmented pills ---------- */
function pills(){document.querySelectorAll('.seg,.cur').forEach(g=>{const on=g.querySelector('button[aria-pressed=true]');let ind=g.querySelector(':scope>.ind');
 if(!on){if(ind)ind.style.opacity=0;return}
 const fresh=!ind;if(fresh){ind=document.createElement('span');ind.className='ind';g.prepend(ind)}
 const x=on.offsetLeft,w=on.offsetWidth,prev=g.dataset.px;
 if(fresh&&prev!=null){ind.style.transition='none';ind.style.width=g.dataset.pw+'px';ind.style.transform=`translateX(${prev}px)`;ind.offsetWidth;ind.style.transition=''}
 ind.style.opacity=1;ind.style.width=w+'px';ind.style.transform=`translateX(${x}px)`;g.dataset.px=x;g.dataset.pw=w})}
new MutationObserver(()=>requestAnimationFrame(pills)).observe(document.body,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
addEventListener('resize',()=>requestAnimationFrame(pills));

/* ---------- tabs ---------- */
const TABS=['plan','explore','friends'];
function setTab(t){const from=TABS.indexOf(st.tab),to=TABS.indexOf(t);st.tab=t;document.body.dataset.tab=t;document.querySelectorAll('[data-tabp]').forEach(b=>{const on=b.dataset.tabp===t;b.setAttribute('aria-selected',on);b.setAttribute('aria-pressed',on)});TABS.forEach(k=>$('#tab-'+k).hidden=k!==t);{const el=$('#tab-'+t);el.classList.remove('slide-r','slide-l');if(from!==to&&!calm){void el.offsetWidth;el.classList.add(to>from?'slide-r':'slide-l')}}if(t==='explore'){if(!st.all){st.all=true;draw()}explore(from!==to);if(matchMedia('(hover:hover)').matches)$('#exq').focus({preventScroll:true})}if(t==='friends')friends()}
document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tabp]');if(!b)return;if(b.dataset.tabp==='explore')st.addDay=null;setTab(b.dataset.tabp)});

/* ---------- plan tab ---------- */
const DURS=[.5,1,1.5,2,3,4,5,6,8,10,13,24];
function panel(){
 const rv=routeVotes(),vc=id=>rv[id]?.length?` · ${T('{n} votes',{n:rv[id].length})}`:'';
 $('#routes').innerHTML=R.map(r=>`<button type="button" role="radio" data-r="${r.id}" aria-pressed="${r.id===st.r}" aria-checked="${r.id===st.r}"><b>${esc(r.name)}</b>${r.pick||vc(r.id)||edited(r.id)?`<small>${[r.pick?`<span class="tagpick">${T('Recommended')}</span>`:'',vc(r.id).replace(/^ · /,''),edited(r.id)?T('edited'):''].filter(Boolean).join(' · ')}</small>`:''}</button>`).join('')+
  `<button type="button" role="radio" data-r="custom" aria-pressed="${st.r==='custom'}" aria-checked="${st.r==='custom'}"><b>${T('Build your own')}</b><small>${T('Pick a region and vibes – we draft the days')}${vc('custom')}</small></button>`;
 const r=route(),p=plan();$('#curstyle').textContent=r.name;
 const bld=r.custom?`<div class="bld"><div class="bl">${T('Region')}</div><div class="seg seg3" role="group" aria-label="${T('Region')}">${Object.entries(REG).map(([k,g])=>`<button type="button" data-reg="${k}" aria-pressed="${cust.reg===k}">${T(g.n)}</button>`).join('')}</div><div class="bl">${T('Vibes')}</div><div class="vibes">${VIBES.map(k=>`<button type="button" class="vb" data-vib="${k}" aria-pressed="${cust.vib.includes(k)}" style="--c:${C[k].c}">${svg(k)}${esc(C[k].l)}</button>`).join('')}</div><button class="btn wide" type="button" data-build>${T('Draft my week')}</button><p class="note">${T('Drafting replaces the current custom days.')}</p></div>`:'';
 const voted=myRoute===r.id;
 $('#summary').innerHTML=bld+`<p>${esc(r.sub)}</p><div class="fit">${Object.entries(r.fit).map(([k,v])=>`<div><span>${T(k)}</span><i role="img" style="--w:${v*20}%" aria-label="${T(k)} ${v}/5"></i></div>`).join('')}</div>
 <div class="zones">${r.zones.map(z=>S[z]?`<span class="zb l${S[z].lv}" title="${esc(S[z].r)}">${esc(S[z].n.split(' (')[0])} · ${lv(S[z].lv)}</span>`:'').join('')}</div>${r.warn?`<div class="warn">${esc(r.warn)}</div>`:''}
 <div class="vote"><button class="btn alt" type="button" data-vote aria-pressed="${voted}">${voted?'✓ '+T('Your vote'):T('Vote for this style')}</button><span class="likes">${rv[r.id]?.length?esc(rv[r.id].join(', ')):''}</span></div>`;
 $('#days').innerHTML=p.days.map((d,i)=>dayHTML(r,d,i)).join('');
 $('#stay').innerHTML=`<b>${T('Where to stay:')}</b> ${r.stay.map(id=>esc(P[id].n)).join('; ')}.`;
 $('#alld').hidden=!st.d;$('#resetplan').hidden=!edited(st.r);
 if(document.activeElement!==$('#notes'))$('#notes').value=notes;
 watchPhotos($('#days'));sortable();
}
function dayHTML(r,d,i){const n=i+1,on=st.d===n,main=d.items.map((it,k)=>({it,k})).filter(x=>!x.it.tr),trk=d.items.map((it,k)=>({it,k})).filter(x=>x.it.tr);
 let t=toMin(d.start),rows='',tv=0;
 main.forEach((x,j)=>{if(j){const l=leg(main[j-1].it.id,x.it.id);t+=l.min;tv+=l.min;rows+=`<li class="leg ${l.mode}" data-legfor="${x.k}">${LEGI[l.mode]} ${fmtD(l.min)} · ${l.km<1?Math.round(l.km*1000)+' m':Math.round(l.km)+' km'}${l.mode==='car'||l.mode==='walk'?` · <a href="${gmaps(main[j-1].it.id,x.it.id,l.mode)}" target="_blank" rel="noopener">${T('Directions')}</a>`:''}</li>`}
  const m=Math.round(dur(x.it)*60);rows+=stopHTML(x.it,i,x.k,`${hm(t)}–${hm(t+m)}`,1);t+=m});
 const end=t,late=end>22*60||end<toMin(d.start),dt=r.days[i];
 const span=main.length?`<span class="span${late?' late':''}" dir="ltr">${hm(toMin(d.start))}–${hm(end)}${late?' ⚠':''}</span>`:'';
 return `<li class="day${on?' on':''}" style="--dc:${DC[i]}"><button class="dhd" type="button" data-day="${n}" aria-expanded="${on}"><span class="dnum">${n}</span><span><b>${esc(dt.t)}${dt.sh&&!/shabbat|שבת/i.test(dt.t)?`<span class="sabbath">${T('Shabbat')}</span>`:''}</b><small>${main.length?T(main.length===1?'{n} stop':'{n} stops',{n:main.length})+(tv?' · '+T('{t} travel',{t:fmtD(tv)}):''):T('Free day')}${late?' · '+T('Long day – consider moving a stop'):''}</small></span>${span}</button>
 <div class="dwrap"><div><div class="dbody">${dt.x?`<p class="dmeta">${esc(dt.x)}</p>`:''}<div class="dmeta"><label>${T('Start')} <input type="time" value="${d.start}" data-start="${i}" aria-label="${T('Day {n} start time',{n})}"></label>${main.length>1?`<a href="https://www.google.com/maps/dir/${main.map(x=>P[x.it.id].ll.join(',')).join('/')}" target="_blank" rel="noopener">${T('Open day in Google Maps')}</a>`:''}</div>
 <ol class="tl" data-tl="${i}">${rows}</ol>
 ${trk.length?`<div class="trklbl">${T('Optional / split tracks')}</div><ol class="tl" data-tl="${i}" data-trk="1">${trk.map(x=>stopHTML(x.it,i,x.k,tk(x.it.tr))).join('')}</ol>`:''}
 <div class="addday"><button type="button" data-explorefor="${i}">+ ${T('Add a place')}</button></div></div></div></div></li>`}
function stopHTML(it,day,k,sub,isTime){const p=P[it.id],h=dur(it);
 return `<li class="stop${it.tr?' trk':''}${st.flash===it.id?' flash':''}" data-day="${day}" data-k="${k}" style="--c:${C[p.cat].c}"><span class="grip" aria-hidden="true" title="${T('Drag to reorder')}">⠿</span><span class="thumb" data-ph="${it.id}">${svg(p.cat)}${imgHTML(it.id)}</span>
 <span class="sinfo"><button type="button" class="go" data-go="${it.id}">${nmh(p.n)}</button><small>${isTime?`<span dir="ltr">${esc(sub)}</span>`:esc(sub)}${likers(it.id).length?' · ★'+likers(it.id).length:''}</small>
 <span class="sact"><select class="dur" data-dur="${day}:${k}" aria-label="${T('How long at {p}',{p:esc(p.n)})}">${[...new Set([...DURS,h])].sort((a,b)=>a-b).map(x=>`<option value="${x}"${x===h?' selected':''}>${x<1?x*60+T('m'):x+T('h')}</option>`).join('')}</select><select class="mv" data-mv="${day}:${k}" aria-label="${T('Move {p}',{p:esc(p.n)})}"><option value="">${T('Move to…')}</option>${plan().days.map((_,j)=>j===day?'':`<option value="${j}">${T('Day {n}',{n:j+1})}</option>`).join('')}</select></span></span><button class="x" type="button" data-rm="${day}:${k}" aria-label="${T('Remove {p}',{p:esc(p.n)})}">✕</button></li>`}
function sortable(){if(!window.Sortable)return;document.querySelectorAll('#days .tl').forEach(el=>Sortable.create(el,{group:'day'+el.dataset.tl,handle:'.grip',draggable:'.stop',animation:150,ghostClass:'sortable-ghost',
 onEnd:e=>{const p=plan(),d=+e.to.dataset.tl,old=JSON.parse(JSON.stringify(p.days[d].items)),items=[];snap();
  document.querySelectorAll(`#days .tl[data-tl="${d}"]`).forEach(l=>l.querySelectorAll('.stop').forEach(s=>{const it={...old[+s.dataset.k]};if(l.dataset.trk)it.tr??='Optional';else delete it.tr;items.push(it)}));
  p.days[d].items=items;changed();toast(T('Moved {p}',{p:esc(P[old[+e.item.dataset.k].id].n)}),1)}}))}
$('#days').addEventListener('change',e=>{const s=e.target,p=plan();
 if(s.dataset.dur){const[d,k]=s.dataset.dur.split(':').map(Number);p.days[d].items[k].h=+s.value;changed()}
 if(s.dataset.mv&&s.value!==''){snap();const[d,k]=s.dataset.mv.split(':').map(Number),it=p.days[d].items.splice(k,1)[0];p.days[+s.value].items.push(it);st.d=+s.value+1;changed();toast(T('Moved {p} to Day {n}',{p:esc(P[it.id].n),n:+s.value+1}),1)}
 if(s.dataset.start){p.days[+s.dataset.start].start=s.value||'08:30';changed()}});
$('.panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.r){st.r=b.dataset.r;st.d=null;save();fold($('#stylepick'),false);refreshAll();fit();return}
 if(b.dataset.day&&b.classList.contains('dhd')){const n=+b.dataset.day;st.d=st.d===n?null:n;document.querySelectorAll('#days .day').forEach((li,i)=>{const on=st.d===i+1;li.classList.toggle('on',on);li.querySelector('.dhd').setAttribute('aria-expanded',on)});$('#alld').hidden=!st.d;fit();setTimeout(()=>{document.querySelector('.day.on')?.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})},calm?0:380);return;$(`.dhd[data-day="${n}"]`)?.focus();document.querySelector('.day.on')?.scrollIntoView({block:'nearest',behavior:'smooth'});return}
 if(b.dataset.go){goTo(b.dataset.go);return}
 if(b.dataset.rm){const[d,k]=b.dataset.rm.split(':').map(Number);removeAt(d,k);return}
 if(b.dataset.explorefor){st.addDay=+b.dataset.explorefor;setTab('explore');$('.panel').scrollTop=0;return}
 if('addchg'in b.dataset){st.addDay=null;explore();return}
 if(b.dataset.pick){like(b.dataset.pick);return}
 if(b.dataset.pickday){openDayAdd(b,b.dataset.pickday);return}
 if('vote'in b.dataset){myRoute=myRoute===st.r?null:st.r;save();gPut('route','vote',myRoute);panel();$('[data-vote]')?.focus()}
 if(b.id==='alld'){st.d=null;panel();fit()}
 if(b.id==='resetplan'){snap();plans[st.r]=seedPlan(st.r);changed();toast(T('Back to the original plan'),1)}
 if(b.id==='copy')copyPlan(b);
 if(b.dataset.reg){cust.reg=b.dataset.reg;saveC();snap();genCustom();st.d=null;changed();$(`[data-reg="${cust.reg}"]`)?.focus()}
 if(b.dataset.vib){const k=b.dataset.vib;cust.vib=cust.vib.includes(k)?cust.vib.filter(x=>x!==k):[...cust.vib,k];if(!cust.vib.length)cust.vib=[k];saveC();panel();$(`[data-vib="${k}"]`)?.focus()}
 if('build'in b.dataset){snap();genCustom();st.d=null;changed();toast(T('Week drafted'),1)}
 if(b.dataset.friendplan){const[m,rid]=JSON.parse(b.dataset.friendplan),row=G.rows.find(x=>x.kind==='plan'&&x.member===m&&x.item===rid);if(row){st.r=rid;snap();plans[rid]=JSON.parse(row.value);st.d=null;setTab('plan');changed();fit();toast(T('Loaded {m}’s plan',{m:esc(m)}),1)}}
 if(b.id==='gsave'){const n=$('#gme').value.trim().slice(0,40);if(n){const old=me;me=n;save();if(G.live&&old&&old!==n)G.sb.from('trip_votes').delete().match({trip_id:CFG.tripId,member:old}).then(gPushMine);else gPushMine();friends()}}
});
$('#notes').addEventListener('input',e=>{notes=e.target.value;save()});
async function copyPlan(b){const r=route(),p=plan(),txt=`${T('Thailand trip')} – ${r.name}\n\n`+p.days.map((d,i)=>{let t=toMin(d.start);const main=d.items.filter(x=>!x.tr);return `${T('Day {n}',{n:i+1})}: ${r.days[i].t}\n`+main.map((it,j)=>{if(j)t+=leg(main[j-1].id,it.id).min;const s=`  ${hm(t)} ${P[it.id].n}`;t+=Math.round(dur(it)*60);return s}).join('\n')}).join('\n\n')+(notes?`\n\n${T('Notes')}: ${notes}`:'');
 try{await navigator.clipboard.writeText(txt);b.textContent=T('Copied')}catch(_){const t=$('#notes');t.value=txt;t.select();b.textContent=T('Selected – press Ctrl+C')}setTimeout(()=>b.textContent=T('Copy itinerary'),1800)}
function goTo(id){let m=mk[id];if(!m){st.all=true;st.cats=new Set(ALL);draw();m=mk[id]}if(m){const z=Math.max(map.getZoom(),11);calm?map.setView(m.getLatLng(),z):map.flyTo(m.getLatLng(),z,{duration:.7});setTimeout(()=>m.openPopup(),calm?50:750)}if(matchMedia('(max-width:860px)').matches)$('.mapwrap').scrollIntoView({behavior:'smooth'})}
function like(id){picks.has(id)?picks.delete(id):picks.add(id);save();gPut('place',id,picks.has(id)?'1':null);mk[id]?.getElement()?.firstChild?.classList.toggle('picked',picks.has(id));document.querySelectorAll(`.panel [data-pick="${id}"]`).forEach(b=>{b.setAttribute('aria-pressed',picks.has(id));if(b.classList.contains('liketxt'))b.textContent=picks.has(id)?'★':'☆'})}

/* ---------- explore tab ---------- */
function explore(enter){
 $('#exhint').innerHTML=st.addDay!=null?`<b>${T('Adding to Day {n}',{n:st.addDay+1})}</b><button class="linkbtn" type="button" data-addchg>${T('Change')}</button>`:T('Tap + on a place, then pick a day.');
 const ex=st.cats.size<ALL.length?st.cats:new Set(),rl=roles(),q=st.q.toLowerCase(),cnt={};Object.values(P).forEach(p=>cnt[p.cat]=(cnt[p.cat]||0)+1);
 $('#exchips').innerHTML=`<button type="button" data-exc="" aria-pressed="${!ex.size}">${T('All')} <small>${Object.keys(P).length}</small></button>`+ALL.map(k=>`<button type="button" data-exc="${k}" aria-pressed="${ex.has(k)}" style="--c:${C[k].c}"><i></i>${esc(C[k].l)} <small>${cnt[k]||0}</small></button>`).join('');
 const ids=Object.keys(P).filter(id=>(!ex.size||ex.has(P[id].cat))&&(!q||(P[id].n+' '+P[id].d+' '+EN0.P[id].n).toLowerCase().includes(q)))
  .sort((a,b)=>likers(b).length-likers(a).length||(!!rl[b])-(!!rl[a])||(P[b].pr||0)-(P[a].pr||0));
 $('#grid').innerHTML=ids.length?ids.map(id=>{const p=P[id],c=C[p.cat],r=rl[id],lk=likers(id);
  return `<article class="card2" style="--c:${c.c}"><button class="ph" type="button" data-go="${id}" data-ph="${id}" aria-label="${T('Show {p} on the map',{p:esc(p.n)})}">${svg(p.cat)}${r?`<span class="inday">${T('Day {n}',{n:[...new Set(r.map(x=>x.day))].join(', ')})}</span>`:''}<span class="cr">${credHTML(id)}</span>${imgHTML(id)}</button>
  <div class="body"><span class="cat">${esc(c.l)}</span><h4>${nmh(p.n)}</h4><span class="meta">${p.pt?esc(p.pt.replace(/ \((est|הערכה)\.?\)/,''))+' · ':''}${fmtD(Math.round(dur({id})*60))}${S[p.z]?` · <span class="l${S[p.z].lv}">●</span> ${esc(S[p.z].n.split(' (')[0])}`:''}</span>${lk.length?`<span class="likes">★ ${esc(lk.slice(0,4).join(', '))}${lk.length>4?' +'+(lk.length-4):''}</span>`:''}
  <div class="row"><button class="btn" type="button" data-pickday="${id}">+ ${st.addDay!=null?T('Day {n}',{n:st.addDay+1}):T('Add to day')}</button><button class="star liketxt" type="button" data-pick="${id}" aria-pressed="${picks.has(id)}" aria-label="${T('Like {p}',{p:esc(p.n)})}">${picks.has(id)?'★':'☆'}</button></div></div></article>`}).join(''):`<p class="note">${T('Nothing matches')}</p>`;
 watchPhotos($('#grid'));
 const g=$('#grid');g.classList.remove('stagger');if(enter&&!calm){g.querySelectorAll('.card2').forEach((c,i)=>c.style.setProperty('--i',Math.min(i,14)));void g.offsetWidth;g.classList.add('stagger')}
}
$('#exchips').addEventListener('click',e=>{const b=e.target.closest('[data-exc]');if(!b)return;const k=b.dataset.exc;if(!k)st.cats=new Set(ALL);else if(st.cats.size===ALL.length)st.cats=new Set([k]);else{st.cats.has(k)?st.cats.delete(k):st.cats.add(k);if(!st.cats.size)st.cats=new Set(ALL)}
 explore();draw();if(isOpen($('#sheet')))sheet()});
function openDayAdd(btn,id){if(st.addDay!=null){addTo(id,st.addDay);explore();return}const d=$('#dayadd'),r=btn.getBoundingClientRect();d.innerHTML=`<h4>${T('Add {p} to…',{p:esc(P[id].n)})}</h4>${dayChips(id)}`;d.hidden=true;d._closing=false;
 const w=248,x=Math.min(Math.max(8,r.left+r.width/2-w/2),innerWidth-w-8),y=r.bottom+8+120>innerHeight?r.top-130:r.bottom+8;d.style.left=x+'px';d.style.top=y+'px';d.style.transformOrigin=y<r.top?'bottom center':'top center';reveal(d,true,y<r.top?'translateY(6px) scale(.95)':'translateY(-6px) scale(.95)');d.querySelector('button')?.focus()}
$('#dayadd').addEventListener('click',e=>{const b=e.target.closest('[data-addto]');if(b){st.addDay=+b.dataset.day;addTo(b.dataset.addto,+b.dataset.day);reveal($('#dayadd'),false);explore()}});

/* ---------- friends tab ---------- */
function friends(){
 const rows=gRows(),members=[...new Set(rows.map(r=>r.member))],rv=routeVotes(),rmax=Math.max(1,...Object.values(rv).map(a=>a.length));
 const cnt={};rows.filter(r=>r.kind==='place').forEach(r=>(cnt[r.item]??=[]).push(r.member));
 const top=Object.entries(cnt).filter(([id])=>P[id]).sort((a,b)=>b[1].length-a[1].length).slice(0,15);
 const fp=G.live?G.rows.filter(r=>r.kind==='plan'&&r.member!==me):[];
 const status=G.live?`<b>●</b> ${T('Live')} · ${T('{n} people',{n:members.length})}`:T('Only you, on this device. Friends join once the page is on GitHub Pages with Supabase.');
 $('#friends').innerHTML=`<p class="gstat">${status}</p>
 <div class="gname"><input id="gme" maxlength="40" placeholder="${T('Your name')}" aria-label="${T('Your name')}" value="${esc(me)}"><button class="btn" type="button" id="gsave">${me?T('Update'):T('Join')}</button></div>
 <div class="gsec">${T('Trip style votes')}</div><div class="gl">${Object.keys(rv).length?Object.entries(rv).sort((a,b)=>b[1].length-a[1].length).map(([id,ws])=>`<div class="gbar" title="${esc(ws.join(', '))}"><span>${esc(routeName(id))}</span><i style="--w:${ws.length/rmax*100}%"></i><b>${ws.length}</b></div>`).join(''):`<p class="note" style="padding:10px 12px;margin:0">${T('No votes yet – tap “Vote for this style” on a route.')}</p>`}</div>
 <div class="gsec">${T('Most wanted places')}</div><div class="gl">${top.length?top.map(([id,ws])=>`<button class="gp" type="button" data-go="${id}" style="--c:${C[P[id].cat].c}"><i></i><span>${nmh(P[id].n)}</span><span class="who">${ws.slice(0,5).map(w=>`<span title="${esc(w)}">${esc(initials(w))}</span>`).join('')}</span><b>${ws.length}</b></button>`).join(''):`<p class="note" style="padding:10px 12px;margin:0">${T('Like places in Explore to vote for them.')}</p>`}</div>
 <div class="gsec">${T('Friends’ plans')}</div><div class="gl">${fp.length?fp.map(r=>`<div class="fplan"><span><b>${esc(r.member)}</b> · ${esc(routeName(r.item))}</span><button class="btn alt" type="button" data-friendplan='${esc(JSON.stringify([r.member,r.item]))}'>${T('Load')}</button></div>`).join(''):`<p class="note" style="padding:10px 12px;margin:0">${G.live?T('When friends edit a plan, it shows up here.'):T('Shared plans appear here once group sync is on.')}</p>`}</div>
 ${G.err?`<p class="note">${T('Sync problem:')} ${esc(G.err)}</p>`:''}`}
$('#friends').addEventListener('keydown',e=>{if(e.target.id==='gme'&&e.key==='Enter')$('#gsave').click()});

/* ---------- safety cards ---------- */
const levels=()=>$('#levels').innerHTML=Object.values(S).sort((a,b)=>a.lv-b.lv).map(s=>`<div class="card lvl"><span class="tag l${s.lv}">${lv(s.lv)}</span><h3>${esc(s.n)}</h3><p>${esc(s.r)}</p></div>`).join('');

/* ---------- calculator ---------- */
const v=id=>Math.max(0,+$(id).value||0),CI=()=>[...document.querySelectorAll('#costs .f input,#costs .f select,#r_thb,#r_ils')];
function saveCI(){try{const o={};CI().forEach(e=>o[e.id]=e.value);localStorage.setItem(K+'ci',JSON.stringify(o))}catch(e){}}
try{const o=JSON.parse(localStorage.getItem(K+'ci')||'{}');CI().forEach(e=>{if(o[e.id]!=null)e.value=o[e.id]})}catch(e){}
function actList(){const r=route(),seen=new Set(),out=[];r.days.forEach(d=>{(d.tg||[]).forEach(id=>P[id].pr&&!seen.has(id)&&(seen.add(id),out.push([id,true])));Object.values(d.tr||{}).flat().forEach(id=>P[id].pr&&!seen.has(id)&&(seen.add(id),out.push([id,false])))});return out}
function calcRows(){const ppl=v('#c_ppl')||1;$('#c_rn').textContent=route().name;
 $('#c_acts').innerHTML=actList().map(([id,tg])=>{const s=acts[st.r+'|'+id]||{on:true,pr:P[id].pr},nn=Math.min(s.n??(tg?ppl:3),ppl);return `<tr data-a="${id}" data-tg="${+tg}"><td><input type="checkbox" aria-label="${T('Book {p}',{p:esc(P[id].n)})}" ${s.on?'checked':''}></td><td>${nmh(P[id].n)}<div class="note">${esc(P[id].pt||'')}${tg?'':' · '+T('split track')}</div></td><td><input type="number" min="0" value="${s.pr}" aria-label="${T('Price per person')}"></td><td><input type="number" min="0" value="${nn}" aria-label="${T('People going')}"></td></tr>`}).join('')}
function calc(){calcRows();sum()}
function sum(){
 const ppl=v('#c_ppl')||1,nts=v('#c_nts'),days=nts+1,vans=Math.ceil(ppl/6),FX={USD:1,THB:v('#r_thb'),ILS:v('#r_ils')};
 let act=0;$('#c_acts').querySelectorAll('tr').forEach(tr=>{const[c,p,n]=tr.querySelectorAll('input'),d=tr.dataset.tg==='1'?ppl:3,a={on:c.checked,pr:+p.value||0};if(+n.value!==Math.min(d,ppl))a.n=+n.value;acts[st.r+'|'+tr.dataset.a]=a;if(c.checked)act+=(+p.value||0)*(+n.value||0)});save();saveCI();
 const kos=Math.min(v('#c_kos'),ppl),parts=[
  ['Stay',v('#c_rms')*nts*v('#c_room')],
  ['Food',(kos*v('#c_kfd')+(ppl-kos)*v('#c_ofd'))*days+kos*v('#c_sh')],
  ['Activities',act],
  ['Vans & transfers',vans*(v('#c_van')*v('#c_vd')+v('#c_xfer')*2)],
  ['Boats & park fees',(v('#c_fer')+v('#c_park'))*ppl],
  ['Nights out',v('#c_pn')*Math.min(v('#c_pp'),ppl)*v('#c_pnp')],
  ['Insurance, SIM, tips',(v('#c_ins')+v('#c_sim')+(v('#c_tip')+v('#c_ldr'))*days)*ppl]];
 const sub=parts.reduce((a,p)=>a+p[1],0),buf=sub*v('#c_buf')/100;parts.push(['Buffer',buf]);
 const tot=sub+buf,max=Math.max(...parts.map(p=>p[1]),1),f=x=>{const n=Math.round(x*FX[st.cur]);return st.cur==='USD'?'$'+n.toLocaleString():(st.cur==='ILS'?'₪':'฿')+n.toLocaleString()};
 $('#t_pp').textContent=f(tot/ppl);$('#s_pp').textContent=f(tot/ppl);if(document.activeElement!==$('#s_ppl'))$('#s_ppl').value=ppl;$('#t_grp').textContent=T('per person · {t} for {n} people',{t:f(tot),n:ppl});$('#hpp').textContent=Math.round(tot/ppl).toLocaleString();
 $('#t_bk').innerHTML=parts.map(([k,x])=>`<div><span>${T(k)}</span><i style="--w:${x/max*100}%"></i><span>${f(x/ppl)}</span></div>`).join('')+`<p class="note">${T(vans>1?'Per person. {v} vans for {n} people.':'Per person. {v} van for {n} people.',{v:vans,n:ppl})}</p>`;
 $('#cur').innerHTML=['USD','ILS','THB'].map(c=>`<button type="button" data-c="${c}" aria-pressed="${c===st.cur}">${c}</button>`).join('');
}
$('#c_tier').onchange=e=>{if(e.target.value)$('#c_room').value=e.target.value;sum()};
document.querySelector('#costs').addEventListener('input',e=>{const id=e.target.id;if(id==='c_room')$('#c_tier').value='';if(id==='c_ppl'){$('#c_rms').value=Math.ceil((v('#c_ppl')||1)/2);calcRows()}sum()});
const setPpl=(n,typed)=>{n=Math.max(1,Math.min(40,Math.round(n)||1));$('#c_ppl').value=n;$('#c_ppl').dispatchEvent(new Event('input',{bubbles:true}));if(!typed)$('#s_ppl').value=n};
$('#strip').addEventListener('click',e=>{const b=e.target.closest('[data-pp]');if(b)setPpl(v('#c_ppl')+ +b.dataset.pp)});
$('#s_ppl').addEventListener('input',e=>{if(+e.target.value>=1)setPpl(+e.target.value,true)});
$('#s_ppl').addEventListener('blur',e=>{e.target.value=v('#c_ppl')});
$('#cur').addEventListener('click',e=>{const b=e.target.closest('button');if(b){st.cur=b.dataset.c;sum()}});

/* ---------- theme: the new colour spills out from the button ---------- */
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
function themeLabel(){$('#theme').setAttribute('aria-label',isDark()?T('Switch to light mode'):T('Switch to dark mode'))}
$('#theme').addEventListener('click',e=>{const next=isDark()?'light':'dark',apply=()=>{document.documentElement.dataset.theme=next;try{localStorage.setItem('wc-theme',next)}catch(_){}themeLabel()};
 if(!document.startViewTransition||calm){apply();return}
 const r=e.currentTarget.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 document.startViewTransition(apply).ready.then(()=>document.documentElement.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:650,easing:'cubic-bezier(.22,1,.36,1)',pseudoElement:'::view-transition-new(root)'}))});

/* ---------- boot ---------- */
function refreshAll(){panel();draw();calc();if(st.tab==='explore')explore();if(st.tab==='friends')friends();if(!$('#sheet').hidden)sheet()}
function render(){requestAnimationFrame(pills);overlay();i18nStatic();themeLabel();labels();safety();levels();map.closePopup();refreshAll()}
$('#lang').onclick=()=>{lang=lang==='he'?'en':'he';try{localStorage.setItem('wc-lang',lang)}catch(e){}render()};
render();if(firstVisit)$('#stylepick').open=true;fit(true);gInit();requestAnimationFrame(pills);
window.addEventListener('resize',()=>map.invalidateSize());
map.on('zoomend',()=>draw());
}
