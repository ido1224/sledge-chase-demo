const fs=require('fs');const html=fs.readFileSync(process.argv[2],'utf8');
let js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
js=js.replace(/\n}\s*$/,'\nglobalThis.__T={RAILS};\n}');
const ctx=new Proxy({},{get:(t,k)=>(k==='createLinearGradient'||k==='createRadialGradient')?()=>({addColorStop(){}}):(k in t?t[k]:()=>{}),set:(t,k,v)=>(t[k]=v,true)});
const el=()=>({getContext:()=>ctx,addEventListener(){},classList:{toggle(){}},dataset:{},textContent:'',getBoundingClientRect:()=>({left:0,width:320}),setPointerCapture(){}});
global.document={getElementById:el,querySelectorAll:()=>[]};global.addEventListener=()=>{};global.performance={now:()=>0};
global.requestAnimationFrame=()=>{};global.localStorage={getItem:()=>null,setItem(){}};global.screen={};global.window={};
eval(js);console.log(JSON.stringify(__T.RAILS.map(r=>[Math.round(r.x),Math.round(r.y),Math.round(r.len)])));
