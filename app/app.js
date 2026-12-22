{
const K=window.TRIP_SLUG||'thai27';
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ---------- language ---------- */
let lang='en';try{lang=localStorage.getItem('wc-lang')||((navigator.language||'').startsWith('he')?'he':'en')}catch(e){}
const T=(s,o)=>{let t=lang==='he'&&HE.ui[s]||s;if(o)for(const k in o)t=t.split('{'+k+'}').join(o[k]);return t};
const EN0=JSON.parse(JSON.stringify({P,R,S,C}));
function overlay(){const he=lang==='he'?HE:null;
 for(const[k,p]of Object.entries(P)){const o=EN0.P[k],h=he?.places?.[k];p.n=h?.n||(he&&p.hn)||o.n;p.d=h?.d||o.d;if(o.pt)p.pt=h?.pt||o.pt}
 R.forEach(r=>{const o=EN0.R.find(x=>x.id===r.id),h=he?.routes?.[r.id];r.name=h?.name||o.name;r.sub=h?.sub||o.sub;if(o.warn)r.warn=h?.warn||o.warn;r.days.forEach((d,i)=>{d.t=h?.days?.[i]?.t||o.days[i].t;d.x=h?.days?.[i]?.x||o.days[i].x})});
 for(const[k,s]of Object.entries(S)){const h=he?.safety?.[k];s.n=h?.n||EN0.S[k].n;s.r=h?.r||EN0.S[k].r}
 for(const[k,c]of Object.entries(C))c.l=he?.cats?.[k]||EN0.C[k].l}
const tk=k=>lang==='he'&&Object.hasOwn(HE.tracks||{},k)&&HE.tracks[k]||k;
const SKIP='#hcost,#copy,#routes,#tpls,#bld,#summary,#days,#t_days,#osmstat,#osmpers,#exmore,#findb,#stay,#sheet,#map,#levels,#c_acts,#t_bk,#cur,#t_pp,#t_grp,#hpp,#c_rn,#fct,#lang,#grid,#exchips,#friends,#curstyle,#s_pp,#exhint,#ways1,#ways2,#full,#dayadd,#toast,#abt,.tl,[data-th],script,style';
const oT=new Map(),oA=new Map(),oH={};
function i18nStatic(){
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest(SKIP)||!n.nodeValue.trim()?2:1});let n;
 while(n=w.nextNode()){if(!oT.has(n))oT.set(n,n.nodeValue);const o=oT.get(n),k=o.trim();n.nodeValue=lang==='he'&&HE.ui[k]?o.replace(k,HE.ui[k]):o}
 document.querySelectorAll('[placeholder],[aria-label]').forEach(e=>{if(e.closest(SKIP))return;for(const a of['placeholder','aria-label']){if(!e.hasAttribute(a))continue;if(!oA.has(e))oA.set(e,{});const m=oA.get(e);m[a]??=e.getAttribute(a);e.setAttribute(a,T(m[a]))}});
 document.querySelectorAll('[data-th]').forEach(e=>{const k=e.dataset.th;oH[k]??=e.innerHTML;e.innerHTML=lang==='he'&&HE.html?.[k]||oH[k]});
 document.documentElement.lang=lang;document.documentElement.dir=lang==='he'?'rtl':'ltr';document.title=T('Thailand trip planner');
 $('#lang').textContent=lang==='he'?'English':'עברית';$('#lang').lang=lang==='he'?'en':'he'}

const IC={air:'<path d="M15 9.2v-1.4L9.5 4.6V1.5a1.5 1.5 0 00-3 0v3.1L1 7.8v1.4l5.5-1.6v3.3L5 12v1.1l3-.8 3 .8V12l-1.5-1.1V7.6z"/>',sea:'<path d="M1 10c1.6 0 2.4-1.2 3.5-1.2S6.4 10 8 10s2.4-1.2 3.5-1.2S13.4 10 15 10v2c-1.6 0-2.4-1.2-3.5-1.2S9.6 12 8 12s-2.4-1.2-3.5-1.2S2.6 12 1 12zM1 6c1.6 0 2.4-1.2 3.5-1.2S6.4 6 8 6s2.4-1.2 3.5-1.2S13.4 6 15 6v2c-1.6 0-2.4-1.2-3.5-1.2S9.6 8 8 8 5.6 6.8 4.5 6.8 2.6 8 1 8z"/>',adv:'<path d="M9 1L3 9h4l-1 6 6-8H8l1-6z"/>',nature:'<path d="M8 1C4.5 4 3 7.5 4.8 10.6 5.6 12 6.8 12.8 7.5 13v2h1v-2c1-.3 2.2-1 3-2.4C13 7.5 11.5 4 8 1z"/>',sight:'<path d="M8 1l2.5 3h-5zM4.5 5h7v1.2h-7zM3.5 7h9v1.2h-9zM4.5 9h1.4v4H4.5zm2.8 0h1.4v4H7.3zm2.8 0h1.4v4h-1.4zM2.5 13.5h11V15h-11z"/>',kosher:'<text x="8" y="12.5" text-anchor="middle" font-size="12" font-weight="700" font-family="Arial" fill="#fff">כ</text>',veg:'<path d="M14 2C7 2 3 6 3 12l-1.5 1.5 1 1L4 13c6 0 10-4 10-11z"/>',hotel:'<path d="M1 4h2v5h11a1 1 0 011 1v4h-2v-2H3v2H1zM4 6h4v2H4z"/>',spa:'<path d="M8 1.5s4.5 5 4.5 8.2a4.5 4.5 0 01-9 0C3.5 6.5 8 1.5 8 1.5z"/>',pier:'<path d="M2 9l1.6 4h8.8L14 9 8 7.2zM4 7.2V4h3V2h2v2h3v3.2L8 6z"/>',party:'<path d="M12 1v9.5A2.5 2.5 0 119.5 8H11V4L6.5 5.2v7.3A2.5 2.5 0 114 10H5.5V3z"/>'};
const svg=c=>`<svg viewBox="0 0 16 16" aria-hidden="true">${IC[c]}</svg>`;
const nmh=s=>esc(s).replace(/\(([^()]*[A-Za-z][^()]*)\)/g,'<bdi>($1)</bdi>');
const CK='<svg class="ck" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>',STAR='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.6l1.9 4 4.4.5-3.3 3 .9 4.3L8 11.2l-3.9 2.2.9-4.3-3.3-3 4.4-.5z"/></svg>',OK='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>';
const DC=['#0071E3','#30B158','#FF9500','#AF52DE','#FF2D55','#00A6B4','#8E6E53'];
const ALL=Object.keys(C);
let st={r:'mine',d:null,cats:new Set(ALL),all:false,safe:false,q:'',cur:'USD',tab:'plan',src:'all',view:true,tpl:null,build:false,sort:'rec',price:''};
let picks=new Set(),notes='',acts={},myRoute=null,me='',plans={};
const OSMID=/^osm_[nwr]\d+$/,knownId=id=>typeof id==='string'&&(Object.hasOwn(P,id)||OSMID.test(id));
/* plans come from friends and from storage: rebuild them from the fields the app uses, or reject (null) */
function cleanSnap(o){if(!o||typeof o.n!=='string'||!Object.hasOwn(C,o.cat)||!Array.isArray(o.ll)||o.ll.length!==2||!o.ll.every(Number.isFinite))return null;
 return{n:o.n,cat:o.cat,ll:o.ll,z:typeof o.z==='string'&&/^[a-z]*$/.test(o.z)&&!(o.z in{})?o.z:''}}
function cleanPlan(o){if(!o||!Array.isArray(o.days)||!o.days.length||o.days.length>60||!o.days.every(d=>d&&Array.isArray(d.items)))return null;
 return{days:o.days.map((d,i)=>{const r={start:typeof d.start==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(d.start)?d.start:i?'08:30':'14:00',
   items:d.items.filter(it=>it&&knownId(it.id)).map(it=>{const x={id:it.id},osm=cleanSnap(it.osm);if(Number.isFinite(it.h)&&it.h>=0&&it.h<=24)x.h=it.h;if(typeof it.tr==='string')x.tr=it.tr.slice(0,40);if(osm)x.osm=osm;return x})};
  for(const k of['tt','title'])if(typeof d[k]==='string')r[k]=d[k].slice(0,40);return r})}}
const planKey=k=>k==='mine'||R.some(x=>x.id===k),cleanPlans=o=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[k,planKey(k)&&cleanPlan(v)]).filter(x=>x[1]));
let firstVisit=true;try{const s=JSON.parse(localStorage.getItem(K+'')||'{}');firstVisit=!s.r;picks=new Set(s.picks||[]);notes=s.notes||'';acts=s.acts||{};myRoute=s.vote||null;me=typeof s.me==='string'?s.me:'';plans=cleanPlans(s.plans);st.tpl=s.tpl||null;
 if(s.r==='mine'||R.some(x=>x.id===s.r))st.r=s.r;
 // visitors from before "My week": their current plan becomes My week (the old plans stay in storage)
 if(s.r&&s.r!=='mine'&&!plans.mine&&plans[s.r]){plans.mine=JSON.parse(JSON.stringify(plans[s.r]));if(R.some(x=>x.id===s.r)){plans.mine.days.forEach((d,i)=>d.tt=s.r+':'+i);st.tpl=s.r}
  Object.keys(acts).filter(k=>k.startsWith(s.r+'|')).forEach(k=>acts['mine|'+k.slice(s.r.length+1)]=acts[k]);st.r='mine'}}catch(e){}
/* every save goes through put(): silent while another tab's save is being read in, and one warning when storage is full */
let loading=false,warned=false;
const put=(k,o)=>{if(loading)return;try{localStorage.setItem(k,JSON.stringify(o))}catch(e){if(!warned&&(e.name==='QuotaExceededError'||e.code===22)){warned=true;setTimeout(()=>toast(T("Couldn't save on this device: storage is full."),undos.length))}}};
const save=()=>put(K+'',{picks:[...picks],notes,r:st.r,acts,vote:myRoute,me,plans,tpl:st.tpl});

/* ---------- durations and travel time ---------- */
const HRS={thongsala:.5,maehaadpier:.5,bangrak:.5,zenbeach:1.5,orion:2,watpho:1.5,phaeng:2.5,thansadet:3,kohma:3,pantip:1.5,satmarket:1.5,phukhaonoi:.5,halfmoon:6,taoow:8,taofun:5,taoboat:7,sharkbay:2,mangobay:2,johnsuwan:2,sairee:2.5,taoclimb:4,jamahkiri:3,bkk_air:1,usm_air:.5,khaolak:13,seacanoe:9,phangnga:8,phiphi:8,angthong:8,kohtao:9,khaosok:24,gibbon:6,maetaeng:4,inthanon:8,ent:7,balloon:3,railay:4,tigercave:2,hanuman:3,wake:2,banyan:3,letsrelax:2,tamarind:3,haadrin:6,hong:4,racha:6,emerald:3,samuiatv:3,phiphidive:3,andamanda:4,crazyhorse:5,cookcm:4,muaythai:3,simon:2,bangla:3,ark:3,nimman:3,phiphiparty:4,sametnangshe:1.5,promthep:1,bigbuddha:1,oldtown:2,nightbazaar:2,sticky:2,doisuthep:2,bottle:3,namuang:2,tarnim:1.5,samuibuddha:1,fisherman:2,nangyuan:2,phranang:2,railayview:1.5,phiphiview:1,tigermt:2};
const CATH={adv:3,nature:2,sight:1.5,kosher:1.5,veg:1,hotel:.5,spa:2,party:3};
const dur=it=>it.h??stayH(it.id)??HRS[it.id]??CATH[P[it.id]?.cat]??1.5;
const ISL=new Set(['phiphi','samui','phangan','tao','andaman']),ROADS=new Set(['samui','phangan','tao']);
const hav=(a,b)=>{const r=Math.PI/180,d1=(b[0]-a[0])*r,d2=(b[1]-a[1])*r,x=Math.sin(d1/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(d2/2)**2;return 12742*Math.asin(Math.sqrt(x))};
function leg(a,b){const A=P[a],B=P[b],km=hav(A.ll,B.ll);let mode='car',min;
 if(km<.4){mode='walk';min=5}
 else if(km>350){mode='plane';min=210}
 else if(A.cat==='pier'&&B.cat==='pier'){mode='boat';min=km/40*60+5}
 else if(A.z!==B.z&&(ISL.has(A.z)||ISL.has(B.z))){mode='boat';min=km/28*60+45}
 else if(a==='nangyuan'||b==='nangyuan'||ISL.has(A.z)&&km>1.5&&!ROADS.has(A.z)){mode='boat';min=km/25*60+15}
 else if(km<1.5){mode='walk';min=km*1.3/4.5*60}
 else min=km*1.3/(km<15?28:50)*60+5;
 return{km,mode,min:Math.max(5,Math.round(min/5)*5)}}
const LEGI={car:'🚗',boat:'⛴',plane:'✈',walk:'🚶'};
const hm=m=>{m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(Math.round(m%60)).padStart(2,'0')};
const toMin=s=>{const[a,b]=(s||'08:30').split(':').map(Number);return a*60+(b||0)};
const fmtD=m=>m<60?T('{m} min',{m}):m%60?T('{h}h {m}m',{h:Math.floor(m/60),m:m%60}):T('{h}h',{h:m/60});
const gmaps=(a,b,mode)=>`https://www.google.com/maps/dir/?api=1&origin=${P[a].ll.join(',')}&destination=${P[b].ll.join(',')}&travelmode=${mode==='walk'?'walking':'driving'}`;

/* ---------- plans: "My week" is yours; the preset styles are templates ---------- */
const REG={andaman:{n:'Andaman',z:['phuket','krabi','phiphi','andaman','khaosok'],ch:'chabadPhuket',ht:'patongHotel'},gulf:{n:'Gulf islands',z:['samui','phangan','tao'],ch:'chabadSamui',ht:'centara'},north:{n:'Chiang Mai',z:['cm'],ch:'chabadCM',ht:'shangrila'}};
const VIBES=['adv','sea','nature','sight','spa','party'];
let cust={reg:'andaman',vib:['adv','sea','nature','spa']};
try{const c=JSON.parse(localStorage.getItem(K+'c')||'null');if(c&&REG[c.reg])cust={reg:c.reg,vib:c.vib||cust.vib}}catch(e){}
const saveC=()=>put(K+'c',cust);
const MAXD=21,newDay=i=>({start:i?'08:30':'14:00',items:[]});
function genCustom(){const g=REG[cust.reg],by={};
 Object.entries(P).forEach(([id,p])=>{if(p.src!=='osm'&&g.z.includes(p.z)&&cust.vib.includes(p.cat))(by[p.cat]??=[]).push(id)});
 for(const k in by)by[k].sort((a,b)=>(P[b].pr||0)-(P[a].pr||0));
 const seq=[];let more=true;while(more){more=false;for(const k of cust.vib){if(by[k]?.length){seq.push(by[k].shift());more=true}}}
 const party=seq.filter(id=>P[id].cat==='party'),rest=seq.filter(id=>P[id].cat!=='party'),big=rest.filter(id=>(P[id].pr||0)>=60),small=rest.filter(id=>(P[id].pr||0)<60);
 const days=[[g.ht,g.ch],[g.ch],[],[],[],[],[]];
 for(let d=2;d<7;d++){const b=big.shift();if(b)days[d].push(b);const z=b?P[b].z:null,i=small.findIndex(id=>!z||P[id].z===z);if(i>-1)days[d].push(...small.splice(i,1))}
 for(let d=2;d<7&&small.length;d++)if(days[d].length<2)days[d].push(small.shift());
 party.slice(0,2).forEach((id,i)=>days[[4,2][i]].push(id));
 return{days:days.map((a,i)=>({start:i?'08:30':'14:00',items:a.map(id=>({id}))}))}}
const baseRoute=id=>R.find(x=>x.id===id);
function seedPlan(id){const r=baseRoute(id);return{days:r.days.map((d,i)=>({start:d.start||(i===0?'14:00':'08:30'),items:[...(d.tg||[]).map(x=>d.h?.[x]?{id:x,h:d.h[x]}:{id:x}),...Object.entries(d.tr||{}).flatMap(([k,v])=>v.map(x=>({id:x,tr:k})))]}))}}
// an item that carries an OpenStreetMap snapshot re-creates its place for friends who never ran the search
function regIt(it){const o=cleanSnap(it.osm);if(Object.hasOwn(P,it.id)||!o||!OSMID.test(it.id))return;
 regOsm(it.id,{n:o.n.slice(0,120),cat:o.cat,z:o.z,ll:o.ll,d:'',src:'osm',url:'https://www.openstreetmap.org/'+({n:'node',w:'way',r:'relation'})[it.id[4]]+'/'+it.id.slice(5)})}
function plan(id=st.r){if(!plans[id]){if(id==='mine')plans.mine={days:Array.from({length:7},(_,i)=>newDay(i))};else plans[id]=seedPlan(id)}
 plans[id].days.forEach(d=>{d.items.forEach(regIt);d.items=d.items.filter(it=>Object.hasOwn(P,it.id))});return plans[id]}
const edited=id=>id!=='mine'&&plans[id]&&JSON.stringify(plans[id])!==JSON.stringify(seedPlan(id));
const tmplDay=tt=>{const[id,i]=(tt||'').split(':');return baseRoute(id)?.days[+i]};
const dayTitle=(d,i)=>d.title||tmplDay(d.tt)?.t||T('Day {n}',{n:i+1});
function route(){const p=plan();
 if(st.r==='mine')return{id:'mine',mine:1,name:T('My week'),sub:T('Your own plan: add places from Explore or the map, or start from a template.'),zones:[],stay:[],
  days:p.days.map((d,i)=>{const t=tmplDay(d.tt);return{t:dayTitle(d,i),sh:t?.sh,x:t?.x||'',...split(d)}})};
 const r=baseRoute(st.r);return{...r,days:r.days.map((d,i)=>({...d,...split(p.days[i])}))}}
function split(d){const tg=d.items.filter(i=>!i.tr).map(i=>i.id),tr=Object.create(null);d.items.filter(i=>i.tr).forEach(i=>(tr[i.tr]??=[]).push(i.id));return{tg,tr}}
const routeName=id=>id==='mine'?T('My week'):baseRoute(id)?.name||T('Build your own');
function roles(){const m={};route().days.forEach((d,i)=>{(d.tg||[]).forEach(id=>(m[id]??=[]).push({day:i+1,tr:null}));for(const[k,v]of Object.entries(d.tr||{}))v.forEach(id=>(m[id]??=[]).push({day:i+1,tr:k}))});return m}
const dc=i=>DC[i%DC.length];

/* ---------- undo + toast ---------- */
const undos=[];let toastT;
function snap(r=st.r,p=plan(r)){undos.push({r,t:st.tpl,p:JSON.stringify(p)});if(undos.length>10)undos.shift()}
const hideToast=()=>reveal($('#toast'),false,'translateY(18px) scale(.96)','translateX(-50%)');
/* an edit that takes no snapshot of its own (start time, duration) would be silently reverted by an older Undo: drop them */
function forget(){undos.length=0;if($('#undo'))hideToast()}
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
 const s=d.querySelector(':scope>summary');if(open===(d._anim?d._to:d.open))return;requestAnimationFrame(pills);
 d._anim?.cancel();d._anim=null;d._to=open;const start=d.offsetHeight;
 if(calmQ.matches){d.open=open;return}
 d.open=true;const full=d.offsetHeight;d.open=false;const shut=d.offsetHeight;d.open=true;
 d.style.overflow='hidden';
 const a=d._anim=d.animate({height:[start+'px',(open?full:shut)+'px']},{duration:open?340:240,easing:open?EASE:'cubic-bezier(.4,0,.2,1)'});
 if(open)[...d.children].filter(c=>c!==s).forEach(c=>c.animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],{duration:300,delay:60,easing:EASE,fill:'backwards'}));
 a.onfinish=()=>{d._anim=null;d.open=open;d.style.overflow=''};a.oncancel=()=>{d.style.overflow=''};
 s.setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>{const s=e.target.closest('details>summary');if(!s||e.target.closest('summary button'))return;const d=s.parentElement;e.preventDefault();fold(d,!(d._anim?d._to:d.open))});
function toast(msg,undo){const t=$('#toast');t.innerHTML=`<span>${msg}</span>${undo?`<button type="button" id="undo">${T('Undo')}</button>`:''}`;reveal(t,true,'translateY(18px) scale(.96)','translateX(-50%)');clearTimeout(toastT);toastT=setTimeout(hideToast,undo?8000:5000)}
$('#toast').addEventListener('click',e=>{if(e.target.id!=='undo'||!undos.length)return;const u=undos.pop();plans[u.r]=JSON.parse(u.p);if(u.r==='mine')st.tpl=u.t;if(st.d>plan().days.length)st.d=null;changed();if(u.r!==st.r)gPut('plan',u.r,JSON.stringify(plans[u.r]));if(emptyWeek())$('#stylepick').open=true;undos.length?toast(T('Undone'),1):hideToast()});
function changed(){save();pushPlan();refreshAll()}
function addTo(id,day){const p=plan();if(p.days[day].items.some(i=>i.id===id&&!i.tr)){toast(T('Already in Day {n}',{n:day+1}));return}snap();const it={id};if(P[id].src==='osm')it.osm={n:EN0.P[id].n,cat:P[id].cat,ll:P[id].ll,z:P[id].z};p.days[day].items.push(it);st.d=day+1;st.flash=id;changed();setTimeout(()=>st.flash=null,1400);toast(T('Added {p} to Day {n}',{p:esc(P[id].n),n:day+1}),1)}
function removeAt(day,idx){snap();const p=plan(),it=p.days[day].items.splice(idx,1)[0];changed();toast(T('Removed {p}',{p:esc(P[it.id].n)}),1)}

/* ---------- group (Supabase when configured, else this device only) ---------- */
const CFG=Object.assign({},window.TRIP_CONFIG||{}),qs=new URLSearchParams(location.search);if(qs.get('trip'))CFG.tripId=qs.get('trip');
const G={live:false,rows:[],sb:null,err:''};
const GROUP=!!(CFG.supabaseUrl&&CFG.supabaseKey&&CFG.tripId);
async function gInit(){if(!GROUP)return;
 try{await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js';s.onload=ok;s.onerror=no;document.head.append(s)});
  G.sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey);G.live=true;G.err='';await gLoad();
  G.sb.channel('trip-'+CFG.tripId).on('postgres_changes',{event:'*',schema:'public',table:'trip_votes',filter:'trip_id=eq.'+CFG.tripId},gLoad).subscribe();
  if(me)gPushMine();$('#livepill').hidden=false}catch(e){G.live=false;G.err=String(e?.message||e)}
 friends()}
