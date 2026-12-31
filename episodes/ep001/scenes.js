// Episode 1: why onions make you cry. Copy the shape of this file for a new episode:
//   cues(w, c)   named moments. w('word', after) is when the narrator says a word, c.id is [start, end] of a line
//   SCENES       [id of the first line of the scene, draw function]. The end card is added automatically
//   MASCOT       optional small character on the end card
//   sounds(K)    [time, name, volume, option] for engine/sound.py
function s1(t){const q=K.why;bg(C.tur);S(()=>{g.globalAlpha=.35;rays(540,760,C.tur2,14,t*.12)});
 const z=1+.03*t+.12*eo(p(t,q,.35));cam(540,760,z,()=>{
 cook(540,650,1.22,t);counter(1130,C.on2,C.ink);board(1100);
 const ch=Math.abs(Math.sin(t*7.2)),hop=Math.sin(t*7.2)>.95?6:0;
 halfOnion(660,1022,.38,.1);
 for(let i=0;i<4;i++)ell(500+i*24,1090-(i%2)*6,10,30,i%2?C.lil:C.flesh,C.ink,6,.15);
 const ky=1000-ch*58;knife(830,ky,.56,.03-ch*.1);at(905,ky+8,.95,0,()=>{path('M20,-20 C70,30 150,60 330,70 L330,190 C180,180 60,120 0,40Z',C.leaf,C.ink,9);path('M-60,-8 C-62,-46 60,-52 62,-6 C64,40 -58,44 -60,-8Z',C.skin,C.ink,9);for(const x of[-30,0,30])line([[x,-34],[x-1,24]],C.skin2,7)});
 onion(265,975-hop,.72,{mood:t>q?'happy':'smug',look:.8,blink:(t%2.3)>2.15?1:0,r:Math.sin(t*3)*.05});
 mist(640,960,t,12,{per:1.1,v:380,spread:2,w:60,g:-60,r:12})});
 const a=spr(t,-.35,10,6);at(540,330,a,-.03,()=>{txt('Why do onions',0,-34,96,C.white,C.ink,26);txt('make you cry?',0,70,124,C.ink,C.ink,52);txt('make you cry?',0,70,124,C.on,C.white,30)});
 const b=spr(t,q,11,6);if(b>0)for(let i=0;i<3;i++)at([140,935,900][i],[590,640,850][i],b,[-.25,.2,.1][i]+Math.sin(t*5+i)*.06,()=>txt('?',0,0,[200,240,150][i],C.on,C.white,30))}
function s2(t){const s=K.b1[0],cut=K.chk+.05;bg('#F9D9E6');S(()=>{for(let r=9;r>0;r--)circ(540,800,r*150+Math.sin(t)*8,r%2?'#F9D9E6':'#FBE7EF',null)});
 const c=t>=cut,ks=eio(p(t,cut-.35,.35)),kb=eo(p(t,cut+.25,.4)),shake=c?Math.exp(-(t-cut)*7)*18*Math.sin(t*70):0;
 S(()=>{g.translate(0,shake);counter(1130,C.leaf,C.ink);board(1100);
 const e=spr(t,s-.3,9,5);
 if(!c){onion(540,900+Math.sin(t*2.5)*3,[1.12*e,1.12*(2-e)*1][0]||.01,{mood:t>cut-.95?'shock':'happy',look:t>cut-.95?.9:0,blink:(t%2)>1.85?1:0})}
 else{const o=eo(p(t,cut,.45));for(const k of[-1,1])halfOnion(540+k*(30+170*o),930+10*o,.98,k*.2*o,{});mist(540,900,t-cut,34,{per:.95,v:640,w:260,spread:2,seed:3})}
 });
 // meter
 const m=spr(t,s+.55,9,6);if(m>.01)at(540,385,m,0,()=>{const f=c?eo(p(t,cut+.05,.7)):0;rr(-390,-92+12,780,190,40,C.ink,null);rr(-390,-92,780,190,40,'#fff',C.ink,9);txt('Crying chemical',-350,-42,54,C.ink,null,0,'left');txt(Math.round(f*100)+'%',350,-40,72,c?C.red:C.leaf,null,0,'right');rr(-350,14,700,50,25,'#EADCE4',C.ink,7);if(f>.04)rr(-350,14,700*f,50,25,f>.5?C.red:C.tur,C.ink,7)});S(()=>{g.translate(0,shake);const kx=lerp(1300,800,eo(p(t,cut-1.05,.5)));if(t>cut-1.05)knife(kx,lerp(420,1010,ks)-kb*1500,1.12,.02)});}
