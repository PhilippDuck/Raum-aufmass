// Räume zu Etagen und Etagen zum Haus zusammensetzen. Reine Rechnung, Längen in cm, y nach unten.
// joins: {id,k:'tuer',a,ao,b,bo,t} Tür an Tür mit Wanddicke t; {k:'treppe',a,ao,b,bo} gleiche Treppe übereinander;
//        {k:'wand',a,ao,b,bo} gleiche Wand übereinander (ao/bo = Anfangsecke der Wand)
const Haus=(()=>{
const hyp=Math.hypot;
function anker(r,k,o){const e=k==='wand'?{a:o,d:0,w:0}:r.ops.find(x=>x.id===o);if(!e)return null;const i=r.pts.findIndex(p=>p.id===e.a);if(i<0)return null;
 if(k==='treppe'){// Mitte der Wendeseite, unabhängig davon, an welcher Wand die Treppe eingetragen wurde
  const p=r.pts[i],q=r.pts[(i+1)%r.pts.length],g=Math.atan2(q.y-p.y,q.x-p.x),B=e.w,T=e.len||B*1.4,[S,D]=[[B/2,0],[T,B/2],[B/2,T],[0,B/2]][e.rot||0],m=auf({x:p.x,y:p.y,g},(e.d||0)+S,(e.e||0)+D);return{x:m.x,y:m.y,g:g+(e.rot||0)*Math.PI/2,w:B}}
 const p=r.pts[i],q=r.pts[(i+1)%r.pts.length],l=hyp(q.x-p.x,q.y-p.y)||1,s=(e.d||0)+(e.w||0)/2;return{x:p.x+(q.x-p.x)*s/l,y:p.y+(q.y-p.y)*s/l,g:Math.atan2(q.y-p.y,q.x-p.x),w:e.w||0}}
const auf=(T,x,y)=>({x:T.x+x*Math.cos(T.g)-y*Math.sin(T.g),y:T.y+x*Math.sin(T.g)+y*Math.cos(T.g)});
const norm=g=>Math.atan2(Math.sin(g),Math.cos(g));
// Lage von Raum b, wenn a bei T liegt
function lage(T,A,B,j,vor){const p=auf(T,A.x,A.y);let g=T.g+A.g,X=p.x,Y=p.y;if(j.k==='tuer'){const t=j.t||0;X+=Math.sin(g)*t;Y-=Math.cos(g)*t;g+=Math.PI}const th=norm(g-B.g),o=auf({x:0,y:0,g:th},B.x,B.y);return{x:X-o.x,y:Y-o.y,g:th}}
// basis dreht das ganze Haus; r.dr ist nur die Ansicht des einzelnen Raums in Vierteldrehungen und zählt hier nicht
function setzen(rooms,joins,basis=0){const R=new Map(rooms.map(r=>[r.id,r])),J=[];for(const j of joins||[]){const a=R.get(j.a),b=R.get(j.b);if(!a||!b||a===b)continue;const A=anker(a,j.k,j.ao),B=anker(b,j.k,j.bo);if(A&&B)J.push({j,A,B})}
 const T=new Map(),G=[],err=[],grad=id=>J.filter(e=>e.j.a===id||e.j.b===id).length,big=r=>Math.abs(r.pts.reduce((s,p,i)=>{const q=r.pts[(i+1)%r.pts.length];return s+p.x*q.y-q.x*p.y},0));
 for(const r of[...rooms].sort((a,b)=>grad(b.id)-grad(a.id)||big(b)-big(a))){if(T.has(r.id))continue;const g=[r.id];T.set(r.id,{x:0,y:0,g:basis-((r.dr||0)%4)*Math.PI/2});for(let i=0;i<g.length;i++)for(const e of J){const{j,A,B}=e;if(e.ok)continue;const v=j.a===g[i];if(!v&&j.b!==g[i])continue;const z=v?j.b:j.a,L=lage(T.get(g[i]),v?A:B,v?B:A,j);e.ok=1;if(T.has(z)){const c=v?B:A,p=auf(T.get(z),c.x,c.y),q=auf(L,c.x,c.y);err.push({id:j.id,d:hyp(p.x-q.x,p.y-q.y),g:Math.abs(norm(T.get(z).g-L.g))*180/Math.PI})}else{T.set(z,L);g.push(z)}}G.push(g)}
 // nicht verbundene Gruppen nebeneinander legen
 const xs={};const box=g=>{let b=[1e9,1e9,-1e9,-1e9];for(const id of g)for(const p of R.get(id).pts){const q=auf(T.get(id),p.x,p.y);b=[Math.min(b[0],q.x),Math.min(b[1],q.y),Math.max(b[2],q.x),Math.max(b[3],q.y)]}return b};
 G.forEach(g=>{const b=box(g),fl=[...new Set(g.map(id=>R.get(id).fl))],x=Math.max(0,...fl.map(f=>xs[f]||0));for(const id of g){const t=T.get(id);t.x+=x-b[0];t.y-=b[1]}for(const f of fl)xs[f]=x+b[2]-b[0]+120});
 return{T,G,err,ok:new Set(J.map(e=>e.j.id))}}
const poly=(r,T)=>r.pts.map(p=>{const q=auf(T,p.x,p.y);return[q.x,q.y]});
function drin(P,x,y){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>y)!==(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c}
// Überlappung in m², grob abgetastet
function ueber(P,Q){const m=(A,k,f)=>f(...A.map(p=>p[k])),x0=Math.max(m(P,0,Math.min),m(Q,0,Math.min)),x1=Math.min(m(P,0,Math.max),m(Q,0,Math.max)),y0=Math.max(m(P,1,Math.min),m(Q,1,Math.min)),y1=Math.min(m(P,1,Math.max),m(Q,1,Math.max));if(x1-x0<4||y1-y0<4)return 0;const s=Math.max(4,Math.max(x1-x0,y1-y0)/70);let n=0;for(let x=x0+s/2;x<x1;x+=s)for(let y=y0+s/2;y<y1;y+=s)if(drin(P,x,y)&&drin(Q,x,y))n++;return n*s*s/1e4}
// Höhenlage der Etagen: Geschosshöhe aus der Treppe, sonst Raumhöhe plus 25 cm Decke
function ebenen(rooms){const L=[...new Set(rooms.map(r=>r.fl).filter(l=>l!=null))].sort((a,b)=>a-b),h=l=>{const q=rooms.filter(r=>r.fl===l);for(const r of q)for(const o of r.ops)if(o.kind==='Treppe'&&o.gh&&o.dir!=='ab')return{h:o.gh,sicher:true};const m=Math.max(0,...q.map(r=>r.h||0));return{h:m?m+25:275,sicher:false}},z={0:{z:0,sicher:true}};
 for(let l=0;l<(L.at(-1)??0);l++){const e=h(l);z[l+1]={z:z[l].z+e.h,sicher:z[l].sicher&&e.sicher}}for(let l=-1;l>=(L[0]??0);l--){const e=h(l);z[l]={z:z[l+1].z-e.h,sicher:z[l+1].sicher&&e.sicher}}return z}
return{setzen,anker,auf,poly,drin,ueber,ebenen}})();
if(typeof module!=='undefined')module.exports=Haus;