/* other people write these rows: a malformed one is dropped here, so it can't break a render */
const okRow=r=>!!r&&typeof r.member==='string'&&typeof r.item==='string'&&(r.value==null||typeof r.value==='string');
async function gLoad(){const{data,error}=await G.sb.from('trip_votes').select('member,kind,item,value,updated_at').eq('trip_id',CFG.tripId);if(error){G.err=error.message;return}if(!Q.size)G.err='';G.rows=(data||[]).filter(okRow);priceChanged();return true}
/* writes that failed wait here (newest value per row) and go out again when the network or a later write works */
const Q=new Map(),flush=()=>{const l=[...Q.values()];Q.clear();l.forEach(a=>gPut(...a))};
async function gPut(kind,item,value,at){if(!G.live||!me)return;const k={trip_id:CFG.tripId,member:me,kind,item},key=kind+'|'+item;let error;
 try{({error}=value==null?await G.sb.from('trip_votes').delete().match(k):await G.sb.from('trip_votes').upsert({...k,value:String(value),updated_at:at||new Date().toISOString()}))}catch(e){error=e}
 if(error){Q.set(key,[kind,item,value,at]);G.err=error.message;return}
 Q.delete(key);if(Q.size)flush();else if(G.err){G.err='';priceChanged()}}
addEventListener('online',async()=>{if(!G.live)return gInit();await gLoad();flush()});
let pushT;const pushPlan=()=>{clearTimeout(pushT);pushT=setTimeout(()=>gPut('plan',st.r,JSON.stringify(plans[st.r])),800)};
/* has the person put anything of their own into this plan? An untouched week is never sent over a saved one */
const ownPlan=k=>!!plans[k]&&(k==='mine'?plans[k].days.some(d=>d.items.length):edited(k));
function gPushMine(){picks.forEach(id=>gPut('place',id,'1'));if(myRoute)gPut('route','vote',myRoute);Object.entries(gp).forEach(([id,p])=>gPut('price',id,p.value,p.at));Object.keys(plans).filter(ownPlan).forEach(r=>gPut('plan',r,JSON.stringify(plans[r])))}
/* joining: the name is the only identity, so a name that already has rows is asked about first. Rows are deleted on
   rename only for a name this device created (nobody had it when we joined). */
let made=[];try{made=[].concat(JSON.parse(localStorage.getItem(K+'made')||'[]'))}catch(e){}
let ask=null;
async function join(){const n=$('#gme').value.trim().slice(0,40);if(!n)return;ask=null;
 if(n!==me&&GROUP&&!G.live||n!==me&&G.live&&!await gLoad()){toast(T("Can't check that name right now. Try again when you're online."));return}
 if(n!==me&&G.live&&G.rows.some(r=>r.member===n)){ask={n};friends();return}
 become(n,n!==me&&G.live)}
function become(n,fresh){const old=me;me=n;ask=null;if(fresh&&!made.includes(n)){made.push(n);put(K+'made',made)}save();
 if(old!==n)Q.clear();
 if(G.live&&old&&old!==n&&made.includes(old)){made=made.filter(x=>x!==old);put(K+'made',made);G.sb.from('trip_votes').delete().match({trip_id:CFG.tripId,member:old}).then(gPushMine)}else gPushMine();friends()}
/* "Yes, it's me": bring that member's things here. Where both sides have a plan of their own, the person picks. */
function claim(who){const{n}=ask,rows=G.rows.filter(r=>r.member===n),saved=cleanPlans(Object.fromEntries(rows.filter(r=>r.kind==='plan').map(r=>{try{return[r.item,JSON.parse(r.value)]}catch(e){return[r.item]}})));
 const clash=Object.keys(saved).filter(k=>ownPlan(k)&&JSON.stringify(cleanPlan(plans[k]))!==JSON.stringify(saved[k]));
 if(who==='yes'&&clash.length){ask.clash=true;friends();return}
 for(const r of rows){if(r.kind==='route'&&!myRoute&&baseRoute(r.value))myRoute=r.value;if(!knownId(r.item))continue;if(r.kind==='place')picks.add(r.item);
  if(r.kind==='price'&&parseGroup(r.value)&&!(Date.parse(gp[r.item]?.at)>=Date.parse(r.updated_at)))gp[r.item]={value:r.value,at:r.updated_at}}
 undos.length=0;
 for(const k in saved){if(!clash.includes(k))plans[k]=saved[k];else{/* the plan not chosen goes under Undo */if(who==='saved'){snap(k);plans[k]=saved[k]}else snap(k,saved[k])}}
 st.d=null;saveGP();become(n);refreshAll();fit();if(clash.length)toast(T(who==='saved'?'Using your saved plan':'Kept the plan on this device'),1)}
function gRows(){const who=me||T('You'),mine=[...picks].map(item=>({member:who,kind:'place',item})).concat(myRoute?[{member:who,kind:'route',item:'vote',value:myRoute}]:[],Object.entries(gp).map(([item,p])=>({member:who,kind:'price',item,value:p.value,updated_at:p.at})));
 return(G.live?G.rows.filter(r=>r.member!==me):[]).concat(mine)}
const initials=n=>n.trim().split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
const likers=id=>gRows().filter(r=>r.kind==='place'&&r.item===id).map(r=>r.member);
function routeVotes(){const m=Object.create(null);gRows().filter(r=>r.kind==='route'&&baseRoute(r.value)).forEach(r=>(m[r.value]??=[]).push(r.member));return m}

/* ---------- photos: only a photo of the place itself, or none (then the category tile shows) ----------
   Sources, first hit wins: Wikipedia lead image -> Wikidata P18 -> the places.json photo column -> Commons photo within 100 m (sights/nature/adventure).
   Resolved lazily (cards in view, an opened popup), at most 4 requests at once, cached in localStorage (misses for 7 days). */
const PHK=K+'ph5',PH={},DAY7=6048e5;try{Object.assign(PH,JSON.parse(localStorage.getItem(PHK)||'{}'));['ph','ph2','ph3','ph4'].forEach(s=>localStorage.removeItem(K+s))}catch(e){}
const savePH=()=>{try{localStorage.setItem(PHK,JSON.stringify(PH))}catch(e){}};
const BADFILE=/logo|locator|location_map|map_of|flag|seal|coat_of_arms|emblem|icon|diagram|signature|\.svg/i,GOODMIME=/^image\/(jpeg|png|webp)$/;
let photoOff=false,inflight=0;const waitq=[];
async function J(u){while(inflight>=4)await new Promise(r=>waitq.push(r));inflight++;
 try{const r=await fetch(u);if(!r.ok)throw 0;return await r.json()}catch(e){if(e instanceof TypeError)photoOff=true;throw e}finally{inflight--;waitq.shift()?.()}}
const COM='https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=500&format=json&origin=*';
const txt=h=>new DOMParser().parseFromString(h||'','text/html').body.textContent.trim();
// one Commons imageinfo page -> photo, or null when it's not a real photo
function asPhoto(pg,near){const i=pg?.imageinfo?.[0];if(!i||!GOODMIME.test(i.mime)||BADFILE.test(pg.title)||!i.thumburl)return null;const x=i.extmetadata||{};
 return{src:i.thumburl,credit:[txt(x.Artist?.value),txt(x.LicenseShortName?.value)].filter(Boolean).join(', ')||'Wikimedia Commons',page:i.descriptionurl,near:near||undefined}}
async function fromFile(file){file=file.replace(/^File:/i,'').replace(/_/g,' ');if(BADFILE.test(file))return null;
 const m=await J(COM+'&titles='+encodeURIComponent('File:'+file));return asPhoto(Object.values(m.query?.pages||{})[0])}
/* the Commons file name in an upload URL: thumbnails end in '/<w>px-<name>' or a generic '/<w>px-thumbnail.jpg', so take the folder name */
const fileOf=u=>{const s=u.split('?')[0].split('/');return decodeURIComponent(u.includes('/thumb/')?s[s.length-2]:s[s.length-1])};
const SRC=[
 async id=>{const t=W[id];if(!t)return;const j=await J('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(t)),u=j.originalimage?.source||j.thumbnail?.source;
  return u&&fromFile(fileOf(u))},
 async id=>{const q=P[id].wd;if(!q)return;const c=(await J(`https://www.wikidata.org/w/api.php?action=wbgetclaims&entity=${q}&property=P18&format=json&origin=*`)).claims?.P18||[];
  for(const x of c){const p=await fromFile(x.mainsnak?.datavalue?.value||'');if(p)return p}},
 async id=>{const u=P[id].ph;if(!u)return;
  const seg=u.split('?')[0].split('/'),f=/^File:/i.test(u)?u:/^https:\/\/upload\.wikimedia\.org\//.test(u)?decodeURIComponent(u.includes('/thumb/')?seg[seg.length-2]:seg[seg.length-1]):'';
  return f&&fromFile(f)},
 async id=>{const p=P[id];if(!['sight','nature','adv','sea'].includes(p.cat))return;
  const m=await J(COM.replace('&prop=','&generator=geosearch&ggsnamespace=6&ggsradius=100&ggslimit=10&ggscoord='+p.ll[0]+'%7C'+p.ll[1]+'&prop=')),w=new Set(nrm(EN0.P[id].n).split(' ').filter(s=>s.length>2&&!GENW.has(s)));
  const score=g=>2*nrm(g.title).split(' ').filter(s=>w.has(s)).length+/\.jpe?g$/i.test(g.title),
   c=Object.values(m.query?.pages||{}).map(g=>[g,asPhoto(g,true)]).filter(x=>x[1]).sort((a,b)=>score(b[0])-score(a[0]));
  /* a nearby photo only counts if its file name shares a distinctive word with the place (not just "wat" or "beach") */
  return c[0]&&score(c[0][0])>=2?c[0][1]:null}];
const GENW=new Set('wat temple beach the and park national island islands koh bay waterfall falls viewpoint view point phuket bangkok krabi samui chiang mai thailand thai market cave hotel resort hill mountain doi lake river old new big small north south east west'.split(' '));
const pend={};
function photoFor(id){if(photoOff)return Promise.resolve(null);const c=PH[id];if(c&&(c.src||Date.now()-c.no<DAY7))return Promise.resolve(c.src?c:null);
 return pend[id]??=(async()=>{let r=null;try{for(const s of SRC){r=await s(id).catch(e=>{if(photoOff)throw e;return null});if(r)break}}catch(e){delete pend[id];return null}
  PH[id]=r||{no:Date.now()};savePH();delete pend[id];return r})()}
// photos already known are written straight into the HTML, so re-renders keep them: object = photo, null = none, undefined = not looked up yet
const known=id=>{const c=PH[id];return c?c.src?c:Date.now()-c.no<DAY7?null:undefined:undefined};
const credText=p=>(p.near?T('Photo near here')+' · ':'')+'© '+p.credit;
const imgHTML=id=>{const p=known(id);return p?`<img src="${esc(p.src)}" alt="" loading="lazy" onerror="(this.closest('.pph')||this).remove()">`:''};
const credHTML=id=>{const p=known(id);return p?esc(credText(p)):''};
const io=new IntersectionObserver(es=>es.forEach(async e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const p=await photoFor(e.target.dataset.ph);if(!p)return;
 const img=new Image();img.alt='';img.decoding='async';img.onload=()=>{e.target.prepend(img);const cr=e.target.querySelector('.cr');if(cr)cr.textContent=credText(p)};img.src=p.src}),{rootMargin:'200px'});
window.wcPhoto={photoFor,known,get off(){return photoOff}};
const watchPhotos=root=>root.querySelectorAll('[data-ph]').forEach(el=>{if(known(el.dataset.ph)===undefined&&!photoOff)io.observe(el)});
// popup photo: 16:9 link to the source page; shimmer while loading, gone when there is none
const ppHTML=id=>{const p=known(id);return p===null?'':p?`<a class="pph" data-pp="${id}" href="${esc(p.page)}" target="_blank" rel="noopener">${imgHTML(id)}<span class="cr">${esc(credText(p))}</span></a>`:`<div class="pph sk" data-pp="${id}"></div>`};
async function popPhoto(pop){const el=pop.getElement()?.querySelector('.pph.sk');if(!el)return;await photoFor(el.dataset.pp);
 if(!el.isConnected)return;el.outerHTML=ppHTML(el.dataset.pp);pop.update()}

/* ---------- map ---------- */
const map=L.map('map',{renderer:L.svg({padding:2}),maxBounds:[[-2,88],[30,112]],maxBoundsViscosity:.8,zoomSnap:0,zoomDelta:.5,wheelPxPerZoomLevel:110,wheelDebounceTime:12,attributionControl:false,minZoom:5,maxZoom:15,zoomControl:false});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
L.control.zoom({position:'bottomright'}).addTo(map);
/* wheel zoom: smooth glide; keep scrolling and it speeds up (up to 3.5x) */
map.scrollWheelZoom.disable();
const wz={t:0,boost:1,to:null,pt:null,raf:0};
map.getContainer().addEventListener('wheel',e=>{if(e.target.closest('.leaflet-popup,.sheet'))return;e.preventDefault();
 const now=performance.now();wz.boost=now-wz.t<200?Math.min(wz.boost*1.25,3.5):1;wz.t=now;
 const px=e.deltaMode===1?e.deltaY*33:e.deltaMode===2?e.deltaY*400:e.deltaY,d=px/(e.ctrlKey?90:260)*wz.boost;
 wz.to=Math.max(map.getMinZoom(),Math.min(map.getMaxZoom(),(wz.to??map.getZoom())-d));wz.pt=map.mouseEventToContainerPoint(e);
 if(calmQ.matches){map.setZoomAround(wz.pt,wz.to,{animate:false});wz.to=null;return}
 if(!wz.raf)wz.raf=requestAnimationFrame(wzStep)},{passive:false});
function wzStep(){const z=map.getZoom(),dz=wz.to-z;
 if(Math.abs(dz)<.004){map.setZoomAround(wz.pt,wz.to,{animate:false});wz.raf=0;wz.to=null;return}
 map.setZoomAround(wz.pt,z+dz*.28,{animate:false});wz.raf=requestAnimationFrame(wzStep)}
/* land lives in its own pane under everything: shallow-water rings, a sand edge, then green land. Leaflet projects each Thai outline
   once; the ring paths just copy its "d", and all colours and widths are CSS, so the theme switch never redraws */
map.createPane('land').style.zIndex=350;map.createPane('roads').style.zIndex=360;for(const p of['land','roads'])map.getPane(p).style.pointerEvents='none';
const SVGp=L.SVG.prototype,LandSVG=L.SVG.extend({
 _initContainer(){SVGp._initContainer.call(this);this._g=['w1','w2','w3','sand'].map(c=>{const g=L.SVG.create('g');g.setAttribute('class',c);return this._container.insertBefore(g,this._rootGroup)})},
 _initPath(l){SVGp._initPath.call(this,l);if(l.options.coast)l._more=this._g.map(g=>g.appendChild(L.SVG.create('path')))},
 _removePath(l){l._more?.forEach(e=>e.remove());SVGp._removePath.call(this,l)},
 _setPath(l,d){SVGp._setPath.call(this,l,d);l._more?.forEach(e=>e.setAttribute('d',d))}});
const landR=new LandSVG({pane:'land',padding:.5}),roadR=L.svg({pane:'roads',padding:.5}),roads=L.layerGroup();
const landLayer=(g,th)=>L.geoJSON(g,{renderer:landR,coast:th,smoothFactor:th?2:1,style:{className:th?'th':'nb',weight:1,fillOpacity:1},interactive:false}).addTo(map);
const isTH=f=>f.properties.n==='Thailand';
landLayer(GEO.features.filter(f=>!isTH(f)));let thLand=landLayer(GEO.features.filter(isTH),true);
map.createPane('names').style.zIndex=450;map.getPane('names').style.pointerEvents='none';
const lbl=L.layerGroup().addTo(map);
/* place names: [English, Hebrew, lat, lon, tier, kind]. Tier 1 shows at country zoom, 2 from z7.5, 3 from z10.3. */
const PLACES=[
['Bangkok','בנגקוק',13.756,100.502,1,'c'],['Chiang Mai',"צ'יאנג מאי",18.788,98.985,1,'c'],['Phuket','פוקט',7.884,98.391,1,'c'],['Ko Samui','קו סמוי',9.51,100.0,1,'i'],
['Krabi','קראבי',8.086,98.906,1,'c'],['Pattaya','פטאיה',12.927,100.877,1,'c'],['Hat Yai','האט יאי',7.009,100.475,1,'c'],
['Chiang Rai',"צ'יאנג ראי",19.910,99.840,2,'c'],['Pai','פאי',19.358,98.441,2,'c'],['Sukhothai','סוקוטאי',17.007,99.823,2,'c'],['Ayutthaya','איוטאיה',14.353,100.569,2,'c'],
['Kanchanaburi',"קנצ'נבורי",14.004,99.548,2,'c'],['Hua Hin','הואה הין',12.568,99.958,2,'c'],['Surat Thani','סוראט תאני',9.139,99.333,2,'c'],['Ko Phangan','קו פנגן',9.75,100.03,2,'i'],
['Ko Tao','קו טאו',10.09,99.84,2,'i'],['Khao Lak','קאו לאק',8.637,98.250,2,'c'],['Khao Sok','קאו סוק',8.91,98.53,2,'p'],['Phi Phi Islands','איי פי פי',7.74,98.77,2,'i'],
['Ko Lanta','קו לנטה',7.62,99.05,2,'i'],['Similan Islands','איי סימילן',8.65,97.64,2,'i'],['Ko Chang',"קו צ'אנג",12.05,102.33,2,'i'],['Trang','טראנג',7.556,99.611,2,'c'],
['Ko Lipe','קו ליפה',6.49,99.30,2,'i'],['Chumphon',"צ'ומפון",10.493,99.180,2,'c'],['Udon Thani','אודון תאני',17.414,102.787,2,'c'],['Khon Kaen','קון קאן',16.441,102.836,2,'c'],
['Nakhon Ratchasima',"נקון ראצ'סימה",14.979,102.098,2,'c'],
['Patong','פטונג',7.896,98.296,3,'c'],['Kata','קטה',7.820,98.298,3,'c'],['Karon','קרון',7.847,98.295,3,'c'],['Rawai','ראוואי',7.780,98.325,3,'c'],['Kamala','קמאלה',7.950,98.282,3,'c'],
['Ao Nang','או נאנג',8.032,98.822,3,'c'],['Railay','ריילי',8.011,98.837,3,'c'],['Phang Nga Bay','מפרץ פאנג נגה',8.27,98.50,3,'s'],['Ko Yao Noi','קו יאו נוי',8.13,98.61,3,'i'],
['Chaweng',"צ'אוונג",9.530,100.060,3,'c'],['Lamai','למאי',9.470,100.050,3,'c'],['Bophut','בופוט',9.560,100.030,3,'c'],['Haad Rin','האד רין',9.675,100.063,3,'c'],
['Thong Sala','תונג סאלה',9.710,99.990,3,'c'],['Sairee','סאירי',10.100,99.825,3,'c'],['Ang Thong','אנג תונג',9.62,99.68,3,'i'],['Ko Samet','קו סמט',12.56,101.45,3,'i'],
['Doi Inthanon','דוי אינתנון',18.588,98.487,3,'p']];
function labels(){lbl.clearLayers();[['Andaman Sea',[8.6,97.2],'sealbl'],['Gulf of Thailand',[10.6,100.6],'sealbl'],['Myanmar',[17.2,97.4],'ctlbl'],['Laos',[19.6,102.3],'ctlbl'],['Cambodia',[12.9,104.4],'ctlbl'],['Malaysia',[5.6,101.8],'ctlbl']].forEach(([t,ll,c])=>L.marker(ll,{icon:L.divIcon({className:c,html:esc(T(t)),iconSize:null}),interactive:false}).addTo(lbl));
 for(const[en,he,la,lo,t,k]of PLACES)if(!ISLES.has(en))L.marker([la,lo],{icon:L.divIcon({className:`plbl t${t} k${k}${DUP.has(en)?' adup':''}`,html:esc(lang==='he'?he:en),iconSize:null}),interactive:false,keyboard:false,pane:'names'}).addTo(lbl);
 areaNames();zoomTier()}
/* which name tiers show at this zoom: a class on the map, so zooming never rebuilds the labels */
function zoomTier(){const z=map.getZoom(),c=map.getContainer().classList;c.toggle('zt2',z>=7.5);c.toggle('zt3',z>=10.3);if(z===undefined)return;
 /* ring and road widths follow the zoom: 1 at about zoom 10 */
 const clamp=(a,v,b)=>Math.max(a,Math.min(b,v)).toFixed(2),lp=map.getPane('land').style,rp=map.getPane('roads');
 lp.setProperty('--k',clamp(.25,2**((z-10)*.63),2.4));rp.style.setProperty('--rk',clamp(.4,.62*2**((z-10)*.5),1.6));rp.classList.toggle('far',z<10.5);
 z>=9?roads.addTo(map):roads.remove()}
map.on('zoomend',zoomTier);
/* Names on the map. Each is put in free space near its point: never on a pin, a control or another name; no room = hidden (an area first
   drops its note). Order: the islands of the week (until zoom 11.4), area names with a one-line note (AREAS in data.js, from 11.4), then every
   other place name. Recomputed only when the map stops; a spot that is still free is kept */
const ISLES=new Map([['Ko Tao',['קו טאו',10.093,99.838]],['Ko Phangan',['קו פנגן',9.737,100.02]],['Ko Samui',['קו סמוי',9.50,99.99]]]),DUP=new Set(AREAS.map(a=>a[0]));/* area names replace these place names when close */
const albl=[...[...ISLES].map(([n,[he,la,lo]])=>({a:[n,'',la,lo],he,from:n==='Ko Samui'?0:7.5,to:11.4})),...AREAS.map(a=>({a,from:11.4,to:99}))]
 .map(x=>({...x,m:L.marker([x.a[2],x.a[3]],{icon:L.divIcon({className:x.he?'albl ai':'albl',html:'',iconSize:[0,0]}),interactive:false,keyboard:false,pane:'names'})}));
