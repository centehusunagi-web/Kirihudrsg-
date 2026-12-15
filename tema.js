/* Mis animes: aplica los ajustes de apariencia antes de mostrar la página (sin parpadeo) */
(function(){
  try{
    var s=JSON.parse(localStorage.getItem("mis-animes-ajustes")||"{}"),r=document.documentElement,t=s.theme||"dark";
    if(t==="auto")t=(window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches)?"light":"dark";
    r.setAttribute("data-theme",t);
    if(s.zoom&&s.zoom!==1)r.style.zoom=String(s.zoom);
    if(s.bright&&s.bright!==100)r.style.filter="brightness("+(s.bright/100)+")";
    if(s.hc)r.classList.add("hc");
  }catch(e){}
})();
