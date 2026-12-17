const BG=(()=>{
const c=document.getElementById("bg"),x=c.getContext("2d");
const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let W,H,cur=null,from=null,tgt=null,k=1,raf=0;
const hex=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function size(){W=c.width=Math.ceil(innerWidth/3);H=c.height=Math.ceil(innerHeight/3);if(rm)draw(0)}
function draw(t){
  if(k<1){k=Math.min(1,k+.018);const e=k*k*(3-2*k);cur=from.map((col,i)=>mix(col,tgt[i],e))}
  x.fillStyle="rgb("+cur[0].map(Math.round)+")";x.fillRect(0,0,W,H);
  for(let i=1;i<5;i++){
    const a=t*.00011*(i+1)+i*1.7,cx=W*(.5+.4*Math.sin(a*1.3+i)),cy=H*(.5+.36*Math.cos(a+i*2)),r=Math.max(W,H)*(.55+.12*Math.sin(a*2));
    const g=x.createRadialGradient(cx,cy,0,cx,cy,r),col=cur[i].map(Math.round);
    g.addColorStop(0,"rgba("+col+",.9)");g.addColorStop(1,"rgba("+col+",0)");x.fillStyle=g;x.fillRect(0,0,W,H);
  }
}
function loop(t){draw(t);raf=requestAnimationFrame(loop)}
function set(p){const n=p.map(hex);if(!cur){cur=from=tgt=n;k=1}else{from=cur;tgt=n;k=0}
  if(rm){k=1;cur=n;draw(0)}else if(!raf)raf=requestAnimationFrame(loop)}
addEventListener("resize",size);size();
return{set};
})();
