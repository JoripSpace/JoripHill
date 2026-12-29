// 목판화처럼 몇 가지 잉크로만 그리는 마을. 화면 크기가 바뀔 때 한 번만 그려 두고 다시 쓴다.
export const INK={night:'#0d2440',deep:'#14335a',far:'#2c5a80',snow:'#edf3f1',shade:'#a9c3d3',blue:'#5f8dab',wall:'#1b3350',pine:'#12323a',lamp:'#ffc648',red:'#e4482b',dawn:'#f6b98a'}
export function dice(seed){return ()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^(seed>>>15),1|seed);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296}}
// 조각칼 자국: 가운데가 굵고 양 끝이 가는 선
export function cut(c,x,y,len,ang,w,bend=0){const dx=Math.cos(ang)*len/2,dy=Math.sin(ang)*len/2,nx=-Math.sin(ang),ny=Math.cos(ang);c.beginPath();c.moveTo(x-dx,y-dy);c.quadraticCurveTo(x+nx*(w/2+bend),y+ny*(w/2+bend),x+dx,y+dy);c.quadraticCurveTo(x+nx*(bend-w/2),y+ny*(bend-w/2),x-dx,y-dy);c.fill()}
const poly=(c,...p)=>{c.beginPath();for(let i=0;i<p.length;i+=2)i?c.lineTo(p[i],p[i+1]):c.moveTo(p[i],p[i+1]);c.closePath();c.fill()}

export function pine(c,x,y,h,r){
 c.fillStyle=INK.night;c.fillRect(x-h*.03,y-h*.16,h*.06,h*.18)
 for(let i=0;i<4;i++){const t=i/4,w=h*(.33-.07*i),b=y-h*(.10+t*.66),top=b-h*.40
  c.fillStyle=INK.pine;poly(c,x-w,b,x-w*.4,b-h*.05,x,b+h*.02,x+w*.45,b-h*.04,x+w,b,x+w*.08,top,x-w*.06,top)
  c.fillStyle=INK.snow;poly(c,x-w*.94,b-h*.012,x-w*.42,b-h*.09-r()*h*.03,x-w*.2,b-h*.05,x+w*.02,b-h*.14,x+w*.2,b-h*.10,x+w*.07,top,x-w*.06,top)}
}
// 집 한 채: 눈 덮인 지붕과 창. 창의 자리를 돌려주면 불을 따로 켤 수 있다.
export function house(c,x,y,s,r,flip){
 const w=s*(1.25+r()*.5),h=s*.46,o=s*.2,f=flip?-1:1,panes=[]
 c.fillStyle=INK.wall;c.fillRect(x-w/2,y-h,w,h);c.fillStyle='#274a6b';poly(c,x+f*w/2,y,x+f*w/2,y-h,x+f*(w/2-s*.42),y-h,x+f*(w/2-s*.42),y)
 c.fillStyle=INK.night;poly(c,x-w/2-o,y-h+s*.07,x+w/2+o,y-h+s*.07,x+w/2-o*.6,y-h-s*.46,x-w/2+o*.6,y-h-s*.46)
 c.fillStyle=INK.snow;poly(c,x-w/2-o*1.05,y-h-s*.005,x+w/2+o*1.05,y-h-s*.005,x+w/2-o*.5,y-h-s*.52,x-w/2+o*.5,y-h-s*.55)
 c.fillStyle=INK.shade;for(let i=0;i<4;i++)cut(c,x-w*.35+w*.24*i+r()*s*.1,y-h-s*.17,s*.30,1.25+r()*.4,s*.045)
 const cx=x-f*w*.26;c.fillStyle='#3a2b33';c.fillRect(cx-s*.07,y-h-s*.72,s*.14,s*.26);c.fillStyle=INK.snow;c.fillRect(cx-s*.09,y-h-s*.76,s*.18,s*.07)
 const n=w>s*1.5?3:2;for(let i=0;i<n;i++){const px=x-w/2+w*(i+.5)/n,pw=s*.2,ph=s*.22;panes.push([px-pw/2,y-h*.78,pw,ph]);c.fillStyle='#0a1a2f';c.fillRect(px-pw/2,y-h*.78,pw,ph)}
 c.fillStyle=INK.snow;cut(c,x,y+s*.01,w*1.25,0,s*.12)
 return {x,y,s,panes,smoke:[cx,y-h-s*.78]}
}
export function glow(c,h,k,sprite,soft=1){
 if(k<=0)return
 c.globalAlpha=Math.min(1,k)*.85*soft;c.drawImage(sprite,h.x-h.s*2.1,h.y-h.s*2,h.s*4.2,h.s*3.6)
 c.globalAlpha=Math.min(1,k*1.5);c.fillStyle=INK.lamp;for(const p of h.panes)c.fillRect(...p)
 c.fillStyle='#fff3c8';for(const p of h.panes)c.fillRect(p[0]+p[2]*.14,p[1]+p[3]*.12,p[2]*.3,p[3]*.76)
 c.globalAlpha=1
}
export function halo(){const n=document.createElement('canvas');n.width=n.height=96;const c=n.getContext('2d'),g=c.createRadialGradient(48,48,2,48,48,48);g.addColorStop(0,'rgb(255 190 70/.75)');g.addColorStop(.35,'rgb(255 170 60/.26)');g.addColorStop(1,'rgb(255 160 50/0)');c.fillStyle=g;c.fillRect(0,0,96,96);return n}

