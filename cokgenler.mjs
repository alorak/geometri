// Bölüm 05 · Çokgenler ve alan: iç/dış açılar, dikdörtgen, paralelkenar, yamuk.
import {DEG,tr,bg,line,poly,text,dot,wedge,rightMark,gridLines} from './svgyardim.mjs';
import {mountCards} from './kartlar.mjs';

const ORANGE='#ed9d51',TEAL='#15a79d',BLUE='#5865df',PURPLE='#9b7be0';
const PALETTE=['#fde3c8','#d5f1ec','#e4dcff','#dfe7ff','#ffe0e6','#e6f3d5'];
const STRONG=['#ed9d51','#15a79d','#9b7be0','#5865df','#e0728a','#79b04a'];

const NAMES={3:'üçgen',4:'dörtgen',5:'beşgen',6:'altıgen',7:'yedigen',8:'sekizgen',9:'dokuzgen',10:'ongen',11:'onbirgen',12:'onikigen'};
export const polygonName=n=>NAMES[n]||n+'-gen';
export const regularName=n=>n===3?'eşkenar üçgen':n===4?'kare':'düzgün '+polygonName(n);
export const interiorSum=n=>(n-2)*180;
export const regularInterior=n=>interiorSum(n)/n;
export const regularExterior=n=>360/n;
export const rectangle=(a,b)=>({area:a*b,perimeter:2*(a+b)});
export const parallelogramArea=(base,height)=>base*height;
export const trapezoidArea=(a,c,h)=>(a+c)/2*h;
export const midline=(a,c)=>(a+c)/2;

function regularPolygon(n,center,R){
  // 0. köşe sol altta; alt kenar yatay; köşeler saat yönünün tersine sıralanır.
  const pts=[];
  for(let i=0;i<n;i++){const a=-Math.PI/2-Math.PI/n+i*2*Math.PI/n;pts.push([center[0]+R*Math.cos(a),center[1]-R*Math.sin(a)]);}
  return pts;
}
const cap=t=>t.charAt(0).toLocaleUpperCase('tr-TR')+t.slice(1);
const fmtDeg=v=>tr(Math.round(v*100)/100)+'°';

