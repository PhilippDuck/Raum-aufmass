// Bereiche und Träger. Bereiche entstehen, indem Grenzen (cuts) zwischen zwei Ecken die Kontur teilen.
// areas[].w = Anfangsecke einer Wand, die zum Bereich gehört. beams[].p = 2 bis 4 Ecken, w Breite, u Unterkante, s Seite
const Plan=(()=>{
const ix=(r,id)=>r.pts.findIndex(p=>p.id===id),hyp=Math.hypot;
function faces(r){const n=r.pts.length;let F=[r.pts.map((_,i)=>i)];
 for(const c of r.cuts||[]){const a=ix(r,c.a),b=ix(r,c.b);if(a<0||b<0)continue;const k=F.findIndex(f=>f.includes(a)&&f.includes(b));if(k<0)continue;const f=F[k];let i=f.indexOf(a),j=f.indexOf(b);if(i>j)[i,j]=[j,i];if(j-i<2||i+f.length-j<2)continue;F.splice(k,1,f.slice(i,j+1),[...f.slice(j),...f.slice(0,i+1)])}
 return F.map(f=>{const walls=f.filter((k,i)=>f[(i+1)%f.length]===(k+1)%n),area=(r.areas||[]).find(a=>walls.includes(ix(r,a.w))),P=f.map(i=>[r.pts[i].x,r.pts[i].y]);
  return{f,walls,w:area?area.w:walls.length?r.pts[walls[0]].id:null,name:area?.name||'',h:area?.h||null,P,m2:Math.abs(P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0))/2e4}}).sort((a,b)=>Math.min(...a.P.map(p=>p[0]))-Math.min(...b.P.map(p=>p[0])))}
const adj=(r,a,b)=>{const n=r.pts.length,i=ix(r,a),j=ix(r,b);return(i+1)%n===j||(j+1)%n===i};
function shape(r,b){const q=b.p.map(id=>r.pts[ix(r,id)]);if(q.some(p=>!p))return null;
 if(q.length===2){const[a,c]=q,l=hyp(c.x-a.x,c.y-a.y)||1,s=(b.s||1)*(b.w||20)/l,nx=-(c.y-a.y)*s,ny=(c.x-a.x)*s;return{P:[[a.x,a.y],[c.x,c.y],[c.x+nx,c.y+ny],[a.x+nx,a.y+ny]],cut:b.p,w:b.w}}
 if(q.length===3){for(const[i,j,k]of[[0,1,2],[1,2,0],[0,2,1]])if(adj(r,b.p[i],b.p[j])&&!adj(r,b.p[k],b.p[i])&&!adj(r,b.p[k],b.p[j])){const z=q[k],d=m=>hyp(q[m].x-z.x,q[m].y-z.y),[n,f]=d(i)<=d(j)?[i,j]:[j,i],vx=q[f].x-q[n].x,vy=q[f].y-q[n].y;return{P:[[z.x,z.y],[q[n].x,q[n].y],[q[f].x,q[f].y],[z.x+vx,z.y+vy]],cut:[b.p[k],b.p[n]],w:hyp(vx,vy)}}
  return{P:q.map(p=>[p.x,p.y]),cut:null,w:null}}
 const cx=q.reduce((s,p)=>s+p.x,0)/4,cy=q.reduce((s,p)=>s+p.y,0)/4,o=b.p.map((id,i)=>({id,p:q[i],a:Math.atan2(q[i].y-cy,q[i].x-cx)})).sort((a,b)=>a.a-b.a);let cut=null,w=null;
 o.forEach((e,i)=>{const g=o[(i+1)%4];if(adj(r,e.id,g.id))w=w||hyp(e.p.x-g.p.x,e.p.y-g.p.y);else if(!cut)cut=[e.id,g.id]});return{P:o.map(e=>[e.p.x,e.p.y]),cut,w}}
function inside(P,x,y){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>y)!==(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c}
// Punkt mit dem größten Wandabstand, dort steht der Name
function label(P){const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0;let best=[x0+w/2,y0+h/2,0];
 for(let i=1;i<16;i++)for(let j=1;j<16;j++){const x=x0+w*i/16,y=y0+h*j/16;if(!inside(P,x,y))continue;let d=1e9;for(let a=0,b=P.length-1;a<P.length;b=a++){const[ax,ay]=P[a],[bx,by]=P[b],l=(bx-ax)**2+(by-ay)**2||1,t=Math.max(0,Math.min(1,((x-ax)*(bx-ax)+(y-ay)*(by-ay))/l));d=Math.min(d,hyp(ax+t*(bx-ax)-x,(ay+t*(by-ay)-y)*1.6))}if(d>best[2])best=[x,y,d]}return best}
return{faces,shape,label,inside,adj}})();
if(typeof module!=='undefined')module.exports=Plan;
