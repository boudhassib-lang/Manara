const BUILD="__BUILD__";
const $=id=>document.getElementById(id);
/* ---------- language ---------- */
const LI={en:0,fr:1,ar:2};
let lang=(()=>{try{const s=localStorage.getItem("manara.lang");if(s&&LI[s]!==undefined)return s}catch(e){}const n=(navigator.language||"en").slice(0,2);return LI[n]!==undefined?n:"en"})();
const L=(e,f,a)=>[e,f,a][LI[lang]]||e;
const T=s=>{const p=s.split("|");return p[LI[lang]]||p[0]};
const SECT={
sacred:[["Sacred Texts","Textes sacrés","النصوص المقدسة"],["Words held holy across traditions, translated and handed down for centuries.","Des paroles tenues pour sacrées dans toutes les traditions, traduites et transmises depuis des siècles.","كلمات مقدّسة عبر التقاليد، تُرجمت وتوارثتها الأجيال عبر القرون."]],
history:[["History","Histoire","التاريخ"],["Voices from the turning points: speeches, dispatches and verdicts on the past.","Des voix des grands tournants : discours, dépêches et jugements sur le passé.","أصوات من منعطفات التاريخ: خطب ورسائل وأحكام على الماضي."]],
lit:[["Literature","Littérature","الأدب"],["Opening lines and famous sentences from the shelves of world literature.","Premières lignes et phrases célèbres des rayons de la littérature mondiale.","جُمل افتتاحية وعبارات شهيرة من رفوف الأدب العالمي."]],
myth:[["Myth & Legend","Mythes et légendes","الأساطير والملاحم"],["Older than writing: fragments from epics, sagas and the sayings of the gods.","Plus ancien que l’écriture : fragments d’épopées, de sagas et de paroles des dieux.","أقدم من الكتابة: شذرات من الملاحم والسِّيَر وأقوال الآلهة."]],
phil:[["Philosophy","Philosophie","الفلسفة"],["Short arguments for how to think, live and die well.","De courtes pensées sur la façon de penser, de vivre et de mourir dignement.","أفكار موجزة حول كيف نفكّر ونعيش ونموت على نحو حسن."]],
prov:[["World Proverbs","Proverbes du monde","أمثال العالم"],["Anonymous wisdom, shaped by many mouths over many generations.","Une sagesse anonyme, façonnée par bien des bouches au fil des générations.","حكمة مجهولة المصدر صقلتها أفواهٌ كثيرة عبر الأجيال."]]};
const PT={
sacred:["Which of these words could you carry with you into today?","Laquelle de ces paroles pourriez-vous emporter avec vous aujourd’hui ?","أيّ هذه الكلمات يمكنك أن تحملها معك إلى يومك؟"],
history:["What would acting on this look like in your own small corner of history?","À quoi ressemblerait l’application de ceci dans votre petit coin d’histoire ?","كيف سيبدو العمل بهذا في ركنك الصغير من التاريخ؟"],
lit:["Whose voice does this sentence give you permission to use?","Quelle voix cette phrase vous autorise-t-elle à adopter ?","أيّ صوتٍ تمنحك هذه الجملة الإذن باستعماله؟"],
myth:["What would you want to be remembered for when the story is told?","Pour quoi voudriez-vous qu’on se souvienne de vous quand l’histoire sera racontée ?","بماذا تودّ أن تُذكر حين تُروى الحكاية؟"],
phil:["What is one belief here that you could test this week?","Quelle croyance pourriez-vous mettre à l’épreuve cette semaine ?","أيّ اعتقاد هنا يمكنك اختباره هذا الأسبوع؟"],
prov:["Who in your life already lives by this saying?","Qui, dans votre vie, vit déjà selon ce proverbe ?","من في حياتك يعيش أصلًا وفق هذا القول؟"],
world:["What does this line ask of you today?","Que vous demande cette phrase aujourd’hui ?","ماذا تطلب منك هذه العبارة اليوم؟"]};
const TR={
"Know thyself.":["Connais-toi toi-même.","اعرف نفسك."],
"I think, therefore I am.":["Je pense, donc je suis.","أنا أفكر، إذن أنا موجود."],
"The unexamined life is not worth living.":["Une vie sans examen ne vaut pas la peine d’être vécue.","الحياة التي لا تُفحَص لا تستحق أن تُعاش."],
"A journey of a thousand miles begins with a single step.":["Un voyage de mille lieues commence par un premier pas.","رحلة الألف ميل تبدأ بخطوة واحدة."],
"Fall seven times, stand up eight.":["Tombe sept fois, relève-toi huit.","اسقط سبع مرات، وانهض ثماني."],
"I came, I saw, I conquered.":["Je suis venu, j’ai vu, j’ai vaincu.","جئتُ، ورأيتُ، وانتصرتُ."],
"Let there be light: and there was light.":["Que la lumière soit, et la lumière fut.","ليكن نور، فكان نور."],
"Verily, with hardship comes ease.":["Certes, avec la difficulté vient la facilité.","فَإِنَّ مَعَ الْعُسْرِ يُسْرًا."],
"To be, or not to be, that is the question.":["Être ou ne pas être, telle est la question.","أكون أو لا أكون، هذا هو السؤال."],
"Call me Ishmael.":["Appelez-moi Ismaël.","ناديني إسماعيل."],
"The only thing we have to fear is fear itself.":["La seule chose que nous devons craindre, c’est la peur elle-même.","الشيء الوحيد الذي علينا أن نخشاه هو الخوف نفسه."],
"Hatred does not cease by hatred, but only by love; this is the eternal rule.":["La haine ne s’apaise jamais par la haine, mais seulement par l’amour : telle est la loi éternelle.","لا تنتهي الكراهية بالكراهية، بل بالمحبة وحدها؛ تلك هي القاعدة الأبدية."],
"Whoever saves one life, saves the whole world.":["Qui sauve une vie sauve le monde entier.","من أنقذ نفسًا واحدة فكأنما أنقذ العالم كله."],
"Drop by drop, a lake is formed.":["Goutte à goutte, un lac se forme.","قطرةً قطرةً تتكوّن بحيرة."],
"He who asks a question is a fool for five minutes; he who does not ask remains a fool forever.":["Celui qui pose une question est fou cinq minutes ; celui qui n’en pose pas reste fou toute sa vie.","من يسأل يكون أحمق خمس دقائق، ومن لا يسأل يبقى أحمق إلى الأبد."],
"Until the lion learns to write, every story will glorify the hunter.":["Tant que le lion n’aura pas appris à écrire, chaque histoire glorifiera le chasseur.","إلى أن يتعلم الأسد الكتابة، ستظل كل حكاية تمجّد الصياد."],
"Better to light a candle than to curse the darkness.":["Mieux vaut allumer une bougie que maudire les ténèbres.","خيرٌ لك أن تُشعل شمعة من أن تلعن الظلام."],
"Man is born free, and everywhere he is in chains.":["L’homme est né libre, et partout il est dans les fers.","وُلد الإنسان حرًّا، وهو في كل مكان مكبّل بالأغلال."],
"Be still, and know that I am God.":["Arrêtez, et sachez que je suis Dieu.","كُفُّوا وَاعْلَمُوا أَنِّي أَنَا اللهُ."],
"The darkest hour is just before the dawn.":["C’est juste avant l’aube que la nuit est la plus noire.","أشدّ ساعات الليل ظلمةً هي التي تسبق الفجر."]};
const secName=id=>id==="world"?L("World library","Bibliothèque du monde","مكتبة العالم"):SECT[id][0][LI[lang]];
const secIntro=id=>SECT[id][1][LI[lang]];
const prompt_=id=>(PT[id]||PT.world)[LI[lang]];
/* ---------- data ---------- */
const PAL={
home:{n:["#0a0e1f","#1b2a5c","#c9893a","#3a1f5c","#0f5c6b"],d:["#fbf1de","#f6c58a","#e9a0a0","#a9c7e8","#f3de9a"],an:"#e8b45c",ad:"#9a5a14"},
sacred:{n:["#120c24","#3b2a7a","#d4a94f","#6a2c70","#1d2f6b"],d:["#f6edd9","#e5c98a","#c7b3e6","#f1d3a5","#b9c8ee"],an:"#e0b45c",ad:"#8a5a14"},
history:{n:["#1f1410","#7a2e22","#c98a4a","#4a3220","#2e3a52"],d:["#f2e6cf","#e3b48a","#d98f7a","#cdbb93","#b9c4d6"],an:"#e59a6a",ad:"#8a2b22"},
lit:{n:["#0c1622","#1f4a78","#6aa0d0","#35306b","#1c5a5a"],d:["#e9eff3","#a9cbe8","#c9bde8","#bfe0d8","#f2dcc0"],an:"#8fb8de",ad:"#2f5577"},
myth:{n:["#0b0d12","#7a2a10","#e0723a","#12493f","#2a2f5c"],d:["#f3e8da","#f0b08a","#9fd4c0","#c9a9d9","#f4d79b"],an:"#f08a4b",ad:"#b4481a"},
phil:{n:["#0f1610","#2f5a3a","#a8c08a","#3c4a5a","#6a5a2a"],d:["#eef0e4","#c3d9a8","#e6d8a8","#b6cfd0","#e0c0b0"],an:"#a8c08a",ad:"#4a5a3d"},
prov:{n:["#06282c","#0e6a68","#f5b942","#8a3a1c","#234a7a"],d:["#f7ecd0","#f7d27a","#8fd0c6","#f2a77a","#cfe3a8"],an:"#f5b942",ad:"#a8670b"}};
PAL.world=PAL.home;DEF.world="star";
const THEMES=[[["Light","Lumière","النور"],/light|dark|dawn|candle|lamp|sun/i],[["Hope","Espoir","الأمل"],/hope|dream|dawn/i],[["Courage","Courage","الشجاعة"],/courage|fear|surrender|fall|bold|liberty/i],[["Wisdom","Sagesse","الحكمة"],/wisdom|know|learn|question|examin|ask|think/i],[["Love","Amour","الحب"],/love|neighbo/i],[["Time","Temps","الزمن"],/time|life|river|past|short|hurry/i],[["Justice","Justice","العدل"],/justice|right|free|equal/i],[["Peace","Paix","السلام"],/hatred|still|ease|peace/i],[["Beauty","Beauté","الجمال"],/beauty|stage|dream/i]];
const all=S.flatMap(s=>s.items.map(i=>({t:i[0],s:i[1],o:i[2],sec:s.id})));
const qt=x=>lang!=="en"&&TR[x.t]?TR[x.t][LI[lang]-1]:x.t;
const au=x=>AU.find(a=>x.s.includes(a.k))||null;
const FEAT=AU.map(a=>({a,q:all.find(x=>x.s.includes(a.k))})).filter(e=>e.q);
/* ---------- storage ---------- */
let pref=(()=>{try{return localStorage.getItem("manara.mode")||"auto"}catch(e){return"auto"}})();
const mq=matchMedia("(prefers-color-scheme: dark)");
const eff=()=>pref==="auto"?(mq.matches?"night":"day"):pref;
let saved=new Map();(()=>{try{JSON.parse(localStorage.getItem("manara.saved")||"[]").forEach(v=>{const x=typeof v==="string"?all.find(q=>q.t===v):v;if(x)saved.set(x.t,x)})}catch(e){}})();
const persist=()=>{try{localStorage.setItem("manara.saved",JSON.stringify([...saved.values()]))}catch(e){}};
let notes={};try{notes=JSON.parse(localStorage.getItem("manara.notes")||"{}")}catch(e){}
const IDB=()=>new Promise((res,rej)=>{const r=indexedDB.open("manara",1);r.onupgradeneeded=()=>r.result.createObjectStore("p");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
async function pget(k){try{const d=await IDB();return await new Promise(r=>{const q=d.transaction("p").objectStore("p").get(k);q.onsuccess=()=>r(q.result||null);q.onerror=()=>r(null)})}catch(e){return null}}
async function pput(k,v){try{const d=await IDB();const t=d.transaction("p","readwrite");v?t.objectStore("p").put(v,k):t.objectStore("p").delete(k)}catch(e){}}
const probe=u=>new Promise(r=>{const m=new Image();m.onload=()=>r(u);m.onerror=()=>r(null);m.src=u});
const jget=async u=>{const r=await fetch(u);if(!r.ok)throw new Error("http");return r.json()};
const lsGet=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||"null")||d}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const READER_DEFAULT={size:56,leading:125,font:"serif"};
const reader=(()=>{const v=lsGet("manara.reader",{});return{
  size:Number.isFinite(+v.size)?Math.max(32,Math.min(64,+v.size)):READER_DEFAULT.size,
  leading:Number.isFinite(+v.leading)?Math.max(110,Math.min(170,+v.leading)):READER_DEFAULT.leading,
  font:v.font==="sans"?"sans":"serif"
}})();
function renderReaderSettings(){
  const root=document.documentElement;
  root.style.setProperty("--reader-size",reader.size+"px");
  root.style.setProperty("--reader-leading",(reader.leading/100).toFixed(2));
  root.style.setProperty("--reader-font",reader.font==="sans"?"system-ui,sans-serif":"var(--serif)");
  $("reader-size").value=reader.size;$("reader-size-value").textContent=reader.size+" px";
  $("reader-leading").value=reader.leading;$("reader-leading-value").textContent=(reader.leading/100).toFixed(2);
  $("reader-serif").classList.toggle("on",reader.font==="serif");
  $("reader-sans").classList.toggle("on",reader.font==="sans");
  $("reader-serif").setAttribute("aria-pressed",String(reader.font==="serif"));
  $("reader-sans").setAttribute("aria-pressed",String(reader.font==="sans"));
}
function saveReaderSettings(){lsSet("manara.reader",reader);renderReaderSettings()}
async function shrink(file){const bm=await createImageBitmap(file);const s=Math.min(1,1600/Math.max(bm.width,bm.height));const c=document.createElement("canvas");c.width=Math.round(bm.width*s);c.height=Math.round(bm.height*s);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,"image/jpeg",.82))}
/* ---------- portraits and biographies (online, licence-checked) ---------- */
const pcache={};
let portraitFilesPromise;
async function hasLocalPortrait(slug){
  if(!portraitFilesPromise)portraitFilesPromise=jget("portrait-manifest.json").then(files=>new Set(files)).catch(error=>{
    console.error("Manara portrait manifest could not be loaded:",error);return new Set()
  });
  return(await portraitFilesPromise).has(slug+".jpg")
}
async function onlinePortrait(a){
  if(navigator.onLine===false)return null;
  const c=lsGet("manara.pimg",{});if(a.slug in c)return c[a.slug]||null;
  try{
    const s=await jget("https://en.wikipedia.org/api/rest_v1/page/summary/"+a.wiki),src=s.originalimage&&s.originalimage.source;
    if(!src){c[a.slug]=0;lsSet("manara.pimg",c);return null}
    const file=decodeURIComponent(src.split("/").pop());
    const q=await jget("https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata%7Curl&iiurlwidth=1000&titles="+encodeURIComponent("File:"+file));
    const ii=(Object.values(q.query.pages)[0].imageinfo||[])[0],m=(ii&&ii.extmetadata)||{},lic=(m.LicenseShortName&&m.LicenseShortName.value)||"";
    const url=ii&&/^(public domain|pd|cc0)/i.test(lic)?(ii.thumburl||ii.url):0;c[a.slug]=url;lsSet("manara.pimg",c);return url||null;
  }catch(e){return null}
}
async function portraitURL(a){
  if(a.slug in pcache)return pcache[a.slug];
  let u=null;const b=await pget("p:"+a.slug);if(b)u=URL.createObjectURL(b);
  if(!u&&await hasLocalPortrait(a.slug))u=await probe("images/portraits/"+a.slug+".jpg");
  if(!u)u=await onlinePortrait(a);
  return pcache[a.slug]=u;
}
async function bioFor(a){
  const key=a.slug+":"+lang,c=lsGet("manara.bio",{});if(c[key])return c[key];if(navigator.onLine===false)return null;
  try{let title=a.wiki,host="en";
    if(lang!=="en"){const j=await jget("https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=langlinks&lllang="+lang+"&titles="+encodeURIComponent(a.wiki));const pg=Object.values(j.query.pages)[0],ll=pg.langlinks&&pg.langlinks[0];if(ll){title=ll["*"];host=lang}}
    const s=await jget("https://"+host+".wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(title));
    const ex=s.extract||"",m=/^[\s\S]{40,420}[.!?\u3002\u061F](\s|$)/.exec(ex),r={e:m?m[0].trim():ex.slice(0,300),u:(s.content_urls&&s.content_urls.desktop&&s.content_urls.desktop.page)||""};
    if(!r.e)return null;c[key]=r;lsSet("manara.bio",c);return r;
  }catch(e){return null}
}
/* ---------- state, theme, views ---------- */
let view="home",list=[],idx=0,ctx="",origin="today",lastKey="",ptk=0,btk=0;
const d0=new Date(),dayN=Math.floor(Date.UTC(d0.getFullYear(),d0.getMonth(),d0.getDate())/864e5);
const daily=all[dayN%all.length];
const dateStr=()=>d0.toLocaleDateString({en:"en",fr:"fr",ar:"ar"}[lang],{weekday:"long",day:"numeric",month:"long"});
const todayCtx=()=>L("Quote of the day","Citation du jour","اقتباس اليوم")+" \u00B7 "+dateStr();
function theme(id){
  const m=eff(),n=m==="night",p=PAL[id]||PAL.home,r=document.documentElement.style,cols=p[n?"n":"d"];
  r.setProperty("--ac",n?p.an:p.ad);r.setProperty("--fg",n?"#f6efe0":"#2a2118");r.setProperty("--mu",n?"rgba(246,239,224,.68)":"rgba(42,33,24,.7)");
  r.setProperty("--glass",n?"rgba(16,14,30,.42)":"rgba(255,250,240,.6)");r.setProperty("--ln",n?"rgba(255,255,255,.16)":"rgba(42,33,24,.18)");
  r.setProperty("--sil",n?"#04060d":"#4a3524");r.setProperty("--bg",cols[0]);
  document.body.dataset.t=id;document.body.dataset.m=m;BG.set(cols);
  const key=id+m;if(key!==lastKey){lastKey=key;FX.set(id)}
  const tc=document.querySelector("meta[name=theme-color]");if(tc)tc.content=cols[0];
  $("mode").textContent={auto:L("Auto","Auto","تلقائي"),day:L("Day","Jour","نهار"),night:L("Night","Nuit","ليل")}[pref];
  $("mode").setAttribute("aria-label",L("Change theme","Changer de thème","تغيير المظهر"));
}
function show(v){
  view=v;document.querySelectorAll(".view").forEach(e=>e.hidden=e.id!=="v-"+v);
  const nv=v==="stage"?origin:v;document.querySelectorAll(".nav button").forEach(b=>b.setAttribute("aria-current",b.dataset.v===nv));
  $("brand").style.visibility=v==="home"?"hidden":"visible";
  if(v!=="stage")$("portrait").classList.remove("on");
  scrollTo(0,0);theme(v==="stage"&&list[idx]?list[idx].sec:"home");
}
async function loadPortrait(x){
  const a=au(x),tk=++ptk,p=$("portrait");let u=null,mine=false;
  if(a){mine=!!(await pget("p:"+a.slug));u=await portraitURL(a)}
  if(tk!==ptk||view!=="stage")return;
  if(u){p.style.backgroundImage='url("'+u+'")';p.classList.add("on")}else p.classList.remove("on");
  $("pt").hidden=!a;$("pt").textContent=mine?L("Change portrait","Changer le portrait","تغيير الصورة"):L("Add portrait","Ajouter un portrait","إضافة صورة");$("ptx").hidden=!mine;
}
async function loadBio(x){
  const a=au(x),tk=++btk,box=$("bio");box.hidden=true;if(!a)return;
  const r=await bioFor(a);if(tk!==btk||!r)return;
  $("biot").textContent=L("About ","À propos de ","نبذة عن ")+a.name;$("biop").textContent=r.e;
  const l=$("biol");l.href=r.u||"#";l.textContent=L("Read more on Wikipedia","Lire la suite sur Wikipédia","اقرأ المزيد في ويكيبيديا");box.hidden=false;
}
function converse(x){
  const box=$("conv");box.innerHTML="";const k=THEMES.findIndex(t=>t[1].test(x.t));if(k<0)return;
  const c=all.filter(y=>y.t!==x.t&&y.o!==x.o&&THEMES[k][1].test(y.t));if(!c.length)return;const y=c[(x.t.length*7)%c.length];
  const h=document.createElement("div");h.className="rc";h.textContent=L("In conversation \u00B7 a different voice on the theme of ","En dialogue \u00B7 une autre voix sur le thème : ","في حوار \u00B7 صوت آخر حول: ")+L(...THEMES[k][0]).toLowerCase();
  box.append(h,qcard(y,()=>openStage([y],0,origin,L("In conversation","En dialogue","في حوار"))));
}
function fill(x){
  const txt=qt(x),hq=$("hq");hq.textContent="";("\u201C"+txt+"\u201D").split(" ").forEach((w,k)=>{const s=document.createElement("span");s.className="w";s.style.animationDelay=Math.min(k*45,1800)+"ms";s.textContent=w+" ";hq.appendChild(s)});
  const o=$("orig");o.hidden=txt===x.t;if(txt!==x.t)o.textContent=L("","Original (anglais) : ","الأصل (بالإنجليزية): ")+x.t;
  const a=au(x),w=$("who");w.innerHTML=medal(a?a.emb:DEF[x.sec]);
  const t=document.createElement("div"),n=document.createElement("b"),y=document.createElement("span");
  n.textContent=a?a.name:x.o;y.textContent=a?a.yrs:secName(x.sec);t.append(n,y);w.appendChild(t);
  const sr=$("hsrc");sr.textContent="";const b=document.createElement("b");b.textContent=x.s;sr.append(b," \u2014 "+x.o);
  $("hrf").textContent=L("Reflect: ","Réfléchissez : ","تأمّل: ")+prompt_(x.sec);
  $("fnd").href=x.u||"https://"+lang+".wikiquote.org/w/index.php?search="+encodeURIComponent(x.t.slice(0,80));
  const nm=a?a.name:x.s.split(",")[0];$("rd").href="https://www.gutenberg.org/ebooks/search/?query="+encodeURIComponent(nm);
  $("note").value=notes[x.t]||"";converse(x);loadPortrait(x);loadBio(x);
}
function stage(replay){
  const x=list[idx];if(!x)return;if(replay)fill(x);
  const many=list.length>1;$("ctx").textContent=ctx;
  $("prev").hidden=!many;$("next").hidden=!many;$("another").hidden=origin!=="today";
  $("cnt").textContent=many?(idx+1)+" / "+list.length:"";
  $("sv").textContent=saved.has(x.t)?L("Saved","Enregistré","محفوظ"):L("Save","Enregistrer","احفظ");$("sv").classList.toggle("on",saved.has(x.t));
  $("cp").textContent=L("Copy","Copier","نسخ");$("sh").textContent=L("Share card","Carte à partager","بطاقة للمشاركة");
  theme(x.sec);
}
function openStage(l,i,o,c){list=l;idx=i;origin=o;ctx=c;show("stage");stage(true)}
function qcard(x,fn){
  const d=document.createElement("div");d.className="qc";d.tabIndex=0;d.setAttribute("role","button");d.onclick=fn;d.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();fn()}};
  const b=document.createElement("blockquote");b.textContent="\u201C"+qt(x)+"\u201D";const s=document.createElement("div");s.className="src";const bb=document.createElement("b");bb.textContent=x.s;s.append(bb," \u2014 "+x.o);d.append(b,s);return d;
}
/* ---------- explore, saved ---------- */
function renderExplore(){
  const n=eff()==="night",c=$("cards");c.innerHTML="";
  S.forEach(s=>{const k=PAL[s.id][n?"n":"d"],b=document.createElement("button");b.className="card";
    b.style.cssText="--c0:"+k[0]+";--c1:"+k[1]+";--c2:"+k[2]+";--c3:"+k[3];
    b.innerHTML=medal(DEF[s.id]);const h=document.createElement("h4"),pp=document.createElement("p"),sm=document.createElement("small");
    h.textContent=secName(s.id);pp.textContent=secIntro(s.id);sm.textContent=s.items.length+" "+L("quotations","citations","اقتباسًا");b.append(h,pp,sm);
    b.onclick=()=>openStage(s.items.map(i=>({t:i[0],s:i[1],o:i[2],sec:s.id})),0,"explore",secName(s.id));c.appendChild(b)});
  const lb=$("lib");lb.innerHTML="";lb.className="lib";
  S.forEach(s=>{const h=document.createElement("h4");h.textContent=secName(s.id);const u=document.createElement("ul");u.className="res";
    R[s.id].forEach(r=>{const li=document.createElement("li"),a=document.createElement("a"),sp=document.createElement("span");a.href=r.b;a.target="_blank";a.rel="noopener noreferrer";a.textContent=r.a;sp.textContent=r.c;li.append(a,sp);u.appendChild(li)});lb.append(h,u)});
}
function renderSaved(){
  const b=$("sl");b.innerHTML="";const l=[...saved.values()];
  if(!l.length){const e=document.createElement("div");e.className="empty";e.textContent=L("Nothing saved yet. Tap Save on a quotation you love.","Rien d’enregistré pour l’instant. Touchez Enregistrer sur une citation que vous aimez.","لا شيء محفوظ بعد. اضغط «احفظ» على اقتباس تحبّه.");b.appendChild(e)}
  l.forEach((x,k)=>b.appendChild(qcard(x,()=>openStage(l,k,"saved",L("Saved","Enregistrés","المحفوظات")))));
}
/* ---------- online sources ---------- */
const clean=s=>s.replace(/<ref[^>]*>[\s\S]*?<\/ref>/g,"").replace(/<[^>]+>/g,"").replace(/\{\{[^{}]*\}\}/g,"").replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g,"$1").replace(/\[https?:\/\/\S+\s?([^\]]*)\]/g,"$1").replace(/'{2,}/g,"").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim();
const SKIP=/misattrib|disputed|about|attributed|external|see also|reference|sources|further|notes|douteu|erron|voir aussi|liens|citations sur|مراجع|انظر|وصلات|حول|عنه|عنها/i;
function parseQuotes(wt,title){
  const Ls=wt.split("\n"),out=[],url="https://"+lang+".wikiquote.org/wiki/"+encodeURIComponent(title.replace(/ /g,"_"));let skip=false;
  for(let i=0;i<Ls.length;i++){const l=Ls[i];
    const h=/^==+\s*([^=]+?)\s*==+\s*$/.exec(l);if(h){skip=SKIP.test(h[1]);continue}
    if(skip||!/^\*[^*]/.test(l))continue;
    const t=clean(l.slice(1));if(t.length<25||t.length>260)continue;
    let src=title;const n=Ls[i+1]||"";
    if(/^\*\*[^*]/.test(n)){const sub=clean(n.slice(2)).replace(/^[~\u2014\u2013-]\s*/,"");if(sub&&sub.length<140)src=/^\*\*\s*[~\u2014\u2013-]/.test(n)?sub:title+", "+sub}
    out.push({t,s:src,o:"Wikiquote",sec:"world",u:url});
  }
  return out;
}
const wq=p=>jget("https://"+lang+".wikiquote.org/w/api.php?"+new URLSearchParams({format:"json",origin:"*",...p}));
const SRC=[["quotes",["Quotations","Citations","اقتباسات"]],["books",["Books & novels","Livres et romans","كتب وروايات"]],["poems",["Poetry","Poésie","شعر"]],["scripture",["Scripture","Textes sacrés","نصوص مقدسة"]]];
const PH={quotes:["A word, a name, a feeling","Un mot, un nom, un sentiment","كلمة أو اسم أو شعور"],books:["A title, an author or a subject","Un titre, un auteur ou un sujet","عنوان أو مؤلف أو موضوع"],poems:["A line, a word or a feeling (English poems)","Un vers, un mot ou un sentiment (poèmes anglais)","بيت أو كلمة أو شعور (قصائد إنجليزية)"],scripture:["A word, or a reference like Psalm 23","Un mot, ou une référence comme Psaume 23","كلمة، أو مرجع مثل Psalm 23"]};
const CREDIT={quotes:'Wikiquote (CC BY-SA 4.0): <a href="https://wikiquote.org" target="_blank" rel="noopener noreferrer">wikiquote.org</a>. Please check each quotation against its source.',poems:'PoetryDB (public-domain poetry): <a href="https://poetrydb.org" target="_blank" rel="noopener noreferrer">poetrydb.org</a>.',scripture:'<a href="https://bible-api.com" target="_blank" rel="noopener noreferrer">bible-api.com</a> (KJV) and <a href="https://alquran.cloud" target="_blank" rel="noopener noreferrer">AlQuran Cloud</a>. Bible: type a reference such as John 3:16.',books:'<a href="https://www.gutenberg.org" target="_blank" rel="noopener noreferrer">Project Gutenberg</a>, <a href="https://openlibrary.org" target="_blank" rel="noopener noreferrer">Open Library</a>, <a href="https://archive.org" target="_blank" rel="noopener noreferrer">Internet Archive</a>.'};
let src="quotes",q="",chip=-1,otk=0,odt=0;
function status(en,fr,ar){$("os").textContent=L(en,fr,ar)}
function renderRes(res,tk,label){
  if(tk!==otk)return;const box=$("ol");box.innerHTML="";
  if(!res.length){status("No online matches. Try another word.","Aucun résultat en ligne. Essayez un autre mot.","لا نتائج على الإنترنت. جرّب كلمة أخرى.");return}
  $("os").textContent="";$("oh").textContent=label;$("oh").hidden=false;$("cr").innerHTML=CREDIT[src];$("cr").hidden=false;
  res.forEach((x,k)=>box.appendChild(qcard(x,()=>openStage(res,k,"search",label))));
}
async function pagesToQuotes(titles){
  const pages=await Promise.all(titles.map(ti=>wq({action:"parse",page:ti,prop:"wikitext",redirects:"1"}).then(j=>parseQuotes(j.parse.wikitext["*"],j.parse.title)).catch(()=>[])));
  const seen=new Set();return [].concat(...pages.map(p=>p.slice(0,12))).filter(x=>!seen.has(x.t)&&seen.add(x.t));
}
async function onlineSearch(t,tk){
  const s=await wq({action:"query",list:"search",srsearch:t,srlimit:"4",srnamespace:"0"});
  const w=t.toLowerCase(),res=(await pagesToQuotes(s.query.search.map(x=>x.title).slice(0,3))).sort((a,b)=>b.t.toLowerCase().includes(w)-a.t.toLowerCase().includes(w)).slice(0,20);
  renderRes(res,tk,L("From the world library \u00B7 Wikiquote","De la bibliothèque du monde \u00B7 Wikiquote","من مكتبة العالم \u00B7 ويكي اقتباس"));
}
async function surprise(){
  src="quotes";q="";$("q").value="";chip=-1;renderSrcs();renderChips();$("rl").innerHTML="";$("rc").textContent="";const tk=++otk;
  if(navigator.onLine===false){status("You are offline.","Vous êtes hors ligne.","أنت غير متصل بالإنترنت.");return}
  status("Searching the world library\u2026","Recherche dans la bibliothèque du monde\u2026","جارٍ البحث في مكتبة العالم\u2026");
  try{const r=await wq({action:"query",list:"random",rnnamespace:"0",rnlimit:"4"});const res=(await pagesToQuotes(r.query.random.map(x=>x.title))).slice(0,14);
    renderRes(res,tk,L("A surprise from the world library","Une surprise de la bibliothèque du monde","مفاجأة من مكتبة العالم"))}
  catch(e){status("Online search is not available right now.","La recherche en ligne n’est pas disponible pour le moment.","البحث عبر الإنترنت غير متاح الآن.")}
}
async function poemSearch(t,tk){
  const j=await jget("https://poetrydb.org/lines/"+encodeURIComponent(t));
  const res=Array.isArray(j)?j.slice(0,15).map(p=>{const i=Math.max(0,p.lines.findIndex(l=>l.toLowerCase().includes(t.toLowerCase())));
    return{t:p.lines.slice(Math.max(0,i-1),i+3).filter(Boolean).join(" / ").slice(0,260),s:p.author+", "+p.title,o:"Poetry",sec:"lit",u:"https://en.wikipedia.org/wiki/Special:Search?search="+encodeURIComponent(p.title+" "+p.author)}}):[];
  renderRes(res,tk,L("Poetry \u00B7 PoetryDB","Poésie \u00B7 PoetryDB","شعر \u00B7 PoetryDB"));
}
const REF=/^(\d\s*)?[a-z]+(\s+of\s+[a-z]+)?\.?\s+\d+(:\d+(-\d+)?)?$/i;
const QE={en:"en.yusufali",fr:"fr.hamidullah",ar:"quran-simple"};
async function scriptureSearch(t,tk){
  const out=[];
  if(REF.test(t.trim())){try{const j=await jget("https://bible-api.com/"+encodeURIComponent(t.trim())+"?translation=kjv");
    out.push({t:j.text.replace(/\s+/g," ").trim().slice(0,400),s:"Bible, "+j.reference+" (KJV)",o:"Christianity and Judaism",sec:"sacred",u:"https://www.biblegateway.com/passage/?search="+encodeURIComponent(j.reference)+"&version=KJV"})}catch(e){}}
  try{const j=await jget("https://api.alquran.cloud/v1/search/"+encodeURIComponent(t)+"/all/"+QE[lang]);
    ((j.data&&j.data.matches)||[]).slice(0,12).forEach(m=>out.push({t:m.text.slice(0,400),s:"Qur\u2019an "+m.surah.number+":"+m.numberInSurah+", "+m.surah.englishName,o:"Islam",sec:"sacred",u:"https://quran.com/"+m.surah.number+"/"+m.numberInSurah}))}catch(e){}
  renderRes(out,tk,L("Scripture \u00B7 online","Textes sacrés \u00B7 en ligne","نصوص مقدسة \u00B7 عبر الإنترنت"));
}
const OLL={en:"eng",fr:"fre",ar:"ara"};
async function bookSearch(t,tk){
  const lg=lang==="en"?"":"&languages="+lang,e=encodeURIComponent(t);
  const [g,o,a]=await Promise.all([
    jget("https://gutendex.com/books/?search="+e+lg).catch(()=>null),
    jget("https://openlibrary.org/search.json?limit=6&language="+OLL[lang]+"&fields=key,title,author_name,first_publish_year,cover_i&q="+e).catch(()=>null),
    jget("https://archive.org/advancedsearch.php?q="+e+"+AND+mediatype%3Atexts&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=creator&rows=6&output=json").catch(()=>null)]);
  if(tk!==otk)return;
  const items=[];
  ((g&&g.results)||[]).slice(0,8).forEach(b=>{const u=b.authors&&b.authors[0];items.push({title:b.title,author:u?u.name.split(", ").reverse().join(" "):"",cover:b.formats["image/jpeg"],read:b.formats["text/html"]||"https://www.gutenberg.org/ebooks/"+b.id,page:"https://www.gutenberg.org/ebooks/"+b.id,free:true})});
  ((o&&o.docs)||[]).slice(0,6).forEach(d=>items.push({title:d.title,author:((d.author_name||[""])[0])+(d.first_publish_year?" \u00B7 "+d.first_publish_year:""),cover:d.cover_i?"https://covers.openlibrary.org/b/id/"+d.cover_i+"-M.jpg":null,page:"https://openlibrary.org"+d.key,free:false}));
  ((a&&a.response&&a.response.docs)||[]).slice(0,6).forEach(d=>items.push({title:d.title,author:Array.isArray(d.creator)?d.creator[0]:(d.creator||""),cover:"https://archive.org/services/img/"+d.identifier,read:"https://archive.org/details/"+d.identifier,page:"https://archive.org/details/"+d.identifier,free:true,ia:true}));
  const box=$("ol");box.innerHTML="";
  if(!items.length){status("No books found. Try another word.","Aucun livre trouvé. Essayez un autre mot.","لم يُعثر على كتب. جرّب كلمة أخرى.");return}
  $("os").textContent="";$("oh").textContent=L("Books and novels online","Livres et romans en ligne","كتب وروايات على الإنترنت");$("oh").hidden=false;$("cr").innerHTML=CREDIT.books;$("cr").hidden=false;
  items.forEach(b=>{const d=document.createElement("div");d.className="bk";
    if(b.cover){const im=document.createElement("img");im.src=b.cover;im.alt="";im.loading="lazy";d.appendChild(im)}else{const ph=document.createElement("div");ph.className="ph";d.appendChild(ph)}
    const t2=document.createElement("div"),h=document.createElement("b"),p=document.createElement("span"),l=document.createElement("div");
    h.textContent=b.title;p.textContent=b.author;l.className="lk";
    if(b.free){const r=document.createElement("a");r.href=b.read;r.target="_blank";r.rel="noopener noreferrer";r.textContent=L("Read free","Lire gratuitement","اقرأ مجانًا");l.appendChild(r)}
    const m=document.createElement("a");m.href=b.page;m.target="_blank";m.rel="noopener noreferrer";m.textContent=L("Details","Détails","التفاصيل");l.appendChild(m);
    t2.append(h,p,l);d.appendChild(t2);box.appendChild(d)});
}
const ONLINE={quotes:onlineSearch,books:bookSearch,poems:poemSearch,scripture:scriptureSearch};
function schedOnline(t){clearTimeout(odt);const tk=++otk;$("ol").innerHTML="";$("oh").hidden=true;$("cr").hidden=true;
  if(!t||t.length<3){$("os").textContent="";return}
  if(navigator.onLine===false){status("You are offline. Showing built-in content only.","Vous êtes hors ligne. Seul le contenu intégré est affiché.","أنت غير متصل. يُعرض المحتوى المضمّن فقط.");return}
  status("Searching the world library\u2026","Recherche dans la bibliothèque du monde\u2026","جارٍ البحث في مكتبة العالم\u2026");
  odt=setTimeout(async()=>{try{await ONLINE[src](t,tk)}catch(e){if(tk===otk)status("Online search is not available right now. Showing built-in content only.","La recherche en ligne n’est pas disponible. Seul le contenu intégré est affiché.","البحث عبر الإنترنت غير متاح الآن. يُعرض المحتوى المضمّن فقط.")}},650);
}
function runSearch(){
  const t=q.trim().toLowerCase();$("chips").hidden=src!=="quotes";$("surp").hidden=src!=="quotes";$("q").placeholder=L(...PH[src]);
  if(src!=="quotes"){$("rl").innerHTML="";$("rc").textContent=t?"":L("Type to search.","Tapez pour chercher.","اكتب للبحث.");schedOnline(t);return}
  let r=all;
  if(t)r=r.filter(x=>(x.t+" "+qt(x)+" "+x.s+" "+x.o+" "+secName(x.sec)).toLowerCase().includes(t));
  if(chip>=0)r=r.filter(x=>THEMES[chip][1].test(x.t));
  const box=$("rl");box.innerHTML="";const on=t||chip>=0;
  $("rc").textContent=on?r.length+" "+L("quotations","citations","اقتباسًا"):L("Try a word, a name or a feeling.","Essayez un mot, un nom ou un sentiment.","جرّب كلمة أو اسمًا أو شعورًا.");
  if(on&&!r.length){const e=document.createElement("div");e.className="empty";e.textContent=L("Nothing found yet. Try another word.","Rien trouvé pour l’instant. Essayez un autre mot.","لم يُعثر على شيء. جرّب كلمة أخرى.");box.appendChild(e)}
  if(on)r.forEach((x,k)=>box.appendChild(qcard(x,()=>openStage(r,k,"search",L("Search result","Résultat de recherche","نتيجة البحث")))));
  schedOnline(t||(chip>=0?THEMES[chip][0][0]:""));
}
function renderSrcs(){const c=$("srcs");c.innerHTML="";SRC.forEach(s=>{const b=document.createElement("button");b.className="chip"+(src===s[0]?" on":"");b.textContent=L(...s[1]);b.onclick=()=>{src=s[0];renderSrcs();runSearch()};c.appendChild(b)})}
function renderChips(){const c=$("chips");c.innerHTML="";THEMES.forEach((t,k)=>{const b=document.createElement("button");b.className="chip"+(chip===k?" on":"");b.textContent=L(...t[0]);b.onclick=()=>{chip=chip===k?-1:k;renderChips();runSearch()};c.appendChild(b)})}
/* ---------- guide (offline recommender + optional Claude) ---------- */
const MOODS={
Anxious:[/hope|fear|still|peace|ease|dawn|time/i,["Anxious","Anxieux·se","قلِق"],["Worry is old company. These voices have walked through it.","L’inquiétude est une vieille compagne. Ces voix l’ont traversée.","القلق رفيق قديم. وهذه الأصوات عبرت من خلاله."]],
Tired:[/ease|journey|step|slow|stop|still|hurry|stand/i,["Tired","Fatigué·e","متعَب"],["Rest is part of the road. Here are words for the long way.","Le repos fait partie du chemin. Voici des mots pour la longue route.","الراحة جزء من الطريق. إليك كلمات للدرب الطويل."]],
Grieving:[/life|die|hope|ease|light|fame|remember/i,["Grieving","En deuil","حزين"],["I am sorry you are carrying this. These words keep you company and do not hurry you.","Je suis désolé que vous portiez cela. Ces mots vous tiennent compagnie sans vous presser.","يؤسفني أنك تحمل هذا. هذه الكلمات ترافقك ولا تستعجلك."]],
Hopeful:[/hope|dawn|light|dream|begin|step/i,["Hopeful","Plein d’espoir","متفائل"],["Keep that light close. Here is more of it.","Gardez cette lumière près de vous. En voici davantage.","أبقِ هذا النور قريبًا. وإليك المزيد منه."]],
Lost:[/journey|way|know|wander|step|light|lamp|candle|roam/i,["Lost","Perdu·e","تائه"],["Being lost is often the start of a map. Here are some lamps.","Être perdu est souvent le début d’une carte. Voici quelques lanternes.","التيه كثيرًا ما يكون بداية خريطة. إليك بعض المصابيح."]],
Grateful:[/love|neighbo|world|life|village/i,["Grateful","Reconnaissant·e","ممتنّ"],["Gratitude deserves good company.","La gratitude mérite bonne compagnie.","الامتنان يستحق رفقة طيبة."]],
Angry:[/hatred|justice|free|liberty|surrender|love|never|right/i,["Angry","En colère","غاضب"],["Anger can point to what matters. These voices turn it into action or into peace.","La colère indique ce qui compte. Ces voix la changent en action ou en paix.","الغضب قد يدلّ على ما يهم. وهذه الأصوات تحوّله إلى فعلٍ أو سلام."]],
Curious:[/know|question|wisdom|ask|think|learn|seek|examin/i,["Curious","Curieux·se","فضولي"],["A good question is a lantern. Follow these.","Une bonne question est une lanterne. Suivez celles-ci.","السؤال الجيد فانوس. اتبع هذه."]],
Lonely:[/neighbo|love|together|village|spider|friend/i,["Lonely","Seul·e","وحيد"],["You are not the first to feel this, and you will not be the last.","Vous n’êtes pas le premier à ressentir cela, ni le dernier.","لست أول من شعر بهذا ولن تكون آخرهم."]],
Ambitious:[/bold|courage|fortune|conquer|dream|begin|fall|liberty|step/i,["Ambitious","Ambitieux·se","طموح"],["Aim high, and keep the long view.","Visez haut, et gardez le long terme en vue.","اطمح عاليًا، وانظر بعيدًا."]]};
const KW=[[/anxi|worr|afraid|scared|stress|fear|inquiet|peur|قلق|خوف/i,"Anxious"],[/tired|exhaust|burn|weary|fatigu|تعب|مرهق/i,"Tired"],[/grie|mourn|died|death|loss|deuil|mort|حزن|فقد|موت/i,"Grieving"],[/hope|optimis|espoir|أمل/i,"Hopeful"],[/lost|confus|direction|purpose|perdu|ضائع|تائه/i,"Lost"],[/thank|grate|merci|reconnaiss|شكر|امتنان/i,"Grateful"],[/angry|mad |unfair|rage|colère|غضب/i,"Angry"],[/curious|learn|why|wonder|curieux|فضول|لماذا/i,"Curious"],[/lonel|alone|seul|وحد/i,"Lonely"],[/ambiti|succeed|motivat|goal|courage|start|recommenc|طموح|شجاع/i,"Ambitious"]];
let gmood="";
function guideLocal(text,mood){
  const m=mood||(KW.find(k=>k[0].test(text))||[])[1]||"Curious",re=MOODS[m][0];
  const ws=(text.toLowerCase().match(/[a-z]{4,}/g)||[]);
  const sc=all.map(x=>({x,s:(re.test(x.t)?2:0)+ws.filter(w=>x.t.toLowerCase().includes(w)||x.s.toLowerCase().includes(w)).length*3+(x.t.length<110?.5:0)+Math.random()*.4})).sort((p,q)=>q.s-p.s);
  const out=[],seen=new Set();for(const e of sc){if(out.length>=3)break;if(seen.has(e.x.o))continue;seen.add(e.x.o);out.push(e.x)}
  return{m,out,say:MOODS[m][3][LI[lang]]};
}
const LNAME={en:"English",fr:"French",ar:"Arabic"};
const sysPrompt=()=>"You are Manara's guide, a warm, well-read companion in a book of quotations. Suggest two or three real quotations or passages from scripture, history, literature, philosophy or proverbs that fit what the person shares. Give the author and source for each. Never invent a quotation or an attribution; if you are unsure, say it is attributed or paraphrased. Add one short reflection question. Stay under 170 words, plain text, no markdown. Reply in "+LNAME[lang]+". You are not a medical professional; if someone seems to be in crisis, gently encourage them to contact local emergency services or someone they trust.";
let hist=[];
async function askAI(text){
  const key=localStorage.getItem("manara.key");hist.push({role:"user",content:text});while(hist.length>5)hist.splice(0,2);
  try{const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:"claude-sonnet-5-5",max_tokens:600,system:sysPrompt(),messages:hist})});
    if(!r.ok)throw new Error(r.status);const j=await r.json();const o=j.content.filter(c=>c.type==="text").map(c=>c.text).join("\n");hist.push({role:"assistant",content:o});return o}
  catch(e){hist.pop();throw e}
}
async function guideAsk(){
  const text=$("gin").value.trim()||gmood;if(!text)return;
  const g=guideLocal($("gin").value.trim(),gmood),box=$("gout");box.innerHTML="";
  const say=document.createElement("p");say.className="say";say.textContent=g.say;box.appendChild(say);
  if(localStorage.getItem("manara.key")){const ai=document.createElement("div");ai.className="ai";ai.textContent=L("Claude is thinking\u2026","Claude réfléchit\u2026","Claude يفكّر\u2026");box.appendChild(ai);
    askAI(text).then(o=>{ai.textContent="";const l=document.createElement("b");l.textContent="Claude";ai.append(l,document.createTextNode("\n"+o))}).catch(()=>{ai.textContent=L("The AI guide could not be reached. Check your key and connection.","Le guide IA est injoignable. Vérifiez votre clé et votre connexion.","تعذّر الوصول إلى الدليل الذكي. تحقق من المفتاح والاتصال.")})}
  const h=document.createElement("div");h.className="rc";h.textContent=L("From Manara","De Manara","من منارة");box.appendChild(h);
  g.out.forEach((x,k)=>box.appendChild(qcard(x,()=>openStage(g.out,k,"guide","Guide \u00B7 "+L(...MOODS[g.m][1])))));
  const rf=document.createElement("p");rf.className="about";rf.textContent=L("Reflect: ","Réfléchissez : ","تأمّل: ")+prompt_(g.out[0].sec);box.appendChild(rf);
}
function renderMoods(){const c=$("gmoods");c.innerHTML="";Object.keys(MOODS).forEach(m=>{const b=document.createElement("button");b.className="chip"+(gmood===m?" on":"");b.textContent=L(...MOODS[m][1]);b.onclick=()=>{gmood=gmood===m?"":m;renderMoods();if(gmood)guideAsk()};c.appendChild(b)})}
function keyLabel(){$("gkeyb").textContent=localStorage.getItem("manara.key")?L("Claude connected","Claude connecté","Claude متصل"):L("Connect Claude (optional)","Connecter Claude (facultatif)","ربط Claude (اختياري)")}
/* ---------- sounds (synthesised, no files) ---------- */
const SN=["off","sea","deep","choir","chant","bowls"];
const SNL={sea:["Sea","Mer","البحر"],deep:["Deep calm","Calme profond","سكون عميق"],choir:["Choir","Chœur","جوقة"],chant:["Chant","Chant","ترتيل"],bowls:["Bowls","Bols","أجراس"]};
const SOUND_KINDS=SN.slice(1);
const SOUND_PRESETS=[
  {id:"quiet",label:["Quiet","Silence","هدوء"],layers:{}},
  {id:"sea",label:["Open sea","Mer ouverte","البحر المفتوح"],layers:{sea:[true,42,55]}},
  {id:"night",label:["Night reading","Lecture nocturne","قراءة ليلية"],layers:{deep:[true,38,38],bowls:[true,20,50]}},
  {id:"reflection",label:["Reflection","Réflexion","تأمّل"],layers:{choir:[true,20,36],chant:[true,12,30]}}
];
const soundLayers=(()=>{const savedMix=lsGet("manara.atmosphere",{});
  return Object.fromEntries(SOUND_KINDS.map(kind=>{const v=savedMix[kind]||{};return[kind,{
    enabled:false,volume:Number.isFinite(+v.volume)?Math.max(0,Math.min(100,+v.volume)):36,
    intensity:Number.isFinite(+v.intensity)?Math.max(0,Math.min(100,+v.intensity)):50
  }]}))
})();
const engines=new Map();
let sk="off",activePreset="";
function saveSoundMix(){lsSet("manara.atmosphere",Object.fromEntries(SOUND_KINDS.map(k=>[k,{volume:soundLayers[k].volume,intensity:soundLayers[k].intensity}])))}
function setEngineMix(kind){
  const e=engines.get(kind);if(!e)return;const state=soundLayers[kind],now=e.C.currentTime;
  e.master.gain.setTargetAtTime(state.enabled?state.volume/100*.32:0,now,.18);
  e.wet.gain.setTargetAtTime(.12+state.intensity/100*.58,now,.25);
  e.lp.frequency.setTargetAtTime(500+state.intensity*26,now,.25);
}
function stopEng(kind){
  const e=engines.get(kind);if(!e)return;engines.delete(kind);e.timers.forEach(clearInterval);
  try{e.master.gain.setTargetAtTime(0,e.C.currentTime,.25)}catch(x){}
  setTimeout(()=>{e.nodes.forEach(n=>{try{n.stop()}catch(x){}});e.C.close().catch(()=>{})},1200)
}
function reportAudioFailure(error){
  console.error("Manara audio could not start:",error);
  $("audio-status").textContent=L("Audio could not start on this device.","Le son n’a pas pu démarrer sur cet appareil.","تعذّر تشغيل الصوت على هذا الجهاز.")
}
function soundStatus(){
  const active=SOUND_KINDS.filter(k=>soundLayers[k].enabled);
  const label=active.length===0?L("Sound","Son","الصوت"):active.length===1?L(...SNL[active[0]]):L("Studio · "+active.length,"Studio · "+active.length,"الاستوديو · "+active.length);
  $("snd").textContent=label;$("snd").setAttribute("aria-label",L("Sound controls","Commandes audio","عناصر التحكم بالصوت"));
  $("snd").classList.toggle("on",active.length>0);
  $("audio-status").textContent=active.length?L("Playing: ","En cours : ","قيد التشغيل: ")+active.map(k=>L(...SNL[k])).join(", "):L("All sound layers are off.","Toutes les ambiances sont désactivées.","كل الطبقات الصوتية متوقفة.");
}
function clearPresetSelection(){
  activePreset="";
  document.querySelectorAll("#studio-presets button").forEach(b=>{b.classList.remove("on");b.setAttribute("aria-pressed","false")})
}
function setLayerEnabled(kind,enabled){
  const state=soundLayers[kind];state.enabled=enabled;let failure=null;
  if(enabled){
    try{if(!engines.has(kind))startEng(kind);else setEngineMix(kind)}
    catch(error){state.enabled=false;stopEng(kind);failure=error}
  }else stopEng(kind);
  if(enabled)sk=kind;else if(sk===kind)sk=SOUND_KINDS.find(k=>soundLayers[k].enabled)||"off";
  clearPresetSelection();
  const toggle=document.querySelector('#audio-layers [data-kind="'+kind+'"] .audio-toggle button');
  if(toggle){toggle.classList.toggle("on",state.enabled);toggle.textContent=state.enabled?L("On","Activé","مفعّل"):L("Off","Désactivé","متوقف");toggle.setAttribute("aria-pressed",String(state.enabled))}
  saveSoundMix();soundStatus();if(failure)reportAudioFailure(failure)
}
function applySoundPreset(preset){
  activePreset=preset.id;let failure=null;
  for(const kind of SOUND_KINDS){
    const values=preset.layers[kind],state=soundLayers[kind];
    state.enabled=!!values;
    if(values){state.volume=values[1];state.intensity=values[2]}
    if(state.enabled){try{if(!engines.has(kind))startEng(kind);else setEngineMix(kind)}
      catch(error){state.enabled=false;stopEng(kind);failure=error}}
    else stopEng(kind);
  }
  const active=SOUND_KINDS.filter(k=>soundLayers[k].enabled);sk=active.length===1?active[0]:"off";
  saveSoundMix();renderAtmosphere();soundStatus();if(failure)reportAudioFailure(failure)
}
function renderAtmosphere(){
  const presets=$("studio-presets");presets.innerHTML="";
  SOUND_PRESETS.forEach(p=>{const b=document.createElement("button");b.className="chip"+(activePreset===p.id?" on":"");b.textContent=L(...p.label);b.setAttribute("aria-pressed",String(activePreset===p.id));b.onclick=()=>applySoundPreset(p);presets.appendChild(b)});
  const grid=$("audio-layers");grid.innerHTML="";
  SOUND_KINDS.forEach(kind=>{
    const state=soundLayers[kind],card=document.createElement("section");card.className="audio-layer";card.dataset.kind=kind;
    const top=document.createElement("div"),name=document.createElement("strong"),toggle=document.createElement("button");
    top.className="audio-toggle";name.textContent=L(...SNL[kind]);toggle.type="button";toggle.className="chip"+(state.enabled?" on":"");
    toggle.textContent=state.enabled?L("On","Activé","مفعّل"):L("Off","Désactivé","متوقف");toggle.setAttribute("aria-pressed",String(state.enabled));
    toggle.onclick=()=>setLayerEnabled(kind,!soundLayers[kind].enabled);top.append(name,toggle);card.appendChild(top);
    [["volume","Volume","Volume","مستوى الصوت"],["intensity","Intensity","Intensité","الشدة"]].forEach(([key,en,fr,ar])=>{
      const label=document.createElement("label"),title=document.createElement("span"),out=document.createElement("output"),input=document.createElement("input");
      label.className="audio-control";title.textContent=L(en,fr,ar);input.type="range";input.min="0";input.max="100";input.value=state[key];input.setAttribute("aria-label",L(en,fr,ar));
      out.textContent=state[key]+"%";label.append(title,out,input);input.oninput=()=>{state[key]=Number(input.value);out.textContent=state[key]+"%";clearPresetSelection();saveSoundMix();setEngineMix(kind)};
      card.appendChild(label)
    });
    grid.appendChild(card)
  })
}
function sndLabel(){soundStatus()}
function startEng(kind){
  const C=new(window.AudioContext||window.webkitAudioContext)(),master=C.createGain(),nodes=[],timers=[];
  master.gain.value=0;
  const dl=C.createDelay(1.5),fb=C.createGain(),lp=C.createBiquadFilter(),wet=C.createGain();
  dl.delayTime.value=.42;fb.gain.value=.5;lp.type="lowpass";lp.frequency.value=1500;wet.gain.value=.45;
  dl.connect(fb);fb.connect(lp);lp.connect(dl);dl.connect(wet);wet.connect(C.destination);master.connect(C.destination);master.connect(dl);
  engines.set(kind,{C,master,nodes,timers,wet,lp});
  if(C.state==="suspended")C.resume().catch(error=>{if(engines.get(kind)?.C===C){setLayerEnabled(kind,false);reportAudioFailure(error)}});
  const osc=(type,f,g,dest)=>{const o=C.createOscillator(),v=C.createGain();o.type=type;o.frequency.value=f;v.gain.value=g;o.connect(v);v.connect(dest);o.start();nodes.push(o);return{o,v}};
  const lfo=(r,d,p)=>{const o=C.createOscillator(),g=C.createGain();o.frequency.value=r;g.gain.value=d;o.connect(g);g.connect(p);o.start();nodes.push(o)};
  const voice=(f,g,dest)=>{const src=C.createGain(),oo=[];[-7,0,7].forEach(d=>{const o=C.createOscillator();o.type="sawtooth";o.frequency.value=f;o.detune.value=d;o.connect(src);o.start();nodes.push(o);oo.push(o)});
    const out=C.createGain();out.gain.value=g;[[700,8,1],[1150,10,.5],[2600,12,.25]].forEach(a=>{const b=C.createBiquadFilter();b.type="bandpass";b.frequency.value=a[0];b.Q.value=a[1];const v=C.createGain();v.gain.value=a[2];src.connect(b);b.connect(v);v.connect(out)});
    out.connect(dest);lfo(.07+Math.random()*.05,g*.6,out.gain);oo.forEach(o=>lfo(4.8+Math.random(),f*.006,o.frequency));return oo};
  if(kind==="sea"){const b=C.createBuffer(1,C.sampleRate*3,C.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}
    const s=C.createBufferSource();s.buffer=b;s.loop=true;const f=C.createBiquadFilter();f.type="lowpass";f.frequency.value=520;const g=C.createGain();g.gain.value=.25;s.connect(f);f.connect(g);g.connect(master);s.start();nodes.push(s);lfo(.09,.14,g.gain)}
  else if(kind==="deep"){[[55,.28],[82.4,.16],[110,.1],[164.8,.05]].forEach(a=>{const x=osc("sine",a[0],a[1],master);lfo(.05+Math.random()*.05,a[1]*.3,x.v.gain)})}
  else if(kind==="choir"){[146.8,220,293.7,349.2].forEach(f=>voice(f,.07,master));osc("sine",73.4,.12,master)}
  else if(kind==="chant"){const sc=[146.8,164.8,174.6,196,220,246.9,261.6,293.7];osc("sine",73.4,.14,master);osc("sine",110,.07,master);const v=voice(220,.1,master);let k=4;
    timers.push(setInterval(()=>{k=Math.max(0,Math.min(sc.length-1,k+[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)]));v.forEach(o=>o.frequency.setTargetAtTime(sc[k],C.currentTime,.35))},4800))}
  else{const base=[261.6,293.7,329.6,392,440,523.3];const strike=()=>{const f=base[Math.floor(Math.random()*base.length)]/(Math.random()<.4?2:1);
    [1,2.76,5.4].forEach((m,i)=>{const o=C.createOscillator(),g=C.createGain(),t=C.currentTime;o.type="sine";o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16/(i+1),t+.02);g.gain.exponentialRampToValueAtTime(.0005,t+9);o.connect(g);g.connect(master);o.start(t);o.stop(t+9.5)})};
    strike();timers.push(setInterval(strike,5200))}
  setEngineMix(kind)
}
/* ---------- daily reminder ---------- */
const LN=()=>window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.LocalNotifications;
let ns=Object.assign({on:false,time:"08:00",last:""},lsGet("manara.notif",{}));
const saveNs=()=>lsSet("manara.notif",ns);
function dailyFor(off){const d=new Date();d.setDate(d.getDate()+off);return all[Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%all.length]}
const nbody=x=>"\u201C"+qt(x)+"\u201D \u2014 "+x.s;
async function schedule(){const ln=LN();if(!ln)return;
  try{await ln.cancel({notifications:Array.from({length:40},(_,i)=>({id:i+1}))})}catch(e){}
  if(!ns.on)return;const hm=ns.time.split(":").map(Number),ls=[];
  for(let i=0;i<30;i++){const at=new Date();at.setDate(at.getDate()+i);at.setHours(hm[0],hm[1],0,0);if(at<=new Date())continue;ls.push({id:i+1,title:"Manara",body:nbody(dailyFor(i)),schedule:{at,allowWhileIdle:true}})}
  try{await ln.schedule({notifications:ls})}catch(e){}}
