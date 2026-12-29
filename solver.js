// Ausgleichsrechnung für Raum-Aufmaße. Längen in cm, y zeigt nach unten, Ecken im Uhrzeigersinn.
// room = {pts:[{id,x,y,r}], ms:[{a,b,v}], rules:[{id,t:'h'|'v'|'l',p:[ids]}]}  h waagerecht, v senkrecht, l in einer Flucht (p[2] auf p[0]-p[1])
//  {t:'g', p:[a1,b1,a2,b2,...]} Strecken gleich lang;  r = rechter Winkel angenommen
const Solver=(()=>{
const SM=.5,SR=.1; // Gewichte: Winkel und Fluchten gelten fast hart, Abweichungen verteilen sich auf die gemessenen Längen
const sig=v=>.4+.0015*v; // lange Strecken dürfen mehr abweichen
const hyp=Math.hypot,idx=(p,id)=>p.findIndex(q=>q.id===id);
const same=(m,a,b)=>(m.a===a&&m.b===b)||(m.a===b&&m.b===a);
function eqs(room,o={}){const p=room.pts,n=p.length,E=[];
 room.ms.forEach((m,k)=>{if(k!==o.skipM){const a=idx(p,m.a),b=idx(p,m.b);if(a>=0&&b>=0&&a!==b)E.push({t:'m',a,b,v:m.v,k,s:sig(m.v)})}});
 if(!o.noR)p.forEach((q,i)=>{if(q.r&&i!==o.skipR)E.push({t:'r',i,a:(i+n-1)%n,b:(i+1)%n})});
 if(!o.noG)(room.rules||[]).forEach((g,k)=>{if(k===o.skipG)return;const q=g.p.map(id=>idx(p,id));if(g.t==='g'){for(let j=2;j+1<q.length;j+=2)if(q[0]>=0&&q[1]>=0&&q[j]>=0&&q[j+1]>=0)E.push({t:'=',k,a:q[0],b:q[1],c:q[j],d:q[j+1]});return}if(q.every(i=>i>=0))E.push({t:g.t,k,a:q[0],b:q[1],i:q[2]??q[0]})});
 if(o.pin)E.push({t:'p',c:2*o.pin.i,v:o.pin.x},{t:'p',c:2*o.pin.i+1,v:o.pin.y});
 if(o.pre)E.push(...o.pre);return E}
function row(e,X){const J={};let r;
 if(e.t==='m'){const dx=X[2*e.a]-X[2*e.b],dy=X[2*e.a+1]-X[2*e.b+1],d=hyp(dx,dy)||1e-6,s=e.s||SM;r=(d-e.v)/s;J[2*e.a]=dx/d/s;J[2*e.a+1]=dy/d/s;J[2*e.b]=-dx/d/s;J[2*e.b+1]=-dy/d/s}
 else if(e.t==='='){const f=(a,b,z)=>{const dx=X[2*a]-X[2*b],dy=X[2*a+1]-X[2*b+1],d=hyp(dx,dy)||1e-6;for(const[i,v]of[[2*a,dx/d],[2*a+1,dy/d],[2*b,-dx/d],[2*b+1,-dy/d]])J[i]=(J[i]||0)+z*v/SM;return d};r=(f(e.a,e.b,1)-f(e.c,e.d,-1))/SM}
 else if(e.t==='e'){r=(X[2*e.b+e.o]-X[2*e.a+e.o]-e.v)/e.s;J[2*e.b+e.o]=1/e.s;J[2*e.a+e.o]=-1/e.s}
 else if(e.t==='g'){const d=e.m-((X[2*e.b]-X[2*e.a])*e.u[0]+(X[2*e.b+1]-X[2*e.a+1])*e.u[1]);if(d>0){r=d/2;J[2*e.b]=-e.u[0]/2;J[2*e.b+1]=-e.u[1]/2;J[2*e.a]=e.u[0]/2;J[2*e.a+1]=e.u[1]/2}else r=0}
 else if(e.t==='p'){const w=e.s||3;r=(X[e.c]-e.v)/w;J[e.c]=1/w}
 else if(e.t==='h'||e.t==='v'){const o=e.t==='h'?1:0;r=(X[2*e.a+o]-X[2*e.b+o])/SR;J[2*e.a+o]=1/SR;J[2*e.b+o]=-1/SR}
 else{const f=e.t==='l'?()=>{const dx=X[2*e.b]-X[2*e.a],dy=X[2*e.b+1]-X[2*e.a+1];return(dx*(X[2*e.i+1]-X[2*e.a+1])-dy*(X[2*e.i]-X[2*e.a]))/(hyp(dx,dy)||1e-6)/SR}:()=>{const ux=X[2*e.a]-X[2*e.i],uy=X[2*e.a+1]-X[2*e.i+1],wx=X[2*e.b]-X[2*e.i],wy=X[2*e.b+1]-X[2*e.i+1],U=hyp(ux,uy)||1e-6,W=hyp(wx,wy)||1e-6;return(ux*wx+uy*wy)/Math.max(U,W)/SR};
  r=f();for(const c of[2*e.a,2*e.a+1,2*e.i,2*e.i+1,2*e.b,2*e.b+1]){const h=1e-3,s=X[c];X[c]=s+h;const p=f();X[c]=s-h;const q=f();X[c]=s;J[c]=(p-q)/(2*h)}}
 return{r,J}}
function lin(A,b){const n=b.length;for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;[A[i],A[p]]=[A[p],A[i]];[b[i],b[p]]=[b[p],b[i]];const d=A[i][i]||1e-12;for(let j=i+1;j<n;j++){const f=A[j][i]/d;if(f){for(let k=i;k<n;k++)A[j][k]-=f*A[i][k];b[j]-=f*b[i]}}}
 for(let i=n-1;i>=0;i--){for(let k=i+1;k<n;k++)b[i]-=A[i][k]*b[k];b[i]/=A[i][i]||1e-12}return b}
// Gauß-Newton mit Dämpfung: Unbestimmtes bleibt nah an der Skizze
function solve(room,o){const E=eqs(room,o),N=room.pts.length*2;let X=o?.start||room.pts.flatMap(p=>[p.x,p.y]);
 const cost=X=>E.reduce((s,e)=>s+row(e,X).r**2,0);let c=cost(X),l=1e-3;
 for(let it=0;it<80&&E.length;it++){const A=Array.from({length:N},()=>new Float64Array(N)),g=new Array(N).fill(0);
  for(const e of E){const{r,J}=row(e,X),ks=Object.keys(J);for(const i of ks){g[i]-=J[i]*r;for(const j of ks)A[i][j]+=J[i]*J[j]}}
  for(let i=0;i<N;i++)A[i][i]+=l;const d=lin(A,g),Y=X.map((x,i)=>x+d[i]),c2=cost(Y);
  if(c2<=c+1e-12){const dn=Math.max(...d.map(Math.abs));X=Y;c=c2;l=Math.max(l/5,1e-6);if(dn<1e-4)break}else{l*=8;if(l>1e8)break}}
 let mis=0;for(const e of E)if(!'peg'.includes(e.t))mis=Math.max(mis,Math.abs(row(e,X).r)*(e.t==='m'?e.s||SM:e.t==='='?SM:SR));
 return{X,mis,E}}
// Einpassen mit Formtreue: die gezeichnete Kontur (room.sk) gibt Richtung, Reihenfolge und Verhältnisse vor,
// Ungemessenes wandert im Maßstab mit, keine Wand darf umklappen. Danach Feinausgleich nur mit echten Maßen.
function fit(room){const p=room.pts,n=p.length,sk=room.sk;if(!sk||p.some(q=>!sk[q.id]))return solve(room);
 const K=p.map(q=>sk[q.id]),d=(a,b)=>hyp(K[a][0]-K[b][0],K[a][1]-K[b][1]);
 const q=room.ms.map(m=>{const a=idx(p,m.a),b=idx(p,m.b);return a<0||b<0?null:{w:d(a,b),f:m.v/(d(a,b)||1)}}).filter(x=>x&&x.w>0).sort((a,b)=>a.f-b.f);
 let f=1;if(q.length){let t=q.reduce((s,x)=>s+x.w,0)/2;for(const x of q){f=x.f;if((t-=x.w)<=0)break}}
 const pre=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){const l=d(a,b);if(l<1e-6)continue;const wall=b===a+1||a===0&&b===n-1,m=wall&&room.ms.find(m=>same(m,p[a].id,p[b].id)),g=m?m.v/l:f,s=(wall?.3:1.5)*l*g;
  for(const o of[0,1])pre.push({t:'e',a,b,o,v:(K[b][o]-K[a][o])*g,s});
  if(wall)pre.push({t:'g',a,b,u:[(K[b][0]-K[a][0])/l,(K[b][1]-K[a][1])/l],m:m?m.v*.5:Math.max(2,.12*l*f)})}
 const S=solve(room,{pre,start:K.flatMap(k=>[k[0]*f,k[1]*f])});// schwache Bindung an die eingepasste Lage, sonst wandern freie Ecken wegen Zehntelmillimetern im Ausgleich
 const Z=solve(room,{start:S.X,pre:S.X.map((v,c)=>({t:'p',c,v,s:30}))});Z.f=f;return Z}