function cells(t,br){bg('#7B1450');for(let r=0;r<8;r++)for(let c=-1;c<5;c++){const x=c*300+(r%2)*150,y=r*250+20;rr(x+12,y+12,276,226,70,'#92205F','#5E0C3C',9);circ(x+90+rnd(r*5+c)*100,y+120,24,'#7B1450',null)}}
function s3(t){const s=K.c1[0],cut=K.chala+.2,o=p(t,cut,.3),mix=eio(p(t,cut+.25,1.5));const z=lerp(.55,1,eo(p(t,s-.4,.8)))*(1+.02*(t-s)/5);const sh=o>0?Math.exp(-(t-cut)*6)*20*Math.sin(t*80):0;
 cam(540+sh,790,z,()=>{cells(t);
 rr(70+0,440+14,940,800,130,'#3F0828',null);rr(70,440,940,800,130,C.lil,C.ink,14);rr(100,470,880,740,105,C.flesh,C.on3,10);
 S(()=>{g.beginPath();g.roundRect(100,470,880,740,105);g.clip();g.fillStyle='#D8F2E2';g.globalAlpha=1-mix;g.fillRect(100,470,440,740);g.fillStyle='#FFE9B0';g.fillRect(540,470,440,740);g.globalAlpha=1;if(mix>0){g.globalAlpha=mix*.8;g.fillStyle='#FFD3DF';g.fillRect(100,470,880,740);g.globalAlpha=1}});
 // wall
 for(let i=0;i<10;i++){const y=474+i*73.5;const f=Math.max(0,t-cut-.02*i);const dx=(rnd(i)-.5)*1300*f,dy=-300*f*rnd(i+4)+1500*f*f;if(f<1.1)at(540+dx,y+36+dy,1,(rnd(i+2)-.5)*12*f,()=>rr(-24,-35,48,70,12,C.on,C.ink,8))}
 const pop=i=>spr(t,K.enz+i*.08,9,6),pop2=i=>spr(t,K.sul+i*.08,9,6);
 for(let i=0;i<6;i++){const bx=215+(i%2)*205,by=640+Math.floor(i/2)*200;const w=t*1.5+i*2;const X=lerp(bx+Math.sin(w)*22,540+Math.cos(i*1.05+t*1.8)*(150+130*(i%2)),mix),Y=lerp(by+Math.cos(w*1.2)*18,850+Math.sin(i*1.05+t*1.8)*(130+110*(i%2)),mix);enzyme(X,Y,1.05*pop(i),t,i,Math.cos(w)>-.3||mix>0?1:-1)}
 for(let i=0;i<6;i++){const bx=655+(i%2)*205,by=640+Math.floor(i/2)*200;const w=t*1.4+i*2.4;const X=lerp(bx+Math.sin(w)*22,540+Math.cos(i*1.05+.5-t*1.7)*(290-130*(i%2)),mix),Y=lerp(by+Math.cos(w*1.2)*18,850+Math.sin(i*1.05+.5-t*1.7)*(230-90*(i%2)),mix);sulf(X,Y,1.05*pop2(i),t,i)}
 if(mix>.3)for(let i=0;i<5;i++){const f=(t*2.2+i*.37)%1,x=540+(rnd(i+Math.floor(t*2.2+i*.37)*7)-.5)*560,y=850+(rnd(i+3+Math.floor(t*2.2+i*.37)*5)-.5)*460;at(x,y,f*1.6,0,()=>{g.globalAlpha=1-f;for(let k=0;k<8;k++){g.save();g.rotate(k*PI/4);line([[30,0],[58,0]],C.red,12);g.restore()}g.globalAlpha=1})}
 const k=p(t,cut-.3,.6);if(k>0&&k<1)knife(850,lerp(-150,2200,k),1.5,-PI/2*.0+.0);
 const la=1-p(t,cut,.2);label('Enzyme',300,420,64,C.leaf2,C.ink,-.04,spr(t,K.enz,10,6)*la);label('Sulfur chemical',738,420,54,C.tur,C.ink,.04,spr(t,K.sul,10,6)*la);});
 label('1 onion cell',540,310,56,'#fff',C.ink,0,spr(t,s+.1,10,6)*(1-p(t,cut,.2)));
 if(mix>.2)label('MIX!',540,330,120,C.red,'#fff',-.05,spr(t,cut+.55,11,6))}