function areaNames(){for(const x of albl){const h=lang!=='he'?x.a:x.he?[x.he,'']:HE.areas?.[x.a[0]]||x.a;x.m.options.icon.options.html=`<span dir="auto"><b>${esc(h[0])}</b><small>${esc(h[1])}</small></span>`;x.at=null;if(map.hasLayer(x.m))x.m.setIcon(x.m.options.icon)}placeSoon()}
let areaT=0;function placeSoon(){clearTimeout(areaT);areaT=setTimeout(placeAreas,120)}
function placeAreas(){if(!map._loaded)return;const z=map.getZoom(),box=map.getContainer();box.classList.toggle('zta',z>=11.4);
 const size=map.getSize(),m0=box.getBoundingClientRect(),taken=[],free=b=>b[0]>=4&&b[1]>=4&&b[2]<=size.x-4&&b[3]<=size.y-4&&!taken.some(t=>b[0]<t[2]&&b[2]>t[0]&&b[1]<t[3]&&b[3]>t[1]),
  rect=e=>{const r=e.getBoundingClientRect();return r.width&&[r.left-m0.left,r.top-m0.top,r.right-m0.left,r.bottom-m0.top]},
  /* a free w×h box centred at (cx,cy)+offset: the offset used last time, else the nearest one in ovals up to "reach" px */
  find=(cx,cy,w,h,reach,old)=>{const at=(dx,dy)=>{const b=[cx+dx-w/2,cy+dy-h/2,cx+dx+w/2,cy+dy+h/2];return free(b)&&{dx,dy,z,b}};let s=old&&old.z===z&&at(old.dx,old.dy);
   for(let r=0;r<=reach&&!s;r+=6)for(let q=0;q<(r?16:1)&&!s;q++){const t=Math.PI/2+q*Math.PI/8;s=at(Math.round(r*1.6*Math.cos(t)),Math.round(r*Math.sin(t)))}/* sideways first: names are wide */return s};
 for(const m of mcache.values()){const p=map.latLngToContainerPoint(m.getLatLng()),o=m.options.icon.options,x=p.x-o.iconAnchor[0],y=p.y-o.iconAnchor[1];taken.push([x-3,y-9,x+o.iconSize[0]+11,y+o.iconSize[1]+3])}/* room for the day badge */
 for(const e of document.querySelectorAll('.mapwrap .top>*,.mapwrap .leaflet-control,#osmattr,#pinnote')){const b=rect(e);b&&taken.push(b)}
 for(const x of albl){const p=z>=x.from&&z<x.to&&map.latLngToContainerPoint(x.m.getLatLng());
  if(!p||p.x<0||p.y<0||p.x>size.x||p.y>size.y){x.m.remove();continue}
  x.m.addTo(map);const el=x.m.getElement().firstChild;let spot=null;
  for(const short of[false,true]){el.classList.toggle('short',short);spot=find(p.x,p.y,el.offsetWidth+10,el.offsetHeight+2,48,x.at?.short===short&&x.at);if(spot){spot.short=short;break}}
  el.style.visibility=spot?'visible':'hidden';if(spot){x.at=spot;taken.push(spot.b);el.style.translate=`calc(${spot.dx}px - 50%) calc(${spot.dy}px - 50%)`}}
 for(const e of box.querySelectorAll('.plbl,.sealbl,.ctlbl')){e.style.visibility=e.style.translate='';const b=rect(e);if(!b||b[2]<0||b[3]<0||b[0]>size.x||b[1]>size.y)continue;
  const s=find((b[0]+b[2])/2,(b[1]+b[3])/2,b[2]-b[0],b[3]-b[1],24,e._at);if(s){e._at=s;taken.push(s.b);e.style.translate=`${s.dx}px ${s.dy}px`}else e.style.visibility='hidden'}}
map.on('moveend zoomend resize',placeSoon);
const lay=L.layerGroup().addTo(map),line=L.layerGroup().addTo(map),safe=L.layerGroup();
const LV=['','Calm','Normal care','Extra care','Avoid'],LC=['','#30B158','#FF9F0A','#FF6B2C','#FF3B30'],lv=i=>T(LV[i]);
function safety(){safe.clearLayers();for(const[k,s]of Object.entries(S))L.circle(s.ll,{radius:k==='south'?90000:30000,color:LC[s.lv],weight:1.5,fillColor:LC[s.lv],fillOpacity:.14}).bindTooltip(`${esc(s.n)}: ${lv(s.lv)}`,{className:'sz',direction:'top'}).bindPopup(`<div class="pp" dir="auto"><div class="cat l${s.lv}">${lv(s.lv)}</div><h3>${esc(s.n)}</h3><p>${esc(s.r)}</p></div>`).addTo(safe)}
const dayChips=id=>`<div class="dg">${plan().days.map((d,j)=>`<button type="button" data-addto="${id}" data-day="${j}" style="--dc:${dc(j)}"${d.items.some(i=>i.id===id&&!i.tr)?` class="in" aria-label="${T('Already in Day {n}',{n:j+1})}"`:''}>${j+1}</button>`).join('')}</div>`;
function popup(id,rl){const p=P[id],c=C[p.cat];const where=(rl||[]).map(x=>`${T('Day {n}',{n:x.day})}${x.tr?' · '+tk(x.tr):''}`).join(', '),lk=likers(id),pl=priceLine(priceOf(id)),hrs=hoursHTML(id,' · ');
 return `<div class="pp" dir="${lang==='he'?'rtl':'ltr'}" style="--c:${c.c}">${ppHTML(id)}<div class="cat">${catsOf(p).map(k=>esc(C[k].l)).join(' · ')}</div><h3>${nmh(p.n)}</h3>${where?`<div class="meta">${esc(where)}</div>`:''}${pl?`<button type="button" class="pprice" data-info="${id}" data-edit>${pl}</button>`:''}<p class="meta">${T('About {h} there',{h:fmtD(Math.round(dur({id})*60))})}${S[p.z]?` · ${T('Area:')} <span class="l${S[p.z].lv}">${lv(S[p.z].lv)}</span>`:''}</p>${hrs?`<p class="meta">${hrs}</p>`:''}${osmCredit(p)}${lk.length?`<p class="likes">★ ${esc(lk.join(', '))}</p>`:''}<div class="ppadd"><b>${T('Add to day')}</b>${dayChips(id)}</div><div class="pbtns"><button class="btn" data-info="${id}" type="button">${T('Full info')}</button><button class="btn alt" data-pick="${id}" type="button">${picks.has(id)?'★ '+T('Liked'):'☆ '+T('Like')}</button></div></div>`}
const mk={};let shown=0;
// popups open fully below the floating Search / Filters / Find bar
const _adj=L.Popup.prototype._adjustPan,wrap=$('.mapwrap');L.Popup.prototype._adjustPan=function(){if(!wrap.classList.contains('pop')&&matchMedia('(max-width:860px)').matches){wrap.classList.add('pop');map.invalidateSize({animate:false})}const t=$('.mapwrap .top').getBoundingClientRect(),m=$('#map').getBoundingClientRect();this.options.autoPanPaddingTopLeft=[12,Math.max(12,t.bottom-m.top+10)];_adj.call(this)};
map.on('popupopen',e=>popPhoto(e.popup)).on('popupclose',()=>{wrap.classList.remove('pop');map.invalidateSize({animate:false})});
const emptyWeek=()=>st.r==='mine'&&!plan().days.some(d=>d.items.length),srcOK=id=>st.src==='all'||(st.src==='osm')===(P[id].src==='osm');
const safeUrl=u=>/^https?:\/\//i.test(u||'')?esc(u):'';
const osmCredit=p=>p.src!=='osm'?'':`<p class="meta osmcr"><span class="osmtag">OSM</span> <a href="${esc(p.url)}" target="_blank" rel="noopener">${T('View on OpenStreetMap')}</a>${safeUrl(p.web)?` · <a href="${safeUrl(p.web)}" target="_blank" rel="noopener">${T('Website')}</a>`:''}<br>© OpenStreetMap contributors</p>`;
/* Map drawing, like Google Maps / Airbnb: places in your week (and the one you just searched) always get their own pin; everything else
   in the same ~60px square at this zoom becomes one bubble with a count (tap it to zoom in). Only places near the view are looked at,
   the number of markers is capped (~300, coarser bubbles past that) and markers that didn't change are kept, so 15,000 places stay fast. */
const MAXMK=300;
/* "Group nearby places" switch (Filters). Off: every place gets its own pin, up to MAXPIN on screen so the map stays smooth */
let grouping=true;try{grouping=localStorage.getItem(K+'grp')!=='0'}catch(e){}
const MAXPIN=()=>PHQ.matches?400:900,idHash=s=>{let h=7;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0};
let mcache=new Map(),drawn=null;
/* phones: smaller bubbles, and no two bubbles may overlap (their circles are merged until none touch) */
const PHQ=matchMedia('(max-width:860px)'),cluSz=n=>Math.round(PHQ.matches?Math.min(40,26+Math.sqrt(n)):Math.min(56,30+Math.sqrt(n)*3));
function noOverlap(grp){
 const bub=[],out=[],box=g=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of g){if(p.x<x0)x0=p.x;if(p.x>x1)x1=p.x;if(p.y<y0)y0=p.y;if(p.y>y1)y1=p.y}return{g,cx:(x0+x1)/2,cy:(y0+y1)/2,r:cluSz(g.length)/2}};
 for(const a of grp)a.g.length<4?out.push(a):bub.push(box(a.g));
 /* ponytail: O(n^2) per pass; n is at most the ~300 marker cap. Use a spatial hash if the cap is ever raised. */
 for(let hit=true;hit;){hit=false;
  for(let i=0;i<bub.length;i++)for(let j=i+1;j<bub.length;j++){const A=bub[i],B=bub[j];
   if(Math.hypot(A.cx-B.cx,A.cy-B.cy)<A.r+B.r+3){for(const p of B.g)A.g.push(p);bub[i]=box(A.g);bub.splice(j--,1);hit=true}}}
 return out.concat(bub)}
function clusterPts(list,G){const bk=new Map();
 for(const x of list){const k=Math.floor(x.x/G)+','+Math.floor(x.y/G),a=bk.get(k);a?a.push(x):bk.set(k,[x])}
 let grp=[];for(const g of bk.values()){let sx=0,sy=0;for(const x of g){sx+=x.x;sy+=x.y}grp.push({g,x:sx/g.length,y:sy/g.length})}
 /* neighbouring squares can still touch: merge groups whose centres are closer than ~0.8 squares, using a hash of cells so it stays linear */
 const R=G*.8;for(let pass=0;pass<6;pass++){let hit=false;const H=new Map();
  for(const A of grp){const cx=Math.floor(A.x/R),cy=Math.floor(A.y/R);let B=null;
   for(let i=-1;i<2&&!B;i++)for(let j=-1;j<2&&!B;j++)for(const c of H.get((cx+i)+','+(cy+j))||[])if(!c.dead&&A.g.length+c.g.length>=4&&Math.hypot(A.x-c.x,A.y-c.y)<R){B=c;break}
   if(B){const n=A.g.length+B.g.length;B.x=(B.x*B.g.length+A.x*A.g.length)/n;B.y=(B.y*B.g.length+A.y*A.g.length)/n;for(const x of A.g)B.g.push(x);A.dead=true;hit=true}
   else{const k=cx+','+cy;(H.get(k)||H.set(k,[]).get(k)).push(A)}}
  grp=grp.filter(a=>!a.dead);if(!hit)break}
 return grp}
/* price level and hotel stars; a star choice only affects hotels, and hides hotels whose stars we don't know */
function extraFilter(){const lv=st.price?priceLevels(priceRows()).lv:null,s=+st.stars||0;return!lv&&!s?null:id=>(!lv||lv[id]===st.price)&&(!s||!catsOf(P[id]).includes('hotel')||starsOf(id)>=s)}
/* search text: spaces collapsed, "Ko Tao" and "Koh Tao" are the same */
const qn=s=>s.toLowerCase().replace(/\s+/g,' ').trim().replace(/\bko(?= )/g,'koh'),hay=(id,p)=>qn(p.n+' '+p.d+' '+EN0.P[id].n+' '+EN0.P[id].d);
function draw(){
 const opened=map._popup?.isOpen()?map._popup._source:null,openId=opened?.wcId;/* the pin with an open popup is never rebuilt or bubbled */
 line.clearLayers();for(const k in mk)delete mk[k];const rt=route(),rl=roles(),q=qn(st.q),pts=[],wide=st.all||emptyWeek(),stay=new Set(rt.stay),items=[],xf=extraFilter();shown=0;let nosm=false;
 for(const id in P){const p=P[id],r=rl[id];if(!catsOf(p).some(c=>st.cats.has(c))||!srcOK(id))continue;
  if(!r&&!wide&&!stay.has(id)&&p.cat!=='air')continue;if(!r&&p.cat!=='air'&&xf&&!xf(id))continue;
  if(q&&!hay(id,p).includes(q))continue;
  items.push({id,p,r});if(st.d?r?.some(x=>x.day===st.d):p.cat!=='air')pts.push(p.ll)}
 if(!pts.length)pts.push(...items.filter(x=>x.r).map(x=>x.p.ll));/* only airports planned */
 if(!map._loaded)return pts;/* first fit() sets the view; nothing to place yet */
 const z=map.getZoom(),vb=map.getBounds().pad(.5),S0=vb.getSouth(),N0=vb.getNorth(),W0=vb.getWest(),E0=vb.getEast(),top=z>=map.getMaxZoom()-.01;drawn={z,b:vb};
 const solo=[];let cand=[];
 for(const x of items){if(x.r||x.id===st.focus||x.id===openId||x.p.cat==='air'){x.pt=map.project(x.p.ll,z);solo.push(x)}
  else{const[a,o]=x.p.ll;if(a>=S0&&a<=N0&&o>=W0&&o<=E0){const t=map.project(x.p.ll,z);x.x=t.x;x.y=t.y;cand.push(x)}}}
 let grp,left=0;
 if(!grouping){/* over the limit: hand-picked and known places first, then an even spread that stays put while you pan */
  const cap=Math.max(100,MAXPIN()-solo.length);
  if(cand.length>cap){const v=map.getBounds();cand=cand.filter(x=>v.contains(x.p.ll));drawn={z,b:map.getBounds().pad(.02)};const rank=x=>(x.p.src!=='osm'||picks.has(x.id)?0:W[x.id]?1:2),all=cand.length;
   cand=cand.map(x=>[rank(x),idHash(x.id),x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,cap).map(a=>a[2]);left=all-cand.length;if(left>0)$('#pinnote').textContent=T('Showing {a} of {b} places here. Zoom in for the rest.',{a:(all-left).toLocaleString(),b:all.toLocaleString()})}
  grp=cand.map(x=>({g:[x]}))}
 else if(top){/* closest zoom: no bubbles, just the best ~300 in view (those with a Wikipedia page first) */
  if(cand.length>MAXMK-solo.length)cand=cand.filter(x=>W[x.id]).concat(cand.filter(x=>!W[x.id])).slice(0,Math.max(40,MAXMK-solo.length));
  grp=cand.map(x=>({g:[x]}))}
 else{let G=40;for(let t=0;t<9;t++,G*=1.4){grp=clusterPts(cand,G);if(solo.length+grp.reduce((a,c)=>a+(c.g.length<4?c.g.length:1),0)<=MAXMK)break}if(PHQ.matches)grp=noOverlap(grp)}
 $('#pinnote').hidden=!(left>0);
 const next=new Map(),cell={},mkey=(k,make)=>{const m=!dropNext&&mcache.get(k)||make();/* a fit() replays the drop; other redraws keep the marker */next.set(k,m);return m};
 const pin=(x,off=[0,0])=>{const{id,p,r}=x,inDay=st.d&&r?.some(y=>y.day===st.d);
  let cls=r?(r.every(y=>y.tr)?'track':'stop'):'extra';if(st.d&&!inDay)cls+=' dim';if(picks.has(id))cls+=' picked';
  const fd=r?.[0]?.day,col=fd?dc(fd-1):C[p.cat].c,dd=r?[...new Set(r.map(y=>y.day))]:[],num=r&&!st.d?dd.slice(0,2).join(',')+(dd.length>2?'+':''):(inDay?st.d:''),
   sz=cls.startsWith('stop')?(PHQ.matches?26:32):cls.startsWith('extra')?18:26;
  mk[id]=id===openId?mkey('open|'+id,()=>opened):mkey(`p|${PHQ.matches}|${lang}|${id}|${cls}|${col}|${num}|${off}`,()=>Object.assign(L.marker(p.ll,{icon:L.divIcon({className:'',html:`<div class="pin ${cls}${dropNext?' drop':''}" style="--c:${C[p.cat].c};--pd:${Math.min(shown*22,500)}ms">${svg(p.cat)}${num?`<b style="background:${col};color:${/FF9500|30B158/i.test(col)?'#1D1D1F':'#fff'}">${num}</b>`:''}</div>`,iconSize:[sz,sz],iconAnchor:[sz/2-off[0],sz/2-off[1]]}),zIndexOffset:inDay?1000:p.cat==='air'?700:r?500:0,title:p.n,keyboard:true}).bindPopup(()=>popup(id,roles()[id]),{maxWidth:300}),{wcId:id}));
  shown++;if(p.src==='osm')nosm=true};
 /* planned stops that would pile up (3+ within ~30px) merge into one bubble ringed with their day colours;
    stops of the day you picked, and the place you searched, always stay separate. Tap the bubble to zoom in. */
 {const keep=[],gp=[];for(const x of solo){if(!grouping||x.id===st.focus||x.id===openId||!x.r||(st.d&&x.r.some(q=>q.day===st.d))){keep.push(x);continue}
   const g=gp.find(l=>l.some(y=>Math.hypot(x.pt.x-y.pt.x,x.pt.y-y.pt.y)<30));g?g.push(x):gp.push([x])}
  for(const l of gp){if(l.length<3||z>=14){keep.push(...l);continue}
   const days=[...new Set(l.flatMap(x=>x.r.map(q=>q.day)))].sort((m,n)=>m-n);let deg=0;
   const ring=days.map(d=>{const s=deg;deg+=360/days.length;return`${dc(d-1)} ${s}deg ${deg}deg`}).join(','),ll=L.latLngBounds(l.map(x=>x.p.ll)),cc=ll.getCenter(),sz=PHQ.matches?34:40;
   mkey(`pc|${PHQ.matches}|${lang}|${ring}|${l.length}|${cc.lat.toFixed(4)},${cc.lng.toFixed(4)}`,()=>L.marker(cc,{icon:L.divIcon({className:'',html:`<div class="clu plan" style="--ring:conic-gradient(${ring})"><span>${l.length}</span></div>`,iconSize:[sz,sz],iconAnchor:[sz/2,sz/2]}),title:T('{n} planned stops',{n:l.length}),keyboard:true,zIndexOffset:600})
    .on('click',()=>calm?map.fitBounds(ll.pad(.3)):map.flyToBounds(ll.pad(.3),{duration:.6,maxZoom:15})));
   shown+=l.length;if(l.some(x=>x.p.src==='osm'))nosm=true}
  solo.length=0;solo.push(...keep)}
 if(PHQ.matches){/* phones: stops that share a spot sit on a ring of at most 28px, so each stays tappable */
  const sg=[];for(const x of solo){const g=sg.find(l=>l.some(y=>Math.hypot(x.pt.x-y.pt.x,x.pt.y-y.pt.y)<16));g?g.push(x):sg.push([x])}/* ponytail: O(n^2) over planned stops only (tens) */
  for(const l of sg){const n=l.length,rad=n>1?Math.min(28,Math.max(15,14/Math.sin(Math.PI/n))):0,cx=l.reduce((a,x)=>a+x.pt.x,0)/n,cy=l.reduce((a,x)=>a+x.pt.y,0)/n;
   l.forEach((x,i)=>{const a=i*2*Math.PI/n-Math.PI/2,dx=cx-x.pt.x+Math.cos(a)*rad,dy=cy-x.pt.y+Math.sin(a)*rad,k=Math.min(1,27.9/(Math.hypot(dx,dy)||1));pin(x,n>1?[+(dx*k).toFixed(1),+(dy*k).toFixed(1)]:[0,0])})}}
 else for(const x of solo){/* planned stops that share a spot fan out a little, never more than ~40px */
  const ck=Math.round(x.pt.x/24)+','+Math.round(x.pt.y/24),ci=cell[ck]=(cell[ck]||0)+1,k=Math.min(ci-1,6);pin(x,k?[Math.cos(k*2.4)*14*Math.sqrt(k),Math.sin(k*2.4)*14*Math.sqrt(k)]:[0,0])}
 for(const gr of grp){const g=gr.g;
  if(g.length<4){g.forEach(x=>pin(x));continue}
  const ll=L.latLngBounds(g.map(x=>x.p.ll)),n={};g.forEach(x=>n[x.p.cat]=(n[x.p.cat]||0)+1);
  let a=0;const ring=Object.entries(n).sort((p,q)=>q[1]-p[1]).map(([c,k])=>{const s=a;a+=k/g.length*360;return`${C[c].c} ${s}deg ${a}deg`}).join(','),
   sz=cluSz(g.length),tip=Object.entries(n).map(([c,k])=>`${k} ${T(C[c].l)}`).join(' · '),cc=gr.cx!=null?map.unproject([gr.cx,gr.cy],z):ll.getCenter();
  mkey(`c|${PHQ.matches}|${lang}|${ring}|${g.length}|${cc.lat.toFixed(4)},${cc.lng.toFixed(4)}`,()=>{const m=L.marker(cc,{icon:L.divIcon({className:'',html:`<div class="clu${dropNext?' drop':''}" style="--ring:conic-gradient(${ring})"><span>${g.length}</span></div>`,iconSize:[sz,sz],iconAnchor:[sz/2,sz/2]}),title:tip,keyboard:true,zIndexOffset:-100});
   m.on('click',()=>{const zz=map.getZoom(),b=ll.pad(.15);if(map.getBoundsZoom(b)<=zz+.2)map.setView(cc,Math.min(zz+2,map.getMaxZoom()),{animate:!calm});else calm?map.fitBounds(b):map.flyToBounds(b,{duration:.6,maxZoom:map.getMaxZoom()})});return m});
  shown+=g.length;if(g.some(x=>x.p.src==='osm'))nosm=true}
 const had=new Set(mcache.values()),now=new Set(next.values());
 for(const m of had)if(!now.has(m))lay.removeLayer(m);
 for(const m of now)if(!had.has(m))m.addTo(lay);
 mcache=next;

 // one coloured line per day, through that day's main stops in order
 rt.days.forEach((d,i)=>{if(st.d&&st.d!==i+1)return;const s=d.tg.map(id=>P[id].ll);if(s.length<2)return;L.polyline(s,{className:'halo',weight:5.5,dashArray:'1 7',lineCap:'round',interactive:false}).addTo(line);L.polyline(s,{color:dc(i),weight:3,opacity:.85,dashArray:'1 7',lineCap:'round',interactive:false}).addTo(line)});
 filterBadge();dropNext=false;$('#osmattr').hidden=!(nosm||osmBase);placeSoon();
 return pts;
}
let dropNext=false,osmBase=false;/* OSM coast or roads are on the map: keep the credit up */
function fit(first){dropNext=!calm;const pts=draw();if(!pts.length){if(!map._loaded)map.setView([9.5,100],6);return}const b=L.latLngBounds(pts).pad(.2),o={maxZoom:st.d?14:12,paddingTopLeft:[10,60],paddingBottomRight:[10,60]};first||calm?map.fitBounds(b,o):map.flyToBounds(b,{...o,duration:.9,easeLinearity:.15})}
map.getContainer().addEventListener('click',e=>{const a=e.target.closest('[data-addto]');if(a){map.closePopup();/* first: an open popup keeps its old pin */addTo(a.dataset.addto,+a.dataset.day);return}const b=e.target.closest('.leaflet-popup [data-pick]');if(b){like(b.dataset.pick);b.textContent=picks.has(b.dataset.pick)?'★ '+T('Liked'):'☆ '+T('Like')}});

/* ---------- filters sheet ---------- */
function changedN(){return (st.cats.size<ALL.length?1:0)+(st.all?1:0)+(st.safe?1:0)+(st.price?1:0)+(st.stars?1:0)}
function filterBadge(){const n=changedN(),b=$('#fct');b.hidden=!n;b.textContent=n;const s=$('#shn');if(s)s.textContent=shown?T('{n} on the map',{n:shown}):T('Nothing matches')}
function sheet(){
 const rl=roles(),rt=route(),n={},xf=extraFilter();{const all=st.all||emptyWeek();for(const id in P)if(srcOK(id)&&(all||rl[id]||rt.stay.includes(id))&&(!xf||xf(id)))for(const c of catsOf(P[id]))n[c]=(n[c]||0)+1}
 $('#sheet').innerHTML=`<header><h3>${T('Filters')}</h3><span class="note" id="shn"></span></header>
 <div class="seg" role="group" aria-label="${T('Which places')}"><button type="button" data-scope="route" aria-pressed="${!st.all}">${T('This route')}</button><button type="button" data-scope="all" aria-pressed="${st.all}">${T('All places')}</button></div>
 <div class="fl"><b>${T('Price')}</b><div class="seg" role="group" aria-label="${T('Price')}">${[['',T('Any')],['free',T('Free')],['1','฿'],['2','฿฿'],['3','฿฿฿']].map(([k,l])=>`<button type="button" data-price="${k}" aria-pressed="${(st.price||'')===k}">${l}</button>`).join('')}</div>${st.price&&st.price!=='free'?`<p class="note">${T('Cheap, middle or pricey for its type. Many levels come from typical prices.')}</p>`:''}</div>
 <div class="fl"><b>${T('Hotel stars')}</b><div class="seg" role="group" aria-label="${T('Hotel stars')}">${[['',T('Any')],['3','3★+'],['4','4★+'],['5','5★']].map(([k,l])=>`<button type="button" data-stars="${k}" aria-pressed="${(st.stars||'')===k}">${l}</button>`).join('')}</div>${st.stars?`<p class="note">${T('Hotel class, not guest reviews. Hotels that don’t list their stars are hidden.')}</p>`:''}</div>
 <div class="types" role="group" aria-label="${T('Place types')}">${ALL.map(k=>`<div class="ty"><button type="button" data-cat="${k}" aria-pressed="${st.cats.has(k)}"${n[k]?'':' disabled'}><span class="ic" style="--c:${C[k].c}">${svg(k)}</span><span class="nm">${esc(C[k].l)}</span><span class="n">${n[k]||0}</span>${CK}</button><button class="only" type="button" data-only="${k}"${n[k]?'':' disabled'} aria-label="${T('Show only {t}',{t:esc(C[k].l)})}">${T('Only')}</button></div>`).join('')}</div>
 <label class="sw">${T('Group nearby places')}<input type="checkbox" id="swgrp" ${grouping?'checked':''}></label>
 <label class="sw">${T('Safety zones')}<input type="checkbox" id="swsafe" ${st.safe?'checked':''}></label>
 ${st.safe?`<div class="lgd">${[1,2,3,4].map(i=>`<span class="l${i}">${lv(i)}</span>`).join('')}</div>`:''}
 <div class="btns"><button class="btn alt" type="button" data-reset ${changedN()||st.q?'':'disabled'}>${T('Reset')}</button><button class="btn" type="button" data-done>${T('Done')}</button></div>`;
 filterBadge();requestAnimationFrame(pills);
}
const openSheet=o=>{reveal($('#sheet'),o,matchMedia('(max-width:860px)').matches?'translateY(24px) scale(.98)':undefined);$('#fb').setAttribute('aria-expanded',o);if(o){$('#toast').hidden=true;sheet();$('#sheet button')?.focus()}};
$('#fb').onclick=()=>openSheet(!isOpen($('#sheet')));
$('#sheet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.cat){const k=b.dataset.cat;st.cats.has(k)?st.cats.delete(k):st.cats.add(k);if(!st.cats.size)st.cats=new Set(ALL)}
 if(b.dataset.only)st.cats=new Set([b.dataset.only]);
 if(b.dataset.scope)st.all=b.dataset.scope==='all';
 if('price'in b.dataset){st.price=b.dataset.price;$('#exprice').value=st.price;if(st.price)st.all=true}
 if('stars'in b.dataset){st.stars=$('#exstars').value=b.dataset.stars;if(st.stars)st.all=true}
 if('reset'in b.dataset){st.price=st.stars='';$('#exprice').value=$('#exstars').value='';st.cats=new Set(ALL);st.all=false;st.q='';$('#q').value='';$('#exq').value='';if(st.safe){st.safe=false;safe.remove()}}
 if('done'in b.dataset){openSheet(false);$('#fb').focus();return}
 const f=b.dataset.cat?`[data-cat="${b.dataset.cat}"]`:b.dataset.scope?`[data-scope="${b.dataset.scope}"]`:'price'in b.dataset?`[data-price="${b.dataset.price}"]`:'stars'in b.dataset?`[data-stars="${b.dataset.stars}"]`:null;
 sheet();draw();if(st.tab==='explore')explore();if(f)$('#sheet '+f)?.focus()});
