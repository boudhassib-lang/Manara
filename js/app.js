const $=id=>document.getElementById(id);
const PAL={
home:{n:["#0a0e1f","#1b2a5c","#c9893a","#3a1f5c","#0f5c6b"],d:["#fbf1de","#f6c58a","#e9a0a0","#a9c7e8","#f3de9a"],an:"#e8b45c",ad:"#9a5a14"},
sacred:{n:["#120c24","#3b2a7a","#d4a94f","#6a2c70","#1d2f6b"],d:["#f6edd9","#e5c98a","#c7b3e6","#f1d3a5","#b9c8ee"],an:"#e0b45c",ad:"#8a5a14"},
history:{n:["#1f1410","#7a2e22","#c98a4a","#4a3220","#2e3a52"],d:["#f2e6cf","#e3b48a","#d98f7a","#cdbb93","#b9c4d6"],an:"#e59a6a",ad:"#8a2b22"},
lit:{n:["#0c1622","#1f4a78","#6aa0d0","#35306b","#1c5a5a"],d:["#e9eff3","#a9cbe8","#c9bde8","#bfe0d8","#f2dcc0"],an:"#8fb8de",ad:"#2f5577"},
myth:{n:["#0b0d12","#7a2a10","#e0723a","#12493f","#2a2f5c"],d:["#f3e8da","#f0b08a","#9fd4c0","#c9a9d9","#f4d79b"],an:"#f08a4b",ad:"#b4481a"},
phil:{n:["#0f1610","#2f5a3a","#a8c08a","#3c4a5a","#6a5a2a"],d:["#eef0e4","#c3d9a8","#e6d8a8","#b6cfd0","#e0c0b0"],an:"#a8c08a",ad:"#4a5a3d"},
prov:{n:["#06282c","#0e6a68","#f5b942","#8a3a1c","#234a7a"],d:["#f7ecd0","#f7d27a","#8fd0c6","#f2a77a","#cfe3a8"],an:"#f5b942",ad:"#a8670b"}};
PAL.world=PAL.home;P.world="What does this line ask of you today?";DEF.world="star";
const THEMES=[["Light",/light|dark|dawn|candle|lamp|sun/i],["Hope",/hope|dream|dawn/i],["Courage",/courage|fear|surrender|fall|bold|liberty/i],["Wisdom",/wisdom|know|learn|question|examin|ask|think/i],["Love",/love|neighbo/i],["Time",/time|life|river|past|short|hurry/i],["Justice",/justice|right|free|equal/i],["Peace",/hatred|still|ease|peace/i],["Beauty",/beauty|stage|dream/i]];
const all=S.flatMap(s=>s.items.map(i=>({t:i[0],s:i[1],o:i[2],sec:s.id})));
const secOf=id=>id==="world"?"World library":S.find(s=>s.id===id).name;
const au=x=>AU.find(a=>x.s.includes(a.k))||null;
let pref=(()=>{try{return localStorage.getItem("manara.mode")||"auto"}catch(e){return"auto"}})();
const mq=matchMedia("(prefers-color-scheme: dark)");
const eff=()=>pref==="auto"?(mq.matches?"night":"day"):pref;
let saved=new Map();(()=>{try{JSON.parse(localStorage.getItem("manara.saved")||"[]").forEach(v=>{const x=typeof v==="string"?all.find(q=>q.t===v):v;if(x)saved.set(x.t,x)})}catch(e){}})();
const persist=()=>{try{localStorage.setItem("manara.saved",JSON.stringify([...saved.values()]))}catch(e){}};
const IDB=()=>new Promise((res,rej)=>{const r=indexedDB.open("manara",1);r.onupgradeneeded=()=>r.result.createObjectStore("p");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
async function pget(k){try{const d=await IDB();return await new Promise(r=>{const q=d.transaction("p").objectStore("p").get(k);q.onsuccess=()=>r(q.result||null);q.onerror=()=>r(null)})}catch(e){return null}}
async function pput(k,v){try{const d=await IDB();const t=d.transaction("p","readwrite");v?t.objectStore("p").put(v,k):t.objectStore("p").delete(k)}catch(e){}}
const probe=u=>new Promise(r=>{const m=new Image();m.onload=()=>r(u);m.onerror=()=>r(null);m.src=u});
async function shrink(file){const bm=await createImageBitmap(file);const s=Math.min(1,1600/Math.max(bm.width,bm.height));const c=document.createElement("canvas");c.width=Math.round(bm.width*s);c.height=Math.round(bm.height*s);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,"image/jpeg",.82))}
let view="home",list=[],idx=0,ctx="",origin="today",lastKey="",ptk=0,pu="";const miss=new Set();
const d0=new Date(),dayN=Math.floor(Date.UTC(d0.getFullYear(),d0.getMonth(),d0.getDate())/864e5);
const daily=all[dayN%all.length];
const dateStr=d0.toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long"});
function theme(id){
  const m=eff(),n=m==="night",p=PAL[id]||PAL.home,r=document.documentElement.style,cols=p[n?"n":"d"];
  r.setProperty("--ac",n?p.an:p.ad);r.setProperty("--fg",n?"#f6efe0":"#2a2118");r.setProperty("--mu",n?"rgba(246,239,224,.68)":"rgba(42,33,24,.7)");
  r.setProperty("--glass",n?"rgba(16,14,30,.42)":"rgba(255,250,240,.6)");r.setProperty("--ln",n?"rgba(255,255,255,.16)":"rgba(42,33,24,.18)");
  r.setProperty("--sil",n?"#04060d":"#4a3524");r.setProperty("--bg",cols[0]);
  document.body.dataset.t=id;document.body.dataset.m=m;BG.set(cols);
  const key=id+m;if(key!==lastKey){lastKey=key;FX.set(id)}
  const tc=document.querySelector("meta[name=theme-color]");if(tc)tc.content=cols[0];
  $("mode").textContent=pref[0].toUpperCase()+pref.slice(1);
}
function show(v){
  view=v;document.querySelectorAll(".view").forEach(e=>e.hidden=e.id!=="v-"+v);
  const nv=v==="stage"?origin:v;document.querySelectorAll(".nav button").forEach(b=>b.setAttribute("aria-current",b.dataset.v===nv));
  $("brand").style.visibility=v==="home"?"hidden":"visible";
  if(v!=="stage"){$("portrait").classList.remove("on")}
  scrollTo(0,0);theme(v==="stage"&&list[idx]?list[idx].sec:"home");
}
async function loadPortrait(x){
  const a=au(x),tk=++ptk,p=$("portrait");let u=null,mine=false;
  if(a){const b=await pget("p:"+a.slug);if(b){if(pu)URL.revokeObjectURL(pu);pu=URL.createObjectURL(b);u=pu;mine=true}
    else if(!miss.has(a.slug)){u=await probe("images/portraits/"+a.slug+".jpg");if(!u)miss.add(a.slug)}}
  if(tk!==ptk||view!=="stage")return;
  if(u){p.style.backgroundImage='url("'+u+'")';p.classList.add("on")}else p.classList.remove("on");
  $("pt").hidden=!a;$("pt").textContent=mine?"Change portrait":"Add portrait";$("ptx").hidden=!mine;
}
let notes={};try{notes=JSON.parse(localStorage.getItem("manara.notes")||"{}")}catch(e){}
function converse(x){const box=$("conv");box.innerHTML="";const k=THEMES.findIndex(t=>t[1].test(x.t));if(k<0)return;
  const c=all.filter(y=>y.t!==x.t&&y.o!==x.o&&THEMES[k][1].test(y.t));if(!c.length)return;const y=c[(x.t.length*7)%c.length];
  const h=document.createElement("div");h.className="rc";h.textContent="In conversation \u00B7 a different voice on the theme of "+THEMES[k][0].toLowerCase();
  box.append(h,qcard(y,()=>openStage([y],0,origin,"In conversation")))}
