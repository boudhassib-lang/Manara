const lv=ts=>ts.map(t=>{const r=t*Math.PI/180,x=(50+27*Math.cos(r)).toFixed(1),y=(50+27*Math.sin(r)).toFixed(1);return `<ellipse cx='${x}' cy='${y}' rx='4' ry='9' transform='rotate(${t} ${x} ${y})'/>`}).join("");
const LA=[105,125,145,165,185,205,225,245];
const star=Array.from({length:16},(_,k)=>{const r=k%2?11:31,a=k*Math.PI/8-Math.PI/2;return (50+r*Math.cos(a)).toFixed(1)+","+(50+r*Math.sin(a)).toFixed(1)}).join(" ");
const EMB={
laurel:`<g class='e'>${lv(LA)}${lv(LA.map(t=>180-t))}<circle cx='50' cy='50' r='7'/></g>`,
star:`<g class='e'><polygon points='${star}'/></g>`,
flame:`<g class='e'><path d='M50 14C62 34 78 44 74 64C72 80 60 88 50 88C38 88 26 80 26 64C26 52 36 46 40 34C46 40 48 28 50 14Z'/></g>`,
column:`<g class='e'><rect x='28' y='20' width='44' height='8'/><rect x='34' y='28' width='32' height='4'/><rect x='36' y='32' width='6' height='44'/><rect x='47' y='32' width='6' height='44'/><rect x='58' y='32' width='6' height='44'/><rect x='30' y='76' width='40' height='6'/><rect x='24' y='82' width='52' height='6'/></g>`,
book:`<g class='e'><path d='M50 30C40 22 24 22 14 26V74C24 70 40 70 50 78C60 70 76 70 86 74V26C76 22 60 22 50 30Z'/></g>`,
quill:`<g class='e'><path d='M78 16C52 22 34 44 28 74L22 84L34 80C40 74 44 70 46 62C62 58 76 40 78 16Z'/></g>`,
scroll:`<g class='e'><rect x='26' y='28' width='48' height='44' rx='3'/><circle cx='26' cy='50' r='10'/><circle cx='74' cy='50' r='10'/></g>`,
tree:`<g class='e'><rect x='46' y='50' width='8' height='34'/><circle cx='50' cy='36' r='22'/></g>`,
lyre:`<g class='s'><path d='M30 22C20 50 30 70 50 78C70 70 80 50 70 22M38 30V74M50 30V78M62 30V74'/></g>`,
wave:`<g class='s'><path d='M14 38Q26 24 38 38T62 38T86 38M14 54Q26 40 38 54T62 54T86 54M14 70Q26 56 38 70T62 70T86 70'/></g>`};
const DEF={sacred:"book",history:"column",lit:"quill",myth:"flame",phil:"column",prov:"tree",saved:"star"};
const medal=e=>`<svg viewBox='0 0 100 100' class='medal' aria-hidden='true'><circle class='o' cx='50' cy='50' r='47'/><circle class='i' cx='50' cy='50' r='41'/>${EMB[e]||EMB.star}</svg>`;
