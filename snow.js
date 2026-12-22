let c=sky.getContext('2d'),W,H,S,X,Y,bg,angle=0,velocity=0,drag,hold=0,items=[],hits=[],mem=[],seed=145
const R=()=> (seed=seed*16807%2147483647)/2147483647,T=2*Math.PI,{sin,cos}=Math
function sprite(w,h,draw,d=2){let a=document.createElement('canvas'),old=c;a.width=w*d;a.height=h*d;c=a.getContext('2d');c.scale(d,d);c.translate(w/2,h/2);draw();c=old;return a}
function dot(x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,T);c.fill()}
function line(x,y,u,v,f,w=1){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
function halo(x,y,r,f){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,'transparent');dot(x,y,r,g)}
function poly(p,f){c.beginPath();p.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fillStyle=f;c.fill()}
const spark=sprite(60,60,()=>{halo(0,0,30,'#72c5ff99');halo(0,0,11,'#deffff');for(let i=0;i<4;i++){poly([[-1,0],[0,-26],[1,0]],'white');c.rotate(T/4)}})
const glow=sprite(56,56,()=>{halo(0,0,28,'#689fff77');halo(0,0,13,'#8eeaffcc');halo(0,0,6,'#fff');dot(0,0,2.25,'#fffff2')})
const fir=Array.from({length:16},(_,i)=>sprite(108,88,()=>{
for(let k=-4;k<=4;k++){let x=k*10,y=32-Math.abs(k)*5+R()*7;line(0,-32,x,y,'#123569',3)
for(let j=0;j<56;j++){let t=R(),a=Math.atan2(y+32,x)+(R()-.5)*2.6,l=(1-t*.6)*(6+R()*14),u=x*t,v=-32+(y+32)*t;line(u,v,u+l*cos(a),v+l*sin(a),['#1e4171','#315984','#5083b5','#75abd6','#96cbed','#c5ecff','#f7fdff'][Math.min(6,Math.floor(R()*3+t*2+i%4*.7))],.5+R()*1.3)}
}}))
function orb(colors){return sprite(48,52,()=>{c.fillStyle='#d7edff';c.fillRect(-4,-24,8,7);let g=c.createRadialGradient(-8,-10,1,0,0,20);colors.forEach((f,i)=>g.addColorStop([0,.22,.62,.85,1][i],f));dot(0,0,20,g);dot(-7,-10,3,'white');dot(-1,-12,1.3,'white');c.strokeStyle='#ffffffab';c.lineWidth=1.2;c.beginPath();c.arc(0,0,17,.45,1.55);c.stroke();for(let i=0;i<28;i++)dot(R()*22-11,R()*19-6,R()*.75,'#ffffffaa')})}
const balls=[orb(['white','#8fe6ff','#4eabfb','#255db7','#7acbff']),orb(['white','#fff','#d2edff','#8eb4df','white']),orb(['white','#c3d5ff','#7787fe','#494aaa','#c6caff'])]
const star=sprite(160,160,()=>{halo(0,0,80,'#77cbffac');halo(0,0,51,'#fffbd2aa');for(let i=0;i<10;i++){let a=i*T/10,b=a+T/10,r=i%2?15:34,q=49-r;poly([[0,0],[sin(a)*r,-cos(a)*r],[sin(b)*q,-cos(b)*q]],i%2?'#fffef3':'#ffdc91')}halo(0,0,19,'white')})
const flakeImg=sprite(50,50,()=>{for(let i=0;i<6;i++){line(0,0,0,-22,'white',2);for(let j of [-1,1]){line(0,-11,6*j,-17,'#dbf7ff',2);line(0,-6,5*j,-9,'white',1)}c.rotate(T/6)}})
const bow=sprite(80,70,()=>{for(let j=0;j<2;j++){let g=c.createLinearGradient(0,-16,0,20);['#92b6fa','white','#9bcfff','#5488cc','#ddfaff'].forEach((f,i)=>g.addColorStop(i/4,f));poly([[0,0],[9,0],[24,30],[14,26],[10,33]],g);c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(36,-34,35,-13,31,6);c.quadraticCurveTo(28,17,0,3);c.fill();c.scale(-1,1)}dot(0,0,6,'#dffaff');dot(-2,-2,2,'white')})
function add(a,r,y,img,w,tilt=0){items.push({a,r,y,img,w,tilt})}
for(let i=0;i<13;i++){
 let y=89+i*38,r=16+i*13.6,n=12+i*4
 for(let j=0;j<n;j++){let a=T*j/n+i*2.4;for(let k=0;k<2;k++)add(a,r*(k?.93:.63)+R()*10,y+R()*18-k*19,fir[Math.floor(R()*16)],(53+i*4)*(.8+R()*.4),.72)}
}
const threadLight=sprite(32,32,()=>{
 halo(0,0,16,'#2587ff85');halo(0,0,8,'#5adfffcc');halo(0,0,4,'#c3faff');dot(0,0,1.45,'white')
})
for(let i=0;i<5;i++){
 let y=140+i*94,r=y*.31+4,n=6+i*3
 for(let j=0;j<480;j++){let a=T*j/480+i*1.7,v=y+23*cos(3*a+i*2)+9*sin(a);add(a,r+15,v,balls[1],3.5)
 let bead=items[items.length-1]
 bead.band=i;bead.index=j
 if(j%15===0)R()}
 for(let j=0;j<n;j++){let a=T*j/n+i*3.75,v=y+26+sin(j*3+i)*19;add(a,r+18,v,j%6===1?bow:j%5===2?flakeImg:balls[(j+i)%3],(j%6===1?59:j%5===2?39:31+R()*17)*(.73+i*.075),.17)}
}
for(let i=0;i<470;i++){let y=90+Math.sqrt(R())*474;add(R()*T,y*.32+R()*16,y,i%9?glow:spark,13+R()*37)}
function resize(){
 W=innerWidth;H=innerHeight;let d=Math.min(2,devicePixelRatio);sky.width=W*d;sky.height=H*d;sky.style.width=W+'px';sky.style.height=H+'px';c.setTransform(d,0,0,d,0,0)
 S=Math.min(W/465,H*(W<701?.64:.675)/600);X=W/2;Y=H*(W<701?.51:.49)-300*S
 bg=sprite(W,H,()=>{c.translate(-X,-H/2);let ground=Y+577*S
 let g=c.createLinearGradient(0,0,0,H);['#010310','#040b20','#0d2146','#04091b'].forEach((f,i)=>g.addColorStop([0,.46,.78,1][i],f));c.fillStyle=g;c.fillRect(0,0,W,H)
 halo(X,Y+340*S,510*S,'#295baf83')
 for(let i=0;i<W*H/1450;i++){let x=R()*W,y=R()*ground;dot(x,y,R()*1.1,'#c6e8ff99');if(i%16===0){let s=10+R()*32;c.drawImage(spark,x-s/2,y-s/2,s,s)}}
 for(let i=0;i<230;i++){let x=R()*W,h=(.06+R()*.26)*H*Math.abs(x-X)/X,y=ground+R()*30;for(let k=0;k<7;k++){let w=h*(.04+k*.024),v=y-h+k*h*.11;poly([[x,v],[x-w,v+h*.34],[x+w,v+h*.34]],'#08193655')}}
 c.fillStyle='#050d23';c.fillRect(0,ground,W,H-ground);c.translate(X,ground);c.scale(S,S*.18);halo(0,0,540,'#619fffb0');halo(0,0,320,'#96e4ffbd')
 },1)
}
onresize=resize;resize()
const recipientField=document.getElementById('recipient')
try{recipientField.value=localStorage.getItem('snowwish.to')||''}catch{}
recipientField.oninput=()=>{try{localStorage.setItem('snowwish.to',recipientField.value)}catch{}}
recipientField.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)recipientField.blur()}
let settled=0
function snowline(x){
 const u=x/W
 return H-Math.min(78,H*.092)*Math.min(1,settled/420)*(.35+.51*Math.pow(2*u-1,2)+.07*sin(13*u+1)+.04*sin(37*u)+.014*sin(80*u))
}
function bank(){
 if(!settled)return
 for(let layer of [0,1]){
 let g=c.createLinearGradient(0,H-Math.min(78,H*.092)*Math.min(1,settled/420),0,H)
 g.addColorStop(0,'#f2fcff');g.addColorStop(.68,layer?'#e1f4ff':'#93bde9');g.addColorStop(1,layer?'#7da6dc':'#446aa9')
 c.beginPath();c.moveTo(0,H)
 for(let x=0;x<W+3;x+=2)c.lineTo(x,snowline(x)+layer*(H-snowline(x))*(.4+.14*sin(x/60)))
 c.lineTo(W,H);c.fillStyle=g;c.fill();c.strokeStyle='#ecfaffba';c.stroke()
 }
}
const snow=Array.from({length:330},()=>[R(),R(),R()**3])
let prev=0
// Spiral arms are projected onto the ground plane in two depth passes.
const dust=Array.from({length:3200},(_,i)=>{
 const u=R(),spread=(R()+R()+R()-1.5)*(i%5?1:3)
 return [125+u*300+spread*20,i%3*T/3+u*3.9+spread*.16,spread*9,R(),R()*T]
})
const mist=sprite(120,50,()=>{c.scale(1,.4);halo(0,0,59,'#579dff44')})
function galaxy(t,front){
 c.save();c.globalCompositeOperation='lighter'
 const phase=t*.00032+angle*.12
 for(let k=0;k<3;k++)for(let j=0;j<68;j++){
 let u=j/68,a=k*T/3+u*3.9+phase,z=sin(a)
 if((z>0)!==front)continue
 let r=125+u*300,x=r*cos(a),y=564+r*z*.125
 c.globalAlpha=.43*(1-u*u)
 c.drawImage(mist,x-68,y-21,136,42)
 }
 for(let [r,a,h,b,q] of dust){
 a+=phase+.05*sin(t*.0007+q);let z=sin(a)
 if((z>0)!==front)continue
 let x=r*cos(a),y=564+r*z*.125+h+2*sin(q+t*.001),l=.6+.4*cos(q+t*.002)
 c.globalAlpha=l*Math.min(1,Math.max(0,(445-r)/110))*(front?.92:.68)
 let size=.5+b*b*1.65;c.fillStyle=b>.72?'#d3f5ff':b>.35?'#639eff':'#b4a1ff';c.fillRect(x,y,size,size*.82)
 if(b>.987)c.drawImage(spark,x-10,y-10,20,20)
 }
 for(let k=0;k<5;k++){
 let r=213+k*33
 for(let j=0;j<44;j++){
 let a=t*(.00064+k*.00007)+k*2.4-j*.014,z=sin(a)
 if((z>0)!==front)continue
 let x=r*cos(a),y=564+r*z*.125+sin(a*3+k)*5
 c.globalAlpha=(1-j/44)**2*.84;c.drawImage(glow,x-6,y-5,12,10)
 if(!j)c.drawImage(spark,x-19,y-19,38,38)
 }}
 c.restore()
}
const root=document.documentElement
let opening=root.classList.contains('opening'),started,swarm=[]
function ease(a,b,v){let u=Math.max(0,Math.min(1,(v-a)/(b-a)));return u*u*(3-2*u)}
function finishIntro(){
 opening=false;for(const p of items)delete p.motes;swarm=[];root.classList.remove('opening','showUI');root.style.removeProperty('--reveal')
}
addEventListener('keydown',e=>{if(opening&&['Escape','Enter',' '].includes(e.key)){e.preventDefault();finishIntro()}})
// Each incoming mote belongs to a specific branch, light or ornament.
if(opening)for(const p of items){
 p.branch=fir.includes(p.img)
 const u=Math.max(0,Math.min(1,(560-p.y)/515))
 const chain=p.band!==undefined
 p.arrival=1.62+2.33*u+.22*sin(2*p.a+u*6)+(p.branch?R()*.32:chain ? .75+.16*sin(p.a):.55+R()*.45)
 p.duration=p.branch?1.18:chain ? .37:.63
 p.motes=[]
 for(let j=0;j<(p.branch?6:1);j++){
   const end=p.arrival+(p.branch?j*.127:0)
   const arm=(swarm.length%4)*T/4+u*6+(R()+R()-1)*.74
   const phase=arm+end*1.95
   const turn=Math.atan2(sin(p.a-phase),cos(p.a-phase))
   const m={arm,turn,end,dist:160+R()*270,h:(R()+R()-1)*54,b:R(),side:(R()-.5)*.73,j}
   p.motes.push(m);swarm.push(m)
 }
}
function gather(p,sec,x,y,w,h){
 const tilt=-p.tilt*sin(p.a+angle),cs=cos(tilt),sn=sin(tilt)
 for(const m of p.motes){
   let d=sec-m.end
   if(d>.56)continue
   let q=ease(-1.62,0,d),f=1-q
   // Slow the orbit continuously to rest at the exact destination.
   let a=m.arm+1.95*(m.end+d*f)+m.turn*q+angle
   let r=m.dist*f+p.r*q,z=r*cos(a),k=1+z/1700
   let dx=p.branch?m.side*w*m.j/5:0,dy=p.branch?h*(-.364+m.j*.135):0
   let px=r*sin(a)*k+q*(dx*cs-dy*sn)
   let py=(561+m.h+sin(a*2)*12)*f+p.y*q+z*(.062+.15*f)-sin(q*Math.PI)*68+q*(dx*sn+dy*cs)
   let alpha=(.64+.35*sin(m.arm*13+sec*4+m.b*26))*(1-ease(.04,.55,d))
   let size=(.7+1.45*m.b*m.b)*k
   c.globalAlpha=alpha
   c.fillStyle=m.b>.72?'#efffff':m.b>.28?'#99deff':'#679fff'
   c.fillRect(px-size/2,py-size/2,size,size)
   if((p.band===undefined||p.index%16===0)&&(m.b>.88||d>-.32&&m.j===0)){
     c.globalCompositeOperation="lighter"
     let l=13+16*ease(-.32,0,d)
     c.drawImage(m.b>.98?spark:glow,px-l/2,py-l/2,l,l)
     c.globalCompositeOperation="source-over"
   }
 }
 c.globalAlpha=1
}
function frame(t){
 requestAnimationFrame(frame);let dt=Math.min(50,t-prev);if(dt<16)return;prev=t
 if(started===undefined)started=t
 let sec=opening?(t-started)/1000:7
 if(opening&&sec>=6.35)finishIntro()
 if(!opening&&!drag){angle+=velocity*dt;velocity*=.92;if(!box.open&&t>hold)angle+=dt*.000115}
 c.drawImage(bg,0,0,W,H);c.save();c.translate(X,Y);c.scale(S,S)
 let baseAngle=angle
 if(opening){
   let pull=ease(.1,3.9,sec),settle=ease(3.7,6.25,sec)
   let zoom=1.56-.74*pull+.18*settle
   c.translate(-60*sin(pull*Math.PI),300+(-223*(1-pull)+26*pull)*(1-settle))
   c.scale(zoom,zoom);c.translate(0,-300)
   angle-=2.85*(1-ease(-.6,5.8,sec))
   if(sec>5.25)root.classList.add('showUI');root.style.setProperty('--reveal',ease(5.25,6.32,sec))
 }
 galaxy(t,false)
 let all=items.concat(mem);for(let p of all){p.z=p.r*cos(p.a+angle);p.x=p.r*sin(p.a+angle)}
 for(let p of all)p.depth=p.z+(p.data?280:p.z>0&&!fir.includes(p.img)?45:0);all.sort((a,b)=>a.depth-b.depth);hits=[]
 for(let p of all){let k=1+p.z/1700,x=p.x*k,y=p.y+p.z*.062,w=p.w*k,h=w*p.img.height/p.img.width
 if(opening&&p.motes&&sec<p.arrival+1.21)gather(p,sec,x,y,w,h)
 let progress=opening?(sec-(p.arrival??(4.5+(550-p.y)*.001)))/(p.duration??.65):1
 if(progress<=0)continue
 if(progress<1&&p.branch){
   // Unfurl from the twig root, following the six arriving points.
   let g=ease(0,1,progress),width=.065+.935*g
   let extent=.137+.863*g
   c.save();c.translate(x,y);c.rotate(-p.tilt*sin(p.a+angle))
   c.drawImage(p.img,0,0,p.img.width,p.img.height*extent,-w*width/2,-h/2,w*width,h*extent)
   c.restore();continue
 }
 let show=1
 if(progress<1){
   let g=ease(0,1,progress)
   w*=g;h*=g;show=ease(0,.45,progress)
 }
 c.globalAlpha=show
 if(p.band!==undefined&&p.z>0){
   const band=p.band, spacing=band<2?240:160
   const behind=((t*(.061-.005*band)+band*87-p.index)%spacing+spacing)%spacing
   const pulse=Math.exp(-behind/25)+Math.exp((behind-spacing)/3.5)
   const fade=Math.min(1,p.z/(p.r*.22)),size=(15+18*pulse)*k
   c.globalCompositeOperation='lighter'
   c.globalAlpha=show*fade*(.17+.025*band+.62*pulse)
   c.drawImage(threadLight,x-size/2,y-size/2,size,size)
   if(behind<1||p.index%15===0){
     const diameter=(behind<1?52:19+19*pulse)*k
     c.globalAlpha=show*fade*(.55+.43*pulse)
     c.drawImage(behind<1?spark:glow,x-diameter/2,y-diameter/2,diameter,diameter)
   }
   c.globalCompositeOperation='source-over'
   c.globalAlpha=show
 }
 if(p.img===glow||p.img===spark)c.globalAlpha=show*(.73+.26*sin(t*.003+p.y))
 if(p.data){if(p.z<0)continue;hits.push({p,x,y,w:Math.max(w,38/S),h:Math.max(h,38/S)});halo(x,y,w*.73,"#91cdff85");line(x,y-h*.60,x,y,"#e6f7ff");dot(x,y-h*.60,2.2,'white')}
 if(p.tilt){c.save();c.translate(x,y);c.rotate(-p.tilt*sin(p.a+angle));c.drawImage(p.img,-w/2,-h/2,w,h);c.restore()}else c.drawImage(p.img,x-w/2,y-h/2,w,h)
 c.globalAlpha=1}
 galaxy(t,true)

 let starRise=ease(4.72,5.4,sec),flash=Math.exp(-(((sec-5.32)/.34)**2))
 if(starRise>0)c.drawImage(star,-80*starRise,43-80*starRise,160*starRise,160*starRise)
 if(opening){
 c.globalCompositeOperation='lighter';c.globalAlpha=flash*.68
 c.drawImage(spark,-94,-51,188,188);halo(0,43,92,'#b7eaff')
 angle=baseAngle
 }
 c.restore()
 for(let fl of snow){let [a,b,r]=fl,x=a*W+sin(t*.00055+a*93)*24,y=b*(H+24)-12+dt*(.017+.054*r)
 if(y>=snowline(x)){settled=Math.min(420,settled+1);fl[1]=0;fl[0]=R();continue}
 fl[1]=(y+12)/(H+24);c.globalAlpha=.32+.58*r;if(r>.85)halo(x,y,9*r,'#e3f6ff');else dot(x,y,.65+r*2.3,'white')}c.globalAlpha=1;bank()
}
requestAnimationFrame(frame)
let timer
function note(s){msg.textContent=s;clearTimeout(timer);timer=setTimeout(()=>msg.textContent='',2900)}
sky.onpointerdown=e=>{if(opening){finishIntro();return}sky.setPointerCapture(e.pointerId);velocity=0;drag={x:e.clientX,start:e.clientX,y:e.clientY}}
sky.onpointermove=e=>{if(!drag)return;let dx=(e.clientX-drag.x)/(210*S);angle+=dx;velocity=dx/24;drag.x=e.clientX}
sky.onpointercancel=()=>drag=null
sky.onpointerup=e=>{if(!drag)return;hold=performance.now()+3800
if(Math.hypot(e.clientX-drag.start,e.clientY-drag.y)<7){let hit=hits.slice().reverse().find(o=>Math.abs(o.x-(e.clientX-X)/S)<o.w*.6&&Math.abs(o.y-(e.clientY-Y)/S)<o.h*.6);if(hit){velocity=0;view(hit.p)}}drag=null}
let db
try{const request=indexedDB.open('snowwish',1)
request.onupgradeneeded=()=>request.result.createObjectStore('tree',{keyPath:'id'})
request.onsuccess=()=>{db=request.result;let q=db.transaction('tree').objectStore('tree').getAll();q.onsuccess=()=>{if(q.result.length){angle=-q.result.at(-1).a;hold=performance.now()+8000}q.result.forEach(d=>mount(d))}}
}catch{}
function persist(d,remove=false){if(!db)return note('浏览器存储不可用，改动仅本次有效')
let tx=db.transaction('tree','readwrite'),s=tx.objectStore('tree');if(remove)s.delete(d.id);else s.put(d);tx.onabort=()=>note('存储空间不足，改动仅本次有效')}
async function mount(data){
let pic=new Image();if(data.url){pic.src=data.url;await pic.decode()}
let img=sprite(94,data.url?116:94,()=>{c.rotate(data.slot%2?.11:-.09);c.shadowColor='#0009';c.shadowBlur=9;c.fillStyle='white';c.fillRect(-36,data.url?-43:-31,72,data.url?89:52);c.shadowBlur=0
if(data.url){let n=Math.min(pic.width,pic.height);c.drawImage(pic,(pic.width-n)/2,(pic.height-n)/2,n,n,-31,-38,62,62);c.fillStyle='#5379a1';c.font='12px script, cursive';c.textAlign='center';c.fillText('Merry Christmas',0,39,62);c.fillStyle='#aecff8dc';c.fillRect(-12,-48,24,10)}
else{
 const paper=c.createLinearGradient(0,-31,0,21)
 paper.addColorStop(0,'#f9fdff');paper.addColorStop(1,'#c7dff7')
 c.fillStyle=paper;c.fillRect(-36,-31,72,52)
 poly([[-36,21],[0,-8],[36,21]],'#f6fbff')
 line(-36,21,0,-8,'#91b5d7',1.3);line(36,21,0,-8,'#91b5d7',1.3)
 poly([[-36,-31],[36,-31],[0,3]],'#85aace')
 poly([[-36,-31],[36,-31],[0,0]],'#fffefa')
 dot(0,-2,9,'#aac5e3');dot(0,-3,8.2,'#ecfaff');dot(0,-3,7,'#5689c7')
 dot(0,-3,5.7,'#83b7ed')
 poly([[0,-8],[1.4,-4.4],[5,-3],[1.4,-1.6],[0,2],[-1.4,-1.6],[-5,-3],[-1.4,-4.4]],'white')
}})
let y=208+data.slot%4*95;mem.push({data,a:data.a,r:y*.32+31,y,w:data.url?65:55,img,tilt:0})}
function hang(content){let slot=0;while(mem.some(p=>p.data.slot===slot))slot++
let a=slot*2.4,d={...content,id:Date.now(),slot,a};angle=-a;velocity=0;hold=performance.now()+14000;mount(d);box.close();note('已挂上圣诞树，轻点即可查看');persist(d)}
function printPhoto(url,save){
 box.className='print'
 panel.innerHTML='<figure><img alt="圣诞照片"><figcaption>Merry Christmas</figcaption></figure><div><button class="'+(save?'light':'remove')+'">'+(save?'挂上圣诞树':'取下照片')+'</button></div>'
 panel.querySelector('img').src=url
 box.showModal()
 const btn=panel.querySelector('button')
 btn.onclick=save?()=>hang({url}):function(){this.textContent='确认删除';this.onclick=()=>{let obj=mem.find(o=>o.data===box.photo);if(obj){mem=mem.filter(o=>o!==obj);persist(obj.data,true)}box.close()}}
}
box.addEventListener('click',e=>{if(e.target===box&&box.classList.contains('print'))box.close()})
function modal(title,html){box.className='';panel.innerHTML='<h2>'+title+'</h2>'+html;box.showModal()}
card.onclick=()=>{modal('写一张圣诞贺卡','<textarea rows="5" maxlength="400" placeholder="愿这个冬天，所有美好都如约而至…" aria-label="祝福"></textarea><input placeholder="署名（选填）" maxlength="24"><button class="light">挂上圣诞树</button>')
let field=panel.querySelector('textarea');field.focus();panel.querySelector('button').onclick=()=>{if(!field.value.trim()){field.setCustomValidity('请先写下祝福');field.reportValidity();field.oninput=()=>field.setCustomValidity('');return}hang({to:recipientField.value.trim(),text:field.value.trim(),name:panel.querySelector('input').value.trim()})}}
photo.onclick=()=>file.click()
file.onchange=async()=>{let f=file.files[0];if(!f)return;file.value='';let blob=URL.createObjectURL(f)
try{let pic=new Image();pic.src=blob;await pic.decode();let a=document.createElement('canvas'),k=Math.min(1,1600/Math.max(pic.width,pic.height));a.width=pic.width*k;a.height=pic.height*k;a.getContext('2d').drawImage(pic,0,0,a.width,a.height);let url=a.toDataURL('image/jpeg',.88);printPhoto(url,true)}catch{note('图片无法读取，请换一张试试')}finally{URL.revokeObjectURL(blob)}}
function view(p){let d=p.data;if(d.url){box.photo=d;return printPhoto(d.url,false)}
box.className='letter'
panel.innerHTML=`<section class="stationery"><svg class="ribbon" viewBox="0 0 120 76" aria-hidden="true"><path d="M60 30C12 -2 7 13 8 29S35 38 60 30C105 1 114 9 112 29S80 36 60 30M58 32Q42 43 30 65L30 54M62 32Q80 44 89 65L90 54"/><ellipse cx="60" cy="29" rx="6" ry="5" fill="white"/></svg><article><div class="ornament" aria-hidden="true">✿<i></i>✦ ♡ ✦<i></i>✿</div><div class="message" tabindex="0"><div></div><span></span><div></div></div><div class="hearts" aria-hidden="true">♥ ♡ ♥</div></article></section><button>取下贺卡</button>`
const letter=panel.querySelector('.message')
letter.firstElementChild.textContent=d.to?'To '+d.to:''
letter.querySelector('span').textContent=d.text
letter.lastElementChild.textContent=d.name?'—— '+d.name:''
box.showModal()
panel.querySelector('button').onclick=function(){this.textContent='确认删除';this.onclick=()=>{mem=mem.filter(i=>i!==p);box.close();persist(d,true)}}}
full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{note('此浏览器不支持全屏')}}
let audio,loop
music.onclick=()=>{if(loop){clearInterval(loop);loop=null;audio.close();music.style.background='';music.setAttribute('aria-label','播放音乐');return}
audio=new AudioContext();music.style.background='#508bdc';music.setAttribute('aria-label','关闭音乐');let i=0,notes=[67,72,72,74,72,71,69,69,69,74,74,76,74,72,71,67,67,76,76,77,76,74,72,69,67,69,74,71,72,0,0,0]
function play(){let n=notes[i++%notes.length];if(!n)return;for(let f of [1,2]){let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.frequency.value=440*2**((n-69)/12)*f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.065/f,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+1.9);o.connect(g).connect(audio.destination);o.start();o.stop(t+2)}}play();loop=setInterval(play,420)}
