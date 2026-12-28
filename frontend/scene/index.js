import {INK,church,cut,dice,glow,halo,house,peaks,pine,sky,village} from './draw.js'

const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
const hero=$('#hero'),box=$('#scene'),grip=$('#rope'),count=$('#count'),clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
// 움직이지 않는 그림은 층으로 깔아 두고, 불빛은 바뀔 때만, 종·눈·사람만 매번 다시 그린다.
const sheet=()=>document.createElement('canvas'),night=sheet(),morning=sheet(),lights=sheet(),front=[sheet(),sheet()],canvas=sheet(),lamp=halo(),c=canvas.getContext('2d')
box.append(night,morning,lights,...front,canvas)
let W=1,H=1,k=1,homes=[],spot=null,glowed=-1,flakes=[],waves=[],people=[],angle=0,speed=0,armed=1,pull=0,held=null,warm=0,time=0,last=0,running=false,seen=true,rung=0,shown=-1,puffs=[]

function build(){
 W=hero.clientWidth;H=hero.clientHeight;k=Math.min(devicePixelRatio||1,2,Math.sqrt(6e6/(W*H)));const tall=W<H*.8,was=homes.map(h=>h.lit)
 for(const [i,sh] of [night,morning].entries()){
  sh.width=Math.round(W*k);sh.height=Math.round(H*k);const x=sh.getContext('2d');x.scale(k,k);sky(x,W,H,i);peaks(x,W,H,i)
  homes=village(x,W,H,tall);if(!i){x.fillStyle='rgb(18 52 94/.36)';x.fillRect(0,H*.36,W,H)}else{x.fillStyle='rgb(255 196 130/.10)';x.fillRect(0,0,W,H)}
  const f=front[i],y=f.getContext('2d');f.width=sh.width;f.height=sh.height;y.scale(k,k);spot=church(y,W,H,tall)
  for(const [t,mode] of [[x,'multiply'],[y,'source-atop']])if(!i){const g=t.createLinearGradient(0,H*.1,0,H),a=mode==='multiply'?1:.34;t.globalCompositeOperation=mode;g.addColorStop(0,a<1?`rgb(70 125 180/${a})`:'#b7cfe6');g.addColorStop(1,a<1?`rgb(60 115 175/${a})`:'#a9c4e0');t.fillStyle=g;t.fillRect(0,0,W,H);t.globalCompositeOperation='source-over'}
 }
 canvas.width=lights.width=night.width;canvas.height=lights.height=night.height;glowed=-1
 const mask=sheet(),mw=mask.width=Math.ceil(W/6),mh=mask.height=Math.ceil(H/6),mx=mask.getContext('2d');mx.drawImage(front[0],0,0,mw,mh);const inked=mx.getImageData(0,0,mw,mh).data,[ax,,aw]=spot.arch,hid=h=>h.x>ax-aw*.7&&h.x<ax+aw*3.4&&h.y<H*.8||inked[(clamp((h.y-h.s*.3)/6|0,0,mh-1)*mw+clamp(h.x/6|0,0,mw-1))*4+3]>0;homes=homes.filter(h=>!hid(h));homes.push({...spot.home,church:true});homes.forEach((h,i)=>{h.lit=was[i]||0;h.goal=h.lit?1:0;h.wait=0;h.far=Math.hypot(h.x-spot.bell[0],(h.y-spot.bell[1])*1.25)})
 const r=dice(3);flakes=Array.from({length:Math.round(clamp(W*H/9000,60,190))},()=>({x:r()*W,y:r()*H,s:(1+r()*r()*3.4)*H/860,v:18+r()*34,p:r()*9}))
 people=Array.from({length:14},(_,i)=>({t:1.02+i*.045+r()*.02,v:.017+r()*.006,ink:[INK.red,'#1d3557','#f0a63a','#3f6b52','#e9e2d2'][i%5],s:.85+r()*.3,go:false}))
 place()
}
function place(){const [x,,y]=spot.rope;grip.style.transform=`translate(${x}px,${y+pull*spot.u}px)`}

