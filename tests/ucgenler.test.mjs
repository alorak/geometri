import test from 'node:test';
import assert from 'node:assert/strict';
import {triangleAngles,exteriorAngleAtB,triangleInequality,hypotenuse,triangleArea,shoelaceArea,draw,result} from '../ucgenler.mjs';
const near=(a,b,eps=1e-9)=>assert.ok(Math.abs(a-b)<eps,a+' ≈ '+b);

test('iç açılar toplamı her üçgende 180°',()=>{
  for(const C of [[1.3,2.4],[-1,0.6],[5,3.4],[2,3.4641016151377544]]){
    near(triangleAngles([0,0],[4,0],C).sum,180);
  }
  const eq=triangleAngles([0,0],[4,0],[2,2*Math.sqrt(3)]);
  near(eq.A,60);near(eq.B,60);near(eq.C,60);
  const right=triangleAngles([0,0],[4,0],[4,3]);
  near(right.B,90);
});
test('dış açı uzak iki iç açının toplamına eşittir',()=>{
  for(const cx of [-1,0,1.2,4,5.5]){
    const t=exteriorAngleAtB([0,0],[4,0],[cx,2.6]);
    near(t.exterior,t.remoteSum);
  }
});
test('üçgen eşitsizliği sınırları',()=>{
  assert.equal(triangleInequality(3,5,4).state,'var');
  assert.equal(triangleInequality(3,5,2).state,'yassi');
  assert.equal(triangleInequality(3,5,8).state,'yassi');
  assert.equal(triangleInequality(3,5,1.9).state,'yok');
  assert.equal(triangleInequality(3,5,8.1).state,'yok');
  assert.equal(triangleInequality(3,5,7.9).valid,true);
});
test('Pisagor: 3-4-5 ve 6-8-10 tam sayı, 1-1 √2',()=>{
  assert.deepEqual(hypotenuse(3,4),{a2:9,b2:16,c2:25,c:5,integer:true});
  assert.equal(hypotenuse(6,8).c,10);
  near(hypotenuse(1,1).c,Math.SQRT2);
  assert.equal(hypotenuse(2,3).integer,false);
});
test('tepe tabana paralel kaydıkça alan sabit',()=>{
  for(const x of [-2,0,1.5,4,6])near(shoelaceArea([0,0],[4,0],[x,3]),triangleArea(4,3));
  assert.equal(triangleArea(4,3),6);
});
test('çizimler sonlu SVG üretir',()=>{
  const cases=[['ic-acilar',{cx:-1,cy:.6}],['ic-acilar',{cx:5,cy:3.4}],['dis-aci',{cx:5.5}],['esitsizlik',{x:.5}],['esitsizlik',{x:2}],['esitsizlik',{x:9.5}],['pisagor',{a:1,b:8}],['pisagor',{a:8,b:8}],['alan',{x:-2,h:1}],['alan',{x:6,h:4}]];
  for(const [k,v] of cases){
    const svg=draw(k,v);
    assert.ok(!/NaN|Infinity|undefined/.test(svg),k);
    assert.ok(result(k,v).length>10);
  }
});
