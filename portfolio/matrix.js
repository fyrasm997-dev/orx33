(function(){
  const canvas=document.createElement("canvas");
  canvas.id="matrix-rain";canvas.style.position="fixed";canvas.style.inset="0";canvas.style.pointerEvents="none";canvas.style.zIndex="0";canvas.style.opacity="0.22";
  document.body.querySelector(".matrix-overlay")?.appendChild(canvas);
  const ctx=canvas.getContext("2d");if(!ctx)return;
  const state={chars:"01",fontSize:14,drops:[],cols:0};
  function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;state.cols=Math.floor(canvas.width/state.fontSize);state.drops=new Array(state.cols).fill(0).map(()=>Math.random()*-100);ctx.font=`${state.fontSize}px JetBrains Mono, monospace`;}
  function draw(){ctx.fillStyle="rgba(8,15,25,0.05)";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle="hsla(186,100%,55%,0.30)";
    for(let i=0;i<state.drops.length;i++){const text=state.chars[Math.floor(Math.random()*state.chars.length)];ctx.fillText(text,i*state.fontSize,state.drops[i]*state.fontSize);
      if(state.drops[i]*state.fontSize>canvas.height&&Math.random()>0.975)state.drops[i]=0;state.drops[i]++;}
    requestAnimationFrame(draw);}
  window.addEventListener("resize",resize);resize();draw();
})();
