// Küçük SVG yardımcıları (ortak). Tüm sayılar iki ondalıkla yazılır.
export const DEG=Math.PI/180;
export const n2=v=>Number(v).toFixed(2);
const trFmt=new Intl.NumberFormat('tr-TR',{maximumFractionDigits:2});
export const tr=v=>trFmt.format(Math.abs(v)<1e-9?0:v);
export const bg=(w=660,h=320)=>'<rect width="'+w+'" height="'+h+'" fill="#fcfdff"/>';
export const line=(a,b,color='#5865df',w=3,dash='')=>'<line x1="'+n2(a[0])+'" y1="'+n2(a[1])+'" x2="'+n2(b[0])+'" y2="'+n2(b[1])+'" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
export const poly=(pts,fill,stroke='none',w=2,opacity=1,dash='')=>'<path d="'+pts.map((p,i)=>(i?'L':'M')+n2(p[0])+' '+n2(p[1])).join(' ')+' Z" fill="'+fill+'" fill-opacity="'+opacity+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
export const text=(p,label,color='#5663a2',size=14,anchor='middle',weight=700)=>'<text x="'+n2(p[0])+'" y="'+n2(p[1])+'" fill="'+color+'" font-size="'+size+'" font-weight="'+weight+'" font-family="system-ui, sans-serif" text-anchor="'+anchor+'">'+label+'</text>';
export const dot=(p,color='#5865df',r=5)=>'<circle cx="'+n2(p[0])+'" cy="'+n2(p[1])+'" r="'+r+'" fill="'+color+'" stroke="#fff" stroke-width="2"/>';
export const ring=(c,r,stroke='#c8d0ef',w=2,dash='',fill='none')=>'<circle cx="'+n2(c[0])+'" cy="'+n2(c[1])+'" r="'+n2(r)+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
// Ekran koordinatında (y aşağı) matematiksel açıyla (saat yönünün tersi) yay/dilim.
export function wedge(c,r,from,to,fill,stroke='none',opacity=.85){
  const steps=Math.max(2,Math.ceil(Math.abs(to-from)/(4*DEG)));
  const pts=[c];
  for(let i=0;i<=steps;i++){const a=from+(to-from)*i/steps;pts.push([c[0]+r*Math.cos(a),c[1]-r*Math.sin(a)]);}
  return poly(pts,fill,stroke,1.5,opacity);
}
export function arc(c,r,from,to,color='#ed9d51',w=2.5){
  const steps=Math.max(2,Math.ceil(Math.abs(to-from)/(4*DEG)));
  const pts=[];
  for(let i=0;i<=steps;i++){const a=from+(to-from)*i/steps;pts.push(n2(c[0]+r*Math.cos(a))+','+n2(c[1]-r*Math.sin(a)));}
  return '<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round"/>';
}
export function rightMark(corner,u,v,size=12,color='#9aa5c4'){
  // u, v: köşeden çıkan iki kenarın ekran yönündeki birim vektörleri
  const p1=[corner[0]+u[0]*size,corner[1]+u[1]*size],p3=[corner[0]+v[0]*size,corner[1]+v[1]*size];
  const p2=[p1[0]+v[0]*size,p1[1]+v[1]*size];
  return '<polyline points="'+[p1,p2,p3].map(p=>n2(p[0])+','+n2(p[1])).join(' ')+'" fill="none" stroke="'+color+'" stroke-width="1.8"/>';
}
export function gridLines(x0,y0,cols,rows,size,color='#e3e7f3'){
  let out='';
  for(let i=0;i<=cols;i++)out+=line([x0+i*size,y0],[x0+i*size,y0+rows*size],color,1);
  for(let j=0;j<=rows;j++)out+=line([x0,y0+j*size],[x0+cols*size,y0+j*size],color,1);
  return out;
}