export function sky(c,W,H,dawn){
 const r=dice(5),g=c.createLinearGradient(0,0,0,H*.62)
 if(dawn){g.addColorStop(0,'#1c4a7c');g.addColorStop(.5,'#6d93ad');g.addColorStop(.82,'#f3b98c');g.addColorStop(1,'#ffd9a0')}
 else{g.addColorStop(0,'#0b1f39');g.addColorStop(.55,'#16406a');g.addColorStop(1,'#4b83a6')}
 c.fillStyle=g;c.fillRect(0,0,W,H)
 const u=H/860;for(let i=0;i<W*H/2600;i++){const y=Math.pow(r(),.8)*H*.6,t=y/(H*.6);c.fillStyle=dawn?(t>.6?'rgb(255 236 200/.30)':'rgb(190 215 225/.20)'):`rgb(120 170 205/${.06+.16*t})`;cut(c,r()*W,y,(40+r()*170)*u,(r()-.5)*.05,(1.200+r()*2.6)*u)}
 if(!dawn)for(let i=0;i<W/11;i++){const y=r()*H*.42;c.fillStyle='#fff';c.globalAlpha=.3+r()*.7;const s=(.7+r()*r()*2.4)*u;c.beginPath();c.moveTo(0,0);const x=r()*W;c.beginPath();c.moveTo(x-s*1.6,y);c.lineTo(x,y-s*.5);c.lineTo(x+s*1.6,y);c.lineTo(x,y+s*.5);c.moveTo(x-s*.5,y);c.lineTo(x,y-s*1.8);c.lineTo(x+s*.5,y);c.lineTo(x,y+s*1.8);c.fill();c.globalAlpha=1}
}
const ridge=(r,W,base,amp,step)=>{const p=[];let v=0;for(let x=-step;x<=W+step;x+=step){v=v*.5+(r()-.5)*amp;p.push([x,base+v])}return p}
export function peaks(c,W,H,dawn){
 const r=dice(21),u=H/860
 for(const [base,amp,ink,step] of [[.455,150,dawn?'#7f9fb4':'#2b5d84',130],[.50,110,dawn?'#4f7c9a':'#1f4a72',105]]){
  const p=ridge(r,W,H*base,amp*u,step*u);c.fillStyle=ink;c.beginPath();c.moveTo(0,H);p.forEach(q=>c.lineTo(...q));c.lineTo(W,H);c.fill()
  c.fillStyle=dawn?'#ffe9cd':'#cfe0e8'
  for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],n=11;for(let k=0;k<n;k++){const t=k/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,len=(18+r()*62)*u,ang=b[1]>a[1]?1.05+r()*.3:2.05-r()*.3;cut(c,x+Math.cos(ang)*len*.5,y+Math.sin(ang)*len*.5+1,len,ang,(3+r()*6)*u)}}
 }
}
// 뒤에서 앞으로 겹치는 눈 언덕과 집들
export function village(c,W,H,tall){
 const r=dice(77),u=H/860,homes=[],rows=tall?7:7
 for(let k=0;k<rows;k++){
  const t=k/(rows-1),base=H*(.53+.40*Math.pow(t,1.2)),amp=(16+34*t)*u,s=(tall?.66:1)*(19+56*Math.pow(t,1.3))*u,ph=r()*9,hill=x=>base+Math.sin(x/W*(5-t*2)+ph)*amp+Math.sin(x/W*11+ph*2)*amp*.35
  c.fillStyle=k%2?'#dbe8ea':INK.snow;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+20;x+=20)c.lineTo(x,hill(x));c.lineTo(W,H);c.fill()
  c.fillStyle=INK.shade;for(let i=0;i<W/(9*u);i++){const x=r()*W;cut(c,x,hill(x)+(8+Math.pow(r(),1.6)*80)*u,(20+r()*70)*u,.12*Math.cos(x/W*(5-t*2)+ph)+(r()-.5)*.1,(1.4+r()*3)*u*(.6+t))}
  let x=s*(.4+r()*2);const end=k===rows-1?W*.42:W
  while(x<end){
   const y=hill(x)+s*.16,kind=r()
   if(kind<.66){homes.push(house(c,x,y+s*.35,s,r,r()>.5));x+=s*(1.85+r()*.8)}
   else if(kind<.93){const n=1+(r()*3|0);for(let i=0;i<n;i++){pine(c,x,y+s*(.2+r()*.3),s*(1.5+r()*1.1),r);x+=s*(.5+r()*.3)}x+=s*.5}
   else x+=s*2
  }
 }
 return homes
}
// 교회가 선 앞 언덕. 종탑과 종 자리, 문까지 오르는 길을 돌려준다.
export function church(c,W,H,tall){
 const r=dice(9),u=(tall?.64:1)*H/860,cx=W*(tall?.62:.725),gy=H*(tall?.80:.79),tw=176*u,top=gy-(tall?362:388)*u
 const hump=x=>{const d=(x-cx-90*u)/(W*(tall?.75:.40));return gy+4*u+(1-Math.exp(-d*d*2.2))*H*.30}
 c.fillStyle='#f7faf6';c.beginPath();c.moveTo(0,H+9);for(let x=0;x<=W+10;x+=10)c.lineTo(x,hump(x));c.lineTo(W,H+9);c.fill()
 c.fillStyle=INK.shade;for(let i=0;i<150;i++){const x=r()*W,y=hump(x)+(14+Math.pow(r(),1.3)*220)*u,sl=(hump(x+4)-hump(x-4))/8;cut(c,x,y,(50+r()*150)*u,Math.atan(sl)+(r()-.5)*.08,(2+r()*5)*u)}
 // 길
 const road=[[cx-6*u,gy+6*u],[cx-40*u,gy+60*u],[cx-190*u,gy+105*u],[tall?-60:cx-430*u,H+30*u]],B=t=>{const m=1-t;return [0,1].map(i=>m*m*m*road[0][i]+3*m*m*t*road[1][i]+3*m*t*t*road[2][i]+t*t*t*road[3][i])}
 c.fillStyle='#c3d6df';for(let i=0;i<=90;i++){const t=i/90,[x,y]=B(t);c.beginPath();c.ellipse(x,y,(15+50*t)*u,(5+13*t)*u,0,0,7);c.fill()}
 c.fillStyle='#86a9be';for(let i=0;i<70;i++){const t=r(),[x,y]=B(t),w=(12+40*t)*u;cut(c,x+(r()-.5)*w*1.4,y+(r()-.5)*8*u*t,(8+18*t)*u,.1,(2+4*t)*u)}
 // 예배당
 const nx=cx+tw*.42,nw=330*u,nh=165*u
 c.fillStyle='#c9dae2';c.fillRect(nx,gy-nh,nw,nh+8*u);c.fillStyle='#9fbccd';for(let y=gy-nh+14*u;y<gy;y+=15*u)for(let x=nx;x<nx+nw;x+=70*u)cut(c,x+35*u,y+(r()-.5)*2*u,72*u,0,1.700*u)
 c.fillStyle=INK.night;poly(c,nx-10*u,gy-nh+10*u,nx+nw+34*u,gy-nh+10*u,nx+nw-18*u,gy-nh-112*u,nx-10*u,gy-nh-112*u)
 c.fillStyle='#f7faf6';poly(c,nx-10*u,gy-nh-4*u,nx+nw+38*u,gy-nh-4*u,nx+nw-14*u,gy-nh-124*u,nx-10*u,gy-nh-128*u)
 c.fillStyle=INK.shade;for(let i=0;i<26;i++)cut(c,nx+r()*nw,gy-nh-(20+r()*86)*u,(26+r()*46)*u,1.3,(2+r()*4)*u)
 const panes=[];for(let i=0;i<3;i++)panes.push([nx+(62+i*88)*u,gy-nh+36*u,40*u,84*u])
 // 종탑
 const x0=cx-tw/2;c.fillStyle='#eef4f2';c.fillRect(x0,top,tw,gy-top+10*u);c.fillStyle='#b9cfda';c.fillRect(x0+tw*.80,top,tw*.2,gy-top+10*u)
 c.fillStyle='#a5c0cf';for(let y=top+18*u,j=0;y<gy;y+=21*u,j++)for(let x=x0+(j%2?18:0)*u;x<x0+tw-20*u;x+=46*u)if(r()>.35)cut(c,x+20*u,y,(22+r()*20)*u,0,2.4*u)
 const roofH=(tall?118:136)*u;c.fillStyle=INK.night;poly(c,x0-20*u,top+10*u,x0+tw+20*u,top+10*u,cx,top-roofH);c.fillStyle='#f7faf6';poly(c,x0-24*u,top-4*u,x0+tw*.62,top-4*u,cx+4*u,top-roofH-8*u,cx-6*u,top-roofH-4*u);c.fillStyle='#c7dae3';poly(c,x0+tw*.62,top-4*u,x0+tw+24*u,top-4*u,cx+4*u,top-roofH-8*u)
 c.fillStyle=INK.shade;for(let i=0;i<9;i++)cut(c,cx-(12+i*7)*u,top-(16+r()*70)*u,(24+r()*30)*u,2.1,3.4*u)
 c.fillStyle=INK.red;c.fillRect(cx-4.500*u,top-roofH-74*u,9*u,72*u);c.fillRect(cx-22*u,top-roofH-54*u,44*u,9*u)
 const arch=(x,y,w,h)=>{c.beginPath();c.moveTo(x-w/2,y+h);c.lineTo(x-w/2,y+w/2);c.arc(x,y+w/2,w/2,Math.PI,0);c.lineTo(x+w/2,y+h);c.closePath()}
 const by=top+30*u,bw=132*u,bh=172*u;c.fillStyle='#93b2c4';arch(cx,by-9*u,bw+20*u,bh+12*u);c.fill();c.fillStyle='#0a1a30';arch(cx,by,bw,bh);c.fill();c.fillStyle='#f7faf6';c.fillRect(cx-bw/2-20*u,by+bh,bw+40*u,14*u);c.fillStyle='#8fb0c2';c.fillRect(cx-bw/2-20*u,by+bh+14*u,bw+40*u,6*u)
 // 문
 const dy=gy-128*u;c.fillStyle='#93b2c4';arch(cx,dy-9*u,88*u,137*u);c.fill();c.fillStyle='#7c2418';arch(cx,dy,70*u,130*u);c.fill();c.fillStyle='#4b130d';c.fillRect(cx-2*u,dy+4*u,4*u,126*u);for(let i=0;i<5;i++){cut(c,cx-18*u,dy+(26+i*22)*u,26*u,0,2.500*u);cut(c,cx+18*u,dy+(26+i*22)*u,26*u,0,2.500*u)}
 c.fillStyle='#f7faf6';cut(c,cx,gy+7*u,tw*1.3,0,20*u);cut(c,nx+nw*.5,gy+8*u,nw*1.15,0,22*u)
 pine(c,nx+nw+64*u,gy+16*u,230*u,r);if(!tall)pine(c,nx+nw+150*u,gy+40*u,170*u,r)
 return {u,bell:[cx,by+22*u,48*u],arch:[cx,by,bw,bh],rope:[x0-26*u,by+58*u,gy-150*u],door:[cx,dy,70*u,130*u],home:{x:nx+nw*.45,y:gy-10*u,s:78*u,panes},path:B}
}
