// Ortak kart bağlayıcısı: her kartta bir veya iki sürgü, oynat düğmesi ve 2B SVG çizim.
// Matematik ve çizim modülleri DOM'a dokunmaz; bu dosya yalnızca tarayıcıda çalışır.
export function fillOf(input){
  const min=Number(input.min),max=Number(input.max),v=Number(input.value);
  return (max>min?100*(v-min)/(max-min):100)+'%';
}

export function mountCards({draw,result,formatValue}){
  if(typeof document==='undefined')return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  for(const card of document.querySelectorAll('[data-card]')){
    const kind=card.dataset.card;
    const inputs=[...card.querySelectorAll('input[data-key]')];
    const svg=card.querySelector('[data-visual]');
    const res=card.querySelector('[data-result]');
    let frame=0;
    const values=()=>Object.fromEntries(inputs.map(i=>[i.dataset.key,Number(i.value)]));
    const update=()=>{
      const v=values();
      for(const input of inputs){
        input.style.setProperty('--fill',fillOf(input));
        const out=card.querySelector('[data-out="'+input.dataset.key+'"]');
        if(out)out.textContent=formatValue(kind,input.dataset.key,v[input.dataset.key]);
      }
      svg.innerHTML=draw(kind,v);
      res.textContent=result(kind,v);
    };
    for(const input of inputs)input.addEventListener('input',()=>{cancelAnimationFrame(frame);update();});
    const button=card.querySelector('[data-play]');
    if(button)button.addEventListener('click',()=>{
      cancelAnimationFrame(frame);
      const input=card.querySelector('input[data-play-key]')||inputs[0];
      const min=Number(input.min),max=Number(input.max),step=Number(input.step)||1;
      const original=Number(input.value);
      if(reduced.matches){input.value=String(max);update();return;}
      const start=performance.now(),duration=2600;
      const tick=now=>{
        const t=Math.min(1,(now-start)/duration);
        // Önce en küçüğe, sonra en büyüğe gider; sonunda başlangıç değerine döner.
        const wave=1-Math.cos(t*2*Math.PI);
        const target=t<1?min+(max-min)*wave/2:original;
        input.value=String(Math.round(target/step)*step);
        update();
        if(t<1)frame=requestAnimationFrame(tick);
      };
      frame=requestAnimationFrame(tick);
    });
    update();
  }
}
