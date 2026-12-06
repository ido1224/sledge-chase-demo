// hold top speed through every jump row and frostling pack; report crashes by cause
const fs=require('fs');const html=fs.readFileSync(process.argv[2],'utf8');
let js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
js=js.replace(/\n}\s*$/,'\nglobalThis.__T={st,HZ,keys,step,reset,jumpBuf,atkBuf,LEN,CPS,stepFx,pops};\n}');
const ctx=new Proxy({},{get:(t,k)=>(k==='createLinearGradient'||k==='createRadialGradient')?()=>({addColorStop(){}}):(k in t?t[k]:()=>{}),set:(t,k,v)=>(t[k]=v,true)});
const el=()=>({getContext:()=>ctx,addEventListener(){},classList:{toggle(){}},dataset:{},textContent:'',getBoundingClientRect:()=>({left:0,width:320}),setPointerCapture(){}});
global.document={getElementById:el,querySelectorAll:()=>[]};global.addEventListener=()=>{};global.performance={now:()=>0};
global.requestAnimationFrame=()=>{};global.localStorage={getItem:()=>null,setItem(){}};global.screen={};global.window={};
eval(js);const T=__T,st=T.st;const V=+process.argv[3]||440,EARLY=+process.argv[4]||0;
const why={};let kills=0,frames=0,lastStun=0;
T.reset(false);st.cd=0;
while(st.run&&frames<60*120){frames++;st.v=V;st.d=400;
  const next=T.HZ.find(z=>z.k==='log'&&z.y>st.y);
  // jump: on the ground when the obstacle is close; also a human-style early press while still in the air
  if(next){const dist=next.y-st.y;if(st.air<=0&&dist>4&&dist<V*.08)T.jumpBuf.t=.13;if(EARLY&&st.air>0&&st.air<.1&&dist<V*.25)T.jumpBuf.t=.13}
  if(T.HZ.some(z=>z.k==='frost'&&z.alive&&z.y-st.y>0&&z.y-st.y<38+V*.06&&Math.abs(z.x-st.x)<30))T.atkBuf.t=.12;
  // steer away from trees/rocks/gaps only (frostlings must be struck)
  const ahead=T.HZ.filter(z=>z.y>st.y&&z.y<st.y+V*.35);let bx=st.x,bs=-1e9;
  for(let x=16;x<=304;x+=4){let s=-Math.abs(x-st.x)*.05;for(const z of ahead){if((z.k==='tree'||z.k==='rock')&&Math.abs(x-z.x)<20)s-=100;if(z.k==='gap'&&(x-10<z.x||x+10>z.x+z.w))s-=200;if(z.k==='frost'&&z.alive&&Math.abs(x-z.x)<14)s+=40}if(s>bs){bs=s;bx=x}}
  T.keys.left=bx<st.x-3;T.keys.right=bx>st.x+3;
  const alive=T.HZ.filter(z=>z.k==='frost'&&z.alive).length;
  T.step(1/60);T.stepFx(1/60);
  kills+=alive-T.HZ.filter(z=>z.k==='frost'&&z.alive).length;
  if(st.stun>lastStun+.1){const p=T.pops[T.pops.length-1];const w=p?p.t:'?';why[w]=(why[w]||0)+1}lastStun=st.stun;
}
console.log(JSON.stringify({speed:V,earlyPress:!!EARLY,over:st.over,crashes:why,frostTotal:T.HZ.filter(z=>z.k==='frost').length,struck:kills}));
