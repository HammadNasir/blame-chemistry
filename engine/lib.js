// Blame Chemistry drawing library. render.js supplies W, H, cv and g, then runs this file and the episode's scenes.js together.
const C={ink:'#2B0F2E',on:'#C2266F',on2:'#96195A',on3:'#E9689F',flesh:'#FFF1F6',lil:'#F6C6DB',tur:'#FFB920',tur2:'#F29A0B',tear:'#45BDEB',tear2:'#A9E4F8',leaf:'#1E8F5F',leaf2:'#56BF87',steel:'#DCE6EC',steel2:'#A9BAC6',wood:'#D98B4A',wood2:'#B96D31',skin:'#D39A6A',skin2:'#B97B4C',white:'#FFFFFF',red:'#E5383B',night:'#3A1140'};
let D,K;const PI=Math.PI,TAU=PI*2;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const p=(t,s,d)=>cl((t-s)/d),eo=x=>1-Math.pow(1-x,3),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const spr=(t,s,f=9,z=5)=>{const x=t-s;return x<=0?0:1-Math.exp(-z*x)*Math.cos(f*x)};
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const S=(f)=>{g.save();f();g.restore()};
const at=(x,y,s,r,f)=>S(()=>{g.translate(x,y);if(r)g.rotate(r);if(Array.isArray(s))g.scale(s[0],s[1]);else g.scale(s,s);f()});
function fs(fill,st=C.ink,lw=9){if(fill){g.fillStyle=fill;g.fill()}if(st&&lw){g.strokeStyle=st;g.lineWidth=lw;g.lineJoin='round';g.lineCap='round';g.stroke()}}
const circ=(x,y,r,f,s,l)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);fs(f,s,l)};
const ell=(x,y,a,b,f,s,l,r=0)=>{g.beginPath();g.ellipse(x,y,Math.max(0,a),Math.max(0,b),r,0,TAU);fs(f,s,l)};
const rr=(x,y,w,h,r,f,s,l)=>{g.beginPath();g.roundRect(x,y,w,h,r);fs(f,s,l)};
const line=(pts,col,lw)=>{g.beginPath();pts.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));fs(null,col,lw)};
const path=(d,f,s,l)=>{const q=new Path2D(d);if(f){g.fillStyle=f;g.fill(q)}if(s!==null&&l!==0){g.strokeStyle=s||C.ink;g.lineWidth=l||9;g.lineJoin='round';g.lineCap='round';g.stroke(q)}return q};
function txt(s,x,y,sz,f=C.white,st=C.ink,lw=0,al='center',w=800,fam='Baloo 2'){g.font=`${w} ${sz}px "${fam}"`;g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';if(lw){g.strokeStyle=st;g.lineWidth=lw;g.strokeText(s,x,y)}g.fillStyle=f;g.fillText(s,x,y)}
const bg=(c)=>{g.fillStyle=c;g.fillRect(-200,-200,W+400,H+400)};
function rays(x,y,c,n,rot,R=1700){g.fillStyle=c;for(let i=0;i<n;i++){const a=rot+i/n*TAU;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R);g.lineTo(x+Math.cos(a+PI/n)*R,y+Math.sin(a+PI/n)*R);g.fill()}}
function drop(x,y,r,rot=0,f=C.tear,lw=7){at(x,y,r/50,rot,()=>{path('M0,-80 C18,-40 50,-14 50,20 A50,50 0 0 1 -50,20 C-50,-14 -18,-40 0,-80Z',f,C.ink,lw*50/r);g.beginPath();g.arc(-6,22,28,PI*.55,PI*.95);fs(null,'#fff',9)})}
function label(s,x,y,sz,f,tc,r=0,sc=1){if(sc<=0.01)return;at(x,y,sc,r,()=>{g.font=`800 ${sz}px "Baloo 2"`;const w=g.measureText(s).width+sz*1.0,h=sz*1.45;rr(-w/2+8,-h/2+10,w,h,h*.3,C.ink,C.ink,8);rr(-w/2,-h/2,w,h,h*.3,f,C.ink,8);txt(s,0,sz*.08,sz,tc)})}