function fill(x){
  const hq=$("hq");hq.textContent="";("\u201C"+x.t+"\u201D").split(" ").forEach((w,k)=>{const s=document.createElement("span");s.className="w";s.style.animationDelay=Math.min(k*45,1800)+"ms";s.textContent=w+" ";hq.appendChild(s)});
  const a=au(x),w=$("who");w.innerHTML=medal(a?a.emb:DEF[x.sec]);
  const t=document.createElement("div"),n=document.createElement("b"),y=document.createElement("span");
  n.textContent=a?a.name:x.o;y.textContent=a?a.yrs:secOf(x.sec);t.append(n,y);w.appendChild(t);
  const sr=$("hsrc");sr.textContent="";const b=document.createElement("b");b.textContent=x.s;sr.append(b," \u2014 "+x.o);
  $("hrf").textContent="Reflect: "+P[x.sec];
  $("fnd").href=x.u||"https://en.wikiquote.org/w/index.php?search="+encodeURIComponent(x.t.slice(0,80));
  const nm=a?a.name:x.s.split(",")[0];$("rd").href="https://www.gutenberg.org/ebooks/search/?query="+encodeURIComponent(nm);
  $("note").value=notes[x.t]||"";converse(x);loadPortrait(x);
}
function stage(replay){
  const x=list[idx];if(!x)return;if(replay)fill(x);
  const many=list.length>1;$("ctx").textContent=ctx;
  $("prev").hidden=!many;$("next").hidden=!many;$("another").hidden=origin!=="today";
  $("cnt").textContent=many?(idx+1)+" of "+list.length:"";
  $("sv").textContent=saved.has(x.t)?"Saved":"Save";$("sv").classList.toggle("on",saved.has(x.t));
  theme(x.sec);
}
function openStage(l,i,o,c){list=l;idx=i;origin=o;ctx=c;show("stage");stage(true)}
function qcard(x,fn){
  const d=document.createElement("div");d.className="qc";d.tabIndex=0;d.setAttribute("role","button");d.onclick=fn;d.onkeydown=e=>{if(e.key==="Enter")fn()};
  const b=document.createElement("blockquote");b.textContent="\u201C"+x.t+"\u201D";const s=document.createElement("div");s.className="src";const bb=document.createElement("b");bb.textContent=x.s;s.append(bb," \u2014 "+x.o);d.append(b,s);return d;
}
function renderExplore(){
  const n=eff()==="night",c=$("cards");c.innerHTML="";
  S.forEach(s=>{const p=PAL[s.id],k=p[n?"n":"d"],b=document.createElement("button");b.className="card";
    b.style.cssText="--c0:"+k[0]+";--c1:"+k[1]+";--c2:"+k[2]+";--c3:"+k[3];
    b.innerHTML=medal(DEF[s.id]);const h=document.createElement("h4"),pp=document.createElement("p"),sm=document.createElement("small");
    h.textContent=s.name;pp.textContent=s.intro;sm.textContent=s.items.length+" quotations";b.append(h,pp,sm);
    b.onclick=()=>openStage(s.items.map(i=>({t:i[0],s:i[1],o:i[2],sec:s.id})),0,"explore",s.name);c.appendChild(b)});
  const lb=$("lib");lb.innerHTML="";lb.className="lib";
  S.forEach(s=>{const h=document.createElement("h4");h.textContent=s.name;const u=document.createElement("ul");u.className="res";
    R[s.id].forEach(r=>{const li=document.createElement("li"),a=document.createElement("a"),sp=document.createElement("span");a.href=r.b;a.target="_blank";a.rel="noopener noreferrer";a.textContent=r.a;sp.textContent=r.c;li.append(a,sp);u.appendChild(li)});lb.append(h,u)});
}
let q="",chip=-1;
function runSearch(){
  const t=q.trim().toLowerCase();$("chips").hidden=src!=="quotes";if(src!=="quotes"){$("rl").innerHTML="";$("rc").textContent=t?"":"Type to search "+SRCL[src]+".";schedOnline(t);return}let r=all;
  if(t)r=r.filter(x=>(x.t+" "+x.s+" "+x.o+" "+secOf(x.sec)).toLowerCase().includes(t));
  if(chip>=0)r=r.filter(x=>THEMES[chip][1].test(x.t));
  const box=$("rl");box.innerHTML="";const on=t||chip>=0;
  $("rc").textContent=on?r.length+" quotation"+(r.length===1?"":"s"):"Try a word, a name or a feeling.";
  if(on&&!r.length){const e=document.createElement("div");e.className="empty";e.textContent="Nothing found yet. Try another word.";box.appendChild(e)}
  if(on)r.forEach((x,k)=>box.appendChild(qcard(x,()=>openStage(r,k,"search","Search result"))));
  schedOnline(t||(chip>=0?THEMES[chip][0]:""));
}
const clean=s=>s.replace(/<ref[^>]*>[\s\S]*?<\/ref>/g,"").replace(/<[^>]+>/g,"").replace(/\{\{[^{}]*\}\}/g,"").replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g,"$1").replace(/\[https?:\/\/\S+\s?([^\]]*)\]/g,"$1").replace(/'{2,}/g,"").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim();
function parseQuotes(wt,title){
  const L=wt.split("\n"),out=[],url="https://en.wikiquote.org/wiki/"+encodeURIComponent(title.replace(/ /g,"_"));let skip=false;
  for(let i=0;i<L.length;i++){const l=L[i];
    const h=/^==+\s*([^=]+?)\s*==+\s*$/.exec(l);if(h){skip=/misattrib|disputed|about|attributed|external|see also|reference|sources|further|notes/i.test(h[1]);continue}
    if(skip||!/^\*[^*]/.test(l))continue;
    const t=clean(l.slice(1));if(t.length<25||t.length>260)continue;
    let src=title;const n=L[i+1]||"";
    if(/^\*\*[^*]/.test(n)){const sub=clean(n.slice(2)).replace(/^[~\u2014\u2013-]\s*/,"");if(sub&&sub.length<140)src=/^\*\*\s*[~\u2014\u2013-]/.test(n)?sub:title+", "+sub}
    out.push({t,s:src,o:"Wikiquote",sec:"world",u:url});
  }
  return out;
}
async function wq(p){const r=await fetch("https://en.wikiquote.org/w/api.php?"+new URLSearchParams({format:"json",origin:"*",...p}));if(!r.ok)throw new Error("http");return r.json()}
let otk=0,odt=0;
function schedOnline(t){clearTimeout(odt);const tk=++otk;$("ol").innerHTML="";$("oh").hidden=true;$("cr").hidden=true;
  if(!t||t.length<3){$("os").textContent="";return}
  if(navigator.onLine===false){$("os").textContent="You are offline. Showing built-in quotations only.";return}
  $("os").textContent="Searching the world library\u2026";
  odt=setTimeout(async()=>{try{await ONLINE[src](t,tk)}catch(e){if(tk===otk)$("os").textContent="Online search is not available right now. Showing built-in content only."}},650);
}
const jget=async u=>{const r=await fetch(u);if(!r.ok)throw new Error("http");return r.json()};
const SRC=[["quotes","Quotations"],["books","Books & novels"],["poems","Poetry"],["scripture","Scripture"]];
const SRCL={quotes:"quotations",books:"books and novels",poems:"poems",scripture:"scripture"};
const PH={quotes:"A word, a name, a feeling",books:"A title, an author or a subject",poems:"A line, a word or a feeling",scripture:"A word, or a reference like Psalm 23"};
const CREDIT={quotes:'Online quotations come from <a href="https://en.wikiquote.org" target="_blank" rel="noopener noreferrer">Wikiquote</a> (licence CC BY-SA 4.0). Please check each quotation against its source before you publish it.',poems:'Poems come from <a href="https://poetrydb.org" target="_blank" rel="noopener noreferrer">PoetryDB</a> (public-domain poetry).',scripture:'Verses come from <a href="https://bible-api.com" target="_blank" rel="noopener noreferrer">bible-api.com</a> (King James Version) and <a href="https://alquran.cloud" target="_blank" rel="noopener noreferrer">AlQuran Cloud</a> (Yusuf Ali translation). For the Bible, type a reference such as John 3:16.',books:'Free books come from <a href="https://www.gutenberg.org" target="_blank" rel="noopener noreferrer">Project Gutenberg</a> and details from <a href="https://openlibrary.org" target="_blank" rel="noopener noreferrer">Open Library</a>.'};
let src="quotes";
function renderRes(res,tk,label){
  if(tk!==otk)return;const box=$("ol");box.innerHTML="";
  if(!res.length){$("os").textContent="No online matches. Try another word.";return}
  $("os").textContent="";$("oh").textContent=label;$("oh").hidden=false;$("cr").innerHTML=CREDIT[src];$("cr").hidden=false;
  res.forEach((x,k)=>box.appendChild(qcard(x,()=>openStage(res,k,"search",label))));
}
async function onlineSearch(t,tk){
  const s=await wq({action:"query",list:"search",srsearch:t,srlimit:"4",srnamespace:"0"});
  const titles=s.query.search.map(x=>x.title).slice(0,3);
  const pages=await Promise.all(titles.map(ti=>wq({action:"parse",page:ti,prop:"wikitext",redirects:"1"}).then(j=>parseQuotes(j.parse.wikitext["*"],j.parse.title)).catch(()=>[])));
  const w=t.toLowerCase(),seen=new Set();
  const res=[].concat(...pages.map(p=>p.slice(0,12))).filter(x=>!seen.has(x.t)&&seen.add(x.t)).sort((a,b)=>b.t.toLowerCase().includes(w)-a.t.toLowerCase().includes(w)).slice(0,20);
  renderRes(res,tk,"From the world library \u00B7 Wikiquote");
}
async function poemSearch(t,tk){
  const j=await jget("https://poetrydb.org/lines/"+encodeURIComponent(t));
  const res=Array.isArray(j)?j.slice(0,15).map(p=>{const i=Math.max(0,p.lines.findIndex(l=>l.toLowerCase().includes(t.toLowerCase())));
    return{t:p.lines.slice(Math.max(0,i-1),i+3).filter(Boolean).join(" / ").slice(0,260),s:p.author+", "+p.title,o:"Poetry",sec:"lit",u:"https://en.wikipedia.org/wiki/Special:Search?search="+encodeURIComponent(p.title+" "+p.author)}}):[];
  renderRes(res,tk,"Poetry \u00B7 PoetryDB");
}
const REF=/^(\d\s*)?[a-z]+(\s+of\s+[a-z]+)?\.?\s+\d+(:\d+(-\d+)?)?$/i;
async function scriptureSearch(t,tk){
  const out=[];
  if(REF.test(t.trim())){try{const j=await jget("https://bible-api.com/"+encodeURIComponent(t.trim())+"?translation=kjv");
    out.push({t:j.text.replace(/\s+/g," ").trim().slice(0,400),s:"Bible, "+j.reference+" (KJV)",o:"Christianity and Judaism",sec:"sacred",u:"https://www.biblegateway.com/passage/?search="+encodeURIComponent(j.reference)+"&version=KJV"})}catch(e){}}
  try{const j=await jget("https://api.alquran.cloud/v1/search/"+encodeURIComponent(t)+"/all/en.yusufali");
    ((j.data&&j.data.matches)||[]).slice(0,12).forEach(m=>out.push({t:m.text.slice(0,400),s:"Qur\u2019an "+m.surah.number+":"+m.numberInSurah+", "+m.surah.englishName+" (Yusuf Ali)",o:"Islam",sec:"sacred",u:"https://quran.com/"+m.surah.number+"/"+m.numberInSurah}))}catch(e){}
  renderRes(out,tk,"Scripture \u00B7 online");
}
async function bookSearch(t,tk){
  const [g,o]=await Promise.all([jget("https://gutendex.com/books/?search="+encodeURIComponent(t)).catch(()=>null),jget("https://openlibrary.org/search.json?limit=6&fields=key,title,author_name,first_publish_year,cover_i&q="+encodeURIComponent(t)).catch(()=>null)]);
  if(tk!==otk)return;
  const items=[];
  ((g&&g.results)||[]).slice(0,8).forEach(b=>{const au=b.authors&&b.authors[0];items.push({title:b.title,author:au?au.name.split(", ").reverse().join(" "):"Unknown author",cover:b.formats["image/jpeg"],read:b.formats["text/html"]||"https://www.gutenberg.org/ebooks/"+b.id,page:"https://www.gutenberg.org/ebooks/"+b.id,free:true})});
  ((o&&o.docs)||[]).slice(0,6).forEach(d=>items.push({title:d.title,author:(d.author_name||["Unknown author"])[0]+(d.first_publish_year?" \u00B7 "+d.first_publish_year:""),cover:d.cover_i?"https://covers.openlibrary.org/b/id/"+d.cover_i+"-M.jpg":null,page:"https://openlibrary.org"+d.key,free:false}));
  const box=$("ol");box.innerHTML="";
  if(!items.length){$("os").textContent="No books found. Try another word.";return}
  $("os").textContent="";$("oh").textContent="Books and novels online";$("oh").hidden=false;$("cr").innerHTML=CREDIT.books;$("cr").hidden=false;
  items.forEach(b=>{const d=document.createElement("div");d.className="bk";
    if(b.cover){const im=document.createElement("img");im.src=b.cover;im.alt="";im.loading="lazy";d.appendChild(im)}else{const ph=document.createElement("div");ph.className="ph";d.appendChild(ph)}
    const t2=document.createElement("div"),h=document.createElement("b"),p=document.createElement("span"),l=document.createElement("div");
    h.textContent=b.title;p.textContent=b.author;l.className="lk";
    if(b.free){const r=document.createElement("a");r.href=b.read;r.target="_blank";r.rel="noopener noreferrer";r.textContent="Read free";l.appendChild(r)}
    const m=document.createElement("a");m.href=b.page;m.target="_blank";m.rel="noopener noreferrer";m.textContent=b.free?"Details":"Open Library";l.appendChild(m);
    t2.append(h,p,l);d.appendChild(t2);box.appendChild(d)});
}
const ONLINE={quotes:onlineSearch,books:bookSearch,poems:poemSearch,scripture:scriptureSearch};
function renderSrcs(){const c=$("srcs");c.innerHTML="";SRC.forEach(s=>{const b=document.createElement("button");b.className="chip"+(src===s[0]?" on":"");b.textContent=s[1];b.onclick=()=>{src=s[0];$("q").placeholder=PH[src];renderSrcs();runSearch()};c.appendChild(b)})}
function renderChips(){const c=$("chips");c.innerHTML="";THEMES.forEach((t,k)=>{const b=document.createElement("button");b.className="chip"+(chip===k?" on":"");b.textContent=t[0];b.onclick=()=>{chip=chip===k?-1:k;renderChips();runSearch()};c.appendChild(b)})}
function renderSaved(){
  const b=$("sl");b.innerHTML="";const l=[...saved.values()];
  if(!l.length){const e=document.createElement("div");e.className="empty";e.textContent="Nothing saved yet. Tap Save on a quotation you love.";b.appendChild(e)}
  l.forEach((x,k)=>b.appendChild(qcard(x,()=>openStage(l,k,"saved","Saved"))));
}
async function cardPng(x){
  const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");
  const n=eff()==="night",p=PAL[x.sec][n?"n":"d"];g.fillStyle=p[0];g.fillRect(0,0,W,H);
  [[.2,.2],[.85,.35],[.3,.85],[.8,.9]].forEach((o,i)=>{const gr=g.createRadialGradient(W*o[0],H*o[1],0,W*o[0],H*o[1],760);gr.addColorStop(0,p[i+1]+"e6");gr.addColorStop(1,p[i+1]+"00");g.fillStyle=gr;g.fillRect(0,0,W,H)});
  const fg=n?"#f6efe0":"#2a2118",ac=n?PAL[x.sec].an:PAL[x.sec].ad;
  g.textAlign="center";g.fillStyle=ac;g.font="700 150px Amiri,serif";g.fillText("\u0645\u0646\u0627\u0631\u0629",W/2,230);
  g.fillStyle=fg;g.font="italic 500 70px 'Cormorant Garamond',Georgia,serif";
  const words=("\u201C"+x.t+"\u201D").split(" "),lines=[];let cur="";
  words.forEach(w=>{const t=cur?cur+" "+w:w;if(g.measureText(t).width>860){lines.push(cur);cur=w}else cur=t});lines.push(cur);
  const y0=H/2-(lines.length*86)/2+40;lines.forEach((l,i)=>g.fillText(l,W/2,y0+i*86));
  g.fillStyle=ac;g.font="500 38px Jost,sans-serif";g.fillText(x.s.length>60?x.s.slice(0,58)+"\u2026":x.s,W/2,y0+lines.length*86+50);
  g.fillStyle=fg;g.globalAlpha=.6;g.font="400 30px Jost,sans-serif";g.fillText("Manara \u00B7 Words that light the way",W/2,H-70);
  return new Promise(r=>c.toBlob(r,"image/png"));
}
$("enter").onclick=()=>openStage([daily],0,"today","Quote of the day \u00B7 "+dateStr);
$("gosearch").onclick=()=>{show("search");runSearch()};
$("brand").onclick=()=>show("home");
$("back").onclick=()=>{if(origin==="explore")show("explore");else if(origin==="search")show("search");else if(origin==="saved"){renderSaved();show("saved")}else if(origin==="guide")show("guide");else show("home")};
document.querySelectorAll(".nav button").forEach(b=>b.onclick=()=>{const v=b.dataset.v;
  if(v==="today")openStage([daily],0,"today","Quote of the day \u00B7 "+dateStr);
  else{if(v==="explore")renderExplore();if(v==="saved")renderSaved();if(v==="search")runSearch();show(v)}});
const step=d=>{idx=(idx+d+list.length)%list.length;stage(true)};
$("next").onclick=()=>step(1);$("prev").onclick=()=>step(-1);
$("another").onclick=()=>{const x=all[Math.floor(Math.random()*all.length)];list=[x];idx=0;ctx="Another light \u00B7 "+secOf(x.sec);stage(true)};
$("sv").onclick=()=>{const x=list[idx];saved.has(x.t)?saved.delete(x.t):saved.set(x.t,x);persist();stage(false)};
$("cp").onclick=async()=>{const x=list[idx];try{await navigator.clipboard.writeText("\u201C"+x.t+"\u201D \u2014 "+x.s);$("cp").textContent="Copied"}catch(e){$("cp").textContent="Copy failed"}setTimeout(()=>$("cp").textContent="Copy",1500)};
$("sh").onclick=async()=>{const x=list[idx];$("sh").textContent="Making card\u2026";try{const blob=await cardPng(x),f=new File([blob],"manara-quote.png",{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:"Manara"});else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="manara-quote.png";a.click()}}catch(e){}$("sh").textContent="Share card"};
$("pt").onclick=()=>$("ptf").click();
$("ptf").onchange=async e=>{const f=e.target.files[0];e.target.value="";const x=list[idx],a=x&&au(x);if(!f||!a)return;await pput("p:"+a.slug,await shrink(f));loadPortrait(x)};
$("ptx").onclick=async()=>{const x=list[idx],a=x&&au(x);if(!a)return;await pput("p:"+a.slug,null);loadPortrait(x)};
$("q").oninput=e=>{q=e.target.value;runSearch()};
$("mode").onclick=()=>{pref={auto:"day",day:"night",night:"auto"}[pref];try{localStorage.setItem("manara.mode",pref)}catch(e){}renderExplore();theme(document.body.dataset.t)};
mq.addEventListener("change",()=>{if(pref==="auto"){renderExplore();theme(document.body.dataset.t)}});
addEventListener("pointermove",e=>{const b=document.body.style;b.setProperty("--px",(e.clientX/innerWidth-.5).toFixed(3));b.setProperty("--py",(e.clientY/innerHeight-.5).toFixed(3))},{passive:true});
document.addEventListener("keydown",e=>{if(view!=="stage"||e.target.tagName==="INPUT")return;if(list.length>1){if(e.key==="ArrowRight")step(1);if(e.key==="ArrowLeft")step(-1)}});
const cyc=all.filter(x=>x.t.length<70);let ci=Math.floor(Math.random()*cyc.length);
function cycle(){const el=$("cyc"),x=cyc[ci++%cyc.length];el.classList.remove("in");setTimeout(()=>{el.textContent="\u201C"+x.t+"\u201D";el.classList.add("in")},600)}
cycle();setInterval(()=>{if(view==="home")cycle()},7000);
let dip;addEventListener("beforeinstallprompt",e=>{e.preventDefault();dip=e;$("inst").hidden=false});
addEventListener("appinstalled",()=>{$("inst").hidden=true});
$("inst").onclick=async()=>{if(dip){dip.prompt();await dip.userChoice;dip=null;$("inst").hidden=true}};
if(/iphone|ipad/i.test(navigator.userAgent)&&!navigator.standalone)$("hint").hidden=false;
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
renderExplore();renderChips();runSearch();show("home");