$('#sheet').addEventListener('change',e=>{if(e.target.id==='swgrp'){grouping=e.target.checked;try{localStorage.setItem(K+'grp',grouping?'1':'0')}catch(_){}draw()}
 if(e.target.id==='swsafe'){st.safe=e.target.checked;st.safe?safe.addTo(map):safe.remove();sheet();$('#swsafe').focus()}});
$('#exq').addEventListener('input',e=>{$('#q').value=e.target.value;$('#q').dispatchEvent(new Event('input'))});
$('#q').addEventListener('input',e=>{st.q=e.target.value;if($('#exq').value!==st.q)$('#exq').value=st.q;if(st.q.trim()&&!st.all)st.all=true;if(!st.q.trim())st.all=false;draw();if(!$('#sheet').hidden)sheet();if(st.tab==='explore')explore()});
document.addEventListener('click',e=>{if(!e.target.isConnected)return;if(isOpen($('#sheet'))&&!e.target.closest('#sheet,#fb'))openSheet(false);if(isOpen($('#dayadd'))&&!e.target.closest('#dayadd,[data-pickday],[data-tplfor]'))reveal($('#dayadd'),false)});
/* phones: the header's ⋯ menu, the Explore options, "About this style", and the search shortcut on the map */
const HM=$('#hmenu'),hOpen=o=>{reveal(HM,o,'translateY(-8px) scale(.96)');$('#morebtn').setAttribute('aria-expanded',o);if(o)HM.querySelector('a')?.focus()};
$('#morebtn').onclick=()=>hOpen(!isOpen(HM));
document.addEventListener('click',e=>{if(isOpen(HM)&&(e.target.closest('#hmenu a,#lang')||!e.target.closest('#hmenu,#morebtn')))hOpen(false)});
$('#exopt').onclick=()=>{const o=!$('#osmbar').classList.contains('open');$('#osmbar').classList.toggle('open',o);$('#exsort').classList.toggle('open',o);$('#exopt').setAttribute('aria-expanded',o)};
$('#aboutbtn').onclick=e=>{const o=!$('#stylepick').classList.contains('about');$('#stylepick').classList.toggle('about',o);e.currentTarget.setAttribute('aria-expanded',o)};
$('#srchb').onclick=()=>{setTab('explore');$('#exq').focus({preventScroll:true});$('#exq').scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})};
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(isOpen(HM)){hOpen(false);$('#morebtn').focus();return}if(isOpen($('#dayadd'))){reveal($('#dayadd'),false);return}if(isOpen($('#sheet'))){openSheet(false);$('#fb').focus()}});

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
 const rv=routeVotes(),vc=id=>rv[id]?.length?T('{n} votes',{n:rv[id].length}):'',earlier=R.filter(r=>edited(r.id));
 $('#routes').hidden=!earlier.length;
 $('#routes').innerHTML=[['mine',T('My week'),'']].concat(earlier.map(r=>[r.id,r.name,T('earlier plan')])).map(([id,n,sm])=>`<button type="button" role="radio" data-r="${id}" aria-pressed="${id===st.r}" aria-checked="${id===st.r}"><b>${esc(n)}</b>${sm?`<small>${sm}</small>`:''}</button>`).join('');
 const tile=(id,n,sm,on)=>`<button type="button" data-tpl="${id}" aria-pressed="${on}"><b>${esc(n)}</b>${sm?`<small>${sm}</small>`:''}</button>`;
 $('#tpls').innerHTML=R.map(r=>tile(r.id,r.name,[r.pick?`<span class="tagpick">${T('Recommended')}</span>`:'',vc(r.id)].filter(Boolean).join(' · '),st.tpl===r.id&&st.r==='mine')).join('')+tile('custom',T('Build your own'),T('Pick a region and vibes – we draft the days'),st.build);
 const r=route(),p=plan(),info=r.fit?r:baseRoute(st.tpl);$('#curstyle').textContent=r.name;
 $('#bld').innerHTML=`<div class="bl">${T('Region')}</div><div class="seg seg3" role="group" aria-label="${T('Region')}">${Object.entries(REG).map(([k,g])=>`<button type="button" data-reg="${k}" aria-pressed="${cust.reg===k}">${T(g.n)}</button>`).join('')}</div><div class="bl">${T('Vibes')}</div><div class="vibes">${VIBES.map(k=>`<button type="button" class="vb" data-vib="${k}" aria-pressed="${cust.vib.includes(k)}" style="--c:${C[k].c}">${svg(k)}${esc(C[k].l)}</button>`).join('')}</div><button class="btn wide" type="button" data-build>${T('Draft my week')}</button><p class="note">${T('Drafting replaces your current week. You can undo it.')}</p>`;
 reveal($('#bld'),st.build);
 const voted=info&&myRoute===info.id;
 $('#summary').innerHTML=(info&&!r.fit?`<div class="based">${T('Based on {n}',{n:esc(info.name)})}</div>`:'')+`<p>${esc((info||r).sub)}</p>`+(info?`<div class="fit">${Object.entries(info.fit).map(([k,v])=>`<div><span>${T(k)}</span><i role="img" style="--w:${v*20}%" aria-label="${T(k)} ${v}/5"></i></div>`).join('')}</div>
 <div class="zones">${info.zones.map(z=>S[z]?`<span class="zb l${S[z].lv}" title="${esc(S[z].r)}">${esc(S[z].n.split(' (')[0])} · ${lv(S[z].lv)}</span>`:'').join('')}</div>${info.warn?`<div class="warn">${esc(info.warn)}</div>`:''}
 <div class="vote"><button class="btn alt" type="button" data-vote aria-pressed="${voted}">${voted?'✓ '+T('Your vote'):T('Vote for this style')}</button><span class="likes">${rv[info.id]?.length?esc(rv[info.id].join(', ')):''}</span></div>`:'');
 $('#days').innerHTML=p.days.map((d,i)=>dayHTML(r,d,i)).join('');paintDays();
 $('#stay').innerHTML=r.stay.length?`<b>${T('Where to stay:')}</b> ${r.stay.map(id=>esc(P[id].n)).join('; ')}.`:'';
 $('#adddaybtn').hidden=$('#adddayhd').hidden=!(st.r==='mine'&&p.days.length<MAXD);
 const rp=$('#resetplan'),mine=st.r==='mine';rp.hidden=mine?!p.days.some(d=>d.items.length):!edited(st.r);rp.textContent=mine?T('Clear week'):T('Undo my edits');
 $('#alld').hidden=!st.d;
 if(document.activeElement!==$('#notes'))$('#notes').value=notes;
 watchPhotos($('#days'));sortable();requestAnimationFrame(pills);
}
function dayHTML(r,d,i){const n=i+1,on=st.d===n,mine=st.r==='mine',main=d.items.map((it,k)=>({it,k})).filter(x=>!x.it.tr),trk=d.items.map((it,k)=>({it,k})).filter(x=>x.it.tr),D=plan().days.length;
 let t=toMin(d.start),rows='',tv=0;
 main.forEach((x,j)=>{if(j){const l=leg(main[j-1].it.id,x.it.id);t+=l.min;tv+=l.min;rows+=`<li class="leg ${l.mode}" data-legfor="${x.k}">${LEGI[l.mode]} ${fmtD(l.min)} · ${l.km<1?Math.round(l.km*1000)+' m':Math.round(l.km)+' km'}${l.mode==='car'||l.mode==='walk'?` · <a href="${gmaps(main[j-1].it.id,x.it.id,l.mode)}" target="_blank" rel="noopener">${T('Directions')}</a>`:''}</li>`}
  const m=Math.round(dur(x.it)*60);rows+=stopHTML(x.it,i,x.k,`${hm(t)}–${hm(t+m)}`,1);t+=m});
 const end=t,late=main.length&&(end>22*60||end<toMin(d.start)),dt=r.days[i],empty=!d.items.length;
 const span=main.length?`<span class="span${late?' late':''}" dir="ltr">${hm(toMin(d.start))}–${hm(end)}${late?' ⚠':''}</span>`:'';
 return `<li class="day${on?' on':''}" style="--dc:${dc(i)}"><button class="dhd" type="button" data-day="${n}" aria-expanded="${on}"><span class="dnum">${n}</span><span><b>${esc(dt.t)}${dt.sh&&!/shabbat|שבת/i.test(dt.t)?`<span class="sabbath">${T('Shabbat')}</span>`:''}</b><small>${tripDate(i)?esc(dayDate(i))+' · ':''}${main.length?T(main.length===1?'{n} stop':'{n} stops',{n:main.length})+(tv?' · '+T('{t} travel',{t:fmtD(tv)}):''):T(mine?'No stops yet':'Free day')}${late?' · '+T('Long day – consider moving a stop'):''}</small></span><span class="dr"><span class="dcost"></span>${span}</span></button>
 <div class="dwrap"${on?'':' inert'}><div><div class="dbody">${dt.x?`<p class="dmeta">${esc(dt.x)}</p>`:''}<p class="dmeta dbk"></p><div class="dmeta"><label>${T('Start')} <input type="time" value="${esc(d.start)}" data-start="${i}" aria-label="${T('Day {n} start time',{n})}"></label>${main.length>1?`<a href="https://www.google.com/maps/dir/${main.map(x=>P[x.it.id].ll.join(',')).join('/')}" target="_blank" rel="noopener">${T('Open day in Google Maps')}</a>`:''}</div>
 ${empty?`<p class="empty">${T('Nothing planned yet')}</p>`:''}
 ${main.length||trk.length?`<ol class="tl" data-tl="${i}">${rows}</ol>`:''}
 ${trk.length?`<div class="trklbl">${T('Optional / split tracks')}</div><ol class="tl" data-tl="${i}" data-trk="1">${trk.map(x=>stopHTML(x.it,i,x.k,tk(x.it.tr))).join('')}</ol>`:''}
 <div class="addday"><button type="button" data-explorefor="${i}">+ ${T('Add a place')}</button>${mine?`<button type="button" data-tplfor="${i}">${T('Use a template day')}</button>`:''}</div>
 ${mine?`<div class="dtools"><button class="linkbtn" type="button" data-rename="${i}">${T('Rename day')}</button>${D>1?`<button class="linkbtn" type="button" data-rmday="${i}">${T('Remove day')}</button>`:''}</div>`:''}</div></div></div></li>`}
function stopHTML(it,day,k,sub,isTime){const p=P[it.id],h=dur(it);
 return `<li class="stop${it.tr?' trk':''}${st.flash===it.id?' flash':''}" data-day="${day}" data-k="${k}" style="--c:${C[p.cat].c}"><span class="grip" aria-hidden="true" title="${T('Drag to reorder')}">⠿</span><span class="thumb" data-ph="${it.id}">${svg(p.cat)}${imgHTML(it.id)}</span>
 <span class="sinfo"><button type="button" class="go" data-info="${it.id}">${nmh(p.n)}</button><small>${isTime?`<span dir="ltr">${esc(sub)}</span>`:esc(sub)}${likers(it.id).length?' · ★'+likers(it.id).length:''}</small>${(l=>l?`<span class="cpr">${l}</span>`:'')(priceLine(priceOf(it.id)))}
 <span class="sact"><select class="dur" data-dur="${day}:${k}" aria-label="${T('How long at {p}',{p:esc(p.n)})}">${[...new Set([...DURS,h])].sort((a,b)=>a-b).map(x=>`<option value="${esc(x)}"${x===h?' selected':''}>${x<1?x*60+T('m'):x+T('h')}</option>`).join('')}</select><select class="mv" data-mv="${day}:${k}" aria-label="${T('Move {p}',{p:esc(p.n)})}"><option value="">${T('Move to…')}</option>${plan().days.map((_,j)=>j===day?'':`<option value="${j}">${T('Day {n}',{n:j+1})}</option>`).join('')}</select></span></span><button class="x" type="button" data-rm="${day}:${k}" aria-label="${T('Remove {p}',{p:esc(p.n)})}">✕</button></li>`}
function sortable(){if(!window.Sortable)return;document.querySelectorAll('#days .tl').forEach(el=>Sortable.create(el,{group:'day'+el.dataset.tl,handle:'.grip',draggable:'.stop',animation:150,ghostClass:'sortable-ghost',
 onEnd:e=>{const p=plan(),d=+e.to.dataset.tl,old=JSON.parse(JSON.stringify(p.days[d].items)),items=[];snap();
  document.querySelectorAll(`#days .tl[data-tl="${d}"]`).forEach(l=>l.querySelectorAll('.stop').forEach(s=>{const it={...old[+s.dataset.k]};if(l.dataset.trk)it.tr??='Optional';else delete it.tr;items.push(it)}));
  p.days[d].items=items;changed();toast(T('Moved {p}',{p:esc(P[old[+e.item.dataset.k].id].n)}),1)}}))}
$('#days').addEventListener('change',e=>{const s=e.target,p=plan();
 if(s.dataset.dur){const[d,k]=s.dataset.dur.split(':').map(Number),it=p.days[d]?.items[k];if(it){it.h=+s.value;forget();changed()}}
 if(s.dataset.mv&&s.value!==''){snap();const[d,k]=s.dataset.mv.split(':').map(Number),it=p.days[d].items.splice(k,1)[0];p.days[+s.value].items.push(it);st.d=+s.value+1;changed();toast(T('Moved {p} to Day {n}',{p:esc(P[it.id].n),n:+s.value+1}),1)}
 if(s.dataset.start){p.days[+s.dataset.start].start=s.value||'08:30';forget();changed()}});
