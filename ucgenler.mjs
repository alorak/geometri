// Bölüm 04 · Üçgenler: iç açılar, dış açı, üçgen eşitsizliği, Pisagor ve alan.
// Hesaplar saf fonksiyonlardır; çizimler 660×320 SVG metni döndürür.
import {DEG,tr,bg,line,poly,text,dot,ring,wedge,arc,rightMark,gridLines} from './svgyardim.mjs';
import {mountCards} from './kartlar.mjs';

const ORANGE='#ed9d51',TEAL='#15a79d',BLUE='#5865df',PURPLE='#9b7be0';

// İki vektör arasındaki açı (derece).
function angleBetween(u,v){
  const dot=u[0]*v[0]+u[1]*v[1],len=Math.hypot(...u)*Math.hypot(...v);
  return Math.acos(Math.max(-1,Math.min(1,dot/len)))/DEG;
}
export function triangleAngles(A,B,C){
  const a=angleBetween([B[0]-A[0],B[1]-A[1]],[C[0]-A[0],C[1]-A[1]]);
  const b=angleBetween([A[0]-B[0],A[1]-B[1]],[C[0]-B[0],C[1]-B[1]]);
  const c=angleBetween([A[0]-C[0],A[1]-C[1]],[B[0]-C[0],B[1]-C[1]]);
  return {A:a,B:b,C:c,sum:a+b+c};
}
// B köşesindeki dış açı: AB'nin B'den uzantısı ile BC arasında.
export function exteriorAngleAtB(A,B,C){
  const t=triangleAngles(A,B,C);
  return {...t,exterior:180-t.B,remoteSum:t.A+t.C};
}
// Kenarları p, q ve x olan bir üçgen kurulabilir mi? |p−q| < x < p+q
export function triangleInequality(p,q,x){
  const lo=Math.abs(p-q),hi=p+q,eps=1e-9;
  const state=x<lo-eps||x>hi+eps?'yok':Math.abs(x-lo)<=eps||Math.abs(x-hi)<=eps?'yassi':'var';
  return {lo,hi,state,valid:state==='var'};
}
export function hypotenuse(a,b){
  const c2=a*a+b*b,c=Math.sqrt(c2);
  return {a2:a*a,b2:b*b,c2,c,integer:Math.abs(c-Math.round(c))<1e-9};
}
export const triangleArea=(base,height)=>base*height/2;
// Üç köşesi verilen üçgenin alanı (ayakkabı bağı formülü).
export const shoelaceArea=(A,B,C)=>Math.abs((B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1]))/2;

const fmtDeg=v=>tr(Math.round(v*10)/10)+'°';