async function webNotify(){
  try{if(window.Notification&&Notification.permission==="granted"){const o={body:nbody(dailyFor(0)),icon:"icons/icon-192.png",tag:"daily"};
    const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(reg&&reg.showNotification)reg.showNotification("Manara",o);else new Notification("Manara",o);return true}}catch(e){}return false}
function webCheck(){if(LN()||!ns.on)return;const n=new Date(),k=n.toDateString(),hm=ns.time.split(":").map(Number);
  if(ns.last!==k&&(n.getHours()>hm[0]||(n.getHours()===hm[0]&&n.getMinutes()>=hm[1]))){ns.last=k;saveNs();webNotify()}}
async function setNotif(on){
  if(on){let ok=false;const ln=LN();
    if(ln){try{ok=(await ln.requestPermissions()).display==="granted"}catch(e){}}else if(window.Notification){try{ok=(await Notification.requestPermission())==="granted"}catch(e){}}
    ns.on=ok;$("nstat").textContent=ok?L("Daily reminder is on.","Le rappel quotidien est activé.","تم تفعيل التذكير اليومي."):L("Permission was not granted. You can allow notifications in your device settings.","L’autorisation n’a pas été accordée. Vous pouvez autoriser les notifications dans les réglages de l’appareil.","لم يتم منح الإذن. يمكنك السماح بالإشعارات من إعدادات الجهاز.")}
  else{ns.on=false;$("nstat").textContent=L("Daily reminder is off.","Le rappel quotidien est désactivé.","التذكير اليومي متوقف.")}
  saveNs();renderSettings();schedule();
}
function renderSettings(){
  renderReaderSettings();renderAtmosphere();
  const lc=$("langs");lc.innerHTML="";[["en","English"],["fr","Français"],["ar","العربية"]].forEach(l=>{const b=document.createElement("button");b.className="chip"+(lang===l[0]?" on":"");b.textContent=l[1];b.onclick=()=>setLang(l[0]);lc.appendChild(b)});
  const nb=$("non");nb.textContent=ns.on?L("On","Activé","مفعّل"):L("Off","Désactivé","متوقف");nb.classList.toggle("on",ns.on);$("ntime").value=ns.time;
  $("ntest").textContent=L("Send a test","Envoyer un test","إرسال اختبار");
  $("ver").textContent="Manara v4.0 \u00B7 "+(BUILD.indexOf("__")===0?"web preview":"build "+BUILD);
  soundStatus();
}
/* ---------- home: featured voice ---------- */
let fk=Math.max(0,FEAT.findIndex(e=>e.a.slug==="marcus-aurelius")),ftk=0;
async function featShow(){
  const e=FEAT[fk%FEAT.length],tk=++ftk,f=$("feat");f.classList.add("out");
  await new Promise(r=>setTimeout(r,350));if(tk!==ftk)return;
  $("fq").textContent="\u201C"+qt(e.q)+"\u201D";$("fn").textContent=e.a.name+" \u00B7 "+e.a.yrs;
  const fi=$("fi");fi.style.backgroundImage="";fi.innerHTML=medal(e.a.emb);
  const u=await portraitURL(e.a);if(tk!==ftk)return;
  if(u){fi.style.backgroundImage='url("'+u+'")';fi.innerHTML=""}
  f.classList.remove("out");
}
/* ---------- language switching ---------- */
function applyLang(){
  document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i]").forEach(e=>e.textContent=T(e.dataset.i));
  document.querySelectorAll("[data-p]").forEach(e=>e.placeholder=T(e.dataset.p));
  document.querySelectorAll("[data-a]").forEach(e=>e.setAttribute("aria-label",T(e.dataset.a)));
  document.title=L("Manara: Words that light the way","Manara : Des mots qui éclairent le chemin","منارة: كلمات تضيء الدرب");
  renderReaderSettings();sndLabel();keyLabel();
}
function relang(){
  applyLang();renderExplore();renderChips();renderSrcs();renderMoods();renderSettings();renderSaved();runSearch();featShow();
  if(view==="stage"){ctx=origin==="today"?todayCtx():ctx;stage(true)}else theme(document.body.dataset.t);
}
function setLang(l){lang=l;try{localStorage.setItem("manara.lang",l)}catch(e){}relang();schedule()}
/* ---------- wiring ---------- */
$("enter").onclick=()=>openStage([daily],0,"today",todayCtx());
$("gosearch").onclick=()=>{show("search");runSearch()};
$("feat").onclick=()=>{const e=FEAT[fk%FEAT.length];openStage([e.q],0,"home",e.a.name)};
$("brand").onclick=()=>show("home");
$("setb").onclick=()=>{renderSettings();show("settings")};
$("back").onclick=()=>{if(origin==="explore")show("explore");else if(origin==="search")show("search");else if(origin==="saved"){renderSaved();show("saved")}else if(origin==="guide")show("guide");else show("home")};
document.querySelectorAll(".nav button").forEach(b=>b.onclick=()=>{const v=b.dataset.v;
  if(v==="today")openStage([daily],0,"today",todayCtx());
  else{if(v==="explore")renderExplore();if(v==="saved")renderSaved();if(v==="search")runSearch();show(v)}});