const BULB='M0,-232 C34,-176 214,-160 220,14 C224,142 112,204 0,206 C-112,204 -224,142 -220,14 C-214,-160 -34,-176 0,-232Z';
function face(o){const {mood='smug',blink=0,look=0}=o;
 for(const s of[-1,1]){const x=s*72,y=0;
  if(blink>.5){g.beginPath();g.arc(x,y-6,30,PI*.12,PI*.88);fs(null,C.ink,11)}else{ell(x,y,36,42,'#fff',C.ink,8);circ(x+look*13,y+6,19,C.ink,null);circ(x+look*13+7,y-2,6,'#fff',null);
   if(mood=='smug'){S(()=>{g.beginPath();g.ellipse(x,y,36,42,0,0,TAU);g.clip();g.fillStyle=C.on2;g.fillRect(x-50,y-50,100,36)});ell(x,y,36,42,null,C.ink,8);line([[x-37,y-14],[x+37,y-14]],C.ink,8)}}
  if(mood=='shock')line([[x-28,y-66],[x+28,y-70]],C.ink,11);
  else if(mood=='mad')line([[x-s*34,y-42],[x+s*34,y-68]],C.ink,13);
  else line([[x-30,y-58+(s>0?-16:0)],[x+30,y-58+(s>0?-8:4)]],C.ink,11)}
 if(mood=='smug')path('M-46,78 C-10,100 40,96 62,62',null,C.ink,11);
 else if(mood=='shock')ell(0,92,24,30,C.ink,C.ink,6);
 else if(mood=='mad')path('M-44,92 C-20,70 20,70 44,92',null,C.ink,11);
 else{path('M-56,64 C-40,122 40,122 56,64 Z',C.ink,C.ink,8);ell(0,96,24,12,C.on3,null)}
 ell(-128,56,24,15,C.on3,null);ell(128,56,24,15,C.on3,null)}
function onion(x,y,s,o={}){at(x,y,s,o.r||0,()=>{
 for(let i=-2;i<=2;i++)path(`M${i*14},200 q${i*10},26 ${i*17},44`,null,C.ink,8);
 path('M-26,-190 C-34,-250 -60,-280 -44,-318 C-20,-300 -14,-280 -4,-262 C2,-300 14,-326 40,-336 C38,-290 22,-250 26,-190Z','#D9A35F',C.ink,9);
 const q=path(BULB,C.on,C.ink,10);
 S(()=>{g.clip(q);for(const k of[-.82,-.45,.45,.82])path(`M0,-240 C${k*160},-170 ${k*236},-20 ${k*190},90 C${k*130},170 ${k*50},200 0,210`,null,C.on2,9);
  g.globalAlpha=.55;path('M-150,-70 C-120,-120 -90,-136 -60,-146',null,C.on3,22);g.globalAlpha=1});
 path(BULB,null,C.ink,10);if(!o.noface)at(0,10,1,0,()=>face(o))})}
function halfOnion(x,y,s,r=0,o={}){at(x,y,s,r,()=>{path(BULB,C.on,C.ink,10);
 const cs=[C.flesh,C.lil,C.flesh,C.lil,C.flesh,C.lil];[.9,.76,.62,.48,.34,.2].forEach((k,i)=>at(0,8*(1-k),k,0,()=>path(BULB,cs[i],C.on3,7/k)));if(o.face)face(o)})}
function knife(x,y,s,r=0,o={}){at(x,y,s,r,()=>{const d=o.blunt?'M0,0 L-430,0 C-470,6 -476,60 -450,86 C-420,78 -400,96 -370,84 C-340,96 -310,76 -280,90 C-240,78 -200,98 -160,84 C-110,96 -60,80 0,90Z':'M0,0 L-400,0 C-470,8 -500,60 -512,96 L0,96Z';
 path(d,o.blunt?'#B9A48F':C.steel,C.ink,9);if(!o.blunt){path('M-480,82 L-8,82',null,C.steel2,8);path('M-380,26 L-250,26',null,'#fff',12)}else{for(let i=0;i<6;i++)circ(-60-i*62,30+18*rnd(i),8+6*rnd(i+9),'#9A5A32',null)}
 rr(-6,-12,210,64,26,o.blunt?'#7A5236':C.leaf,C.ink,9);circ(50,20,8,C.ink,null);circ(140,20,8,C.ink,null)})}
