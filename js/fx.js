const FX=(()=>{
const c=document.getElementById("fx"),x=c.getContext("2d");
const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const cfg={sacred:["twinkle","#f1e6c8",90],history:["dust","#f6d7a0",60],lit:["fly","#ffe9a8",34],myth:["ember","#e0723a",70],phil:["mist","#ffffff",9],prov:["seed","#fff3d6",55],saved:["twinkle","#e6c35c",60]};
let W,H,mode="twinkle",col="#fff",ps=[],raf=0;
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)}
const mk=()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.6,v:Math.random()*.6+.2,ph:Math.random()*6.28,s:Math.random()*.003+.0008});
function glow(px,py,r,a){const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,rgba(col,a));g.addColorStop(1,rgba(col,0));x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,6.283);x.fill()}
function tick(t){
x.clearRect(0,0,W,H);
for(const p of ps){
if(mode==="twinkle"){p.y-=p.v*.04;if(p.y<-5)p.y=H+5;x.globalAlpha=.25+.75*Math.abs(Math.sin(t*p.s+p.ph));x.fillStyle=col;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()}
else if(mode==="dust"){p.x+=p.v*.35;p.y+=Math.sin(t*.001+p.ph)*.15;if(p.x>W+5)p.x=-5;x.globalAlpha=.35;x.fillStyle=col;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()}
else if(mode==="fly"){p.x+=Math.cos(t*.0006+p.ph)*.5;p.y+=Math.sin(t*.0008+p.ph)*.4;x.globalAlpha=1;glow(p.x,p.y,p.r*7,.35+.35*Math.sin(t*.002+p.ph))}
else if(mode==="ember"){p.y-=p.v*1.1;p.x+=Math.sin(t*.002+p.ph)*.5;if(p.y<-10){p.y=H+10;p.x=Math.random()*W}x.globalAlpha=Math.min(1,p.y/H+.2)*.9;x.fillStyle=col;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()}
else if(mode==="mist"){p.x+=p.v*.3;if(p.x>W+p.r)p.x=-p.r;x.globalAlpha=1;glow(p.x,p.y,p.r,.09)}
else{p.x+=p.v*.8;p.y+=Math.sin(t*.002+p.ph)*.6-.1;if(p.x>W+5){p.x=-5;p.y=Math.random()*H}if(p.y<-5)p.y=H+5;x.globalAlpha=.6;x.fillStyle=col;x.beginPath();x.ellipse(p.x,p.y,p.r*1.6,p.r*.7,Math.sin(t*.001+p.ph),0,6.283);x.fill()}
}
x.globalAlpha=1;
if(!rm)raf=requestAnimationFrame(tick);
}
function set(id){const k=cfg[id]||cfg.saved;mode=k[0];col=document.body.dataset.m==="day"?getComputedStyle(document.body).getPropertyValue("--ac").trim():k[1];size();ps=Array.from({length:k[2]},mk);
if(mode==="mist")ps.forEach(p=>{p.r=120+Math.random()*180;p.v=.15+Math.random()*.2});
cancelAnimationFrame(raf);tick(0)}
addEventListener("resize",()=>{size()});
return{set};
})();