const step=d=>{idx=(idx+d+list.length)%list.length;stage(true)};
$("next").onclick=()=>step(1);$("prev").onclick=()=>step(-1);
$("another").onclick=()=>{const x=all[Math.floor(Math.random()*all.length)];list=[x];idx=0;ctx=L("Another light","Une autre lumière","نورٌ آخر")+" \u00B7 "+secName(x.sec);stage(true)};
$("sv").onclick=()=>{const x=list[idx];saved.has(x.t)?saved.delete(x.t):saved.set(x.t,x);persist();stage(false)};
$("cp").onclick=async()=>{const x=list[idx];try{await navigator.clipboard.writeText("\u201C"+qt(x)+"\u201D \u2014 "+x.s);$("cp").textContent=L("Copied","Copié","تم النسخ")}catch(e){$("cp").textContent=L("Copy failed","Échec de la copie","تعذّر النسخ")}setTimeout(()=>$("cp").textContent=L("Copy","Copier","نسخ"),1500)};
async function cardPng(x){
  const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");
  const n=eff()==="night",p=PAL[x.sec][n?"n":"d"];g.fillStyle=p[0];g.fillRect(0,0,W,H);
  [[.2,.2],[.85,.35],[.3,.85],[.8,.9]].forEach((o,i)=>{const gr=g.createRadialGradient(W*o[0],H*o[1],0,W*o[0],H*o[1],760);gr.addColorStop(0,p[i+1]+"e6");gr.addColorStop(1,p[i+1]+"00");g.fillStyle=gr;g.fillRect(0,0,W,H)});
  const fg=n?"#f6efe0":"#2a2118",ac=n?PAL[x.sec].an:PAL[x.sec].ad;
  g.textAlign="center";g.direction=lang==="ar"?"rtl":"ltr";g.fillStyle=ac;g.font="700 150px Amiri,serif";g.fillText("\u0645\u0646\u0627\u0631\u0629",W/2,230);
  g.fillStyle=fg;g.font=(lang==="ar"?"500 74px Amiri":"italic 500 70px 'Cormorant Garamond'")+",Georgia,serif";
  const words=("\u201C"+qt(x)+"\u201D").split(" "),lines=[];let cur="";
  words.forEach(w=>{const t=cur?cur+" "+w:w;if(g.measureText(t).width>860){lines.push(cur);cur=w}else cur=t});lines.push(cur);
  const y0=H/2-(lines.length*86)/2+40;lines.forEach((l,i)=>g.fillText(l,W/2,y0+i*86));
  g.fillStyle=ac;g.font="500 38px Jost,Amiri,sans-serif";g.fillText(x.s.length>60?x.s.slice(0,58)+"\u2026":x.s,W/2,y0+lines.length*86+50);
  g.fillStyle=fg;g.globalAlpha=.6;g.font="400 30px Jost,Amiri,sans-serif";g.fillText("Manara \u00B7 "+L("Words that light the way","Des mots qui éclairent le chemin","كلمات تضيء الدرب"),W/2,H-70);
  return new Promise(r=>c.toBlob(r,"image/png"));
}
$("sh").onclick=async()=>{const x=list[idx];$("sh").textContent="\u2026";try{const blob=await cardPng(x),f=new File([blob],"manara-quote.png",{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:"Manara"});else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="manara-quote.png";a.click()}}catch(e){}$("sh").textContent=L("Share card","Carte à partager","بطاقة للمشاركة")};
$("pt").onclick=()=>$("ptf").click();
$("ptf").onchange=async e=>{const f=e.target.files[0];e.target.value="";const x=list[idx],a=x&&au(x);if(!f||!a)return;await pput("p:"+a.slug,await shrink(f));delete pcache[a.slug];loadPortrait(x)};
$("ptx").onclick=async()=>{const x=list[idx],a=x&&au(x);if(!a)return;await pput("p:"+a.slug,null);delete pcache[a.slug];loadPortrait(x)};
$("note").oninput=e=>{const x=list[idx];if(!x)return;const v=e.target.value;if(v.trim())notes[x.t]=v;else delete notes[x.t];lsSet("manara.notes",notes)};
$("q").oninput=e=>{q=e.target.value;runSearch()};
$("reader-size").oninput=e=>{reader.size=Number(e.target.value);saveReaderSettings()};
$("reader-leading").oninput=e=>{reader.leading=Number(e.target.value);saveReaderSettings()};
$("reader-serif").onclick=()=>{reader.font="serif";saveReaderSettings()};
$("reader-sans").onclick=()=>{reader.font="sans";saveReaderSettings()};
$("reader-reset").onclick=()=>{Object.assign(reader,READER_DEFAULT);saveReaderSettings()};
$("surp").onclick=surprise;
$("mode").onclick=()=>{pref={auto:"day",day:"night",night:"auto"}[pref];try{localStorage.setItem("manara.mode",pref)}catch(e){}renderExplore();theme(document.body.dataset.t)};
mq.addEventListener("change",()=>{if(pref==="auto"){renderExplore();theme(document.body.dataset.t)}});
$("snd").onclick=()=>{const next=SN[(SN.indexOf(sk)+1)%SN.length];SOUND_KINDS.forEach(kind=>setLayerEnabled(kind,false));sk=next;if(next!=="off")setLayerEnabled(next,true);else sndLabel()};
$("gask").onclick=guideAsk;$("gin").onkeydown=e=>{if(e.key==="Enter")guideAsk()};
$("gkeyb").onclick=()=>{$("gkeyp").hidden=!$("gkeyp").hidden};
$("gks").onclick=()=>{const k=$("gkey").value.trim();if(k){try{localStorage.setItem("manara.key",k)}catch(e){}$("gkey").value="";keyLabel()}};
$("gkr").onclick=()=>{try{localStorage.removeItem("manara.key")}catch(e){}keyLabel()};
$("non").onclick=()=>setNotif(!ns.on);
$("ntime").onchange=e=>{ns.time=e.target.value||"08:00";ns.last="";saveNs();schedule()};
$("ntest").onclick=async()=>{if(LN()){try{await LN().schedule({notifications:[{id:99,title:"Manara",body:nbody(dailyFor(0)),schedule:{at:new Date(Date.now()+3000)}}]})}catch(e){}}else if(!(await webNotify()))$("nstat").textContent=L("Turn the reminder on first and allow notifications.","Activez d’abord le rappel et autorisez les notifications.","فعّل التذكير أولًا واسمح بالإشعارات.")};
addEventListener("pointermove",e=>{const b=document.body.style;b.setProperty("--px",(e.clientX/innerWidth-.5).toFixed(3));b.setProperty("--py",(e.clientY/innerHeight-.5).toFixed(3))},{passive:true});
document.addEventListener("keydown",e=>{if(view!=="stage"||e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")return;if(list.length>1){if(e.key==="ArrowRight")step(lang==="ar"?-1:1);if(e.key==="ArrowLeft")step(lang==="ar"?1:-1)}});
setInterval(()=>{if(view==="home"){fk++;featShow()}},9000);
setInterval(webCheck,60000);
let dip;addEventListener("beforeinstallprompt",e=>{e.preventDefault();dip=e;$("inst").hidden=false});
addEventListener("appinstalled",()=>{$("inst").hidden=true});
$("inst").onclick=async()=>{if(dip){dip.prompt();await dip.userChoice;dip=null;$("inst").hidden=true}};
if(/iphone|ipad/i.test(navigator.userAgent)&&!navigator.standalone)$("hint").hidden=false;
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
applyLang();renderExplore();renderChips();renderSrcs();renderMoods();renderSettings();runSearch();show("home");featShow();schedule();webCheck();