function drawInteriorSum({n}){
  const pts=regularPolygon(n,[200,168],124);
  let s=bg();
  for(let i=1;i<n-1;i++){
    s+=poly([pts[0],pts[i],pts[i+1]],PALETTE[i%PALETTE.length],'none',0,.95);
    const g=[(pts[0][0]+pts[i][0]+pts[i+1][0])/3,(pts[0][1]+pts[i][1]+pts[i+1][1])/3];
    if(n<=8)s+=text([g[0],g[1]+4],'180°',STRONG[i%STRONG.length],n<=6?12:10,'middle',750);
  }
  for(let i=2;i<n-1;i++)s+=line(pts[0],pts[i],'#9aa5c4',1.8,'5 5');
  s+=poly(pts,'none',BLUE,3.2);
  for(const p of pts)s+=dot(p,BLUE,4);
  s+=dot(pts[0],ORANGE,6);
  s+=text([480,92],cap(polygonName(n))+' · '+n+' kenar','#3c477f',17,'middle',800);
  s+=text([480,132],'Bir köşeden '+(n-3)+' köşegen →','#6f7997',13,'middle',650);
  s+=text([480,154],(n-2)+' üçgen','#6f7997',13,'middle',650);
  s+=text([480,206],'('+n+' − 2) × 180°','#4a58ad',20,'middle',800);
  s+=text([480,240],'= '+interiorSum(n)+'°','#4a58ad',24,'middle',850);
  return s;
}
function drawExteriorSum({n}){
  const center=[190,170],R=104,pts=regularPolygon(n,center,R);
  let s=bg()+poly(pts,'#eef1ff',BLUE,3);
  const ext=regularExterior(n)*DEG;
  for(let i=0;i<n;i++){
    const p=pts[i],q=pts[(i+1)%n];
    const dir=Math.atan2(-(q[1]-p[1]),q[0]-p[0]);
    const far=[q[0]+48*Math.cos(dir),q[1]-48*Math.sin(dir)];
    s+=line(q,far,'#9aa5c4',2,'4 4');
    s+=wedge(q,30,dir,dir+ext,STRONG[i%STRONG.length],'none',.8);
  }
  for(const p of pts)s+=dot(p,BLUE,3.5);
  // Bütün dış açılar tek bir noktada yan yana: tam tur.
  const M=[500,168],r=86;
  for(let i=0;i<n;i++)s+=wedge(M,r,i*ext,(i+1)*ext,STRONG[i%STRONG.length],'#fff',.85);
  s+=text([M[0],48],'Dış açılar yan yana = 360°','#4a58ad',15,'middle',800);
  s+=text([M[0],288],n+' × '+fmtDeg(regularExterior(n))+' = 360°','#6f7997',13,'middle',700);
  return s;
}
function drawRectangle({a,b}){
  const S=Math.min(52,560/a,250/b),W=a*S,H=b*S,x0=330-W/2,y0=168-H/2;
  let s=bg()+poly([[x0,y0],[x0+W,y0],[x0+W,y0+H],[x0,y0+H]],'#e5e9ff','none');
  s+=gridLines(x0,y0,a,b,S,'#c6cdf5');
  s+=poly([[x0,y0],[x0+W,y0],[x0+W,y0+H],[x0,y0+H]],'none',BLUE,3.5);
  s+=line([x0,y0+H+10],[x0+W,y0+H+10],ORANGE,3)+line([x0-10,y0],[x0-10,y0+H],TEAL,3);
  s+=text([330,y0+H+30],'a = '+a,'#c87535',14)+text([x0-18,168+5],'b = '+b,'#0f8b83',14,'end');
  const r=rectangle(a,b);
  s+=text([330,26],(a===b?'Kare':'Dikdörtgen')+' · Alan = '+a+' × '+b+' = '+r.area+' br² · Çevre = 2 × ('+a+' + '+b+') = '+r.perimeter+' br','#4a58ad',14,'middle',800);
  return s;
}
function drawParallelogram({k}){
  const S=48,a=5,h=3,O=[330-(a+k)/2*S,250],P=([x,y])=>[O[0]+x*S,O[1]-y*S];
  const A=P([0,0]),B=P([a,0]),C=P([a+k,h]),D=P([k,h]),F=P([k,0]);
  let s=bg()+gridLines(P([-1,0])[0],P([0,4])[1],Math.ceil(a+k)+2,4,S,'#edf0f7');
  s+=poly([A,B,C,D],'#e5e9ff','#7c87ea',2.4);
  if(k>0.05){
    // Soldaki dik üçgen kesilip sağa taşınınca dikdörtgen oluşur.
    s+=poly([A,F,D],'#fde3c8','none',0,.95);
    s+=poly([B,P([a+k,0]),C],'#fde3c8',ORANGE,1.8,.55,'6 5');
    s+=text([P([a+k/2,0])[0]+6,P([0,.35])[1]],'→','#c87535',16);
  }
  s+=line(D,F,PURPLE,2.6,'6 5')+rightMark(F,[1,0],[0,-1],10);
  s+=poly([A,B,C,D],'none',BLUE,3.2)+dot(A)+dot(B)+dot(C)+dot(D);
  s+=text([(A[0]+B[0])/2,A[1]+24],'taban = '+a,'#c87535',13);
  s+=text([F[0]+8,(D[1]+F[1])/2+4],'h = '+h,'#7a5cc6',13,'start');
  s+=text([330,26],'Alan = taban × yükseklik = '+a+' × '+h+' = '+parallelogramArea(a,h)+' br²','#4a58ad',15,'middle',800);
  return s;
}
function drawTrapezoid({c,h}){
  const S=46,a=6,O=[330-a/2*S,262],P=([x,y])=>[O[0]+x*S,O[1]-y*S];
  const off=(a-c)/2,A=P([0,0]),B=P([a,0]),C=P([off+c,h]),D=P([off,h]);
  let s=bg()+gridLines(P([-1,0])[0],P([0,5])[1],8,5,S,'#edf0f7');
  s+=poly(c>0?[A,B,C,D]:[A,B,C],'#e5e9ff','#7c87ea',2.4);
  const m=midline(a,c),L=P([off/2,h/2]),R=P([a-off/2,h/2]);
  s+=line(L,R,PURPLE,3,'7 5')+text([(L[0]+R[0])/2,L[1]-8],'orta taban = '+tr(m),'#7a5cc6',12);
  const F=P([off,0]);
  s+=line(D,F,'#9aa5c4',2,'4 5')+rightMark(F,[1,0],[0,-1],10);
  s+=line(A,B,ORANGE,4)+(c>0?line(D,C,TEAL,4):'')+line(B,C,BLUE,3)+line(A,D,BLUE,3)+dot(A)+dot(B)+dot(C)+(c>0?dot(D):'');
  s+=text([(A[0]+B[0])/2,A[1]+24],'alt taban a = 6','#c87535',13);
  if(c>0)s+=text([(D[0]+C[0])/2,D[1]-10],'üst taban c = '+tr(c),'#0f8b83',13);
  s+=text([F[0]+7,F[1]-(F[1]-D[1])*.22],'h = '+tr(h),'#6f7997',12,'start');
  s+=text([330,26],'Alan = (a + c) ÷ 2 × h = '+tr(m)+' × '+tr(h)+' = '+tr(trapezoidArea(a,c,h))+' br²','#4a58ad',15,'middle',800);
  return s;
}