// 종소리: 실제 종처럼 배음을 겹쳐 그 자리에서 만든다. 방문자가 줄을 당겼을 때만 난다.
let audio=null
function sound(power){
 if(!rung||hero.classList.contains('mute'))return
 audio??=new AudioContext();if(audio.state==='suspended')audio.resume()
 const t=audio.currentTime+.01,out=audio.createGain(),low=audio.createBiquadFilter();low.type='lowpass';low.frequency.value=3400;out.gain.value=.30*clamp(power,.35,1);out.connect(low).connect(audio.destination)
 for(const [m,g,d] of [[.5,.55,7],[1,.8,5.500],[1.003,.4,5.2],[1.19,.55,3.8],[1.5,.28,3],[2,.5,2.6],[2.52,.18,1.500],[3.01,.16,1.1],[4.17,.12,.7],[5.4,.08,.4]]){const o=audio.createOscillator(),a=audio.createGain();o.frequency.value=262*m;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.006);a.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(a).connect(out);o.start(t);o.stop(t+d+.05)}
}
function strike(power){waves.push({r:spot.u*50,p:clamp(power,.3,1),end:rung?1e5:spot.u*330});if(waves.length>4)waves.shift();sound(power)}

function tick(dt){
 time+=dt
 const force=-angle*26-speed*.62+(pull>4?-pull*.55*(held?1:0):0);speed+=force*dt;angle=clamp(angle+speed*dt,-1.05,1.05)
 if(!held)pull+=(Math.max(0,-angle)*46*(rung?1:.7)-pull)*Math.min(1,dt*12)
 if(Math.abs(angle)>.30&&Math.sign(angle)!==armed&&Math.sign(angle)===-Math.sign(speed)){armed=Math.sign(angle);strike(Math.abs(angle)/.8)}
 for(const w of waves)w.r+=dt*(430+w.r*.25)*spot.u*1.15
 waves=waves.filter(w=>w.r<Math.hypot(W,H)*1.1&&w.r<w.end)
 let on=0
 for(const h of homes){
  if(!h.goal)for(const w of waves)if(w.r>h.far&&w.r<h.far+90*spot.u&&(w.p>.55||(h.x*7.3+h.y*3.1)%1<w.p)){h.goal=1;h.wait=((h.x*13.7+h.y*5.3)%1)*.7}
  if(h.goal){on++;if(h.wait>0)h.wait-=dt;else h.lit=Math.min(1,h.lit+dt*2.2)}
 }
 const part=on/homes.length;warm+=(clamp((part-.35)/.6,0,1)-warm)*Math.min(1,dt*.55)
 if(on!==shown){shown=on;count.textContent=on?(on===homes.length?`마을 ${on}집에 모두 불이 켜졌습니다`:`${on}집에 불이 켜졌습니다`):''}
 people.forEach((p,i)=>{if(!p.go&&part>.3+i*.035)p.go=true;if(p.go){p.t-=p.v*dt*1.500;if(p.t<.0)p.t=1.03}})
 for(const f of flakes){f.y+=f.v*dt*H/860;f.x+=Math.sin(time*.7+f.p)*dt*12;if(f.y>H+5){f.y=-5;f.x=Math.random()*W}}
 if(Math.random()<dt*7){const list=homes.filter(h=>h.lit>.9&&h.smoke);const h=list[Math.random()*list.length|0];if(h)puffs.push({x:h.smoke[0],y:h.smoke[1],s:h.s*.12,a:0})}
 for(const p of puffs){p.a+=dt/3.4;p.y-=dt*p.s*3.6;p.x+=dt*p.s*(1+p.a*1.6);}
 puffs=puffs.filter(p=>p.a<1)
}
function bell(){
 const [x,y,r]=spot.bell,[ax,ay,aw,ah]=spot.arch;c.save();c.beginPath();c.moveTo(ax-aw/2,ay+ah);c.lineTo(ax-aw/2,ay+aw/2);c.arc(ax,ay+aw/2,aw/2,Math.PI,0);c.lineTo(ax+aw/2,ay+ah);c.clip()
 if(warm>.02||waves.length){c.globalAlpha=Math.min(1,.35+warm*.6);c.drawImage(lamp,ax-aw*1.3,ay-aw*.5,aw*2.6,aw*2.6);c.globalAlpha=1}
 c.fillStyle='#5d7f96';c.fillRect(ax-aw/2,y-r*.18,aw,r*.24)
 c.translate(x,y);c.rotate(angle)
 // 추
 c.save();c.rotate(clamp(-angle*.75-speed*.05,-.5,.5));c.fillStyle='#2a2f3a';c.fillRect(-r*.05,r*.5,r*.1,r*1.55);c.beginPath();c.arc(0,r*2.12,r*.19,0,7);c.fill();c.restore()
 const body=()=>{c.beginPath();c.moveTo(-r*.30,r*.12);c.bezierCurveTo(-r*.92,r*.22,-r*.72,r*1.25,-r*1.10,r*1.86);c.quadraticCurveTo(0,r*2.12,r*1.10,r*1.86);c.bezierCurveTo(r*.72,r*1.25,r*.92,r*.22,r*.30,r*.12);c.closePath()}
 c.fillStyle='#d99a2b';body();c.fill();c.save();body();c.clip();c.fillStyle='#8a4f16';c.beginPath();c.moveTo(r*.30,0);c.bezierCurveTo(r*.5,r*.8,r*.3,r*1.3,r*.62,r*2.1);c.lineTo(r*1.4,r*2.1);c.lineTo(r*1.4,0);c.fill()
 c.fillStyle='#ffe19a';for(let i=0;i<5;i++)cut(c,-r*(.52-i*.09),r*(.95+i*.04),r*(1.1-i*.17),1.62+i*.03,r*.075)
 c.fillStyle='#6d3b10';cut(c,0,r*1.52,r*2.1,0,r*.07,r*.06);cut(c,0,r*1.66,r*2.3,0,r*.05,r*.07);cut(c,0,r*.55,r*1.4,0,r*.05,r*.03);c.restore()
 c.fillStyle='#b77a20';c.fillRect(-r*.14,-r*.14,r*.28,r*.34);c.restore()
}
function draw(){
 const lit=homes.reduce((a,h)=>a+h.lit,0)+Math.round(warm*24)/6;if(lit!==glowed){glowed=lit;const l=lights.getContext('2d');l.setTransform(k,0,0,k,0,0);l.clearRect(0,0,W,H);for(const h of homes)if(!h.church)glow(l,h,h.lit,lamp,1-warm*.6)}
 const w2=warm.toFixed(3);if(morning.style.opacity!==w2){morning.style.opacity=front[1].style.opacity=w2;morning.style.visibility=front[1].style.visibility=warm<.004?'hidden':'visible'}
 c.setTransform(k,0,0,k,0,0);c.globalAlpha=1;c.clearRect(0,0,W,H)
 c.fillStyle='#dfe9ec';for(const p of puffs){c.globalAlpha=.7*(1-p.a)*Math.min(1,p.a*6);c.beginPath();c.arc(p.x,p.y,p.s*(1+p.a*2.6),0,7);c.fill()}c.globalAlpha=1
 const nave=homes.at(-1);if(nave.lit){for(const q of nave.panes){c.globalAlpha=nave.lit;c.fillStyle=INK.lamp;c.beginPath();c.moveTo(q[0],q[1]+q[3]);c.lineTo(q[0],q[1]+q[2]/2);c.arc(q[0]+q[2]/2,q[1]+q[2]/2,q[2]/2,Math.PI,0);c.lineTo(q[0]+q[2],q[1]+q[3]);c.fill();c.fillStyle='#a8501a';c.fillRect(q[0]+q[2]*.46,q[1],q[2]*.08,q[3]);c.fillRect(q[0],q[1]+q[3]*.42,q[2],q[2]*.08);c.globalAlpha=nave.lit*.7;c.drawImage(lamp,q[0]-q[2]*2,q[1]-q[3]*.6,q[2]*5,q[3]*2.4)}c.globalAlpha=1}
 bell()
 // 줄
 const [rx,ry,end]=spot.rope,u=spot.u,tip=end+pull*u;c.strokeStyle='#e9d3a4';c.lineWidth=5*u;c.lineCap='round';c.beginPath();c.moveTo(spot.bell[0]-spot.bell[2]*.9,spot.bell[1]+4*u);c.quadraticCurveTo(rx+10*u,ry-60*u,rx,ry);c.quadraticCurveTo(rx+Math.sin(time*1.4)*3*u-speed*3*u,(ry+tip)/2,rx,tip);c.stroke()
 c.fillStyle='#9c7a45';for(let y=ry;y<tip;y+=11*u)cut(c,rx,y,8*u,.8,2*u)
 c.fillStyle=INK.red;c.beginPath();c.ellipse(rx,tip+6*u,12*u,15*u,0,0,7);c.fill();for(let i=-3;i<=3;i++)cut(c,rx+i*3.4*u,tip+38*u,46*u,Math.PI/2-i*.05,6*u)
 // 등불을 들고 오르는 사람들
 for(const p of people)if(p.go&&p.t<1){
  const [x,y]=spot.path(p.t),s=(20+58*p.t)*u*p.s,b=Math.abs(Math.sin(time*5+p.s*40))*s*.03,a=Math.min(1,p.t*14);c.globalAlpha=a;c.drawImage(lamp,x-s*1.3,y-s*1.4,s*2.8,s*2.2)
  c.fillStyle='#122238';const st=Math.sin(time*5+p.s*40)*s*.07;c.fillRect(x-s*.12+st,y-s*.26,s*.09,s*.26);c.fillRect(x+s*.03-st,y-s*.26,s*.09,s*.26)
  c.fillStyle=p.ink;c.beginPath();c.moveTo(x-s*.2,y-s*.2-b);c.quadraticCurveTo(x-s*.2,y-s*.78-b,x,y-s*.80-b);c.quadraticCurveTo(x+s*.2,y-s*.78-b,x+s*.2,y-s*.2-b);c.fill()
  c.fillStyle='#2a1c1a';c.beginPath();c.arc(x,y-s*.90-b,s*.125,0,7);c.fill();c.fillStyle='#f7efe0';c.fillRect(x-s*.15,y-s*.80-b,s*.3,s*.07)
  c.fillStyle=INK.lamp;c.fillRect(x+s*.23,y-s*.42-b,s*.11,s*.15);c.globalAlpha=1
 }
 // 퍼지는 종소리
 const [bx,by,br]=spot.bell;c.strokeStyle=warm>.5?'#fff3cf':INK.lamp;for(const w of waves)for(let i=0;i<3;i++){const r=w.r-i*26*u;if(r<br)continue;const a=(1-w.r/Math.min(w.end,Math.hypot(W,H)*1.1))*w.p*(.62-i*.17);if(a<=0)continue;c.globalAlpha=a;c.lineWidth=(5-i*1.3)*u;c.setLineDash([r*.32,r*.05,r*.11,r*.035]);c.lineDashOffset=r*.21*(i+1);c.beginPath();c.arc(bx,by+br,r,0,7);c.stroke()}c.setLineDash([]);c.globalAlpha=1
 c.fillStyle='#fff';for(const f of flakes){c.globalAlpha=.85;c.fillRect(f.x,f.y,f.s*1.700,f.s*1.700)}c.globalAlpha=1
 place()
}
function frame(now){const dt=clamp((now-last)/1000,0,.04);last=now;tick(dt);draw();if(seen&&!document.hidden)requestAnimationFrame(frame);else running=false}
const wake=()=>{if(calm){draw();return}if(running||!seen||document.hidden||!spot)return;running=true;last=performance.now();requestAnimationFrame(frame)}