function board(y,h=70){rr(70,y+16,940,h,30,C.wood2,C.ink,10);rr(70,y,940,h-14,28,C.wood,C.ink,10);for(let i=0;i<4;i++)line([[150+i*210,y+20+i%2*14],[270+i*210,y+20+i%2*14]],C.wood2,6)}
function counter(y,c1,c2){g.fillStyle=c1;g.fillRect(-200,y,W+400,H);S(()=>{g.globalAlpha=.16;for(let r=0;r<5;r++)for(let c=0;c<7;c++){const X=c*180+(r%2)*90,Y=y+110+r*165;at(X,Y,1,0,()=>{for(let k=0;k<4;k++){g.save();g.rotate(k*PI/2);path('M0,-12 C26,-36 20,-62 0,-78 C-20,-62 -26,-36 0,-12Z','#fff',null,0);g.restore()}circ(X*0,0,9,'#fff',null)})}});g.fillStyle=c2;g.fillRect(-200,y,W+400,16)}
function cook(x,y,s,t,o={}){const cry=o.cry??1,sob=Math.sin(t*16)*4*cry;at(x,y+sob,s,Math.sin(t*2.4)*.03,()=>{
 path('M-250,420 C-250,250 -130,215 -70,205 L70,205 C130,215 250,250 250,420 L250,700 L-250,700Z',C.leaf,C.ink,10);
 path('M-60,130 L-60,220 C-30,262 30,262 60,220 L60,130Z',C.skin2,C.ink,9);
 path('M-92,226 L-70,700 L70,700 L92,226 C60,300 -60,300 -92,226Z',C.leaf2,null);
 circ(0,-232,72,C.ink,C.ink,6);path('M-186,40 C-236,-190 -90,-226 0,-226 C90,-226 236,-190 186,40Z',C.ink,C.ink,8);
 circ(-172,26,30,C.skin,C.ink,9);circ(172,26,30,C.skin,C.ink,9);circ(-172,66,11,C.tur,C.ink,5);circ(172,66,11,C.tur,C.ink,5);
 path('M-166,-20 C-166,120 -90,180 0,180 C90,180 166,120 166,-20 C166,-130 90,-168 0,-168 C-90,-168 -166,-130 -166,-20Z',C.skin,C.ink,10);
 path('M-164,-40 C-120,-60 -30,-110 0,-168 C30,-110 120,-60 164,-40 C170,-150 90,-190 0,-190 C-90,-190 -170,-150 -164,-40Z',C.ink,C.ink,6);
 for(const k of[-1,1]){line(cry>0?[[k*38,-50],[k*104,-34]]:[[k*38,-54],[k*70,-62],[k*104,-48]],C.ink,12);if(!cry)continue;
  path(k<0?'M-100,-8 L-46,14 L-100,34':'M100,-8 L46,14 L100,34',null,C.ink,12);ell(k*108,70,30,18,'#E77A6B',null);
  if(cry>0){const w=1+.12*Math.sin(t*18+k);path(`M${k*92},22 C${k*130*w},60 ${k*128},120 ${k*124*w},190 L${k*92},190 C${k*92},120 ${k*88},70 ${k*66},26Z`,C.tear,C.ink,7);
   const f=(t*2.2+(k>0?.5:0))%1;drop(k*(150+f*110),-10-160*f+330*f*f,20,k*(-.6+f*1.4))}}
 path('M-12,30 C-20,58 -6,66 12,60',null,C.skin2,9);
 const m=1+.2*Math.sin(t*14);path(`M-50,${128} C-50,${92} 50,${92} 50,128 C30,${112+22*m} -30,${112+22*m} -50,128Z`,C.ink,C.ink,8);ell(0,126,20,7,'#E5585B',null)})}