function s4(t){const s=K.d1[0],n=K.chem,d2=K.d2[0];
 bg(C.night);S(()=>{g.globalAlpha=.5;rays(540,760,'#541B5C',16,-t*.15)});
 const out=eio(p(t,d2-.15,.5));
 if(out<1)S(()=>{g.translate(-1200*out,0);const k=spr(t,s+.15,8,5);
  at(540,800+Math.sin(t*2)*10,k*1.12,Math.sin(t*1.3)*.05,()=>{const P=[[-300,40],[-120,-60],[60,40],[230,-60],[390,40]];
   const bd=(a,b,w=1)=>{if(w==1)line([a,b],'#fff',18);else{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=-dy/l*13,ny=dx/l*13;for(const q of[-1,1])line([[a[0]+nx*q,a[1]+ny*q],[b[0]+nx*q,b[1]+ny*q]],'#fff',13)}};
   const Hh=[[P[0],[-390,-30]],[P[0],[-370,120]],[P[0],[-250,140]],[P[1],[-170,-165]],[P[1],[-70,-165]],[P[2],[60,155]]];
   Hh.forEach(([a,b])=>{line([a,b],'#fff',14)});bd(P[0],P[1]);bd(P[1],P[2]);bd(P[2],P[3],2);bd(P[3],P[4]);
   Hh.forEach(([a,b])=>{circ(...b,30,'#fff',C.ink,7);txt('H',b[0],b[1]+3,34,C.ink)});
   [0,1,2].forEach(i=>{circ(...P[i],56,'#8E8499',C.ink,9);txt('C',P[i][0],P[i][1]+5,60,'#fff')});circ(...P[3],72,C.tur,C.ink,10);txt('S',P[3][0],P[3][1]+6,80,C.ink);circ(...P[4],60,C.red,C.ink,9);txt('O',P[4][0],P[4][1]+5,64,'#fff')});
  label('New chemical!',540,400,76,C.tur,C.ink,-.04,spr(t,s+.9,10,6));
  const a=spr(t,n,10,6);if(a>.01)at(540,1130,a,0,()=>{txt('Propanethial S-oxide',0,0,92,'#fff',C.ink,22);txt('the one that makes you cry',0,82,54,C.tear2,null,0,'center',700,'Mukta')})});
 if(out>0)S(()=>{g.translate(1200*(1-out),0);const u=t-d2;counter(1130,C.leaf,C.ink);
  onion(330,890,1.02,{mood:'mad',look:.9,r:Math.sin(t*4)*.03});
  const sh=spr(t,d2+.55,9,6);at(560,990,sh*.78,.05,()=>{path('M0,-170 C60,-130 110,-124 150,-124 C156,30 110,130 0,186 C-110,130 -156,30 -150,-124 C-110,-124 -60,-130 0,-170Z',C.tur,C.ink,12);path('M0,-120 C44,-92 80,-86 106,-86 C108,22 76,96 0,138Z',C.tur2,null);drop(0,10,46)});
  for(let i=0;i<7;i++){const f=((t*.9+i/7)%1);if(u>.9)gas(600+f*380,900-Math.sin(f*PI)*150+(i%3-1)*90,.75*(.5+f*.6),t,i)}
  const run=eio(p(t,d2+1.9,1.1)),X=lerp(1250,850,eo(p(t,d2+.2,.8)))+run*600;for(let i=4;i>=0;i--)circ(X+i*52,1080-Math.abs(Math.sin(t*9+i))*16,42,i%2?C.leaf2:'#8BD6AC',C.ink,9);const Y=1050-Math.abs(Math.sin(t*9))*16;circ(X-20,Y,58,'#8BD6AC',C.ink,9);line([[X-40,Y-50],[X-60,Y-100]],C.ink,8);line([[X,Y-52],[X+8,Y-104]],C.ink,8);circ(X-60,Y-104,9,C.red,C.ink,5);circ(X+8,Y-108,9,C.red,C.ink,5);const sc=u>1.5;for(const k of[-42,0]){circ(X+k,Y-8,15,'#fff',C.ink,6);circ(X+k-3,Y-6,6,C.ink,null)}if(sc){ell(X-24,Y+28,12,14,C.ink,null);drop(X-76,Y-4,14,.6);drop(X+30,Y-2,14,-.6)}else path(`M${X-38},${Y+22} q14,14 28,0`,null,C.ink,7);
  label('Defense mode: ON',540,430,74,C.leaf2,C.ink,-.03,spr(t,d2+.7,10,6))})}
