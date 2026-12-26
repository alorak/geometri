// Dar ekranda etkin bölüm bağlantısını görünür alana kaydırır.
if(typeof document!=='undefined'){
  const links=document.querySelector('.chapter-links');
  const active=links&&links.querySelector('.chapter-link.active');
  if(active&&links.scrollWidth>links.clientWidth){
    links.scrollLeft=Math.max(0,active.offsetLeft-links.offsetLeft-(links.clientWidth-active.offsetWidth)/2);
  }
}