grip.addEventListener('pointerdown',e=>{held={y:e.clientY,id:e.pointerId,top:0};grip.setPointerCapture(e.pointerId);rung++;hero.classList.add('rung')})
grip.addEventListener('pointermove',e=>{if(!held)return;pull=clamp((e.clientY-held.y)/spot.u,0,120);held.top=Math.max(held.top,pull);wake()})
const drop=()=>{if(!held)return;const p=held.top;held=null;kick(p>14?.55+p/120:.75)}
grip.addEventListener('pointerup',drop);grip.addEventListener('pointercancel',drop)
grip.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();rung++;hero.classList.add('rung');kick(1)}})
function kick(power){if(calm){homes.forEach(h=>{h.lit=h.goal=1});warm=1;sound(power);draw();return}armed=0;speed-=5.2*clamp(power,.4,1.300);wake()}
$('#mute').addEventListener('click',e=>{const off=hero.classList.toggle('mute');e.currentTarget.setAttribute('aria-pressed',String(off));e.currentTarget.textContent=off?'종소리 켜기':'종소리 끄기';if(off&&audio){audio.close();audio=null}})

let size=0;new ResizeObserver(()=>{clearTimeout(size);size=setTimeout(()=>{if(Math.abs(hero.clientWidth-W)>1||Math.abs(hero.clientHeight-H)>90){build();draw()}},120)}).observe(hero)
new IntersectionObserver(([e])=>{seen=e.isIntersecting;wake()}).observe(hero)
document.addEventListener('visibilitychange',wake)
build();if(calm){homes.forEach(h=>{h.lit=h.goal=1});warm=1}
box.classList.add('on');draw();wake()
if(!calm)setTimeout(()=>{if(!rung)kick(.62)},1100)

