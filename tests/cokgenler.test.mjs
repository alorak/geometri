import test from 'node:test';
import assert from 'node:assert/strict';
import {interiorSum,regularInterior,regularExterior,polygonName,regularName,rectangle,parallelogramArea,trapezoidArea,midline,draw,result} from '../cokgenler.mjs';

test('iç açılar toplamı (n − 2) × 180°',()=>{
  assert.equal(interiorSum(3),180);assert.equal(interiorSum(4),360);
  assert.equal(interiorSum(5),540);assert.equal(interiorSum(6),720);assert.equal(interiorSum(12),1800);
});
test('düzgün çokgen açıları',()=>{
  assert.equal(regularInterior(3),60);assert.equal(regularInterior(4),90);
  assert.equal(regularInterior(5),108);assert.equal(regularInterior(6),120);assert.equal(regularInterior(8),135);
  for(let n=3;n<=12;n++){
    assert.ok(Math.abs(regularExterior(n)*n-360)<1e-9);
    assert.ok(Math.abs(regularInterior(n)+regularExterior(n)-180)<1e-9);
  }
});
test('Türkçe adlar',()=>{
  assert.equal(polygonName(5),'beşgen');assert.equal(polygonName(10),'ongen');
  assert.equal(regularName(3),'eşkenar üçgen');assert.equal(regularName(4),'kare');assert.equal(regularName(6),'düzgün altıgen');
});
test('alan ve çevre formülleri',()=>{
  assert.deepEqual(rectangle(5,3),{area:15,perimeter:16});
  assert.equal(parallelogramArea(5,3),15);
  assert.equal(trapezoidArea(6,3,3),13.5);
  assert.equal(trapezoidArea(6,0,3),9);   // üst taban 0: üçgen, 6×3÷2
  assert.equal(trapezoidArea(6,6,3),18);  // üst taban = alt taban: paralelkenar
  assert.equal(midline(6,3),4.5);
});
test('çizimler sonlu SVG üretir',()=>{
  const cases=[['ic-toplam',{n:3}],['ic-toplam',{n:12}],['dis-toplam',{n:3}],['dis-toplam',{n:12}],['dikdortgen',{a:1,b:1}],['dikdortgen',{a:10,b:6}],['paralelkenar',{k:0}],['paralelkenar',{k:4}],['yamuk',{c:0,h:1}],['yamuk',{c:6,h:4}]];
  for(const [k,v] of cases){
    const svg=draw(k,v);
    assert.ok(!/NaN|Infinity|undefined/.test(svg),k);
    assert.ok(result(k,v).length>10);
  }
});