$('.panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.r){st.r=b.dataset.r;st.d=null;save();refreshAll();fit();return}
 if(b.dataset.tpl){if(b.dataset.tpl==='custom'){st.build=!st.build;panel()}else fillWeek(b.dataset.tpl);return}
 if(b.dataset.tplfor){openTplDay(b,+b.dataset.tplfor);return}
 if(b.dataset.rename){editTitle(+b.dataset.rename);return}
 if(b.dataset.rmday){removeDay(+b.dataset.rmday);return}
 if(b.id==='adddaybtn'){addDay();return}
 if(b.dataset.day&&b.classList.contains('dhd')){const n=+b.dataset.day;if(st.r==='mine'&&st.d===n&&e.target.closest('.dhd b')){editTitle(n-1);return}st.d=st.d===n?null:n;document.querySelectorAll('#days .day').forEach((li,i)=>{const on=st.d===i+1;li.classList.toggle('on',on);li.querySelector('.dwrap').inert=!on;li.querySelector('.dhd').setAttribute('aria-expanded',on)});$('#alld').hidden=!st.d;fit();setTimeout(()=>{document.querySelector('.day.on')?.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})},calm?0:380);return;$(`.dhd[data-day="${n}"]`)?.focus();document.querySelector('.day.on')?.scrollIntoView({block:'nearest',behavior:'smooth'});return}
 if(b.dataset.go){goTo(b.dataset.go);return}
 if(b.dataset.rm){const[d,k]=b.dataset.rm.split(':').map(Number);removeAt(d,k);return}
 if(b.dataset.explorefor){st.addDay=+b.dataset.explorefor;setTab('explore');$('.panel').scrollTop=0;return}
 if('addchg'in b.dataset){st.addDay=null;explore();return}
 if(b.dataset.pick){like(b.dataset.pick);return}
 if(b.dataset.pickday){openDayAdd(b,b.dataset.pickday);return}
 if('vote'in b.dataset){const id=route().fit?st.r:st.tpl;myRoute=myRoute===id?null:id;save();gPut('route','vote',myRoute);panel();$('[data-vote]')?.focus()}
 if(b.id==='alld'){st.d=null;panel();fit()}
 if(b.id==='resetplan'){snap();const m=st.r==='mine';plans[st.r]=m?{days:Array.from({length:7},(_,i)=>newDay(i))}:seedPlan(st.r);if(m)st.tpl=null;st.d=null;changed();toast(T(m?'Week cleared':'Back to the original plan'),1)}
 if(b.id==='copy')copyPlan(b);
 if(b.dataset.reg){cust.reg=b.dataset.reg;saveC();panel();$(`[data-reg="${cust.reg}"]`)?.focus()}
 if(b.dataset.vib){const k=b.dataset.vib;cust.vib=cust.vib.includes(k)?cust.vib.filter(x=>x!==k):[...cust.vib,k];if(!cust.vib.length)cust.vib=[k];saveC();panel();$(`[data-vib="${k}"]`)?.focus()}
 if('build'in b.dataset){snap('mine');plans.mine=genCustom();st.r='mine';st.tpl=null;st.d=null;changed();$('#stylepick').open=false;fit();toast(T('Week drafted'),1)}
 if(b.dataset.friendplan){const[m,rid]=JSON.parse(b.dataset.friendplan),row=G.rows.find(x=>x.kind==='plan'&&x.member===m&&x.item===rid);if(row){let fp=null;try{fp=cleanPlan(JSON.parse(row.value))}catch(e){}if(!fp){toast(T("That plan can't be opened."));return}st.r='mine';snap('mine');if(baseRoute(rid))fp.days.forEach((d,i)=>{if(!d.tt&&!d.title)d.tt=rid+':'+i});plans.mine=fp;st.tpl=baseRoute(rid)?rid:null;st.d=null;setTab('plan');changed();fit();toast(T('Loaded {m}’s plan',{m:esc(m)}),1)}}
 if(b.id==='gsave')join();
 if(b.dataset.who){const w=b.dataset.who;if(w==='no'){ask=null;friends();$('#gme').select()}else claim(w)}
});
$('#notes').addEventListener('input',e=>{notes=e.target.value;save()});
const canShare=!!navigator.share&&matchMedia('(pointer:coarse)').matches,copyLbl=()=>T(canShare?'Share plan':'Copy itinerary');
async function copyPlan(b){const r=route(),p=plan(),txt=`${T('Thailand trip')} – ${r.name}\n\n`+p.days.map((d,i)=>{let t=toMin(d.start);const main=d.items.filter(x=>!x.tr),day=T('Day {n}',{n:i+1}),date=dayDate(i),title=r.days[i].t;
  return day+(date?` (${date})`:'')+(title===day?'':`: ${title}`)+main.map((it,j)=>{if(j)t+=leg(main[j-1].id,it.id).min;const s=`\n  ${hm(t)} ${P[it.id].n}`;t+=Math.round(dur(it)*60);return s}).join('')+Object.entries(split(d).tr).map(([k,ids])=>`\n  ${tk(k)}:`+ids.map(id=>`\n    ${P[id].n}`).join('')).join('')}).join('\n\n')+(notes?`\n\n${T('Notes')}: ${notes}`:'');
 if(canShare){try{await navigator.share({text:txt});return}catch(e){if(e.name==='AbortError')return}}
 const out=$('#copyout');try{await navigator.clipboard.writeText(txt);out.hidden=true;b.textContent=T('Copied')}catch(_){out.value=txt;out.hidden=false;out.select();b.textContent=T('Selected – press Ctrl+C')}setTimeout(()=>b.textContent=copyLbl(),1800)}
function goTo(id){map.closePopup();st.focus=id;draw();if(!mk[id]){st.all=true;st.src='all';st.cats=new Set(ALL);draw();osmBar()}const m=mk[id];
 if(PHONE.matches)$('.mapwrap').scrollIntoView({behavior:'smooth'});if(!m)return;
 /* redraws during the move can replace the marker, so look it up again once the map has arrived */
 let done=false;const open=()=>{if(done)return;done=true;map.off('moveend',open);draw();mk[id]?.openPopup()},z=Math.max(map.getZoom(),11);
 map.once('moveend',open);setTimeout(open,1500);calm?map.setView(m.getLatLng(),z):map.flyTo(m.getLatLng(),z,{duration:.7})}
function like(id){picks.has(id)?picks.delete(id):picks.add(id);save();gPut('place',id,picks.has(id)?'1':null);mk[id]?.getElement()?.firstChild?.classList.toggle('picked',picks.has(id));document.querySelectorAll(`.panel [data-pick="${id}"]`).forEach(b=>{b.setAttribute('aria-pressed',picks.has(id));if(b.classList.contains('liketxt'))b.textContent=picks.has(id)?'★':'☆'})}

/* ---------- explore tab ---------- */
let osmG=0,ordK='',ordIds=[];const coll=new Intl.Collator(undefined,{sensitivity:'base'});
function osmOrder(){const k=lang+osmG;if(k===ordK)return ordIds;ordK=k;
 const o=Object.keys(P).filter(id=>P[id].src==='osm'),w=o.filter(id=>W[id]),nw=o.filter(id=>!W[id]),by=(a,b)=>coll.compare(P[a].n,P[b].n);return ordIds=w.sort(by).concat(nw.sort(by))}
let exN=60,exSig='',exLast='';
function explore(enter,quiet){
 $('#exhint').innerHTML=st.addDay!=null?`<b>${T('Adding to Day {n}',{n:st.addDay+1})}</b><button class="linkbtn" type="button" data-addchg>${T('Change')}</button>`:st.stars?`<span>${T('Hotel class, not guest reviews. Hotels that don’t list their stars are hidden.')}</span>`:`<span class="tip">${T('Tap + on a place, then pick a day.')}</span>`;$('#exopt .dot').hidden=st.src==='all'&&st.view&&(!PHONE.matches||st.sort==='rec'&&!st.price&&!st.stars);
 const ex=st.cats.size<ALL.length?st.cats:new Set(),rl=roles(),q=qn(st.q),cnt={};osmBar();
 /* "only what's on the map now" narrows everything except what you planned or liked; a search always looks everywhere */
 const vb=st.view&&PF&&!q&&map._loaded?map.getBounds():null,lc=Object.create(null);for(const r of gRows())if(r.kind==='place')lc[r.item]=(lc[r.item]||0)+1;
 const here=id=>{if(!vb||lc[id]||rl[id])return true;const[a,o]=P[id].ll;return a>=vb.getSouth()&&a<=vb.getNorth()&&o>=vb.getWest()&&o<=vb.getEast()},vis=[];
 for(const id in P)if(srcOK(id)&&here(id)){vis.push(id);for(const c of catsOf(P[id]))cnt[c]=(cnt[c]||0)+1}
 $('#exviewrow').hidden=!PF;$('#exview').checked=st.view;
 $('#exchips').innerHTML=`<button type="button" data-exc="" aria-pressed="${!ex.size}">${T('All')} <small>${vis.length}</small></button>`+ALL.map(k=>`<button type="button" data-exc="${k}" aria-pressed="${ex.has(k)}" style="--c:${C[k].c}"><i></i>${esc(C[k].l)} <small>${cnt[k]||0}</small></button>`).join('');
 /* order: planned/liked, then curated, then OpenStreetMap places (with a Wikipedia page first, then A-Z). Only the first exN become cards. */
 const prow=priceRows(),xf=extraFilter(),hit=id=>(!xf||xf(id))&&(!ex.size||catsOf(P[id]).some(c=>ex.has(c)))&&(!q||hay(id,P[id]).includes(q)),mine=[],cur=[],osm=[];
 for(const id of vis)if(hit(id))(lc[id]||rl[id]?mine:P[id].src==='osm'?osm:cur).push(id);
 const rank=(a,b)=>(lc[b]||0)-(lc[a]||0)||(!!rl[b])-(!!rl[a])||(P[b].pr||0)-(P[a].pr||0);mine.sort(rank);cur.sort(rank);
 let os=osm;if(osm.length){const ord=osmOrder(),at=new Set(osm);os=ord.filter(id=>at.has(id))}
 if(q){const pre=id=>qn(P[id].n).startsWith(q);os=os.filter(pre).concat(os.filter(id=>!pre(id)))}
 const all=sortIds(mine.concat(cur,os),prow),sig=[...ex]+'|'+st.sort+st.price+(st.stars||'')+q+'|'+st.src+'|'+!!vb+'|'+(vb?[vb.getSouth(),vb.getNorth(),vb.getWest(),vb.getEast()].map(x=>x.toFixed(1)):'');
 if(sig!==exSig){exSig=sig;exN=60}
 const ids=all.slice(0,exN),stars=id=>catsOf(P[id]).includes('hotel')&&starsOf(id)?` · ${starsOf(id)}★`:'',lsig=lang+exN+ids.join();if(quiet&&lsig===exLast)return;exLast=lsig;
 $('#exmore').hidden=all.length<=exN&&all.length<=60;$('#exmore').innerHTML=all.length>60||all.length>exN?`<span class="note">${T('Showing {a} of {b}',{a:ids.length,b:all.length})}</span>${all.length>exN?`<button class="btn alt" type="button" data-exmore>${T('Show more')}</button>`:''}`:'';
 $('#grid').innerHTML=ids.length?ids.map(id=>{const p=P[id],c=C[p.cat],r=rl[id],lk=likers(id);
  return `<article class="card2" style="--c:${c.c}"><button class="ph" type="button" data-info="${id}" data-ph="${id}" aria-label="${T('Full info: {p}',{p:esc(p.n)})}">${svg(p.cat)}${r?`<span class="inday">${T('Day {n}',{n:[...new Set(r.map(x=>x.day))].join(', ')})}</span>`:''}<span class="cr">${credHTML(id)}</span>${imgHTML(id)}</button>
  <div class="body"><span class="cat">${catsOf(p).map(k=>esc(C[k].l)).join(' · ')}${stars(id)}${p.src==='osm'?' <span class="osmtag" title="© OpenStreetMap contributors">OSM</span>':''}</span><h4><button type="button" class="cname" data-info="${id}">${nmh(p.n)}</button></h4>${(l=>l?`<span class="cpr">${l}</span>`:'')(priceLine(priceOf(id,prow)))}<span class="meta">${fmtD(Math.round(dur({id})*60))}${S[p.z]?` · <span class="l${S[p.z].lv}">●</span> ${esc(S[p.z].n.split(' (')[0])}`:''}</span>${lk.length?`<span class="likes">★ ${esc(lk.slice(0,4).join(', '))}${lk.length>4?' +'+(lk.length-4):''}</span>`:''}
  <div class="row"><button class="btn" type="button" data-pickday="${id}">+ ${st.addDay!=null?T('Day {n}',{n:st.addDay+1}):T('Add to day')}</button><button class="star liketxt" type="button" data-pick="${id}" aria-pressed="${picks.has(id)}" aria-label="${T('Like {p}',{p:esc(p.n)})}">${picks.has(id)?'★':'☆'}</button></div></div></article>`}).join(''):`<p class="note">${T('Nothing matches')}</p>`;
 watchPhotos($('#grid'));
 const g=$('#grid');g.classList.remove('stagger');if(enter&&!calm){g.querySelectorAll('.card2').forEach((c,i)=>c.style.setProperty('--i',Math.min(i,14)));void g.offsetWidth;g.classList.add('stagger')}
}
$('#exchips').addEventListener('click',e=>{const b=e.target.closest('[data-exc]');if(!b)return;const k=b.dataset.exc;if(!k)st.cats=new Set(ALL);else if(st.cats.size===ALL.length)st.cats=new Set([k]);else{st.cats.has(k)?st.cats.delete(k):st.cats.add(k);if(!st.cats.size)st.cats=new Set(ALL)}
 explore();draw();if(isOpen($('#sheet')))sheet()});
function popAt(btn,html,cls,w){const d=$('#dayadd'),r=btn.getBoundingClientRect();d.className='dayadd '+cls;d.innerHTML=html;d._closing=false;d.hidden=false;const h=d.offsetHeight;d.hidden=true;
 const x=Math.min(Math.max(8,r.left+r.width/2-w/2),innerWidth-w-8),up=r.bottom+8+h>innerHeight&&r.top-h-8>8,y=up?r.top-h-8:Math.max(8,Math.min(r.bottom+8,innerHeight-h-8));
 d.style.left=x+'px';d.style.top=y+'px';d.style.transformOrigin=up?'bottom center':'top center';reveal(d,true,up?'translateY(6px) scale(.95)':'translateY(-6px) scale(.95)');d.querySelector('button')?.focus()}
function openDayAdd(btn,id){if(st.addDay!=null){addTo(id,st.addDay);explore();return}popAt(btn,`<h4>${T('Add {p} to…',{p:esc(P[id].n)})}</h4>${dayChips(id)}`,'',248)}
const tplHTML=(day,sid)=>`<h4>${T('Use a template day')}</h4><div class="exchips" role="group">${R.map(x=>`<button type="button" data-tsty="${x.id}:${day}" aria-pressed="${x.id===sid}">${esc(x.name)}</button>`).join('')}</div>`+baseRoute(sid).days.map((y,j)=>`<button type="button" class="tday" data-tday="${sid}:${j}:${day}">${esc(y.t)}</button>`).join('');
function openTplDay(btn,day){popAt(btn,tplHTML(day,st.tpl||R[0].id),'tpl',280)}
$('#dayadd').addEventListener('click',e=>{const b=e.target.closest('[data-addto]');if(b){st.addDay=+b.dataset.day;addTo(b.dataset.addto,+b.dataset.day);reveal($('#dayadd'),false);explore();return}
 const y=e.target.closest('[data-tsty]');if(y){const[id,day]=y.dataset.tsty.split(':');$('#dayadd').innerHTML=tplHTML(+day,id);$('#dayadd [aria-pressed=true]').focus();return}
 const t=e.target.closest('[data-tday]');if(t){const[id,j,day]=t.dataset.tday.split(':');reveal($('#dayadd'),false);useTplDay(+day,id,+j)}});
/* ---------- week editing: fill from a template, add / remove / rename days ---------- */
function fillWeek(id){const sp=seedPlan(id);sp.days.forEach((d,i)=>d.tt=id+':'+i);if(st.tpl!==id||JSON.stringify(plan('mine'))!==JSON.stringify(sp))snap('mine');plans.mine=sp;st.r='mine';st.tpl=id;st.d=null;changed();$('#stylepick').open=false;$('.panel').scrollTop=0;fit();toast(T('Filled your week with {s}',{s:esc(baseRoute(id).name)}),1)}
function useTplDay(day,id,j){const p=plan('mine');snap('mine');const sd=seedPlan(id).days[j];Object.assign(p.days[day],{items:sd.items,tt:id+':'+j},baseRoute(id).days[j].start&&{start:sd.start});delete p.days[day].title;st.d=day+1;changed();fit();toast(T('Day {n} filled from a template',{n:day+1}),1)}
document.addEventListener('click',e=>{if(e.target.closest('#adddayhd'))addDay()});
function addDay(){const p=plan();if(p.days.length>=MAXD)return;snap();p.days.push(newDay(p.days.length));st.d=p.days.length;changed();toast(T('Added Day {n}',{n:p.days.length}),1);setTimeout(()=>document.querySelector('.day.on')?.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'}),60)}
function removeDay(i){const p=plan();if(p.days.length<2)return;snap();p.days.splice(i,1);st.d=null;changed();fit();toast(T('Removed Day {n}',{n:i+1}),1)}
// the title is typed in an input laid over the header (a button can't hold one)
function editTitle(i){const li=document.querySelectorAll('#days .day')[i],d=plan().days[i];if(!li||li.querySelector('.dtin'))return;
 const b=li.querySelector('.dhd b'),r=b.getBoundingClientRect(),lr=li.getBoundingClientRect(),w=Math.min(Math.max(r.width,170),lr.width-72),cur=dayTitle(d,i),inp=document.createElement('input');
 inp.className='dtin';inp.value=cur;inp.maxLength=40;inp.setAttribute('aria-label',T('Day name'));inp.style.cssText=`left:${Math.max(8,lang==='he'?r.right-lr.left-w:r.left-lr.left)}px;top:${r.top-lr.top-5}px;width:${w}px`;
 let done=false;const end=ok=>{if(done)return;done=true;const val=inp.value.trim().slice(0,40),d=plan().days[i];/* looked up again: another tab may have saved */if(ok&&d&&val!==cur){snap();if(val)d.title=val;else delete d.title;changed()}else inp.remove()};
 inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();end(true)}if(e.key==='Escape'){e.stopPropagation();end(false)}};inp.onblur=()=>end(true);
 li.append(inp);inp.focus();inp.select()}

/* ---------- friends tab ---------- */
function friends(){
 const box=$('#gme'),typed=box&&box.value!==box.defaultValue?box.value:me;
 const rows=gRows(),members=[...new Set(rows.map(r=>r.member))],rv=routeVotes(),rmax=Math.max(1,...Object.values(rv).map(a=>a.length));
 const cnt=Object.create(null);rows.filter(r=>r.kind==='place').forEach(r=>(cnt[r.item]??=[]).push(r.member));
 const top=Object.entries(cnt).filter(([id])=>Object.hasOwn(P,id)).sort((a,b)=>b[1].length-a[1].length).slice(0,15);
 const fp=G.live?G.rows.filter(r=>r.kind==='plan'&&r.member!==me):[];
 const status=G.live?`<b>●</b> ${T('Live')} · ${T('{n} people',{n:members.length})}`:T('Only you, on this device. Friends join once the page is on GitHub Pages with Supabase.');
 $('#friends').innerHTML=`<p class="gstat">${status}</p>
 <div class="gname"><input id="gme" maxlength="40" placeholder="${T('Your name')}" aria-label="${T('Your name')}" value="${esc(me)}"><button class="btn" type="button" id="gsave">${me?T('Update'):T('Join')}</button></div>
 ${ask?`<div class="gask" role="alert"><p>${ask.clash?T('Your saved plan and the plan on this device are different. Which one do you want?'):T('{n} is already in this group. Is that you?',{n:`<bdi>${esc(ask.n)}</bdi>`})}</p><div class="btns">${(ask.clash?[['saved',T('Use my saved plan')],['mine',T('Keep the plan on this device')]]:[['yes',T("Yes, it's me")],['no',T('Use another name')]]).map(([k,l],i)=>`<button class="btn${i?' alt':''}" type="button" data-who="${k}">${l}</button>`).join('')}</div></div>`:''}
 <div class="gsec">${T('Trip style votes')}</div><div class="gl">${Object.keys(rv).length?Object.entries(rv).sort((a,b)=>b[1].length-a[1].length).map(([id,ws])=>`<div class="gbar" title="${esc(ws.join(', '))}"><span>${esc(routeName(id))}</span><i style="--w:${ws.length/rmax*100}%"></i><b>${ws.length}</b></div>`).join(''):`<p class="note" style="padding:10px 12px;margin:0">${T('No votes yet – tap “Vote for this style” on a route.')}</p>`}</div>
 <div class="gsec">${T('Most wanted places')}</div><div class="gl">${top.length?top.map(([id,ws])=>`<button class="gp" type="button" data-go="${id}" style="--c:${C[P[id].cat].c}"><i></i><span>${nmh(P[id].n)}</span><span class="who">${ws.slice(0,5).map(w=>`<span title="${esc(w)}">${esc(initials(w))}</span>`).join('')}</span><b>${ws.length}</b></button>`).join(''):`<p class="note" style="padding:10px 12px;margin:0">${T('Like places in Explore to vote for them.')}</p>`}</div>
 <div class="gsec">${T('Friends’ plans')}</div><div class="gl">${fp.length?fp.map(r=>`<div class="fplan"><span><b>${esc(r.member)}</b> · ${esc(routeName(r.item))}</span><button class="btn alt" type="button" data-friendplan='${esc(JSON.stringify([r.member,r.item]))}'>${T('Load')}</button></div>`).join(''):`<p class="note" style="padding:10px 12px;margin:0">${G.live?T('When friends edit a plan, it shows up here.'):T('Shared plans appear here once group sync is on.')}</p>`}</div>
 ${G.err?`<p class="note">${T('Sync problem:')} ${esc(G.err)}</p>`:''}`;$('#gme').value=typed}
$('#friends').addEventListener('keydown',e=>{if(e.target.id==='gme'&&e.key==='Enter')$('#gsave').click()});

/* ---------- safety cards ---------- */
const levels=()=>$('#levels').innerHTML=Object.values(S).sort((a,b)=>a.lv-b.lv).map(s=>`<div class="card lvl"><span class="tag l${s.lv}">${lv(s.lv)}</span><h3>${esc(s.n)}</h3><p>${esc(s.r)}</p></div>`).join('');

/* ---------- calculator: the activities come from the plan, and every day gets its own per-person cost ---------- */
/* every number the calculator reads goes through v(): finite and >= 0, whole where it counts people, rooms or nights; rates must be > 0 */
const WHOLE={'#c_ppl':[1,1e4],'#c_rms':[1,1e4],'#c_nts':[0,60],'#c_ppr':[0,100],'#c_kos':[0,1e4],'#c_vd':[0,60],'#c_pp':[0,1e4],'#c_pn':[0,60]},pos=x=>+x>0&&isFinite(x)?+x:0;
const v=id=>{const e=$(id),x=pos(e.value),w=WHOLE[id];if(id.startsWith('#r_'))return x||+e.defaultValue;return w?Math.min(w[1],Math.max(w[0],Math.floor(x))):x},CI=()=>[...document.querySelectorAll('#costs .f input,#costs .f select,#r_thb,#r_ils')];
function saveCI(){const o={};CI().forEach(e=>o[e.id]=e.value);put(K+'ci',o)}
function loadCI(){try{const o=JSON.parse(localStorage.getItem(K+'ci')||'{}');CI().forEach(e=>{if(o[e.id]!=null&&e!==document.activeElement)e.value=o[e.id]})}catch(e){}}
loadCI();
const fmt=x=>{const n=Math.round(x*({USD:1,THB:v('#r_thb'),ILS:v('#r_ils')})[st.cur]);return st.cur==='USD'?'$'+n.toLocaleString():(st.cur==='ILS'?'₪':'฿')+n.toLocaleString()};
function actList(){const seen=new Set(),out=[];plan().days.forEach(d=>d.items.forEach(it=>{const p=P[it.id];if(['hotel','pier','air'].includes(p.cat)||/* beds, boats and flights are not activities */!(p.pr||p.src==='osm'||priceOf(it.id)?.lo!=null)||seen.has(it.id))return;seen.add(it.id);out.push([it.id,!it.tr])}));return out}
/* the default per-person price ($) of a planned activity. Meals and nights out already have their own budget lines,
   so only a price the trip list or the group put there counts for those. */