// Wände, die gegenüber der Zeichnung umgeklappt sind
function flips(room,X){const p=room.pts,sk=room.sk,n=p.length;if(!sk)return[];const r=[];p.forEach((q,a)=>{const b=(a+1)%n,k=sk[q.id],l=sk[p[b].id];if(k&&l&&(X[2*b]-X[2*a])*(l[0]-k[0])+(X[2*b+1]-X[2*a+1])*(l[1]-k[1])<0&&dist(X,a,b)>1)r.push(a)});return r}
const dist=(X,a,b)=>hyp(X[2*a]-X[2*b],X[2*a+1]-X[2*b+1]);
// Bestimmtheit: Gram-Schmidt über die normierten Gleichungen
const TOL=.05;
function vec(J,N){const v=new Float64Array(N);let s=0;for(const k in J)s+=J[k]**2;s=Math.sqrt(s)||1;for(const k in J)v[k]=J[k]/s;return v}
function rest(v,B){const w=Float64Array.from(v);for(let pass=0;pass<2;pass++)for(const b of B){let d=0;for(let i=0;i<w.length;i++)d+=w[i]*b[i];if(d)for(let i=0;i<w.length;i++)w[i]-=d*b[i]}return{w,n:Math.sqrt(w.reduce((s,x)=>s+x*x,0))}}
function basis(rows,B=[]){B=B.slice();for(const v of rows){const{w,n}=rest(v,B);if(n>TOL)B.push(w.map(x=>x/n))}return B}
const lineRow=(X,a,b)=>vec(row({t:'m',a,b,v:0},X).J,X.length);
function inside(P,x,y){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>y)!==(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c}
const cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const cross=(a,b,c,d)=>{const e=1,f=(x,y)=>(x>e&&y<-e)||(x<-e&&y>e);return f(cr(a,b,c),cr(a,b,d))&&f(cr(c,d,a),cr(c,d,b))};
const poly=X=>{const P=[];for(let i=0;i<X.length;i+=2)P.push([X[i],X[i+1]]);return P};
function visible(P,a,b){const n=P.length;for(let i=0;i<n;i++){const j=(i+1)%n;if(i===a||i===b||j===a||j===b)continue;if(cross(P[a],P[b],P[i],P[j]))return false}
 for(let t=.04;t<1;t+=.04)if(!inside(P,P[a][0]+(P[b][0]-P[a][0])*t+.013,P[a][1]+(P[b][1]-P[a][1])*t+.017))return false;return true}