function s5(t){const s=K.e1[0],cut=K.lagte+.25,q=K.e2[0];bg('#0F4C5C');S(()=>{g.globalAlpha=.35;for(let i=0;i<9;i++)line([[0,300+i*120],[1080,300+i*120]],'#1B6B80',5);for(let i=0;i<10;i++)line([[i*120,240],[i*120,1300]],'#1B6B80',5)});
 const pr=eio(p(t,s+.3,cut-s-.3)),af=t-cut;const z=lerp(1,1.12,eo(p(t,s,2.5)));
 cam(540,840,z,()=>{const sq=af<0?pr*26:26*Math.exp(-af*4);
 S(()=>{g.translate(540,1330);const layers=[[520,330,C.on],[470,290,C.flesh],[420,250,C.lil],[360,205,C.flesh],[295,160,C.lil],[220,112,C.flesh]];layers.forEach(([a,b,c],i)=>ell(0,sq*(1+i*.1),a+sq*1.2,b-sq+30,c,i?C.on3:C.ink,i?8:12))});
 // pressure arrows
 if(af<0&&pr>.35)for(const k of[-1,1])for(let i=0;i<2;i++){const f=(t*2)%1;at(540+k*(150+i*110-f*30),1070+i*34,[k*.9,.9],0,()=>{path('M-10,0 L50,0 M10,-22 L-14,0 L10,22',null,C.red,14)})}
 if(af>0){const x=540;line([[x,1000],[x,1000+120]],C.ink,16);const T=af<.9?af*.8:af;mist(540,1010,T,70,{per:1.0,v:720,w:50,spread:1.9,g:160,r:15,seed:11});mist(540,1010,T,30,{per:.7,v:480,w:40,spread:2.6,g:60,r:9,seed:41})}
 knife(840,lerp(560,930,pr)+(af>0?eo(p(af,0,.2))*70:0),1.25,0)});
 label('Cornell University, 2025',540,320,54,'#fff',C.ink,0,spr(t,s+.3,10,6)*(1-p(t,q-.1,.2)));
 if(af<0)label('Pressure building...',540,440,50,C.tur,C.ink,0,spr(t,s+.6,10,6)*(1-p(t,cut-.1,.1)));
 const k=spr(t,q-.05,9,6);if(k>.01)at(540,560,k,0,()=>{const f=eo(p(t,q+.05,.9)),A=PI*1.0,ang=PI+f*PI*.88+(f>=1?Math.sin(t*50)*.02:0);g.beginPath();g.arc(0,12,275,PI,0);g.closePath();fs(C.ink,C.ink,10);g.beginPath();g.arc(0,0,275,PI,0);g.closePath();fs('#fff',C.ink,11);
  for(let i=0;i<10;i++){g.beginPath();g.arc(0,0,225,PI+i*PI/10+.02,PI+(i+1)*PI/10-.02);g.lineCap='butt';g.strokeStyle=i<5?C.leaf2:i<8?C.tur:C.red;g.lineWidth=44;g.stroke()}
  line([[0,0],[Math.cos(ang)*200,Math.sin(ang)*200]],C.ink,16);circ(0,0,30,C.ink,null);
  at(0,96,1,0,()=>{rr(-300,-52+9,600,124,34,C.ink,null);rr(-300,-52,600,124,34,C.tur,C.ink,9);txt('up to '+Math.round(40*f)+' m/s',0,14,84,C.ink)});if(f>.5)label('144 km/h = 89 mph',0,212,58,C.red,'#fff',-.03,spr(t,q+1.3,10,6))})}
