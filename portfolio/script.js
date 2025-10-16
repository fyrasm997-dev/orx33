document.addEventListener("DOMContentLoaded", () => {
  const target = document.getElementById("typeTarget");
  const langLabel = document.getElementById("langLabel");
  const langs = [
    { name: "Lua",        line: 'print("hello")' },
    { name: "Luau",       line: 'print("hello")' },
    { name: "Java",       line: 'System.out.println("hello");' },
    { name: "JavaScript", line: 'console.log("hello")' }
  ];
  let L = 0, i = 0, typing = true;
  function setLangLabel(){ langLabel.textContent = `> ${langs[L].name}`; }
  function currentText(){ return langs[L].line; }
  function typeLoop(){
    const full = currentText();
    const visible = `$ ` + full.slice(0, i);
    target.innerHTML = visible.replace(/</g,"&lt;").replace(/>/g,"&gt;") + '<span class="cursor">█</span>';
    if(i<full.length){ i++; setTimeout(typeLoop,24+Math.random()*26);}
    else if(typing){
      typing=false;
      setTimeout(()=>{
        L=(L+1)%langs.length;
        setLangLabel(); i=0; typing=true; setTimeout(typeLoop,250);
      },450);
    }
  }
  setLangLabel(); typeLoop();
  const ai=document.getElementById("aiComing");
  if(ai){let dots=0;setInterval(()=>{dots=(dots+1)%4;ai.textContent=`// print queue\nconsole.log("Coming Soon${".".repeat(dots)}")`;},650);}
});