function gas(x,y,s,t,i=0,f=C.tur){at(x,y,s*(1+.06*Math.sin(t*7+i)),Math.sin(t*3+i)*.18,()=>{circ(-34,10,26,f,C.ink,7);circ(34,-12,28,C.red,C.ink,7);circ(0,0,34,f,C.ink,7);circ(-11,-5,5,C.ink,null);circ(11,-5,5,C.ink,null);path('M-10,10 C-4,17 4,17 10,10',null,C.ink,5)})}
function enzyme(x,y,s,t,i=0,dir=1){const m=.28+.2*Math.sin(t*9+i*2);at(x,y,[s*dir,s],0,()=>{g.beginPath();g.moveTo(0,0);g.arc(0,0,58,m,TAU-m);g.closePath();fs(C.leaf2,C.ink,9);circ(4,-30,9,C.ink,null);circ(-26,8,8,C.leaf,null);circ(-18,-20,6,C.leaf,null)})}
function sulf(x,y,s,t,i=0){at(x,y,s,Math.sin(t*2+i)*.2,()=>{line([[-36,14],[0,-6],[38,14]],C.ink,16);circ(-38,16,24,'#fff',C.ink,8);circ(40,16,24,'#fff',C.ink,8);circ(0,-8,38,C.tur,C.ink,9);txt('S',0,-3,48,C.ink)})}
function flask(x,y,s,t,o={}){at(x,y,s,o.r||0,()=>{
 // Blame Chemistry mark: a flask looking innocent under a halo of bubbles
 const B='M-52,-190 L-52,-70 L-176,128 C-206,182 -176,214 -124,214 L124,214 C176,214 206,182 176,128 L52,-70 L52,-190Z';
 const lw=o.lw||15,sl=Math.sin(t*2.4)*8;
 const q=path(B,'#fff',null,0);
 S(()=>{g.clip(q);g.beginPath();g.moveTo(-220,-6+sl);g.quadraticCurveTo(-70,-34-sl,0,-6);g.quadraticCurveTo(90,24+sl,220,-8-sl);g.lineTo(220,240);g.lineTo(-220,240);g.closePath();fs(C.on,null);
  g.globalAlpha=.5;path('M-150,150 C-140,176 -120,186 -96,188',null,C.on3,18);g.globalAlpha=1});
 path(B,null,C.ink,lw);rr(-78,-222,156,42,20,C.steel,C.ink,lw);
 for(const k of[-1,1]){const x=k*56,bl=o.blink>.5;if(bl)line([[x-26,78],[x+26,78]],C.ink,12);else{ell(x,76,34,40,'#fff',C.ink,10);circ(x+13,64,17,C.ink,null);circ(x+19,57,6,'#fff',null)}}
 path('M-54,18 C-66,8 -80,8 -92,18 M92,6 C78,-6 62,-6 50,4',null,C.ink,11);
 if(o.happy){path('M-44,136 C-30,176 30,176 44,136Z',C.ink,C.ink,9)}else{path('M-22,150 C-6,160 14,158 28,142',null,C.ink,12)}
 ell(-104,122,20,12,C.on3,null);ell(104,122,20,12,C.on3,null);
 if(!o.nohalo){const h=Math.sin(t*3)*5;ell(0,-286+h,92,26,null,C.ink,30,-.1);ell(0,-286+h,92,26,null,C.tur,15,-.1);circ(118,-236-h,17,C.tear2,C.ink,9);circ(-122,-226+h,12,C.tear2,C.ink,8)}
})}
function badge(x,y,s,t,o={}){at(x,y,s,o.r||0,()=>{circ(0,10,214,C.ink,C.ink,8);circ(0,0,210,C.tear,C.ink,12);S(()=>{g.beginPath();g.arc(0,0,203,0,TAU);g.clip();rays(0,0,'#6FCDF1',12,t*.2,300)});flask(4,36,.62,t,{lw:20,...o})})}
function chip(t){at(540,168,1,0,()=>{rr(-262,-48+8,524,96,48,C.ink,null);rr(-262,-48,524,96,48,C.white,C.ink,7);badge(-214,-2,.2,0);txt('Blame Chemistry',46,5,49,C.ink)})}
function mist(x,y,t,n,o){for(let i=0;i<n;i++){const per=o.per||.8,ph=rnd(i*3.3+(o.seed||0))*per,tt=t-ph;if(tt<0)continue;const f=(tt%per)/per;if(o.once&&tt>per)continue;const a=-PI/2+(rnd(i+7+(o.seed||0))-.5)*(o.spread||1.6),v=(o.v||620)*(.45+.55*rnd(i+31));const X=x+(rnd(i+50)-.5)*(o.w||60)+Math.cos(a)*v*eo(f),Y=y+Math.sin(a)*v*eo(f)+(o.g??220)*f*f;const r=(o.r||13)*(.5+rnd(i+90))*(1-f*.5);g.globalAlpha=f>.8?(1-f)/.2:1;circ(X,Y,r,i%3?C.tear2:C.tur,C.ink,4.5);g.globalAlpha=1}}
const cam=(x,y,s,f)=>S(()=>{g.translate(540,790);g.scale(s,s);g.translate(-x,-y);f()});

function mark(x,y,ok,s){if(s>.01)at(x,y,s,0,()=>{circ(4,7,62,C.ink,null);circ(0,0,60,ok?C.leaf:C.red,C.ink,9);if(ok)line([[-26,2],[-6,24],[30,-20]],'#fff',16);else{line([[-22,-22],[22,22]],'#fff',16);line([[22,-22],[-22,22]],'#fff',16)}})}
function cookHead(t,cry){if(cry)return cook(0,-40,1,t);cook(0,-40,1,t,{cry:0});at(0,-40+0,1,Math.sin(t*2.4)*.03,()=>{path('M-120,-60 L120,-60 L120,170 L-120,170Z',null,null);ell(0,56,122,112,C.skin,null);ell(-104,70,28,17,'#E77A6B',null);ell(104,70,28,17,'#E77A6B',null);for(const k of[-1,1]){ell(k*66,2,22,28,C.ink,null);circ(k*66+7,-8,8,'#fff',null)}path('M-12,30 C-20,58 -6,66 12,60',null,C.skin2,9);path('M-56,92 C-40,146 40,146 56,92Z',C.ink,C.ink,8);path('M-44,96 L44,96 L38,108 L-38,108Z','#fff',null)})}