function s6(t){const s=K.f1[0],hit=s+1.1,al=K.alarm,te=K.f2[0];bg('#F2B38C');S(()=>{g.globalAlpha=.5;for(let r=6;r>0;r--)ell(540,930,r*170,r*130,r%2?'#F2B38C':'#F6C3A2',null)});
 const irr=cl((t-hit)/1.4),wash=p(t,te+.9,1.3),red=irr*(1-wash*.8);
 // nerve + brain
 const nerve=[[640,800],[760,690],[700,590],[800,500]];const N=()=>{g.beginPath();g.moveTo(700,790);g.bezierCurveTo(900,730,640,600,790,480)};N();fs(null,C.ink,34);N();fs(null,C.tur,18);
 if(t>hit+.4){for(let i=0;i<3;i++){const f=((t-hit)*1.3+i/3)%1,u=1-f,b=(a,c,d,e)=>u*u*u*a+3*u*u*f*c+3*u*f*f*d+f*f*f*e;circ(b(700,900,640,790),b(790,730,600,480),17,C.red,'#fff',6)}}
 const aon=t>al,bz=aon?1+.05*Math.sin(t*26)*Math.exp(-(t-al)*.6):1;
 at(800,400,spr(t,s+.1,9,6)*bz*.95,0,()=>{path('M-150,40 C-190,0 -170,-70 -120,-80 C-110,-130 -40,-150 0,-120 C40,-150 120,-130 122,-78 C176,-60 186,10 146,44 C140,96 60,110 20,84 C-30,116 -140,104 -150,40Z',C.on3,C.ink,11);path('M0,-118 C-16,-70 18,-40 0,-4 C-14,30 14,60 14,84 M-116,-30 C-80,-50 -56,-20 -70,8 M60,-70 C40,-40 90,-30 82,4 M-50,50 C-30,30 -10,44 -8,60 M70,50 C80,30 110,34 118,20',null,C.on2,10)});
 if(aon){const b=Math.sin(t*22)*.18*Math.exp(-(t-al)*.5);at(330,400,spr(t,al,10,6),b,()=>{path('M-84,50 C-70,20 -78,-90 0,-96 C78,-90 70,20 84,50Z',C.red,C.ink,11);circ(0,70,22,C.tur,C.ink,9);circ(0,-106,16,C.tur,C.ink,8)});for(const k of[-1,1])for(let i=0;i<2;i++){g.globalAlpha=.5+.5*Math.sin(t*20+i);g.beginPath();g.arc(330,400,135+i*36,k>0?-.45:PI-.45,k>0?.45:PI+.45);fs(null,C.red,12)}g.globalAlpha=1}
 // eye
 const bl=t>te-.1&&t<te+.18?Math.sin((t-te+.1)/.28*PI):0,op=1-bl*.95-.12*irr*(1+.3*Math.sin(t*20));const cy=900;
 const eye=o=>`M140,${cy} C280,${cy-250*o} 800,${cy-250*o} 940,${cy} C800,${cy+220*o} 280,${cy+220*o} 140,${cy}Z`;
 const q=path(eye(Math.max(.03,op)),'#fff',C.ink,12);S(()=>{g.clip(q);g.globalAlpha=red*.35;g.fillStyle=C.red;g.fillRect(0,500,1080,900);g.globalAlpha=red;for(let i=0;i<9;i++){const y=cy-110+i*28;for(const k of[-1,1])path(`M${540+k*400},${y} q${-k*50},${(rnd(i)-.5)*50} ${-k*110},${(rnd(i+5)-.5)*30} q${-k*30},20 ${-k*60},${(rnd(i+9)-.5)*40}`,null,C.red,5)}g.globalAlpha=1;
  const lx=Math.sin(t*2.3)*10;circ(540+lx,cy,150,'#6B3E1E',C.ink,11);circ(540+lx,cy,112,'#8E562B',null);circ(540+lx,cy,72,C.ink,null);circ(590+lx,cy-54,28,'#fff',null);circ(500+lx,cy+44,13,'#fff',null);
  const L=eo(p(t,te+.1,1));if(L>0){const y=cy+190-L*170;g.beginPath();g.moveTo(0,y);for(let x=0;x<=1080;x+=30)g.lineTo(x,y+Math.sin(x*.02+t*7)*11);g.lineTo(1080,1300);g.lineTo(0,1300);g.closePath();g.globalAlpha=.72;fs(C.tear,null);g.globalAlpha=1;for(let i=0;i<=0;i++);}});
 path(eye(Math.max(.03,op)),null,C.ink,14);
 for(let i=0;i<7;i++){const x=200+i*113,k=(x-540)/400,y=cy-188*op*(1-k*k*.72)-4;line([[x,y],[x+k*46,y-52*Math.max(.3,op)]],C.ink,14)}
 path(`M170,${cy-250} C330,${cy-370+irr*30} 620,${cy-350} 800,${cy-265}`,null,C.ink,40);
 // tears down
 const T=t-te-.45;if(T>0){for(let i=0;i<9;i++){const f=((T*.85+i*.29)%1);if(T*.85+.02<i*.12)continue;drop(220+((i*4)%9)*80,1050+f*560,44*(.7+rnd(i+4)*.6))}}
 for(let i=0;i<9;i++){const a=p(t,s-.2+i*.1,1.1),ex=230+rnd(i+20)*620,ey=cy-60+rnd(i+30)*190;let x=lerp(rnd(i)*1080,ex,eio(a)),y=lerp(1700,ey,eio(a));if(wash>0){const w=cl(wash*1.6-i*.06);y+=w*w*1000;}x+=Math.sin(t*4+i)*12;if(y<1660)gas(x,y,.72,t,i)}
 label('Andar ka sprinkler ON',540,1150,60,C.tear2,C.ink,-.02,0)}