$("note").oninput=e=>{const x=list[idx];if(!x)return;const v=e.target.value;if(v.trim())notes[x.t]=v;else delete notes[x.t];try{localStorage.setItem("manara.notes",JSON.stringify(notes))}catch(err){}};
const MOODS={
Anxious:[/hope|fear|still|peace|ease|dawn|time/i,"Worry is old company. These voices have walked through it."],
Tired:[/ease|journey|step|slow|stop|still|hurry|stand/i,"Rest is part of the road. Here are words for the long way."],
Grieving:[/life|die|hope|ease|light|fame|remember/i,"I am sorry you are carrying this. These words keep you company and do not hurry you."],
Hopeful:[/hope|dawn|light|dream|begin|step/i,"Keep that light close. Here is more of it."],
Lost:[/journey|way|know|wander|step|light|lamp|candle|roam/i,"Being lost is often the start of a map. Here are some lamps."],
Grateful:[/love|neighbo|world|life|village/i,"Gratitude deserves good company."],
Angry:[/hatred|justice|free|liberty|surrender|love|never|right/i,"Anger can point to what matters. These voices turn it into action or into peace."],
Curious:[/know|question|wisdom|ask|think|learn|seek|examin/i,"A good question is a lantern. Follow these."],
Lonely:[/neighbo|love|together|village|spider|friend/i,"You are not the first to feel this, and you will not be the last."],
Ambitious:[/bold|courage|fortune|conquer|dream|begin|fall|liberty|step/i,"Aim high, and keep the long view."]};
const KW=[[/anxi|worr|afraid|scared|stress|fear/i,"Anxious"],[/tired|exhaust|burn|weary/i,"Tired"],[/grie|mourn|died|death|miss(ed|ing)? (him|her|them)|loss/i,"Grieving"],[/hope|optimis/i,"Hopeful"],[/lost|confus|direction|purpose/i,"Lost"],[/thank|grate/i,"Grateful"],[/angry|mad |unfair|rage/i,"Angry"],[/curious|learn|why|wonder/i,"Curious"],[/lonel|alone/i,"Lonely"],[/ambiti|succeed|motivat|goal|courage|start/i,"Ambitious"]];
let gmood="";
function guideLocal(text,mood){
  const m=mood||(KW.find(k=>k[0].test(text))||[])[1]||"Curious",re=MOODS[m][0];
  const ws=(text.toLowerCase().match(/[a-z]{4,}/g)||[]);
  const sc=all.map(x=>({x,s:(re.test(x.t)?2:0)+ws.filter(w=>x.t.toLowerCase().includes(w)||x.s.toLowerCase().includes(w)).length*3+(x.t.length<110?.5:0)+Math.random()*.4})).sort((p,q)=>q.s-p.s);
  const out=[],seen=new Set();for(const e of sc){if(out.length>=3)break;if(seen.has(e.x.o)&&sc.length>10)continue;seen.add(e.x.o);out.push(e.x)}
  return{m,out,say:MOODS[m][1]};
}
const SYS="You are Manara's guide, a warm, well-read companion in a book of quotations. Suggest two or three real quotations or passages from scripture, history, literature, philosophy or proverbs that fit what the person shares. Give the author and source for each. Never invent a quotation or an attribution; if you are unsure, say it is attributed or paraphrased. Add one short reflection question. Stay under 170 words, plain text, no markdown. You are not a medical professional; if someone seems to be in crisis, gently encourage them to contact local emergency services or someone they trust.";
let hist=[];
async function askAI(text){
  const key=localStorage.getItem("manara.key");hist.push({role:"user",content:text});while(hist.length>5)hist.splice(0,2);
  try{const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:"claude-sonnet-5-5",max_tokens:600,system:SYS,messages:hist})});
    if(!r.ok)throw new Error(r.status);const j=await r.json();const o=j.content.filter(c=>c.type==="text").map(c=>c.text).join("\n");hist.push({role:"assistant",content:o});return o}
  catch(e){hist.pop();throw e}
}
async function guideAsk(){
  const text=$("gin").value.trim()||gmood;if(!text)return;
  const g=guideLocal($("gin").value.trim(),gmood),box=$("gout");box.innerHTML="";
  const say=document.createElement("p");say.className="say";say.textContent=g.say;box.appendChild(say);
  if(localStorage.getItem("manara.key")){const ai=document.createElement("div");ai.className="ai";ai.textContent="Claude is thinking\u2026";box.appendChild(ai);
    askAI(text).then(o=>{ai.textContent="";const l=document.createElement("b");l.textContent="Claude";ai.append(l,document.createTextNode("\n"+o))}).catch(()=>{ai.textContent="The AI guide could not be reached. Check your key and connection. Here are voices from Manara in the meantime."})}
  const h=document.createElement("div");h.className="rc";h.textContent="From Manara";box.appendChild(h);
  g.out.forEach((x,k)=>box.appendChild(qcard(x,()=>openStage(g.out,k,"guide","Guide \u00B7 "+g.m))));
  const rf=document.createElement("p");rf.className="about";rf.textContent="Reflect: "+P[g.out[0].sec];box.appendChild(rf);
}
function renderMoods(){const c=$("gmoods");c.innerHTML="";Object.keys(MOODS).forEach(m=>{const b=document.createElement("button");b.className="chip"+(gmood===m?" on":"");b.textContent=m;b.onclick=()=>{gmood=gmood===m?"":m;renderMoods();if(gmood)guideAsk()};c.appendChild(b)})}
$("gask").onclick=guideAsk;$("gin").onkeydown=e=>{if(e.key==="Enter")guideAsk()};
$("gkeyb").onclick=()=>{$("gkeyp").hidden=!$("gkeyp").hidden};
$("gks").onclick=()=>{const k=$("gkey").value.trim();if(k){try{localStorage.setItem("manara.key",k)}catch(e){}$("gkey").value="";$("gkeyb").textContent="Claude connected"}};
$("gkr").onclick=()=>{try{localStorage.removeItem("manara.key")}catch(e){}$("gkeyb").textContent="Connect Claude (optional)"};
if(localStorage.getItem("manara.key"))$("gkeyb").textContent="Claude connected";
let snd=null;
$("snd").onclick=()=>{if(snd){snd.s.stop();snd.o.stop();snd.C.close();snd=null;$("snd").classList.remove("on");return}
  const C=new(window.AudioContext||window.webkitAudioContext)(),b=C.createBuffer(1,C.sampleRate*3,C.sampleRate),d=b.getChannelData(0);let l=0;
  for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}
  const s=C.createBufferSource();s.buffer=b;s.loop=true;const f=C.createBiquadFilter();f.type="lowpass";f.frequency.value=520;
  const g=C.createGain();g.gain.value=.22;const o=C.createOscillator();o.frequency.value=.09;const og=C.createGain();og.gain.value=.14;
  o.connect(og);og.connect(g.gain);s.connect(f);f.connect(g);g.connect(C.destination);s.start();o.start();snd={C,s,o};$("snd").classList.add("on")};
renderSrcs();renderMoods();