function drawInterior({cx,cy}){
  const S=54,O=[98,262],P=([x,y])=>[O[0]+x*S,O[1]-y*S];
  const A=[0,0],B=[4,0],C=[cx,cy],t=triangleAngles(A,B,C);
  const a=P(A),b=P(B),c=P(C);
  let s=bg()+poly([a,b,c],'#eef1ff','#7c87ea',2.5);
  const dirAB=0,dirAC=Math.atan2(cy,cx),dirBC=Math.atan2(cy,cx-4);
  s+=wedge(a,30,dirAB,dirAC,ORANGE)+wedge(b,30,dirBC,Math.PI,TEAL)+wedge(c,30,dirAC+Math.PI,dirBC+Math.PI,PURPLE);
  s+=line(a,b,BLUE,3.5)+line(b,c,BLUE,3.5)+line(c,a,BLUE,3.5)+dot(a)+dot(b)+dot(c);
  s+=text([a[0]-12,a[1]+20],'A','#3c477f',15)+text([b[0]+12,b[1]+20],'B','#3c477f',15)+text([c[0],c[1]-12],'C','#3c477f',15);
  // Açıların toplamı: üç dilim bir doğru üzerinde yan yana.
  const M=[530,232],R=82;
  s+=line([M[0]-R-26,M[1]],[M[0]+R+26,M[1]],'#8791b1',2);
  s+=wedge(M,R,0,t.A*DEG,ORANGE)+wedge(M,R,t.A*DEG,(t.A+t.C)*DEG,PURPLE)+wedge(M,R,(t.A+t.C)*DEG,Math.PI,TEAL);
  const mid=(from,to)=>[M[0]+(R+18)*Math.cos((from+to)/2*DEG),M[1]-(R+18)*Math.sin((from+to)/2*DEG)];
  if(t.A>9)s+=text(mid(0,t.A),fmtDeg(t.A),'#c87535',12);
  if(t.C>9)s+=text(mid(t.A,t.A+t.C),fmtDeg(t.C),'#7a5cc6',12);
  if(t.B>9)s+=text(mid(t.A+t.C,180),fmtDeg(t.B),'#0f8b83',12);
  s+=text([M[0],M[1]+30],'Üç açı yan yana = düz açı','#6f7997',12,'middle',650);
  s+=text([M[0],40],'A + B + C = 180°','#4a58ad',16,'middle',800);
  return s;
}
function drawExterior({cx}){
  const S=58,O=[92,258],P=([x,y])=>[O[0]+x*S,O[1]-y*S];
  const A=[0,0],B=[4,0],C=[cx,2.6],t=exteriorAngleAtB(A,B,C);
  const a=P(A),b=P(B),c=P(C),ext=P([6.6,0]);
  let s=bg()+poly([a,b,c],'#eef1ff','#7c87ea',2.5);
  const dirAC=Math.atan2(C[1],C[0]),dirBC=Math.atan2(C[1],C[0]-4);
  // B'den AC'ye paralel çizgi: dış açıyı A'ya ve C'ye eşit iki parçaya ayırır.
  const par=[b[0]+170*Math.cos(dirAC),b[1]-170*Math.sin(dirAC)];
  s+=line(b,ext,'#8791b1',2.5,'7 6')+line(b,par,'#b5bdd9',2,'4 5');
  s+=wedge(a,34,0,dirAC,ORANGE)+wedge(c,34,dirAC+Math.PI,dirBC+Math.PI,PURPLE);
  s+=wedge(b,46,0,dirAC,ORANGE,'none',.55)+wedge(b,46,dirAC,dirBC,PURPLE,'none',.55)+arc(b,52,0,dirBC,'#4a58ad',2.5);
  s+=wedge(b,22,dirBC,Math.PI,TEAL);
  s+=line(a,b,BLUE,3.5)+line(b,c,BLUE,3.5)+line(c,a,BLUE,3.5)+dot(a)+dot(b)+dot(c);
  s+=text([a[0]-12,a[1]+20],'A','#3c477f',15)+text([b[0]-2,b[1]+22],'B','#3c477f',15)+text([c[0],c[1]-12],'C','#3c477f',15);
  const lab=[b[0]+74*Math.cos(dirBC/2),b[1]-74*Math.sin(dirBC/2)];
  s+=text(lab,'dış açı','#4a58ad',12,'middle',750);
  s+=text([560,40],'Dış açı = A + C','#4a58ad',16,'middle',800);
  s+=text([560,66],fmtDeg(t.exterior)+' = '+fmtDeg(t.A)+' + '+fmtDeg(t.C),'#6f7997',13,'middle',700);
  return s;
}
function drawInequality({x}){
  const p=3,q=5,u=26,cy=166;
  const span=Math.max(x+q,p)+Math.max(p,q-x);
  const left=330-(span/2)*u+Math.max(p,q-x)*u;
  const A=[left,cy],B=[left+x*u,cy],st=triangleInequality(p,q,x);
  let s=bg(),gap='';
  s+=ring(A,p*u,'#f3c79f',2,'6 6')+ring(B,q*u,'#a6d9d4',2,'6 6');
  if(st.state!=='yok'){
    const dx=(x*x+p*p-q*q)/(2*x),h=Math.sqrt(Math.max(0,p*p-dx*dx));
    const C=[A[0]+dx*u,cy-h*u];
    if(st.valid)s+=poly([A,B,C],'#eef1ff','none');
    s+=line(A,C,ORANGE,4)+line(B,C,TEAL,4)+dot(C,st.valid?BLUE:'#d9534f');
    s+=text([C[0],C[1]-12],'C','#3c477f',14);
  }else{
    // Kollar en yakın konumlarında gösterilir; uçları arasında kırmızı boşluk kalır.
    const towards=x>st.hi;
    const endA=[A[0]+(towards?p:-p)*u,cy],endB=[B[0]-q*u,cy];
    s+=line([A[0],cy-8],[endA[0],cy-8],ORANGE,4)+line([B[0],cy+8],[endB[0],cy+8],TEAL,4);
    gap=line([Math.min(endA[0],endB[0]),cy],[Math.max(endA[0],endB[0]),cy],'#d9534f',6);
  }
  s+=line(A,B,BLUE,4)+gap+dot(A)+dot(B);
  s+=text([A[0]-4,cy+24],'A','#3c477f',14)+text([B[0]+4,cy+24],'B','#3c477f',14);
  s+=text([(A[0]+B[0])/2,cy+24],tr(x),'#4a58ad',13);
  const msg=st.state==='var'?'✓ Üçgen oluşur':st.state==='yassi'?'✕ Kollar düz bir çizgide kalır':'✕ Kollar buluşamaz';
  s+=text([330,300],msg,st.valid?'#128b85':'#c4473f',15,'middle',800);
  s+=text([330,30],'|5 − 3| &lt; x &lt; 5 + 3  →  2 &lt; x &lt; 8','#4a58ad',15,'middle',800);
  return s;
}
function drawPythagoras({a,b}){
  const scale=Math.min(560/(a+2*b),282/(2*a+b));
  // Dik açı köşesi O; a sağa, b yukarı. Kareler: a aşağı, b sola, c dışa doğru.
  const W=(a+2*b)*scale,H=(2*a+b)*scale;
  const O=[330-W/2+b*scale,160-H/2+(a+b)*scale];
  const P=([x,y])=>[O[0]+x*scale,O[1]-y*scale];
  const h=hypotenuse(a,b);
  let s=bg();
  const sqA=[[0,0],[a,0],[a,-a],[0,-a]].map(P),sqB=[[0,0],[0,b],[-b,b],[-b,0]].map(P);
  const sqC=[[a,0],[0,b],[b,a+b],[a+b,a]].map(P);
  s+=poly(sqA,'#fff1df','#ed9d51',2,.95)+poly(sqB,'#ddf4f1','#15a79d',2,.95)+poly(sqC,'#ebe5ff','#9b7be0',2,.95);
  if(scale>=14){
    s+=gridLines(sqA[0][0],sqA[0][1],a,a,scale,'#f6d3b0')+gridLines(sqB[2][0],sqB[2][1],b,b,scale,'#b9e4df');
  }
  s+=poly([P([0,0]),P([a,0]),P([0,b])],'#eef1ff',BLUE,3);
  s+=rightMark(P([0,0]),[1,0],[0,-1],Math.min(14,scale*.6));
  const cA=P([a/2,-a/2]),cB=P([-b/2,b/2]),cC=P([(a+b)/2,(a+b)/2]);
  const fs=side=>Math.max(11,Math.min(15,side*scale/4.2));
  // Kare küçükse etiket karenin dışına yazılır.
  if(a*scale>=62)s+=text([cA[0],cA[1]-2],'a² = '+h.a2,'#c87535',fs(a))+text([cA[0],cA[1]+16],'a = '+a,'#c87535',11,'middle',650);
  else s+=text([cA[0]+a*scale/2+8,cA[1]+4],'a = '+a+', a² = '+h.a2,'#c87535',12,'start');
  if(b*scale>=62)s+=text([cB[0],cB[1]-2],'b² = '+h.b2,'#0f8b83',fs(b))+text([cB[0],cB[1]+16],'b = '+b,'#0f8b83',11,'middle',650);
  else s+=text([cB[0]-b*scale/2-8,cB[1]+4],'b = '+b+', b² = '+h.b2,'#0f8b83',12,'end');
  s+=text([cC[0],cC[1]+5],'c² = '+tr(h.c2),'#7a5cc6',Math.max(12,Math.min(17,scale)));
  return s;
}
function drawArea({x,h}){
  const S=52,base=4,O=[330-2*S,272],P=([px,py])=>[O[0]+px*S,O[1]-py*S];
  let s=bg()+gridLines(P([-2,0])[0],P([0,5])[1],9,5,S,'#edf0f7');
  const A=P([0,0]),B=P([base,0]),C=P([x,h]),F=P([x,0]);
  s+=line(P([-2,0]),P([7,0]),'#c8cfe2',1.6,'5 6')+line(P([-2,h]),P([7,h]),'#d8c8f3',1.6,'5 6');
  s+=poly([A,B,C],'#e5e9ff','#7c87ea',2.4,.95);
  s+=line(C,F,PURPLE,2.6,'6 5');
  s+=rightMark(F,[x<=base/2?1:-1,0],[0,-1],11);
  s+=line(A,B,ORANGE,4.5)+line(B,C,BLUE,3)+line(C,A,BLUE,3)+dot(A)+dot(B)+dot(C,PURPLE);
  s+=text([(A[0]+B[0])/2,A[1]+22],'taban = 4','#c87535',13);
  s+=text([F[0]+(x<=base/2?-8:8),(C[1]+F[1])/2+4],'h = '+tr(h),'#7a5cc6',13,x<=base/2?'end':'start');
  s+=text([330,26],'Alan = taban × yükseklik ÷ 2 = 4 × '+tr(h)+' ÷ 2 = '+tr(triangleArea(base,h))+' br²','#4a58ad',14,'middle',800);
  return s;
}