export function draw(kind,v){
  if(kind==='ic-toplam')return drawInteriorSum(v);
  if(kind==='dis-toplam')return drawExteriorSum(v);
  if(kind==='dikdortgen')return drawRectangle(v);
  if(kind==='paralelkenar')return drawParallelogram(v);
  if(kind==='yamuk')return drawTrapezoid(v);
  throw new Error('Bilinmeyen kart: '+kind);
}
export function result(kind,v){
  if(kind==='ic-toplam')return cap(polygonName(v.n))+': iç açılar toplamı ('+v.n+' − 2) × 180° = '+interiorSum(v.n)+'°. '+cap(regularName(v.n))+' ise her iç açı '+fmtDeg(regularInterior(v.n))+'.';
  if(kind==='dis-toplam')return cap(regularName(v.n))+': bir dış açı 360° ÷ '+v.n+' = '+fmtDeg(regularExterior(v.n))+', bir iç açı 180° − '+fmtDeg(regularExterior(v.n))+' = '+fmtDeg(regularInterior(v.n))+'. Dış açılar toplamı her zaman 360°.';
  if(kind==='dikdortgen'){const r=rectangle(v.a,v.b);return 'Alan: '+v.a+' × '+v.b+' = '+r.area+' birim kare. Çevre: '+r.perimeter+' birim.';}
  if(kind==='paralelkenar')return 'Kayma = '+tr(v.k)+' br. Taban 5 ve yükseklik 3 aynı kaldıkça alan hep '+parallelogramArea(5,3)+' br²; çevre ise değişir.';
  if(kind==='yamuk')return 'Orta taban = (6 + '+tr(v.c)+') ÷ 2 = '+tr(midline(6,v.c))+' · Alan = '+tr(trapezoidArea(6,v.c,v.h))+' br²'+(v.c===0?' (üçgen olur)':v.c===6?' (paralelkenar olur)':'');
  throw new Error('Bilinmeyen kart: '+kind);
}
export function formatValue(kind,key,value){
  if(key==='n')return value+' ('+polygonName(value)+')';
  return tr(value);
}

mountCards({draw,result,formatValue});