function actPrice(id,n,rows){const p=P[id],pr=priceOf(id,rows);if(!pr||pr.lo==null||pr.note||['kosher','veg','party'].includes(p.cat)&&pr.src!=='group')return{def:p.pr??'',pr};
 return{def:Math.round(toUSD(perHead(pr,v('#c_ppr')||2,n||1),pr.cur)),pr}}
function calcRows(){const ppl=v('#c_ppl')||1,rows=priceRows();$('#c_rn').textContent=route().name;
 $('#c_acts').innerHTML=actList().map(([id,tg])=>{const s=acts[st.r+'|'+id]||{on:true},nn=Math.min(Math.floor(pos(s.n??(tg?ppl:3))),ppl),{def,pr}=actPrice(id,nn,rows);
  if(s.o===undefined&&s.pr!==undefined&&s.pr!==''&&s.pr!==(P[id].pr??''))s.o=s.pr;/* a price typed before this version */
  const note=pr&&!pr.note&&pr.lo!=null?`${priceLine(pr)}${pr.src==='curated'&&pr.conf!=='low'?' <small>'+srcTxt(pr)+'</small>':''}`:esc(P[id].pt||(P[id].src==='osm'?T('No price from OpenStreetMap – add yours'):''));
  return `<tr data-a="${id}" data-tg="${+tg}" data-def="${def}" data-src="${pr?.src||''}"><td><input type="checkbox" aria-label="${T('Book {p}',{p:esc(P[id].n)})}" ${s.on?'checked':''}></td><td>${nmh(P[id].n)}<div class="note">${note}${tg?'':' · '+T('split track')}</div></td><td><input type="number" min="0" value="${s.o===undefined?def:s.o===''?'':pos(s.o)}" aria-label="${T('Price per person')}"></td><td><input type="number" min="0" value="${nn}" aria-label="${T('People going')}"></td></tr>`}).join('')}
let lastD,dcs=[];
function calc(){const D=plan().days.length;if(lastD!=null&&D!==lastD)$('#c_nts').value=Math.max(1,D-1);lastD=D;calcRows();sum()}
function sum(){
 const ppl=v('#c_ppl')||1,p=plan(),D=p.days.length,nts=v('#c_nts'),vans=Math.ceil(ppl/6),rows={};
 const prow=priceRows(),ppr=v('#c_ppr')||2;
 $('#c_acts').querySelectorAll('tr').forEach(tr=>{const[c,pr,n]=tr.querySelectorAll('input'),d=tr.dataset.tg==='1'?ppl:3,id=tr.dataset.a,a={on:c.checked};
  if(pr.value===tr.dataset.def){const def=String(actPrice(id,+n.value,prow).def);if(def!==tr.dataset.def)pr.value=tr.dataset.def=def}else a.o=pr.value===''?'':pos(pr.value);
  const going=Math.floor(pos(n.value));if(going!==Math.min(d,ppl))a.n=going;acts[st.r+'|'+id]=a;rows[id]={on:c.checked,pr:pos(pr.value),n:going,unk:P[id].src==='osm'&&pr.value==='',typ:tr.dataset.src==='typical'&&a.o===undefined}});save();saveCI();
 const kos=Math.min(v('#c_kos'),ppl),
 /* each night: that base's hotel price, else the chosen Stay level */
 nights=nightHotels(nts).map(id=>{const pr=id&&priceOf(id,prow);if(!pr||pr.lo==null||pr.note)return{x:v('#c_rms')*v('#c_room')/ppl};
  return{own:1,x:toUSD(pr.unit==='room'?mid(pr)*v('#c_rms')/ppl:perHead(pr,ppr,ppl),pr.cur),typ:pr.src==='typical'?1:0}}),food=(kos*v('#c_kfd')+(ppl-kos)*v('#c_ofd'))/ppl;let trk=0;
 document.querySelectorAll('.hnote').forEach(e=>e.hidden=!nights.some(n=>n.own));
 // per person: together stops, a night's share of the room (the last day has no night) and food; split tracks are priced apart
 dcs=p.days.map((d,i)=>{const o={a:0,x:0,s:i<Math.min(nts,D-1)?nights[i].x:0,f:food,unk:false,typ:i<Math.min(nts,D-1)&&nights[i].typ?nights[i].x:0};d.items.forEach(it=>{const r=rows[it.id];if(!r||!r.on)return;if(it.tr){o.x+=r.pr;trk+=r.pr*r.n/ppl}else o.a+=r.pr*r.n/ppl;if(r.typ)o.typ+=r.pr*r.n/ppl;if(r.unk)o.unk=true});return o});
  const rd=localRides(D),vdE=$('#c_vd'),vd=vdE.value===vdE.defaultValue?Math.min(v('#c_vd'),D-rd.n):v('#c_vd');
 const legs=fareLegs(),typSum=(dcs.reduce((a,o)=>a+o.typ,0)+nights.slice(Math.max(0,D-1)).reduce((a,o)=>a+(o.typ?o.x:0),0))*(1+v('#c_buf')/100),approx=typSum>0||legs.length?'≈ ':'';
 const sd=dcs.reduce((a,o)=>a+o.a+o.s+o.f,0),pp=x=>x*ppl,
  parts=[['Stay',pp(dcs.reduce((a,o)=>a+o.s,0))+pp(nights.slice(Math.max(0,D-1)).reduce((a,o)=>a+o.x,0))],
  ['Food',pp(food)*D+kos*v('#c_sh')],
  ['Activities',pp(dcs.reduce((a,o)=>a+o.a,0)+trk)],
  ['Vans & transfers',vans*(v('#c_van')*vd+v('#c_xfer')*2)],...(rd.n?[['Local taxis',pp(rd.x)]]:[]),
  ...(legs.length?[...legs.map(l=>[`${ltr(esc(ZN[l.a]+' → '+ZN[l.b]))} <small>${en(l.f.mode)}</small>`,pp(toUSD(mid(l.f),PR.cur)),1]),['Park & marine fees',v('#c_park')*ppl]]:[['Boats & park fees',(v('#c_fer')+v('#c_park'))*ppl]]),
  ['Nights out',v('#c_pn')*Math.min(v('#c_pp'),ppl)*v('#c_pnp')],
  ['Insurance, SIM, tips',(v('#c_ins')+v('#c_sim')+(v('#c_tip')+v('#c_ldr'))*D)*ppl]];
 const sub=parts.reduce((a,x)=>a+x[1],0),buf=sub*v('#c_buf')/100;parts.push(['Buffer',buf]);
 const tot=sub+buf,max=Math.max(...parts.map(x=>x[1]),1),f=fmt;
 $('#t_pp').textContent=approx+f(tot/ppl);$('#hcost').textContent=T('{x} pp',{x:approx+f(tot/ppl)});$('#s_pp').textContent=approx+f(tot/ppl);if(document.activeElement!==$('#s_ppl'))$('#s_ppl').value=ppl;$('#t_grp').textContent=T('per person · {t} for {n} people',{t:f(tot),n:ppl});$('#hpp').textContent=Math.round(tot/ppl).toLocaleString();
 $('#t_bk').innerHTML=parts.map(([k,x,html])=>`<div${html?' class="fare"':''}><span>${html?k:T(k)}</span><i style="--w:${x/max*100}%"></i><span>${f(x/ppl)}</span></div>`).join('')+`<p class="note">${T(vans>1?'Per person. {v} vans for {n} people.':'Per person. {v} van for {n} people.',{v:vans,n:ppl})}</p>`+(typSum>0?`<p class="note est">${T('Estimate: {x} of this comes from typical prices, not these places’ own.',{x:fmt(typSum)})}</p>`:'')+(rd.n?`<p class="note">${T('Local taxis: two shared pickup rides a day on Phangan and Tao, at typical fares.')}</p>`:'')+(legs.length?`<p class="note">${T('Island moves use the middle of each fare range.')}</p>`:'');
 waysSave();
 const rt=route();
 $('#t_days').innerHTML=`<h4>${T('Per day')}</h4>`+dcs.map((o,i)=>`<div><span>${esc(rt.days[i].t)}</span><span>${f(o.a+o.s+o.f)}</span></div>`).join('')+`<div class="rest"><span>${T('Everything else')}</span><span>${f(tot/ppl-sd)}</span></div><div class="sumrow"><span>${T('Week total')}</span><span>${f(tot/ppl)}</span></div><p class="note">${T('Week total = the days above plus split-track extras, vans, boats, nights out, insurance and the buffer.')}</p>`;
 $('#cur').innerHTML=['USD','ILS','THB'].map(c=>`<button type="button" data-c="${c}" aria-pressed="${c===st.cur}">${c}</button>`).join('');
 paintDays();
}
function paintDays(){document.querySelectorAll('#days .day').forEach((li,i)=>{const o=dcs[i],el=li.querySelector('.dcost'),bk=li.querySelector('.dbk');if(!el)return;if(!o||dcs.length!==document.querySelectorAll('#days .day').length){el.textContent=bk.textContent='';return}
 const t=[`${T('Activities')} ${fmt(o.a)}`,`${T('Stay')} ${fmt(o.s)}`,`${T('Food')} ${fmt(o.f)}`];if(o.x)t.push(T('+ {x} if you join the extras',{x:fmt(o.x)}));if(o.typ)t.push(T('Includes typical prices'));if(o.unk)t.push(T('Some prices unknown'));
 el.textContent=T('≈ {x} pp',{x:fmt(o.a+o.s+o.f)});el.title=bk.textContent=t.join(' · ')})}
$('#toways').onclick=()=>{const d=$('#ways2 details');d.open=true;d.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})};
$('#c_tier').onchange=e=>{if(e.target.value)$('#c_room').value=e.target.value;sum()};
document.querySelector('#costs').addEventListener('input',e=>{const id=e.target.id;if(id==='c_room')$('#c_tier').value='';if(id==='c_ppl'||id==='c_ppr'){$('#c_rms').value=Math.ceil((v('#c_ppl')||1)/(v('#c_ppr')||2));calcRows()}sum();if(id==='c_start')panel()});
const setPpl=(n,typed)=>{n=Math.max(1,Math.min(40,Math.round(n)||1));$('#c_ppl').value=n;$('#c_ppl').dispatchEvent(new Event('input',{bubbles:true}));if(!typed)$('#s_ppl').value=n};
$('#strip').addEventListener('click',e=>{const b=e.target.closest('[data-pp]');if(b)setPpl(v('#c_ppl')+ +b.dataset.pp)});
$('#s_ppl').addEventListener('input',e=>{if(+e.target.value>=1)setPpl(+e.target.value,true)});
$('#s_ppl').addEventListener('blur',e=>{e.target.value=v('#c_ppl')});
$('#cur').addEventListener('click',e=>{const b=e.target.closest('button');if(b){st.cur=b.dataset.c;calcRows();sum();if(st.tab==='explore')explore();renderFull()}});

/* ---------- theme: the new colour spills out from the button ---------- */
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
function themeLabel(){$('#theme').setAttribute('aria-label',isDark()?T('Switch to light mode'):T('Switch to dark mode'));$('#theme .tl').textContent=isDark()?T('Light mode'):T('Dark mode')}
$('#theme').addEventListener('click',e=>{const next=isDark()?'light':'dark',apply=()=>{document.documentElement.dataset.theme=next;try{localStorage.setItem('wc-theme',next)}catch(_){}themeLabel()};
 if(!document.startViewTransition||calm){apply();return}
 const r=e.currentTarget.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 document.startViewTransition(apply).ready.then(()=>document.documentElement.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:650,easing:'cubic-bezier(.22,1,.36,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})/* a second tap skips the first */});

/* ---------- OpenStreetMap places: "Find places here" asks Overpass about the map view and keeps the answer on this device ---------- */
let OS={areas:[],places:{}};try{const o=JSON.parse(localStorage.getItem(K+'osm')||'null');if(o&&Array.isArray(o.areas)&&o.places)OS=o}catch(e){}
const saveOS=()=>put(K+'osm',OS);
function regOsm(id,p){osmG++;P[id]=p;EN0.P[id]={n:p.n,d:p.d};if(p.w)W[id]=p.w}
const dropOsm=id=>{osmG++;delete OS.places[id];delete P[id];delete EN0.P[id];delete W[id]};
Object.entries(OS.places).forEach(([id,p])=>OSMID.test(id)&&regOsm(id,p));
const OVP=['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://overpass.private.coffee/api/interpreter'];
const OQ=['["tourism"~"^(attraction|museum|viewpoint|gallery|zoo|aquarium|theme_park)$"]','["historic"]','["natural"~"^(beach|waterfall|peak|cave_entrance)$"]','["leisure"~"^(nature_reserve|water_park|spa)$"]',
 '["leisure"="park"]["wikipedia"]','["leisure"="park"]["wikidata"]','["boundary"="national_park"]','["leisure"="sports_centre"]["sport"]','["sport"~"^(scuba_diving|climbing|surfing)$"]','["shop"~"^(scuba_diving|massage)$"]',
 '["aerialway"="zip_line"]','["attraction"~"zip|rope"]','["amenity"="spa"]','["healthcare"~"massage"]','["diet:kosher"~"^(yes|only)$"]','["cuisine"~"jewish|kosher|vegan|vegetarian"]','["amenity"="place_of_worship"]["religion"="jewish"]',
 '["diet:vegan"~"^(yes|only)$"]','["diet:vegetarian"="only"]','["tourism"~"^(hotel|resort|guest_house|hostel)$"]','["amenity"="nightclub"]','["amenity"="bar"]["website"]','["amenity"="bar"]["opening_hours"]'];
const oQuery=b=>{const bb=b.map(x=>x.toFixed(5)).join(','),set=qs=>`(${qs.map(q=>`nwr${q}["name"](${bb});`).join('')});`,isH=q=>q.includes('hotel|resort');
 /* hotels get their own cap so they can't crowd out sights, food and activities */
 return `[out:json][timeout:60];${set(OQ.filter(q=>!isH(q)))}out center 340;${set(OQ.filter(isH))}out center 60;`};
async function overpass(b){
 /* main server first, retried when it says it's busy; mirrors only count if they return real JSON (some return an HTML error page with status 200) */
 let busy=false,err;const wait=ms=>new Promise(r=>setTimeout(r,ms));
 for(const[u,tries]of[[OVP[0],3],[OVP[1],1],[OVP[2],1]])for(let i=0;i<tries;i++){
  try{const r=await fetch(u,{method:'POST',body:new URLSearchParams({data:oQuery(b)}),signal:AbortSignal.timeout(70000)});
   if([429,502,503,504].includes(r.status)){busy=true;throw new Error('busy '+r.status)}
   if(!r.ok)throw new Error('HTTP '+r.status);
   let o;try{o=JSON.parse(await r.text())}catch(_){throw new Error('not JSON')}
   if(o.remark&&/runtime error|timed out|out of memory/i.test(o.remark)&&!(o.elements||[]).length)throw new Error(o.remark);
   return o.elements||[]}
  catch(e){err=e;const b=e.name==='TimeoutError'||/^busy/.test(e.message);if(b)busy=true;if(!b)break;if(i<tries-1)await wait(i?9000:3000)}}
 const x=new Error(String(err?.message||err));x.busy=busy;throw x}
function osmCat(t){const cu=(t.cuisine||'').toLowerCase(),nm=(t.name||'').toLowerCase(),has=(k,re)=>re.test(t[k]||'');
 if(has('diet:kosher',/^(yes|only)$/)||/jewish|kosher/.test(cu)||t.amenity==='place_of_worship'&&t.religion==='jewish')return'kosher';
 if(has('diet:vegan',/^(yes|only)$/)||t['diet:vegetarian']==='only'||/vegan|vegetarian/.test(cu))return'veg';
 if(has('tourism',/^(hotel|resort|guest_house|hostel)$/))return'hotel';
 if(t.leisure==='spa'||t.amenity==='spa'||t.shop==='massage'||/massage/.test(t.healthcare||''))return'spa';
 if(t.amenity==='nightclub'||t.amenity==='bar'&&(t.website||t.opening_hours))return'party';
 if(has('sport',/^(scuba_diving|snorkeling|free_diving|surfing|kitesurfing|windsurfing|canoe|kayak)$/)||t.shop==='scuba_diving'||t.natural==='reef'||t.tourism==='attraction'&&/snorkel|dive|diving|reef|kayak|island hopping|boat tour/.test(nm))return'sea';
 if(has('sport',/^(climbing)$/)||t.leisure==='water_park'||t.aerialway==='zip_line'||/zip|rope/.test(t.attraction||'')||t.tourism==='attraction'&&/zip/.test(nm)||t.leisure==='sports_centre'&&t.sport)return'adv';
 if(has('natural',/^(beach|waterfall|peak|cave_entrance)$/)||t.leisure==='nature_reserve'||t.boundary==='national_park'||t.leisure==='park'&&(t.wikipedia||t.wikidata))return'nature';
 if(has('tourism',/^(attraction|museum|viewpoint|gallery|zoo|aquarium|theme_park)$/)||t.historic)return'sight'}
const nrm=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim(),toks=s=>nrm(s).split(' ').filter(w=>w.length>2);
// same name nearby, or a similar name within 80 m
const sameAs=(x,a,t,ll)=>{const d=hav(x.ll,ll);return d<1&&x.a===a||d<.08&&(x.a.includes(a)||a.includes(x.a)||t.some(w=>x.t.includes(w)))};
let CURL;const curated=()=>CURL??=Object.values(P).filter(p=>p.src!=='osm');
function nearZone(ll){let best=1e9,z='';for(const p of curated()){if(!p.z||Math.abs(p.ll[0]-ll[0])>.6)continue;const d=hav(ll,p.ll);if(d<best){best=d;z=p.z}}return best<60?z:''}
function osmDesc(t){const dom=(t.website||t['contact:website']||'').replace(/^https?:\/\/(www\.)?/i,'').split('/')[0],kind=[t.tourism,t.historic,t.natural,t.leisure,t.amenity,t.shop].find(x=>x&&x!=='yes')||'';
 const d=[(t.cuisine||'').replace(/[;_]/g,', ').replace(/_/g,' '),(t.opening_hours||'').slice(0,40),dom,t.stars?t.stars+'★':''].filter(Boolean).join(' · ');return d||kind.replace(/_/g,' ').replace(/^./,c=>c.toUpperCase())}
const knownList=()=>Object.keys(P).filter(id=>P[id].src!=='osm').map(id=>({id,a:nrm(EN0.P[id].n),t:toks(EN0.P[id].n),ll:P[id].ll}));
function osmParse(els){const known=knownList(),out={};
 for(const e of els){const t=e.tags||{},ll=e.center?[e.center.lat,e.center.lon]:[e.lat,e.lon],n=String(t['name:en']||t.name||'').trim(),cat=n&&osmCat(t);
  if(!cat||!ll.every(Number.isFinite)||!/^(node|way|relation)$/.test(e.type))continue;
  const a=nrm(n),tk=toks(n);if(known.some(x=>sameAs(x,a,tk,ll)))continue;
  const id='osm_'+e.type[0]+e.id,p={n,cat,z:nearZone(ll),ll,d:osmDesc(t),src:'osm',url:`https://www.openstreetmap.org/${e.type}/${e.id}`},wp=/^en:(.+)/.exec(t.wikipedia||'');
  p.x=xTags({h:t.opening_hours,fee:t.fee,charge:t.charge,ph:t.phone||t['contact:phone']});if(t.website||t['contact:website'])p.web=t.website||t['contact:website'];if(wp)p.w=wp[1].replace(/ /g,'_');
  out[id]=p;known.push({a,t:tk,ll})}
 return out}
/* places.json: everything OpenStreetMap knows, rebuilt weekly by a GitHub Action and shipped next to this page. Rows are registered in
   chunks so the page never freezes; a missing or broken file is simply ignored. Row: [id, name, name he|null, cat, lat, lon, desc, wikipedia|null, site|null, wikidata|null, photo|null] (last two optional) */
let PF=null;
const idle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:250}):setTimeout(f,0);
/* files made before "Sea & diving" existed filed dive shops under Adventure */
/* one place can carry several tags, e.g. a tower that is a hotel and a sight */
const catsOf=p=>p.also?[p.cat,...p.also]:[p.cat];
const SEA_RE=/div(e|ing)|scuba|snorkel|reef|surf|kayak|canoe|freediv/i;
/* [x,y,dx,dy,...] in 1/10000 degree -> [[lat,lon],...]; roads.json and inland.json */
const unpack=a=>{let x=0,y=0;const l=[];for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];l.push([y/1e4,x/1e4])}return l};
const osmShown=()=>{osmBase=true;$('#osmattr').hidden=false};
async function getJSON(f){try{const r=await fetch(f);return r.ok?await r.json():null}catch(e){return null}}
/* small islands from OpenStreetMap; the coarse Natural Earth copy of an island they cover is then dropped. inland.json: darker interiors (decoration) */
async function loadIslands(){const g=await getJSON('islands.json');if(!g)return;
 try{const isl=landLayer(g,true),boxes=[];isl.eachLayer(l=>l.getLatLngs().forEach(p=>boxes.push(L.latLngBounds(p[0]||p))));
  const covered=ring=>{const b=L.latLngBounds(ring.map(([x,y])=>[y,x])),A=b=>(b.getNorth()-b.getSouth())*(b.getEast()-b.getWest());return boxes.some(o=>b.contains(o.getCenter())&&A(o)>A(b)/2&&A(o)<A(b)*2)};
  thLand.remove();thLand=landLayer(GEO.features.filter(isTH).map(f=>({...f,geometry:{type:'MultiPolygon',coordinates:(f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates).filter(p=>!covered(p[0]))}})),true);
  osmShown()}catch(e){return}
 const d=await getJSON('inland.json');
 try{for(const[k,c]of[['a','in1'],['b','in2']])L.polygon(d[k].map(r=>[unpack(r)]),{renderer:landR,className:c,stroke:false,fillOpacity:1,interactive:false}).addTo(map)}catch(e){}}