export function draw(kind,v){
  if(kind==='ic-acilar')return drawInterior(v);
  if(kind==='dis-aci')return drawExterior(v);
  if(kind==='esitsizlik')return drawInequality(v);
  if(kind==='pisagor')return drawPythagoras(v);
  if(kind==='alan')return drawArea(v);
  throw new Error('Bilinmeyen kart: '+kind);
}
export function result(kind,v){
  if(kind==='ic-acilar'){
    const t=triangleAngles([0,0],[4,0],[v.cx,v.cy]);
    const type=Math.max(t.A,t.B,t.C)>90.05?'geniş açılı':Math.max(t.A,t.B,t.C)>89.95?'dik':'dar açılı';
    return 'A = '+fmtDeg(t.A)+' · B = '+fmtDeg(t.B)+' · C = '+fmtDeg(t.C)+' · Toplam = '+fmtDeg(t.sum)+' · '+type+' üçgen';
  }
  if(kind==='dis-aci'){
    const t=exteriorAngleAtB([0,0],[4,0],[v.cx,2.6]);
    return 'B\'deki dış açı = 180° − '+fmtDeg(t.B)+' = '+fmtDeg(t.exterior)+' · A + C = '+fmtDeg(t.A)+' + '+fmtDeg(t.C)+' = '+fmtDeg(t.remoteSum);
  }
  if(kind==='esitsizlik'){
    const st=triangleInequality(3,5,v.x);
    const verdict=st.state==='var'?'üçgen oluşur.':st.state==='yassi'?'üç nokta doğrusal; üçgen oluşmaz.':'üçgen oluşmaz.';
    return 'Kenarlar 3, 5 ve '+tr(v.x)+': '+verdict+' Koşul: 2 < x < 8';
  }
  if(kind==='pisagor'){
    const h=hypotenuse(v.a,v.b);
    return v.a+'² + '+v.b+'² = '+h.a2+' + '+h.b2+' = '+h.c2+' = c² → c = '+(h.integer?String(Math.round(h.c))+' (Pisagor üçlüsü: '+v.a+', '+v.b+', '+Math.round(h.c)+')':'√'+h.c2+' ≈ '+tr(h.c));
  }
  if(kind==='alan'){
    const area=shoelaceArea([0,0],[4,0],[v.x,v.h]);
    return 'Tepe kaysa da yükseklik '+tr(v.h)+' kaldıkça alan değişmez: '+tr(area)+' br²';
  }
  throw new Error('Bilinmeyen kart: '+kind);
}
export function formatValue(kind,key,value){
  if(key==='a'||key==='b')return String(value);
  return tr(value)+(key==='x'&&kind==='esitsizlik'?' br':'');
}

mountCards({draw,result,formatValue});
