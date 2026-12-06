const fs=require('fs');const html=fs.readFileSync(process.argv[2],'utf8');
let js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
js=js.replace(/\n}\s*$/,'\nglobalThis.__T={st,HZ,keys,step,reset,jumpBuf,atkBuf,LEN,CPS,stepFx,drawLid,drawSmall,tilt};\n}');
const ctx=new Proxy({},{get:(t,k)=>(k==='createLinearGradient'||k==='createRadialGradient')?()=>({addColorStop(){}}):(k in t?t[k]:()=>{}),set:(t,k,v)=>(t[k]=v,true)});
const el=()=>({getContext:()=>ctx,addEventListener(){},classList:{toggle(){}},dataset:{},textContent:'',getBoundingClientRect:()=>({left:0,width:320}),setPointerCapture(){}});
global.document={getElementById:el,querySelectorAll:()=>[]};global.addEventListener=()=>{};global.performance={now:()=>0};
global.requestAnimationFrame=()=>{};global.localStorage={getItem:()=>null,setItem(){}};global.screen={};global.window={};
eval(js);const T=__T,st=T.st;
let crashes=0,lastStun=0,caught=0,frames=0;const why={};
const origPop=null;
T.reset(false);
while(frames<60*240){frames++;
  // bot: find the safest x among candidates for the next 70px
  const ahead=T.HZ.filter(z=>z.y>st.y&&z.y<st.y+90);
  let bestX=st.x,bestScore=-1e9;
  for(let x=16;x<=304;x+=4){let s=-Math.abs(x-st.x)*.05;
    for(const z of ahead){const dy=z.y-st.y;
      if(z.k==='tree'&&Math.abs(x-z.x)<19)s-=100;if(z.k==='frost'&&z.alive&&Math.abs(x-z.x)<22)s-=70;
      if(z.k==='rock'&&Math.abs(x-z.x)<18)s-=60;
      if(z.k==='gap'&&(x-10<z.x||x+10>z.x+z.w))s-=200;
      if(z.k==='shard'&&!z.got&&Math.abs(x-z.x)<8)s+=5;
      if(z.k==='ice'&&x>z.x&&x<z.x+z.w)s-=3;}
    if(s>bestScore){bestScore=s;bestX=x}}
  T.keys.left=bestX<st.x-3;T.keys.right=bestX>st.x+3;T.keys.gas=1;T.keys.brake=0;
  if(st.air<=0&&T.HZ.some(z=>(z.k==="log"&&z.y-st.y>8&&z.y-st.y<30)||(z.k==='ramp'&&z.y-st.y<0&&z.y-st.y>-25&&st.rampT>0)))T.jumpBuf.t=.13;
  if(T.HZ.some(z=>z.k==='frost'&&z.alive&&z.y-st.y>4&&z.y-st.y<30&&Math.abs(z.x-st.x)<28))T.atkBuf.t=.12;T.step(1/60);T.stepFx(1/60);if(frames%5==0){T.drawLid();T.drawSmall()}
  if(st.stun>lastStun+.1)crashes++;lastStun=st.stun;
  if(!st.run){if(st.over==='caught'){caught++;T.reset(st.cp>0)}else break}
}
console.log({over:st.over,time:st.t.toFixed(1),score:st.score,shards:st.shards,total:T.HZ.filter(z=>z.k==='shard').length,crashes,caught,LEN:T.LEN,CPS:T.CPS,
 counts:T.HZ.reduce((a,z)=>(a[z.k]=(a[z.k]||0)+1,a),{})});
