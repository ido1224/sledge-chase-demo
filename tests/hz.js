const fs=require('fs');const html=fs.readFileSync(process.argv[2],'utf8');
let js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
js=js.replace(/\n}\s*$/,'\nglobalThis.__T={HZ,CPS};\n}');
const ctx=new Proxy({},{get:(t,k)=>(k==='createLinearGradient'||k==='createRadialGradient')?()=>({addColorStop(){}}):(k in t?t[k]:()=>{}),set:(t,k,v)=>(t[k]=v,true)});
const el=()=>({getContext:()=>ctx,addEventListener(){},classList:{toggle(){}},dataset:{},textContent:'',getBoundingClientRect:()=>({left:0,width:320}),setPointerCapture(){}});
global.document={getElementById:el,querySelectorAll:()=>[]};global.addEventListener=()=>{};global.performance={now:()=>0};
global.requestAnimationFrame=()=>{};global.localStorage={getItem:()=>null,setItem(){}};global.screen={};global.window={};
eval(js);const a=+process.argv[3],b=+process.argv[4];console.log(__T.HZ.filter(z=>z.y>a&&z.y<b&&z.k!=='shard').map(z=>z.k+'@'+Math.round(z.y)+(z.x!=null?' x'+Math.round(z.x):'')+(z.w?' w'+Math.round(z.w):'')+(z.v!=null?" v"+z.v:"")+(z.crack?" crack":"")+(z.ht?' ht'+Math.round(z.ht):'')).join('\n'))