/* main roads (tools/fetch_roads.py); a missing or broken file just means no roads */
async function loadRoads(){const o=await getJSON('roads.json');
 try{const cls=[...'utsp'].map(c=>[c,(o.r[c]||[]).map(unpack)]).filter(x=>x[1].length),ls=[];
  for(const k of['cas','fill'])for(const[c,l]of cls)ls.push(L.polyline(l,{renderer:roadR,className:`road ${k} r${c}`,interactive:false}));
  if(!ls.length)return;ls.forEach(l=>roads.addLayer(l));zoomTier();osmShown()}catch(e){}}
async function loadPlaces(){
 let o;try{const r=await fetch('places.json');if(!r.ok)return;o=await r.json()}catch(e){return}
 if(!o||o.v!==1||!Array.isArray(o.p))return;
 const rows=o.p,known=knownList(),dup={},byName={},KIND={n:'node',w:'way',r:'relation'};let i=0,n=0;
 const chunk=()=>{const end=Math.min(i+1500,rows.length);
  for(;i<end;i++){const r=rows[i];if(!Array.isArray(r)||!/^[nwr]\d+$/.test(r[0])||!C[r[3]]||!r[1])continue;
   const id='osm_'+r[0],lat=+r[4],lon=+r[5],ll=[lat,lon],d=String(r[6]||''),hn=r[2]?String(r[2]):'',wp=/^en:(.+)/.exec(r[7]||''),web=r[8]?'https://'+String(r[8]).replace(/^https?:\/\//,''):'',wd=/^Q\d+$/.test(r[9])?r[9]:'',ph=/^(File:|https:\/\/upload\.wikimedia\.org\/)/.test(r[10]||'')?r[10]:'';
   if(!isFinite(lat)||!isFinite(lon))continue;n++;
   const e=P[id],x=xTags(r[11]);if(e){if(x&&!e.x)e.x=x;/* already here from "Find places here" or a saved plan: just fill in what it lacks */
    if(e.src==='osm'){if(!e.d&&d)e.d=EN0.P[id].d=d;if(wd&&!e.wd)e.wd=wd;if(ph&&!e.ph)e.ph=ph;if(hn&&!e.hn){e.hn=hn;if(lang==='he')e.n=hn}if(web&&!e.web)e.web=web;if(wp&&!e.w)W[id]=e.w=wp[1].replace(/ /g,'_')}continue}
   const nm=String(r[1]),a=nrm(nm),tk=toks(nm),dk=a+'|'+r[3],dl=dup[dk]??=[];
   if(dl.some(q=>Math.abs(q[0]-lat)<.0027&&Math.abs(q[1]-lon)<.0027)){n--;continue}dl.push(ll);
   {const tw=(byName[a]??=[]).find(q=>Math.abs(q.ll[0]-lat)<.0027&&Math.abs(q.ll[1]-lon)<.0027);
    if(tw){const q=P[tw.id];if(q&&q.cat!==r[3]&&!(q.also||[]).includes(r[3]))(q.also??=[]).push(r[3]);n--;continue}}
   {const k=known.find(k=>Math.abs(k.ll[0]-lat)<.012&&Math.abs(k.ll[1]-lon)<.012&&sameAs(k,a,tk,ll));if(k){n--;if(x&&k.id&&P[k.id].cat===r[3])P[k.id].x??=x;continue}}
   const p={n:nm,cat:r[3]==='adv'&&SEA_RE.test(nm+' '+d)?'sea':r[3],z:nearZone(ll),ll,d,src:'osm',url:`https://www.openstreetmap.org/${KIND[r[0][0]]}/${r[0].slice(1)}`};
   if(hn)p.hn=hn;if(web)p.web=web;if(wd)p.wd=wd;if(ph)p.ph=ph;if(wp)p.w=wp[1].replace(/ /g,'_');
   p.x=x;regOsm(id,p);byName[a].push({id,ll});if(lang==='he'&&hn)p.n=hn}
  if(i<rows.length)idle(chunk);else{PF={n,at:o.at,attr:o.attr};osmChanged()}};
 idle(chunk)}
let osmBusy=false;
function findBtn(){const b=$('#findb'),z=map.getZoom()>=11;b.disabled=osmBusy||!z;b.classList.toggle('busy',osmBusy);b.querySelector('span').textContent=osmBusy?T('Searching…'):z?T('Find places here'):T('Zoom in to a city')}
const ago=t=>{const m=Math.max(0,Math.round((Date.now()-t)/6e4)),f=new Intl.RelativeTimeFormat(lang,{numeric:'auto'});return m<60?f.format(-m,'minute'):m<1440?f.format(-Math.round(m/60),'hour'):f.format(-Math.round(m/1440),'day')}
function osmBar(msg){const el=$('#osmbar'),k=OS.areas.length,n=PF?PF.n:Object.values(P).filter(p=>p.src==='osm').length;el.hidden=!n&&!k;if(el.hidden)return;
 $('#exsrc').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.src===st.src));
 const loc=lang==='he'?'he-IL':'en-GB',dt=PF&&new Date(PF.at);
 const pers=msg||(k?T('Updated {t}',{t:ago(Math.max(...OS.areas.map(a=>a.at)))})+' · '+T(k===1?'{n} area':'{n} areas',{n:k}):'');
 /* with the shared file: its status on top, your own searched areas below; without it: just your areas, as before */
 $('#osmstat').textContent=dt&&!isNaN(dt)?T('{n} places from OpenStreetMap · updated {d}',{n:PF.n.toLocaleString(loc),d:dt.toLocaleDateString(loc,{day:'numeric',month:'short',year:'numeric'})}):pers||T('{n} places',{n:n.toLocaleString(loc)});
 $('#osmrow').hidden=!k&&!msg;$('#osmpers').textContent=dt&&!isNaN(dt)?pers:'';
 requestAnimationFrame(pills);$('#osmref').hidden=$('#osmclr').hidden=!k;$('#osmref').disabled=$('#osmclr').disabled=osmBusy}
function osmChanged(){draw();osmBar();if(st.tab==='explore')explore();if(isOpen($('#sheet')))sheet();findBtn()}
const usedIds=()=>{const u=new Set(picks),add=p=>p?.days?.forEach(d=>d.items.forEach(it=>u.add(it.id)));Object.values(plans).forEach(add);if(G.live)G.rows.filter(r=>r.kind==='plan').forEach(r=>{try{add(JSON.parse(r.value))}catch(e){}});return u};
const bbKey=b=>b.map(x=>x.toFixed(2)).join();
async function osmFind(){if(osmBusy||map.getZoom()<11)return;osmBusy=true;findBtn();const g=map.getBounds(),bb=[g.getSouth(),g.getWest(),g.getNorth(),g.getEast()];
 try{const found=osmParse(await overpass(bb));Object.entries(found).forEach(([id,p])=>{OS.places[id]=p;regOsm(id,p)});
  OS.areas=OS.areas.filter(a=>bbKey(a.bbox)!==bbKey(bb));OS.areas.push({bbox:bb,at:Date.now()});saveOS();st.all=true;if(st.src==='cur')st.src='all';osmBusy=false;osmChanged();toast(T('Found {n} places around here',{n:Object.keys(found).length}))}
 catch(e){osmBusy=false;osmChanged();toast(T(e.busy?"OpenStreetMap's servers are busy right now. Try again in a few minutes.":"Couldn't reach OpenStreetMap. Try again."))}}
// refresh re-runs every saved area one after another; nothing is replaced unless all of them answered
async function osmRefresh(){if(osmBusy||!OS.areas.length)return;osmBusy=true;findBtn();const fresh={};
 try{for(const[i,a]of OS.areas.entries()){osmBar(T('Refreshing {i} of {n}…',{i:i+1,n:OS.areas.length}));Object.assign(fresh,osmParse(await overpass(a.bbox)))}}
 catch(e){osmBusy=false;osmChanged();toast(T(e.busy?"OpenStreetMap's servers are busy right now. Try again in a few minutes.":"Couldn't reach OpenStreetMap. Try again."));return}
 const keep=usedIds();Object.keys(OS.places).forEach(id=>{if(!fresh[id]&&!keep.has(id))dropOsm(id)});
 Object.entries(fresh).forEach(([id,p])=>{OS.places[id]=p;regOsm(id,p)});const now=Date.now();OS.areas.forEach(a=>a.at=now);saveOS();osmBusy=false;osmChanged();toast(T('Updated {n} places',{n:Object.keys(fresh).length}))}
function osmClear(){const keep=usedIds();let n=0;Object.keys(OS.places).forEach(id=>{if(!keep.has(id)){dropOsm(id);n++}});OS.areas=[];saveOS();if(st.src==='osm')st.src='all';osmChanged();toast(T('Cleared {n} places',{n}))}
$('#findb').onclick=osmFind;$('#osmref').onclick=osmRefresh;$('#osmclr').onclick=osmClear;
$('#exview').onchange=e=>{st.view=e.target.checked;explore()};
$('#exmore').addEventListener('click',e=>{if(e.target.closest('[data-exmore]')){exN+=60;explore()}});
let exT;map.on('moveend',()=>{if(st.tab==='explore'&&st.view&&PF&&!st.q){clearTimeout(exT);exT=setTimeout(()=>explore(false,true),250)}});
$('#exsrc').addEventListener('click',e=>{const b=e.target.closest('[data-src]');if(b){st.src=b.dataset.src;osmChanged()}});
map.on('zoomend',findBtn);

/* ---------- prices: group price > curated > OpenStreetMap charge/fee tag > typical range. Units are never mixed. ---------- */
let PR={at:'',cur:'THB',typical:[],fares:[],places:{},deals:[]},PV=0;
let gp={};try{gp=JSON.parse(localStorage.getItem(K+'gp')||'{}')||{}}catch(e){}
const saveGP=()=>put(K+'gp',gp);
const CURS=['USD','ILS','THB'],UNITS=['pp','room','group','entry','free'];
const amount=x=>typeof x==='number'&&x>=0&&x<=1e7;
const okPrice=e=>!!e&&UNITS.includes(e.unit)&&(e.unit==='free'||amount(e.lo)&&amount(e.hi)&&e.hi>=e.lo);
function parseGroup(value){try{const o=JSON.parse(value);if(amount(o.a)&&CURS.includes(o.c)&&['pp','room','group'].includes(o.u))return o}catch(e){}return null}
// the newest valid price anyone in the group set
function groupPrice(rows,id){let best=null;for(const r of rows){if(r.kind!=='price'||r.item!==id)continue;const o=parseGroup(r.value);if(!o)continue;const at=Date.parse(r.updated_at)||0;
 if(!best||at>best.at)best={lo:o.a,hi:o.a,unit:o.u,cur:o.c,src:'group',by:String(r.member),at}}return best}
function tagPrice(x,cat){if(!x)return null;const got={};
 for(const m of String(x.charge||'').matchAll(/(฿|thb|usd|\$)\s*(\d[\d,]*(?:\.\d+)?)|(\d[\d,]*(?:\.\d+)?)\s*(฿|thb|baht|usd)/gi)){const c=/usd|\$/i.test(m[1]||m[4])?'USD':'THB';(got[c]??=[]).push(+(m[2]||m[3]).replace(/,/g,''))}
 const cur=got.THB?'THB':got.USD?'USD':'';if(cur)return{lo:Math.min(...got[cur]),hi:Math.max(...got[cur]),unit:'entry',cur,src:'tag'};
 return !x.charge&&x.fee==='no'&&['sight','nature','adv','sea'].includes(cat)?{lo:0,hi:0,unit:'free',cur:'THB',src:'tag'}:null}
// most specific typical row: cat+kind+zone > cat+kind > cat+stars > cat+zone > cat
function typicalFor(list,cat,kind,zone,stars){let best=null,bs=-1;for(const t of list){if(t.cat!==cat||t.kind&&t.kind!==kind||t.zone&&t.zone!==zone||t.stars&&+t.stars!==stars)continue;
 const s=(t.kind?8:0)+(t.stars?4:0)+(t.zone?2:0);if(s>bs){best=t;bs=s}}return best}
function resolvePrice(id,p,{rows=[],data,kind='',stars=0}){
 const g=groupPrice(rows,id);if(g)return g;
 const c=data.places[id];if(okPrice(c))return{lo:c.lo||0,hi:c.hi||0,unit:c.unit,cur:data.cur,src:'curated',at:c.checked,conf:c.conf};
 if(p.src!=='osm'&&(p.pr||p.pt))return{lo:p.pr??null,hi:p.pr??null,unit:'pp',cur:'USD',src:'curated',note:p.pt};
 const tg=tagPrice(p.x,p.cat);if(tg)return tg;
 const t=typicalFor(data.typical,p.cat,kind,p.z,stars);return t?{lo:t.lo||0,hi:t.hi||0,unit:t.unit,cur:data.cur,src:'typical',conf:t.conf}:null}
const mid=pr=>pr.unit==='free'?0:(pr.lo+pr.hi)/2;
// per person, in the price's own currency: a room is split by people per room, a group price by the people going
const perHead=(pr,ppr,n)=>mid(pr)/(pr.unit==='room'?ppr:pr.unit==='group'?n:1);

const kindOf=id=>String(EN0.P[id].d||'').split(' · ')[0].toLowerCase(),starsOf=id=>P[id].st||+(/([1-5])★/.exec(EN0.P[id].d||'')||[0,0])[1];
const priceRows=()=>gRows().filter(r=>r.kind==='price');
const priceOf=(id,rows=priceRows())=>resolvePrice(id,P[id],{rows,data:PR,kind:kindOf(id),stars:starsOf(id)});
window.wcPrice={resolvePrice,groupPrice,tagPrice,typicalFor,perHead,priceOf:id=>priceOf(id),hoursText:h=>hoursText(h),set data(d){setPrices(d)}};
const info=id=>PR.places[id]||{},typ=id=>typicalFor(PR.typical,P[id].cat,kindOf(id),P[id].z,starsOf(id));
// hours spent there, when the price file knows better than the built-in guess
function stayH(id){if(!PR.at||!P[id])return;const s=info(id).stay??(HRS[id]?0:typ(id)?.stay);return s>0?Math.round(s/15)/4:undefined}

const rate=c=>c==='USD'?1:v(c==='THB'?'#r_thb':'#r_ils')||1,toUSD=(x,c)=>x/rate(c);
const ltr=s=>`<bdi dir="ltr">${s}</bdi>`,en=(s,tag='span')=>`<${tag} lang="en" dir="ltr" class="en">${esc(s)}</${tag}>`;
const money=(x,c)=>fmt(toUSD(x,c));
const rng=pr=>pr.unit==='free'||!pr.hi?T('Free'):ltr(pr.lo===pr.hi?money(pr.lo,pr.cur):`${money(pr.lo,pr.cur)}–${money(pr.hi,pr.cur)}`);
const unitTxt=pr=>pr.unit==='free'||!pr.hi?'':T(pr.unit==='room'?'per room, per night':pr.unit==='group'?'per group':'per person');
const monthTxt=s=>{const d=new Date(String(s).slice(0,7)+'-15');return isNaN(d)?'':d.toLocaleDateString(lang==='he'?'he-IL':'en-GB',{month:'short',year:'numeric'})};
const srcTxt=pr=>(pr.src==='group'?T('set by {m}',{m:esc(pr.by)}):pr.src==='tag'?T('from OpenStreetMap'):pr.src==='typical'?T('typical'):pr.conf==='low'?T('rough estimate'):pr.at&&monthTxt(pr.at)?T('checked {d}',{d:monthTxt(pr.at)}):T('our estimate'))+(pr.conf==='low'&&pr.src!=='curated'?' · '+T('rough estimate'):'');
const noteTxt=s=>esc(String(s).replace(/ \((est|הערכה)\.?\)/,''));
/* the amount as shown: the trip list's own price note keeps its range ("$65–90 pp") */
const amtTxt=pr=>pr.note?`<bdi>${noteTxt(pr.note)}</bdi>`:pr.lo==null?'':rng(pr);
// one short line for cards and the popup; a typical range always says so
function priceLine(pr){if(!pr||!amtTxt(pr))return'';const u=pr.note?'':pr.unit==='room'?' '+T('/ room'):pr.unit==='group'?' '+T('/ group'):'';
 const tail=pr.src==='group'?` <small>${srcTxt(pr)}</small>`:pr.conf==='low'?` <small>${T('rough estimate')}</small>`:'';
 return(pr.src==='typical'?`<small>${T('Typical')}</small> `:'')+`<b>${amtTxt(pr)}</b>${u}${tail}`}

/* ---------- opening hours: the simple OpenStreetMap forms become words, anything else is shown as written ---------- */
const OHD=['Mo','Tu','We','Th','Fr','Sa','Su'];
function hoursText(h){h=String(h).trim();if(h==='24/7')return[T('Open 24 hours')];
 const day=d=>d==='PH'?T('Holidays'):new Intl.DateTimeFormat(lang,{weekday:'short',timeZone:'UTC'}).format(new Date(Date.UTC(2027,1,1+OHD.indexOf(d)))),out=[];
 for(const r of h.split(';').map(s=>s.trim()).filter(Boolean)){
  const m=/^(?:((?:Mo|Tu|We|Th|Fr|Sa|Su|PH)(?:\s*[-,]\s*(?:Mo|Tu|We|Th|Fr|Sa|Su|PH))*)\s+)?(off|closed|24\/7|\d\d?:\d\d\s*-\s*\d\d?:\d\d(?:\s*,\s*\d\d?:\d\d\s*-\s*\d\d?:\d\d)*)$/.exec(r);if(!m)return null;
  const days=m[1]?m[1].replace(/\s/g,'').replace(/Mo|Tu|We|Th|Fr|Sa|Su|PH/g,day).replace(/-/g,'–').replace(/,/g,', '):m[2]==='off'||m[2]==='closed'?'':T('Every day');
  const time=/off|closed/.test(m[2])?T('Closed'):m[2]==='24/7'?T('Open 24 hours'):`\u2066${m[2].replace(/\s/g,'').replace(/-/g,'–').replace(/,/g,', ')}\u2069`;
  out.push((days+' '+time).trim())}
 return out.length?out:null}
const hoursHTML=(id,sep)=>{const h=P[id].x?.h;if(!h)return'';const l=hoursText(h);return l?l.map(esc).join(sep):`<bdi dir="ltr">${esc(h)}</bdi>`};
const xTags=o=>{if(!o||typeof o!=='object')return;const x={};for(const k of['h','fee','charge','ph'])if(typeof o[k]==='string'&&o[k])x[k]=o[k].slice(0,200);return Object.keys(x).length?x:undefined};