function s7(t){const s=K.g1[0],a=K.tez,b=K.dheere,e=K.g2[0];
 const pane=(y0,c1,c2,f)=>S(()=>{g.beginPath();g.rect(0,y0,W,540);g.clip();g.fillStyle=c1;g.fillRect(0,y0,W,540);g.translate(0,y0);S(()=>{g.globalAlpha=.5;rays(540,470,c2,12,t*.1,1100)});f()});
 bg(C.ink);const i1=eo(p(t,s-.35,.5)),i2=eo(p(t,a-.4,.45));
 S(()=>{g.translate(-1100*(1-i1),0);pane(230,'#F5A79A','#F19182',()=>{const v=t*8,c=Math.abs(Math.sin(v));halfOnion(620,430,.72,PI/2);mist(560,300,t,34,{per:.8,v:430,w:240,spread:2.2,g:120,r:14,seed:2});knife(800,150+c*70,.85,-.03,{blunt:1});g.fillStyle=C.wood;g.fillRect(0,510,W,40);g.fillStyle=C.ink;g.fillRect(0,504,W,9);at(170,370,.5,0,()=>cookHead(t,1))});label('Blunt knife, fast',400,300,50,'#fff',C.ink,-.02,spr(t,s+.3,10,6));mark(965,320,0,spr(t,s+.6,10,6))});
 S(()=>{g.translate(1100*(1-i2),0);pane(782,'#A9E3C2','#8FD8AF',()=>{const c=.5+.5*Math.sin((t-a)*2.2);halfOnion(620,430,.72,PI/2);mist(560,300,t,4,{per:1.4,v:130,w:120,spread:1.5,g:90,r:9,seed:5});knife(810,175+c*75,.85,0);g.fillStyle=C.wood;g.fillRect(0,510,W,40);g.fillStyle=C.ink;g.fillRect(0,504,W,9);at(170,370,.5,0,()=>cookHead(t,0))});label('Sharp knife, slow',380,852,50,'#fff',C.ink,-.02,spr(t,a,10,6));mark(965,872,1,spr(t,a+.35,10,6))});
 g.fillStyle=C.ink;g.fillRect(0,764,W,18);g.fillStyle='#fff';counter(1322,C.leaf,C.ink);g.fillStyle=C.ink;g.fillRect(0,1310,W,14);g.fillStyle='#F5A79A';g.fillRect(0,0,W,231);
 if(t<a-.35)S(()=>{g.fillStyle='#F9D9E6';g.globalAlpha=1;g.fillRect(0,782,W,528);for(let i=0;i<3;i++)at(270+i*270,1060+Math.sin(t*8-i)*14,1,Math.sin(t*4+i)*.1,()=>txt('?',0,0,300,C.on,C.white,40))});}