// 구역 모임: 마을마다 작은 풍경을 그리고, 고르면 그 마을에 불이 켜진다.
const plots=[...document.querySelectorAll('.areas canvas')].map((cv,i)=>({cv,i,lit:0,goal:0,homes:[],base:sheet(),row:cv.closest('li')}))
function plot(p){
 const w=p.cv.clientWidth,h=p.cv.clientHeight,d=Math.min(devicePixelRatio||1,2);if(!w)return;p.cv.width=p.base.width=w*d;p.cv.height=p.base.height=h*d;p.w=w;p.h=h;p.d=d
 const x=p.base.getContext('2d');x.scale(d,d);const r=dice(40+p.i*17),s=h*.17;p.homes=[];x.fillStyle='#173a60';x.fillRect(0,0,w,h);for(let i=0;i<w*h/900;i++){x.fillStyle='rgb(120 170 205/.22)';cut(x,r()*w,r()*h*.6,30+r()*90,0,1+r()*2)}
 for(let k=0;k<3;k++){const y0=h*(.50+k*.17),f=q=>y0+Math.sin(q/w*5+k*2+p.i)*h*.05;x.fillStyle=k%2?'#c3d6e0':'#dbe7ea';x.beginPath();x.moveTo(0,h);for(let q=0;q<=w+10;q+=10)x.lineTo(q,f(q));x.lineTo(w,h);x.fill();x.fillStyle='#93b2c6';for(let i=0;i<w/14;i++){const q=r()*w;cut(x,q,f(q)+8+r()*h*.2,20+r()*50,0,1.500+r()*3)}
  let q=s*(.6+r());const ss=s*(.7+k*.28);while(q<w-ss*.8){if(r()<(p.i===1?.35:.72)){p.homes.push(house(x,q,f(q)+ss*.5,ss,r,r()>.5));q+=ss*2.3}else{pine(x,q,f(q)+ss*.4,ss*(1.700+r()),r);q+=ss*.9}}}
 show(p)
}
function show(p){const x=p.cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.drawImage(p.base,0,0);x.setTransform(p.d,0,0,p.d,0,0);p.homes.forEach((h,i)=>glow(x,h,clamp(p.lit*(p.homes.length+3)/3-i/3,0,1),lamp))}
function light(p,on){p.goal=on?1:0;if(p.busy)return;p.busy=true;let t=performance.now();const go=n=>{const dt=Math.min(.05,(n-t)/1000);t=n;p.lit=calm?p.goal:clamp(p.lit+Math.sign(p.goal-p.lit)*dt*1.4,0,1);show(p);if(Math.abs(p.goal-p.lit)>.001)requestAnimationFrame(go);else p.busy=false};requestAnimationFrame(go)}
if(plots.length){
 const eye=new IntersectionObserver(list=>list.forEach(e=>{const p=plots.find(q=>q.cv===e.target);if(e.isIntersecting){if(!p.w)plot(p);if(matchMedia('(hover:none)').matches||p.i===0)light(p,true)}}),{threshold:.35});plots.forEach(p=>{eye.observe(p.cv);p.row.addEventListener('pointerenter',()=>{plots.forEach(q=>q!==p&&q.w&&light(q,false));if(p.w)light(p,true)})})
 let late=0;addEventListener('resize',()=>{clearTimeout(late);late=setTimeout(()=>plots.forEach(p=>p.w&&plot(p)),200)})
}