/* ---------- trip dates, nights and island legs ---------- */
const tripDate=i=>{const s=$('#c_start').value;if(!/^\d{4}-\d\d-\d\d$/.test(s))return null;const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+i);return d};
const dayDate=i=>{const d=tripDate(i);return d?d.toLocaleDateString(lang==='he'?'he-IL':'en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}):''};
// the hotel for each night: the one in that day's plan, else the previous night's
/* Phangan and Tao run on shared pickup taxis, not private vans: days based there get two rides per person instead of a van day */
const RIDE={phangan:'pgn-songthaew',tao:'tao-songthaew'};
function localRides(D){let n=0,x=0;nightHotels(D).forEach(h=>{const f=h&&PR.fares.find(q=>q.id===RIDE[P[h].z]);if(f){n++;x+=2*toUSD(mid(f),PR.cur)}});return{n,x}}
function nightHotels(nts){let cur=null;const days=plan().days;return Array.from({length:nts},(_,i)=>{const h=days[i]?.items.filter(x=>!x.tr&&P[x.id].cat==='hotel').pop();if(h)cur=h.id;return cur})}
const ZRE=[['phangan',/phangan|thong ?sala|haad rin/i],['tao',/\btao\b|mae haad/i],['samui',/samui|\bUSM\b|bangrak/i],['phiphi',/phi ?phi/i],['krabi',/krabi|ao nang|\bKBV\b/i],['phuket',/phuket|\bHKT\b/i],['cm',/chiang ?mai|\bCNX\b/i],['bkk',/bangkok|\bBKK\b|\bDMK\b|suvarnabhumi/i]];
const zoneOfName=s=>ZRE.find(x=>x[1].test(s))?.[0]||'';
// cheapest public fare per person between two areas, either direction
const fareFor=(a,b)=>PR.fares.filter(f=>f.unit==='pp'&&!/taxi|scooter|flight/i.test(f.mode)&&amount(f.lo)&&amount(f.hi)&&[zoneOfName(f.from),zoneOfName(f.to)].sort().join()===[a,b].sort().join()).sort((x,y)=>mid(x)-mid(y))[0];
/* the areas the plan moves through, in order. Hotels, piers and airports show a real move; a there-and-back with none of
   them is a day trip. Bangkok is left out: flights are not part of these totals. */
function zoneRuns(){const runs=[];for(const d of plan().days)for(const it of d.items){const p=P[it.id];if(it.tr||!p.z||p.z==='bkk')continue;const real=['hotel','pier','air'].includes(p.cat),last=runs[runs.length-1];
  if(last?.z===p.z)last.real||=real;else runs.push({z:p.z,real})}
 for(let i=1;i<runs.length-1;i++){const a=runs[i-1],b=runs[i],c=runs[i+1];if(!b.real&&a.z===c.z){a.real||=c.real;runs.splice(i,2);i--}}
 return runs.map(r=>r.z)}
/* fare lines replace the flat "Boats between bases" number only when every island move has a fare, so nothing is counted twice */
function fareLegs(){const z=zoneRuns(),legs=[];for(let i=1;i<z.length;i++){const a=z[i-1],b=z[i];if(a===b)continue;const f=fareFor(a,b);if(f)legs.push({a,b,f});else if(ISL.has(a)||ISL.has(b))return[]}return legs}
const ZN={phuket:'Phuket',krabi:'Krabi',phiphi:'Koh Phi Phi',samui:'Koh Samui',phangan:'Koh Phangan',tao:'Koh Tao',cm:'Chiang Mai',bkk:'Bangkok',khaosok:'Khao Sok',andaman:'Khao Lak'};

/* ---------- Spend less, same trip ---------- */
function planZones(){return new Set(plan().days.flatMap(d=>d.items.map(it=>P[it.id].z)).filter(Boolean))}
/* computed saving: three to a room, only when nightly room prices for the planned hotels say by how much */
function tripleDeal(){const ppl=v('#c_ppl')||1,rms=v('#c_rms'),few=Math.ceil(ppl/3);if((v('#c_ppr')||2)>=3||few>=rms)return null;
 let save=0,n=0,typical=false;const rows=priceRows();for(const id of nightHotels(Math.min(v('#c_nts'),plan().days.length-1))){const pr=id&&priceOf(id,rows);if(pr&&pr.unit==='room'&&pr.lo!=null){save+=toUSD(mid(pr),pr.cur)*(rms-few)/ppl;n++;typical||=pr.src==='typical'}}
 return save>0?{kind:'swap',title:T('Three to a room'),saves:T('about {x} per person over {n} nights',{x:fmt(save),n}),how:T('{a} rooms instead of {b}.',{a:few,b:rms}),tradeoff:T('Less space. Check that the room takes three and what an extra bed costs.'),conf:typical?'low':'med',own:1}:null}
function deals(){const z=planZones();if(!z.size)return[];const l=PR.deals.filter(d=>d&&d.title&&(!d.where?.length||d.where.some(w=>z.has(w)))),t=tripleDeal();return t?l.concat(t):l}
function waysSave(){const l=deals(),same=l.filter(d=>d.kind==='same'),swap=l.filter(d=>d.kind!=='same');
 const txt=(d,s,tag)=>d.own?`<${tag||'span'}>${esc(s)}</${tag||'span'}>`:en(s,tag);
 const item=d=>`<li>${txt(d,d.title,'b')}<p class="sv">${d.saves?`${T('Saves')} ${txt(d,d.saves)}`:''}${d.conf==='low'?` <small>${T('rough estimate')}</small>`:''}</p>${d.how?txt(d,d.how,'p'):''}<p class="wc"><span>${T('What changes:')}</span> ${d.tradeoff?txt(d,d.tradeoff):T('nothing')}</p></li>`;
 $('#toways').hidden=!l.length;
 for(const el of[$('#ways1'),$('#ways2')]){const was=[...el.querySelectorAll('details')].map(d=>d.open);el.hidden=!l.length;if(!l.length){el.innerHTML='';continue}
  el.innerHTML=`<details class="ways"${was[0]??el.id==='ways2'?' open':''}><summary><b>${T(el.id==='ways2'?'Spend less, same trip':'Ways to save')}</b><small>${same.length||''}</small></summary>${same.length?`<ul>${same.map(item).join('')}</ul>`:`<p class="note">${T('Nothing yet that costs less without changing the trip.')}</p>`}${swap.length?`<details class="swaps"${was[1]?' open':''}><summary>${T('Cheaper, but different')}<small>${swap.length}</small></summary><ul>${swap.map(item).join('')}</ul></details>`:''}</details>`}}

/* ---------- full info sheet ---------- */
let FS=null,fsBack=null,fsEdit=false;const fs=$('#full'),PHONE=matchMedia('(max-width:860px)');
function fromStop(id){const days=plan().days,sel=st.addDay??(st.d?st.d-1:days.findIndex(d=>d.items.some(i=>i.id===id&&!i.tr)));if(sel==null||sel<0||!days[sel])return null;
 const main=days[sel].items.filter(x=>!x.tr).map(x=>x.id),k=main.indexOf(id);if(k>0)return main[k-1];if(k<0&&main.length)return main[main.length-1];
 for(let j=sel-1;j>=0;j--){const h=days[j].items.filter(x=>!x.tr&&P[x.id].cat==='hotel').pop();if(h)return h.id===id?null:h.id}return null}
function nearby(id){const ll=P[id].ll,cur=[],osm=[];for(const k in P){if(k===id||P[k].cat==='air')continue;(P[k].src==='osm'?osm:cur).push([hav(ll,P[k].ll),k])}
 return[cur,osm].flatMap(a=>a.sort((x,y)=>x[0]-y[0]).slice(0,3))}
const kmTxt=km=>ltr(km<1?Math.round(km*1000)+' m':km<10?km.toFixed(1)+' km':Math.round(km)+' km');
const gsearch=p=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.n+' '+p.ll.join(','));
function bookingURL(id){const p=P[id],q=new URLSearchParams({ss:[EN0.P[id].n,ZN[p.z],'Thailand'].filter(Boolean).join(', '),group_adults:v('#c_ppl')||1,no_rooms:v('#c_rms')||1});
 const nights=nightHotels(Math.max(1,v('#c_nts'))),a=nights.indexOf(id);let from=Math.max(0,a),to=a<0?nights.length:a+1;while(a>=0&&nights[to]===id)to++;
 if(tripDate(0)){q.set('checkin',tripDate(from).toISOString().slice(0,10));q.set('checkout',tripDate(to).toISOString().slice(0,10))}
 return'https://www.booking.com/searchresults.html?'+q}
function editorHTML(id){const mine=parseGroup(gp[id]?.value),pr=priceOf(id),c=mine?.c||'THB',u=mine?.u||(pr&&['room','group'].includes(pr.unit)?pr.unit:P[id].cat==='hotel'?'room':'pp');
 const opt=(x,l,s)=>`<option value="${x}"${x===s?' selected':''}>${l}</option>`;
 return `<form class="pedit" novalidate><label>${T('Amount')}<input name="a" type="number" inputmode="decimal" min="0" step="any" value="${mine?mine.a:''}" required></label><label>${T('Currency')}<select name="c">${['THB','USD','ILS'].map(x=>opt(x,x,c)).join('')}</select></label><label>${T('For')}<select name="u">${opt('pp',T('per person'),u)}${opt('room',T('per room, per night'),u)}${opt('group',T('per group'),u)}</select></label>
 <p class="err" role="alert" hidden>${T('Enter a price between 0 and 10,000,000.')}</p><div class="btns"><button class="btn" type="submit">${T('Save price')}</button><button class="btn alt" type="button" data-fs="cancel">${T('Cancel')}</button>${gp[id]?`<button class="linkbtn" type="button" data-fs="clear">${T('Clear my price')}</button>`:''}</div><p class="note">${T('Everyone in the group sees it. The newest price wins.')}</p></form>`}
function fullHTML(id){const p=P[id],c=C[p.cat],i=info(id),t=typ(id),x=p.x||{},pr=priceOf(id),rl=roles()[id],lk=likers(id),ppl=v('#c_ppl')||1,hotel=p.cat==='hotel';
 const tagT=`<small class="src">${T('general tip')}</small>`,row=(k,val)=>val?`<div class="frow"><h4>${k}</h4><div>${val}</div></div>`:'';
 const own=(a,b)=>a?en(a):b?en(b)+' '+tagT:'';
 let price='';if(pr&&amtTxt(pr)){const split=!pr.note&&pr.lo!=null&&pr.hi>0&&pr.unit==='group'?T('about {x} per person for {n}',{x:money(mid(pr)/ppl,pr.cur),n:ppl}):!pr.note&&pr.lo!=null&&pr.hi>0&&pr.unit==='room'?T('about {x} per person at {n} to a room',{x:money(mid(pr)/(v('#c_ppr')||2),pr.cur),n:v('#c_ppr')||2}):'';
  price=`<div class="amt${pr.note&&pr.note.length>14?' long':''}">${amtTxt(pr)}</div><div class="sub">${[pr.note?'':unitTxt(pr),srcTxt(pr)].filter(Boolean).join(' · ')}${!pr.note&&pr.cur==='THB'&&st.cur!=='THB'&&pr.hi>0?' · '+ltr([...new Set([pr.lo,pr.hi])].map(x=>'฿'+x.toLocaleString()).join('–')):''}</div>${split?`<div class="sub">${split}</div>`:''}${pr.src==='typical'?`<div class="sub">${T('A usual range for this kind of place, not this place’s own price.')}</div>`:''}`}
 const mins=i.stay??(HRS[id]?HRS[id]*60:t?.stay),time=hotel?'':mins>0?ltr(fmtD(Math.round(mins)))+(i.stay==null&&!HRS[id]?' '+tagT:''):'';
 const size=[i.min&&i.max?T('{a}–{b} people',{a:+i.min,b:+i.max}):i.min?T('at least {a} people',{a:+i.min}):i.max?T('up to {b} people',{b:+i.max}):'',hotel?T('{r} rooms for {n} people',{r:v('#c_rms')||1,n:ppl}):'',t?.group&&!i.min&&!i.max&&!hotel?en(t.group)+' '+tagT:''].filter(Boolean).join('<br>');
 const o=fromStop(id);let way='';if(o&&P[o]){const l=leg(o,id);way=`<span aria-hidden="true">${LEGI[l.mode]}</span> ${T('about {t}',{t:fmtD(l.min)})} · ${kmTxt(l.km)} ${T('from {p}',{p:nmh(P[o].n)})}<div class="sub">${T('Estimate from straight-line distance.')}${l.mode==='car'||l.mode==='walk'?` <a href="${gmaps(o,id,l.mode)}" target="_blank" rel="noopener">${T('Directions')}</a>`:''}</div>`}
 const near=nearby(id).map(([km,k])=>`<li><button type="button" data-info="${k}" style="--c:${C[P[k].cat].c}"><i></i><span>${nmh(P[k].n)}</span><small>${kmTxt(km)}</small></button></li>`).join('');
 const a=(u,l)=>`<a class="flink" href="${u}" target="_blank" rel="noopener">${l}</a>`,tel=String(x.ph||'').split(';')[0].replace(/[^\d+]/g,'');
 const tip=own(i.save,t?.save),deal=(tip?`<div class="ftip"><h4>${T('How to pay less')}</h4>${tip}</div>`:'')+(hotel?a(esc(bookingURL(id)),T('Check live price on Booking.com')):'')+(safeUrl(i.book)?a(safeUrl(i.book),T('Official or booking page')):'');
 const links=[a(esc(gsearch(p)),T('Reviews on Google Maps')),safeUrl(p.web)?a(safeUrl(p.web),T('Website')):'',tel.length>5?`<a class="flink" href="tel:${tel}">${T('Call')} ${ltr(esc(x.ph.split(';')[0]))}</a>`:'',p.url&&safeUrl(p.url)?a(safeUrl(p.url),T('View on OpenStreetMap')):''].join('');
 const hrs=hoursHTML(id,'<br>');
 return `<div class="fbar"><span class="grab" aria-hidden="true"></span><button type="button" class="fx" data-fs="close" aria-label="${T('Close')}">✕</button></div><div class="fbody" style="--c:${c.c}">${ppHTML(id)}
 <h3 id="fname" tabindex="-1">${nmh(p.n)}</h3><p class="fcat">${catsOf(p).map(k=>esc(C[k].l)).join(', ')}${hotel&&starsOf(id)&&!/★/.test(p.d)?' · '+starsOf(id)+'★':''}${S[p.z]?` · <span class="l${S[p.z].lv}">${T('Area:')} ${lv(S[p.z].lv)}</span>`:''}${rl?` · ${rl.map(r=>T('Day {n}',{n:r.day})).join(', ')}`:''}</p>${p.d?`<p class="fdesc" dir="auto">${esc(p.d)}</p>`:''}
 <div class="fprice">${price}${deal}${fsEdit?editorHTML(id):`<button type="button" class="linkbtn" data-fs="edit">${pr?.src==='group'?T('Edit price'):T('Set the group’s price')}</button>`}</div>
 ${row(T('Time needed'),time)}${row(T('Group size'),size)}${row(T('Opening hours'),hrs)}${row(T('Best time'),own(i.best,t?.best))}${row(T('Good to know'),i.know?en(i.know):'')}${row(T('Getting there'),way)}${row(T('Nearby'),near?`<ul class="near">${near}</ul>`:'')}${row(T('Liked by'),lk.length?'★ '+esc(lk.join(', ')):'')}
 <div class="btns"><button class="btn alt" type="button" data-fs="map">${T('Show on map')}</button></div>
 <div class="flinks">${links}</div>${p.src==='osm'?`<p class="note">© OpenStreetMap contributors</p>`:''}</div><div class="ffoot ppadd"><div class="fhd"><b>${T('Add to day')}</b><button class="btn alt" type="button" data-fs="like" aria-pressed="${picks.has(id)}">${picks.has(id)?'★ '+T('Liked'):'☆ '+T('Like')}</button></div>${dayChips(id)}</div>`}
const focKey=e=>e&&fs.contains(e)?['data-fs','data-day','data-info','name','href'].filter(a=>e.hasAttribute(a)).map(a=>`[${a}="${CSS.escape(e.getAttribute(a))}"]`)[0]:'';
function renderFull(){if(!FS||!P[FS])return;if(fsEdit&&fs.querySelector('form')?.contains(document.activeElement))return;const k=focKey(document.activeElement),y=fs.querySelector('.fbody')?.scrollTop||0;
 fs.innerHTML=fullHTML(FS);fs.querySelector('.fbody').scrollTop=y;if(k)fs.querySelector(k)?.focus({preventScroll:true});popPhoto({getElement:()=>fs,update(){}})}
const sheetFrom=()=>PHONE.matches?'translateY(40px)':lang==='he'?'translateX(24px)':'translateX(-24px)';
function openFull(id,edit){if(!P[id])return;const was=!!FS;FS=id;fsEdit=!!edit;
 if(!was){fsBack=document.activeElement;history.pushState({wcFull:1},'')}
 if(!was&&PHONE.matches)$('#toast').hidden=true;/* an older message would sit on the sheet's scrim */
 fs.innerHTML='';renderFull();reveal(fs,true,sheetFrom());$('#fscrim').hidden=false;reveal($('#dayadd'),false);
 (edit?fs.querySelector('[name=a]'):fs.querySelector('#fname'))?.focus({preventScroll:true})}
function hideFull(){if(!FS)return;FS=null;fsEdit=false;reveal(fs,false,sheetFrom());$('#fscrim').hidden=true;if(fsBack?.isConnected)fsBack.focus({preventScroll:true})}
function closeFull(){hideFull();if(history.state?.wcFull)history.back()}
addEventListener('popstate',()=>{if(!history.state?.wcFull)hideFull()});
$('#fscrim').onclick=closeFull;
addEventListener('keydown',e=>{if(!FS)return;
 if(e.key==='Escape'){e.stopImmediatePropagation();if(fsEdit){fsEdit=false;renderFull();fs.querySelector('[data-fs=edit]')?.focus()}else closeFull()}
 if(e.key==='Tab'){const f=[...fs.querySelectorAll('a[href],button,input,select')].filter(x=>!x.disabled&&x.offsetParent),first=f[0],last=f[f.length-1],at=document.activeElement;
  if(e.shiftKey&&(at===first||!f.includes(at))){e.preventDefault();last?.focus()}else if(!e.shiftKey&&(at===last||!fs.contains(at))){e.preventDefault();first?.focus()}}},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-info]');if(!b)return;const id=b.dataset.info,edit='edit'in b.dataset;
 if(b.closest('.leaflet-popup'))map.closePopup();openFull(id,edit);
 // on a wide screen the map stays visible beside the sheet, so bring the stop into view
 if(!PHONE.matches&&b.closest('.stop')){st.focus=id;draw();calm?map.panTo(P[id].ll,{animate:false}):map.flyTo(P[id].ll,Math.max(map.getZoom(),11),{duration:.7})}});
function setPrice(id,o){if(o){const at=new Date().toISOString();gp[id]={value:JSON.stringify(o),at};gPut('price',id,gp[id].value,at)}else{delete gp[id];gPut('price',id,null)}saveGP();fsEdit=false;priceChanged();fs.querySelector('[data-fs=edit]')?.focus()}
fs.addEventListener('submit',e=>{e.preventDefault();const f=e.target,raw=f.elements.a.value.trim(),o={a:+raw,c:f.elements.c.value,u:f.elements.u.value};
 if(!raw||!parseGroup(JSON.stringify(o))){f.querySelector('.err').hidden=false;f.elements.a.focus();return}document.activeElement.blur();setPrice(FS,o)});
fs.addEventListener('click',e=>{if(!FS)return;/* still fading out */const add=e.target.closest('[data-addto]');if(add){addTo(add.dataset.addto,+add.dataset.day);return}
 const b=e.target.closest('[data-fs]');if(!b)return;const k=b.dataset.fs,id=FS;
 if(k==='close')closeFull();
 if(k==='edit'){fsEdit=true;renderFull();fs.querySelector('[name=a]').focus()}
 if(k==='cancel'){fsEdit=false;renderFull();fs.querySelector('[data-fs=edit]').focus()}
 if(k==='clear'){document.activeElement.blur();setPrice(id,null)}
 if(k==='like'){like(id);renderFull()}
 if(k==='map'){closeFull();goTo(id)}});

/* ---------- Explore sort and price filter ---------- */
let lvK='',LVL={};
// price level inside its own category: thirds of the different prices seen there
function priceLevels(rows){const k=[PV,osmG,v('#c_ppr'),v('#c_ppl'),JSON.stringify(rows)].join();if(k===lvK)return LVL;lvK=k;const by={},val={},ppr=v('#c_ppr')||2,ppl=v('#c_ppl')||1;LVL={val,lv:{}};
 for(const id in P){const pr=priceOf(id,rows);if(!pr||pr.lo==null)continue;const x=toUSD(perHead(pr,ppr,ppl),pr.cur);val[id]=x;if(x>0)(by[P[id].cat]??=new Set()).add(x)}
 const cut={};for(const c in by){const a=[...by[c]].sort((m,n)=>m-n);cut[c]=[a[Math.floor((a.length-1)/3)],a[Math.floor((a.length-1)*2/3)]]}
 for(const id in val){const x=val[id],c=cut[P[id].cat];LVL.lv[id]=x===0?'free':x<=c[0]?'1':x<=c[1]?'2':'3'}return LVL}
function nearFrom(){const d=st.addDay??(st.d?st.d-1:null),main=d!=null?plan().days[d]?.items.filter(x=>!x.tr):null,last=main?.[main.length-1];if(last)return P[last.id].ll;const c=map._loaded?map.getCenter():{lat:8,lng:99};return[c.lat,c.lng]}
function sortIds(ids,rows){if(st.sort==='price'){const{val}=priceLevels(rows);return[...ids].sort((a,b)=>(val[a]??Infinity)-(val[b]??Infinity))}
 if(st.sort==='near'){const o=nearFrom(),d={};for(const id of ids)d[id]=hav(o,P[id].ll);return[...ids].sort((a,b)=>d[a]-d[b])}return ids}
$('#exsortby').onchange=e=>{st.sort=e.target.value;explore()};
/* stars only mean something for hotels, so picking them narrows to Stay */
$('#exstars').onchange=e=>{st.stars=e.target.value;if(st.stars){st.all=true;st.cats=new Set(['hotel'])}draw();explore();if(isOpen($('#sheet')))sheet()};$('#exprice').onchange=e=>{st.price=e.target.value;if(st.price)st.all=true;draw();explore()};

/* ---------- price file: optional, and checked row by row ---------- */
function setPrices(o){if(!o||o.v!==1||!CURS.includes(o.cur||'THB'))return false;const arr=x=>Array.isArray(x)?x.filter(r=>r&&typeof r==='object'):[];
 PR={at:String(o.at||'1'),cur:o.cur||'THB',typical:arr(o.typical).filter(okPrice),fares:arr(o.fares),places:Object.fromEntries(Object.entries(o.places&&typeof o.places==='object'?o.places:{}).filter(([,r])=>r&&typeof r==='object')),deals:arr(o.deals)};
 PV++;priceChanged();return true}
async function loadPrices(){try{const r=await fetch('prices.json');if(r.ok)setPrices(await r.json())}catch(e){}}
/* prices and friends' changes arrive at any moment: never rebuild a box someone is typing in, redraw after they leave it
   (and after the pointer is up, so the tap that moved the focus still lands) */
let waiting=false,down=false;
addEventListener('pointerdown',()=>down=true,true);for(const t of['pointerup','pointercancel'])addEventListener(t,()=>setTimeout(()=>down=false),true);
function priceChanged(){const a=document.activeElement;if(!a?.matches('#gme,.dtin,#days input,.pedit input,.pedit select'))return redraw();
 if(waiting)return;waiting=true;const go=()=>down?setTimeout(go,50):(waiting=false,priceChanged());a.addEventListener('blur',()=>setTimeout(go),{once:true})}
function redraw(){friends();$('#c_acts').contains(document.activeElement)?sum():calc();panel();if(st.tab==='explore')explore();renderFull();if(map._popup?.isOpen())map._popup.update()}

/* ---------- another tab saved: read it in and redraw, writing nothing back ---------- */
addEventListener('storage',e=>{if(![K+'',K+'ci',K+'gp'].includes(e.key))return;loading=true;
 try{const s=JSON.parse(localStorage.getItem(K+'')||'{}');picks=new Set(s.picks||[]);if(document.activeElement!==$('#notes'))notes=s.notes||'';acts=s.acts||{};myRoute=s.vote||null;me=typeof s.me==='string'?s.me:'';plans=cleanPlans(s.plans);st.tpl=s.tpl||null;
  gp=JSON.parse(localStorage.getItem(K+'gp')||'{}')||{};PV++;loadCI();forget();if(st.d>plan().days.length)st.d=null;lastD=plan().days.length;priceChanged();draw();if(st.tab==='explore')explore();if(!$('#sheet').hidden)sheet()}
 finally{loading=false}});
/* ---------- boot ---------- */
function refreshAll(){panel();draw();calc();if(st.tab==='explore')explore();if(st.tab==='friends')friends();if(!$('#sheet').hidden)sheet();renderFull()}
function render(){requestAnimationFrame(pills);overlay();i18nStatic();$('#copy').textContent=copyLbl();themeLabel();findBtn();labels();safety();levels();map.closePopup();refreshAll()}
$('#lang').onclick=()=>{lang=lang==='he'?'en':'he';try{localStorage.setItem('wc-lang',lang)}catch(e){}render()};
render();if(firstVisit)$('#stylepick').open=true;fit(true);gInit();loadPlaces();loadIslands();loadRoads();loadPrices();requestAnimationFrame(pills);
window.addEventListener('resize',()=>map.invalidateSize());
/* redraw after a zoom (debounced) or when a pan leaves the area that was drawn (padded half a screen each side, so fast scrolling rarely outruns it) */
let drawT=0;map.on('move zoomend',()=>{if(drawn&&drawn.z===map.getZoom()&&drawn.b.contains(map.getBounds()))return;
 if(!drawn||drawn.z!==map.getZoom()){clearTimeout(drawT);drawT=0}if(!drawT)drawT=setTimeout(()=>{drawT=0;draw()},drawn&&drawn.z===map.getZoom()?40:90)});
}
