// Bereiche und Träger. wall = Anfangsecke der Wand, an der ein Träger endet. Bereiche entstehen, indem Grenzen (cuts) zwischen zwei Ecken die Kontur teilen.
// areas[].w = Anfangsecke einer Wand, die zum Bereich gehört. beams[].p = 2 bis 4 Ecken, w Breite, u Unterkante, s Seite
const Plan=(()=>{
const ix=(r,id)=>r.pts.findIndex(p=>p.id===id),hyp=Math.hypot;
// Fußpunkt: von einem Punkt rechtwinklig auf die Wand, die bei Ecke w beginnt. t = Lage auf der Wand (0 bis 1)
function foot(r,p,w){const i=ix(r,w);if(i<0||!p)return null;const a=r.pts[i],b=r.pts[(i+1)%r.pts.length],l=(b.x-a.x)**2+(b.y-a.y)**2||1,t=((p.x-a.x)*(b.x-a.x)+(p.y-a.y)*(b.y-a.y))/l;return{x:a.x+t*(b.x-a.x),y:a.y+t*(b.y-a.y),t,i}}
// Grenzen: {a,b} Ecke zu Ecke oder {a,w} Ecke rechtwinklig zur Wand. Fußpunkte werden als Hilfsecken eingefügt.
function ends(r,c){const p=r.pts[ix(r,c.a)],q=c.w?foot(r,p,c.w):r.pts[ix(r,c.b)];return p&&q&&!(c.w&&(q.t<=.001||q.t>=.999))?[p,q]:null}
function faces(r){const E=r.pts.map((p,i)=>({x:p.x,y:p.y,o:i,s:i}));for(const c of r.cuts||[]){if(!c.w)continue;const e=ends(r,c);if(e)E.push({x:e[1].x,y:e[1].y,o:-1,s:e[1].i+e[1].t,c:c.id})}
 E.sort((a,b)=>a.s-b.s);const n=E.length,at=i=>E.findIndex(e=>e.o===i);let F=[E.map((_,i)=>i)];
 for(const c of r.cuts||[]){const a=at(ix(r,c.a)),b=c.w?E.findIndex(e=>e.c===c.id):at(ix(r,c.b));if(a<0||b<0)continue;const k=F.findIndex(f=>f.includes(a)&&f.includes(b));if(k<0)continue;const f=F[k];let i=f.indexOf(a),j=f.indexOf(b);if(i>j)[i,j]=[j,i];if(j-i<2||i+f.length-j<2)continue;F.splice(k,1,f.slice(i,j+1),[...f.slice(j),...f.slice(0,i+1)])}
 return F.map(f=>{const walls=f.filter((k,i)=>f[(i+1)%f.length]===(k+1)%n&&E[k].o>=0).map(k=>E[k].o),area=(r.areas||[]).find(a=>walls.includes(ix(r,a.w))),P=f.map(i=>[E[i].x,E[i].y]);
  return{f:f.map(i=>E[i].o).filter(o=>o>=0),walls,w:area?area.w:walls.length?r.pts[walls[0]].id:null,name:area?.name||'',h:area?.h||null,P,m2:Math.abs(P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0))/2e4}}).sort((a,b)=>Math.min(...a.P.map(p=>p[0]))-Math.min(...b.P.map(p=>p[0])))}
const adj=(r,a,b)=>{const n=r.pts.length,i=ix(r,a),j=ix(r,b);return(i+1)%n===j||(j+1)%n===i};
function shape(r,b){const q=b.p.map(id=>r.pts[ix(r,id)]);if(q.some(p=>!p))return null;
 if(b.wall){const g=q.map(p=>foot(r,p,b.wall));if(g.some(e=>!e))return null;const[p]=q,[e]=g;
  if(q.length>=2){const[u,v]=q,W=r.pts[g[0].i],Z=r.pts[(g[0].i+1)%r.pts.length],kl=e=>{const t=Math.max(0,Math.min(1,e.t));return{x:W.x+t*(Z.x-W.x),y:W.y+t*(Z.y-W.y)}},[y,z]=g.map(kl),k=g[0].t>.001&&g[0].t<.999?0:1;return{P:[[u.x,u.y],[y.x,y.y],[z.x,z.y],[v.x,v.y]],cut:{a:b.p[k],w:b.wall},w:hyp(v.x-u.x,v.y-u.y),t:[y.t,z.t]}}
  const l=hyp(e.x-p.x,e.y-p.y)||1,s=(b.s||1)*(b.w||20)/l,nx=-(e.y-p.y)*s,ny=(e.x-p.x)*s;return{P:[[p.x,p.y],[e.x,e.y],[e.x+nx,e.y+ny],[p.x+nx,p.y+ny]],cut:{a:b.p[0],w:b.wall},w:b.w,t:[e.t]}}
 if(q.length===2){const[a,c]=q,l=hyp(c.x-a.x,c.y-a.y)||1,s=(b.s||1)*(b.w||20)/l,nx=-(c.y-a.y)*s,ny=(c.x-a.x)*s;return{P:[[a.x,a.y],[c.x,c.y],[c.x+nx,c.y+ny],[a.x+nx,a.y+ny]],cut:{a:b.p[0],b:b.p[1]},w:b.w}}
 if(q.length===3){for(const[i,j,k]of[[0,1,2],[1,2,0],[0,2,1]])if(adj(r,b.p[i],b.p[j])&&!adj(r,b.p[k],b.p[i])&&!adj(r,b.p[k],b.p[j])){const z=q[k],d=m=>hyp(q[m].x-z.x,q[m].y-z.y),[n,f]=d(i)<=d(j)?[i,j]:[j,i],vx=q[f].x-q[n].x,vy=q[f].y-q[n].y;return{P:[[z.x,z.y],[q[n].x,q[n].y],[q[f].x,q[f].y],[z.x+vx,z.y+vy]],cut:{a:b.p[k],b:b.p[n]},w:hyp(vx,vy)}}
  return{P:q.map(p=>[p.x,p.y]),cut:null,w:null}}
 const cx=q.reduce((s,p)=>s+p.x,0)/4,cy=q.reduce((s,p)=>s+p.y,0)/4,o=b.p.map((id,i)=>({id,p:q[i],a:Math.atan2(q[i].y-cy,q[i].x-cx)})).sort((a,b)=>a.a-b.a);let cut=null,w=null;
 o.forEach((e,i)=>{const g=o[(i+1)%4];if(adj(r,e.id,g.id))w=w||hyp(e.p.x-g.p.x,e.p.y-g.p.y);else if(!cut)cut={a:e.id,b:g.id}});return{P:o.map(e=>[e.p.x,e.p.y]),cut,w}}
function inside(P,x,y){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>y)!==(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c}
// Punkt mit dem größten Wandabstand, dort steht der Name
function label(P,frei=[]){const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0;let best=[x0+w/2,y0+h/2,0];
 for(let i=1;i<16;i++)for(let j=1;j<16;j++){const x=x0+w*i/16,y=y0+h*j/16;if(!inside(P,x,y)||frei.some(h=>inside(h,x,y)))continue;let d=1e9;for(const H of[P,...frei])for(let a=0,b=H.length-1;a<H.length;b=a++){const[ax,ay]=H[a],[bx,by]=H[b],l=(bx-ax)**2+(by-ay)**2||1,t=Math.max(0,Math.min(1,((x-ax)*(bx-ax)+(y-ay)*(by-ay))/l));d=Math.min(d,hyp(ax+t*(bx-ax)-x,(ay+t*(by-ay)-y)*1.6))}if(d>best[2])best=[x,y,d]}return best}
return{faces,foot,ends,shape,label,inside,adj}})();
if(typeof module!=='undefined')module.exports=Plan;