/* ---------- end card, transitions, captions (same in every episode) ---------- */
function endCard(t,mascot){const s=K.clips.end[0],f=K.w('follow',s)??s+1;bg(C.tur);S(()=>{g.globalAlpha=.4;rays(540,660,C.tur2,16,t*.15)});
 const u=t-f-.5;if(u>0)for(let i=0;i<34;i++){const an=rnd(i)*TAU,v=300+rnd(i+3)*650,x=540+Math.cos(an)*v*eo(cl(u/1.1)),y=1350+Math.sin(an)*v*eo(cl(u/1.1))+500*u*u;circ(x,y,9+rnd(i+8)*12,[C.tur,C.leaf2,C.red,C.tear,'#fff'][i%5],C.ink,5)}
 badge(540,640,1.42*spr(t,s-.25,8,5),t,{r:(1-eo(p(t,s-.3,.9)))*-1.2,blink:(t%2)>1.86?1:0,happy:t>f+.5});
 at(540,1058,spr(t,s+.45,9,6),-.02,()=>{txt('Blame',0,-8,150,C.white,C.ink,36);txt('Chemistry',0,128,166,C.ink,C.ink,60);txt('Chemistry',0,128,166,C.on,C.white,32)});
 const b=spr(t,s+.9,9,6),pr=t>f+.45?1-.1*Math.sin(cl((t-f-.45)/.25)*PI):1,on=t>f+.55;
 at(540,1350,b*pr,0,()=>{rr(-210,-50,420,124,62,C.ink,null);rr(-210,-62,420,124,62,on?C.leaf2:C.white,C.ink,10);txt(on?'Following':'Follow',0,6,74,C.ink)});
 if(mascot){const o=spr(t,s+1.2,8,5);if(o>.01)mascot(170,1440+(1-o)*600,.46,t)}}
let SC;
function setup(d){D=d;const w=(re,after=0)=>{for(const ch of d.chunks)for(const x of ch)if(x[2]>=after-.001&&x[0].toLowerCase().includes(re))return x[2]};
 const need=(re,after)=>{const v=w(re,after);if(v===undefined)throw new Error('word not found in the narration: '+re);return v};
 K={...d.clips,clips:d.clips,w,total:d.total};Object.assign(K,cues(need,d.clips));
 SC=SCENES.map(([id,f],i)=>{if(!d.clips[id])throw new Error('no line with id '+id);return[i?d.clips[id][0]-.3:0,f]});SC.push([d.clips.end[0]-.3,t=>endCard(t,typeof MASCOT==='undefined'?null:MASCOT)]);return K}
const RC=[C.on2,C.on,C.lil,C.flesh];
function captions(t){let i=D.chunks.findIndex((c,n)=>{const nx=D.chunks[n+1],e=nx?nx[0][2]:99;return t>=c[0][2]-.05&&t<e-.05});if(i<0||t>K.clips.end[0]+.2)return;
 const c=D.chunks[i],last=Object.values(D.clips).find(q=>c[0][2]>=q[0]-.01&&c[0][2]<q[1]);if(t>last[1]+.3)return;
 g.font='800 92px "Baloo 2"';let ws=c.map(x=>g.measureText(x[0]).width),sp=24,W0=ws.reduce((a,b)=>a+b)+sp*(ws.length-1);const k=Math.min(1,900/W0),pop=.86+.14*spr(t,c[0][2]-.05,14,9);
 at(540,1435,k*pop,0,()=>{let x=-W0/2;c.forEach((q,j)=>{const on=t>=q[2]-.04;const u=on?Math.max(0,1-(t-q[2])/.18):0;at(x+ws[j]/2,-u*10,1+u*.07,0,()=>{txt(q[0],0,8,92,C.ink,C.ink,34);txt(q[0],0,0,92,q[1]?C.tur:'#fff',C.ink,26);if(!on){g.globalAlpha=.0}});x+=ws[j]+sp})})}
function draw(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;let i=SC.length-1;while(SC[i][0]>t)i--;const a=p(t,SC[i][0],.5);
 if(i>0&&a<1){S(()=>SC[i-1][1](t));RC.forEach((c,j)=>{const r=eio(cl(a*1.35-j*.09))*1250;if(r>0)circ(540,800,r,c,C.ink,10)});const r=eio(cl(a*1.35-.35))*1250;S(()=>{g.beginPath();g.arc(540,800,r,0,TAU);g.clip();SC[i][1](t)});}else S(()=>SC[i][1](t));
 if(t<SC[SC.length-1][0]+.2)chip(t);captions(t)}