function selfCross(P){const n=P.length;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)if(!(i===0&&j===n-1)&&cross(P[i],P[(i+1)%n],P[j],P[(j+1)%n]))return[i,j];return null}
const area=P=>P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2;
// Erlaubte Abweichung des Raums in cm: Laser, unebener Putz und leicht schiefe Wände zusammen
const TOLR=5,grenze=room=>+room.tol>0?+room.tol:TOLR;
// Wie weit passt jedes Maß nicht zu den übrigen? Aus Restfehler und Redundanz, ohne jedes Maß einzeln wegzulassen
function fehler(S){const{E,X}=S,N=X.length,A=Array.from({length:N},()=>new Float64Array(2*N)),Z=E.map(e=>row(e,X));for(const{J}of Z){const k=Object.keys(J);for(const i of k)for(const j of k)A[i][j]+=J[i]*J[j]}
 for(let i=0;i<N;i++){A[i][i]+=1e-5;A[i][N+i]=1}for(let i=0;i<N;i++){let p=i;for(let j=i+1;j<N;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;[A[i],A[p]]=[A[p],A[i]];const d=A[i][i]||1e-12;for(let k=i;k<2*N;k++)A[i][k]/=d;for(let j=0;j<N;j++)if(j!==i){const f=A[j][i];if(f)for(let k=i;k<2*N;k++)A[j][k]-=f*A[i][k]}}
 let max=0;const m=new Map();E.forEach((e,q)=>{if(e.t!=='m'&&e.t!=='=')return;const{r,J}=Z[q],k=Object.keys(J);let h=0;for(const i of k)for(const j of k)h+=J[i]*A[i][N+ +j]*J[j];const red=1-h;if(red<.004)return;const v=Math.abs(r)*(e.s||SM)/red;if(e.t==='m')m.set(e.k,v);if(v>max)max=v});return{max:m.size?max:S.mis,m}}
// typische Ursachen: vertauschte oder verlesene Ziffer, falsche Bezugskante am Laser
function tipp(v,exp){const z=String(Math.round(v*10)),nah=x=>Math.abs(x/10-exp)<1.6;for(let i=0;i+1<z.length;i++)if(z[i]!==z[i+1]&&nah(+(z.slice(0,i)+z[i+1]+z[i]+z.slice(i+2))))return'Zahlendreher?';const d=Math.abs(v-exp);for(const q of[10,20,50,100,200,300])if(Math.abs(d-q)<1.2)return'Ziffer verlesen?';return d>5&&d<17?'Laser an der falschen Kante?':''}
function analyse(room,skipped=new Set()){
 const p=room.pts,n=p.length,N=2*n,S=solve(room),X=S.X,P=poly(X),key=(a,b)=>[p[a].id,p[b].id].sort().join('|');
 const rows=S.E.map(e=>({e,v:vec(row(e,X).J,N)})),B=basis(rows.map(r=>r.v)),axis=(room.rules||[]).some(g=>g.t==='h'||g.t==='v'),missing=2*n-(axis?2:3)-B.length;
 const has=(a,b)=>room.ms.some(m=>same(m,p[a].id,p[b].id));
 const walls=p.map((q,i)=>{const j=(i+1)%n,m=room.ms.find(m=>same(m,q.id,p[j].id));return{a:i,b:j,m,len:dist(X,i,j),fix:!!m||rest(lineRow(X,i,j),B).n<=TOL}});
 // Vorschlag für die nächste Messung
 let next=null;const free=w=>!has(w.a,w.b)&&!skipped.has(key(w.a,w.b));
 const diags=[];for(let a=0;a<n;a++)for(let b=a+2;b<n;b++)if(!(a===0&&b===n-1)&&free({a,b})&&visible(P,a,b))diags.push({a,b,len:dist(X,a,b)});
 const last=room.ms.length?walls.findIndex(w=>{const m=room.ms[room.ms.length-1];return same(m,p[w.a].id,p[w.b].id)}):-1,L0=last>=0?last+1:walls.reduce((s,w)=>w.len>walls[s].len?w.a:s,0),reihe=walls.map((_,i)=>walls[(L0+i)%n]);
 if(missing>0){const w=reihe.find(w=>free(w)&&rest(lineRow(X,w.a,w.b),B).n>.15);if(w)next={a:w.a,b:w.b,why:'fehlt'};
  else if(!walls.some(w=>!w.m&&!w.fix&&skipped.has(key(w.a,w.b)))){let best=.1;for(const d of diags){const g=rest(lineRow(X,d.a,d.b),B).n;if(g>best){best=g;next={a:d.a,b:d.b,why:'diag'}}}}}
 // Welche Maße sind durch andere abgesichert?
 const ver=rows.map((r,i)=>r.e.t==='m'&&rest(r.v,basis(rows.filter((_,j)=>j!==i).map(q=>q.v))).n<=TOL);
 const checked=new Set(rows.filter((r,i)=>ver[i]).map(r=>r.e.k)),open=room.ms.map((m,k)=>k).filter(k=>!checked.has(k));
 const nd=room.ms.filter(m=>{const a=idx(p,m.a),b=idx(p,m.b),d=Math.abs(a-b);if(d===1||d===n-1||a<0||b<0)return false;const j=(a+1)%n,w=Math.atan2(P[j][1]-P[a][1],P[j][0]-P[a][0])-Math.atan2(P[b][1]-P[a][1],P[b][0]-P[a][0]);return Math.abs(Math.sin(2*w))>.25}).length;
 // nur eine wirklich schräge Diagonale prüft angenommene rechte Winkel
 let control=missing<=0&&(open.length>0||nd===0&&(p.some(q=>q.r)||axis));
 if(control&&!next){const w=reihe.find(free);if(w&&open.length)next={a:w.a,b:w.b,why:'kontrolle'};else{const D=diags.filter(d=>{const j=(d.a+1)%n,w=Math.atan2(P[j][1]-P[d.a][1],P[j][0]-P[d.a][0])-Math.atan2(P[d.b][1]-P[d.a][1],P[d.b][0]-P[d.a][0]);return Math.abs(Math.sin(2*w))>.25}).sort((a,b)=>b.len-a.len);if(D.length)next={a:D[0].a,b:D[0].b,why:'kontrolle'};else control=false}}
 // Widersprüche: erst oberhalb der erlaubten Abweichung
 const conf=[],T=grenze(room),F=fehler(S),bad=F.max>T;let angles=false,several=false,grenz=null;const rules=[];
 if(bad){const gut=o=>fehler(solve(room,o)).max<=T,lagen=[];
  for(const[k,v]of F.m){if(v<=T*.6)continue;const Q=solve(room,{skipM:k});if(fehler(Q).max>T)continue;const m=room.ms[k],exp=dist(Q.X,idx(p,m.a),idx(p,m.b));conf.push({k,exp,tipp:tipp(m.v,exp)});lagen.push(Q.X)}
  // Regeln nur dort verdächtigen, wo sie über eine einzelne Wand hinausgehen
  (room.rules||[]).forEach((g,k)=>{const i=idx(p,g.p[0]),j=idx(p,g.p[1]),w=Math.abs(i-j)===1||Math.abs(i-j)===n-1;if((g.t==='g'||g.t==='l'||!w)&&gut({skipG:k}))rules.push(k)});
  if(!conf.length||room.ms.length<6){if(p.some(q=>q.r)&&gut({noR:true}))angles='r';else if((room.rules||[]).length&&gut({noR:true,noG:true}))angles='all'}
  if(!conf.length&&!angles&&!rules.length)several=true;
  // Eingrenzen: das Kontrollmaß, bei dem sich die Vermutungen am deutlichsten unterscheiden
  if(lagen.length>1){let best=0;const ab=Math.max(4,F.max*.3);for(let a=0;a<n;a++)for(let b=a+2;b<n;b++){if((a===0&&b===n-1)||has(a,b)||!visible(P,a,b)||rest(lineRow(X,a,b),B).n>TOL)continue;const d=lagen.map(Y=>dist(Y,a,b));let z=0;for(let i=0;i<d.length;i++)for(let j=i+1;j<d.length;j++)if(Math.abs(d[i]-d[j])>ab)z++;const dx=Math.abs(P[a][0]-P[b][0]),dy=Math.abs(P[a][1]-P[b][1]);z+=Math.min(dx,dy)<3?.5:0;if(z>=1&&z>best){best=z;grenz={a,b}}}}
  conf.sort((a,b)=>!!b.tipp-!!a.tipp)}
 const x0=selfCross(P),x=missing<=0?x0:null;
 const fl=flips(room,X);
 return{X,P,flip:fl,mis:F.max,tol:T,missing,next,walls,checked,open,control,bad,conf,angles,rules,several,grenz,cross:x,lap:!!x0&&!x,area:Math.abs(area(P))/1e4,done:missing<=0&&!bad&&!x&&!fl.length}}
// Prüft einen neuen Wert sofort gegen alle übrigen Maße
function test(room,a,b,v){const ms=room.ms.filter(m=>!same(m,a,b)),base={...room,ms},ia=idx(room.pts,a),ib=idx(room.pts,b),S=solve(base);
 const B=basis(S.E.map(e=>vec(row(e,S.X).J,S.X.length))),known=rest(lineRow(S.X,ia,ib),B).n<=TOL,exp=dist(S.X,ia,ib);
 if(known)return{known,exp,ok:Math.abs(exp-v)<=grenze(room)};
 const T=solve({...base,ms:[...ms,{a,b,v}]}),G=grenze(room);return{known,ok:fehler(S).max>G||fehler(T).max<=G,exp:null}}
return{solve,fit,flips,analyse,test,dist,same,idx,area,poly,inside,visible,selfCross}})();
if(typeof module!=='undefined')module.exports=Solver;