function cues(w,c){return{why:w('why',c.a1[0]),chk:w('knife',c.b2[0])+.2,enz:w('enzyme',c.c1[0]),sul:w('sulfur',c.c1[0]),chala:w('breaks',c.c2[0])+.1,chem:w('chemical',c.d1[0]),lagte:w('cut',c.e1[0]),alarm:w('alarm',c.f1[0]),tez:w('sharp',c.g1[0])}}
const SCENES=[['a1',s1],['b1',s2],['c1',s3],['d1',s4],['e1',s5],['f1',s6],['g1',s7]];
const MASCOT=(x,y,s,t)=>onion(x,y,s,{mood:'happy',look:.5,r:.1+Math.sin(t*5)*.06,blink:(t%1.6)>1.42?1:0});
function sounds(K){const o=[],a=(...x)=>o.push(x);
 for(let k=1;k<8;k++)a(PI*k/7.2,'chop',.16);
 a(K.why,'pop',.35,520);a(K.a2[0],'hit',.45);a(K.b1[0]+.55,'pop',.3,420);a(K.chk+.05,'chop',.9);a(K.chk+.08,'spray',.22);
 for(let k=0;k<6;k++){a(K.enz+k*.08,'pop',.16,480+k*50);a(K.sul+k*.08,'pop',.16,620+k*50)}
 const w=K.chala+.2;a(w-.25,'whoosh',.4);a(w,'crash',.55);a(w+.55,'pop',.4,300);for(let k=0;k<5;k++)a(w+.8+k*.22,'pop',.13,700+k*90);
 a(K.d1[0],'hit',.8);a(K.d1[0]+.15,'ding',.13);a(K.d2[0]-.15,'whoosh',.3);a(K.d2[0]+.6,'ding',.1);
 const e=K.lagte+.25;a(e,'chop',1);a(e,'spray',.4);a(K.e2[0]-.7,'riser',.25,.7);a(K.e2[0],'hit',.5);a(K.e2[0]+1.3,'pop',.35,380);
 a(K.alarm,'bell',.14);for(let k=0;k<7;k++)a(K.f2[0]+.5+k*.3,'blip',.14,1000+rnd(k)*500);
 a(K.g1[0]+.6,'pop',.3,260);a(K.tez+.35,'ding',.12);return o}
