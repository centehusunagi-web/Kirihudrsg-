/* Mis animes: se ejecuta antes de mostrar la página.
   1) Protección contra incrustación: si otra página mete Mis animes dentro de un marco
      (truco para hacer tocar botones invisibles), la página se oculta y solo ofrece abrirla aparte.
   2) Aplica los ajustes de apariencia sin parpadeo, aceptando solo valores válidos. */
(function(){
  var r=document.documentElement;
  /*FG-inicio*/
  try{
    var framed=window.top!==window.self,same=false;
    if(framed){try{same=window.top.location.origin===window.location.origin}catch(e){same=false}}
    if(framed&&!same)r.classList.add("framed");
    window.MA_FG=true;
  }catch(e){r.classList.add("framed")}
  /*FG-fin*/
  try{
    var s=JSON.parse(localStorage.getItem("mis-animes-ajustes")||"{}")||{};
    var t=["dark","light","auto"].indexOf(s.theme)>=0?s.theme:"dark";
    if(t==="auto")t=(window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches)?"light":"dark";
    r.setAttribute("data-theme",t);
    if(s.zoom===1.15||s.zoom===1.3)r.style.zoom=String(s.zoom);
    if(typeof s.bright==="number"&&s.bright>=70&&s.bright<=130&&s.bright!==100)r.style.filter="brightness("+(Math.round(s.bright/5)*5/100)+")";
    if(s.hc===true)r.classList.add("hc");
  }catch(e){}
})();
