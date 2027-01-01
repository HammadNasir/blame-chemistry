// Episode 2: what gives fireworks their colors
const F={red:'#FF4B4B',grn:'#3EDB84',yel:'#FFD23F',blu:'#2F7BFF',blu2:'#8CC2FF',sky:'#17104A',sky2:'#241A66',sky3:'#35267F',org:'#FF9A2E',cu:'#E08A4B'};
function sky(t,o={}){bg(o.c||F.sky);S(()=>{g.globalAlpha=.55;for(let r=4;r>0;r--)circ(540,o.y||760,r*210+Math.sin(t*1.5)*8,r%2?F.sky2:F.sky,null)});
 for(let i=0;i<46;i++){g.globalAlpha=.35+.6*Math.abs(Math.sin(t*2+i*1.7));circ(rnd(i)*1080,rnd(i+60)*1500,2.5+rnd(i+9)*4,'#fff',null)}g.globalAlpha=1}
// a shell burst: u = seconds since it went off
function burst(x,y,R,c,u,o={}){if(u<=0)return;const life=o.life||2.2,e=eo(cl(u/(o.grow||.9))),fade=o.hold?1:cl((life-u)/.6);if(fade<=0)return;const n=o.n||18;
 if(u<.22){g.globalAlpha=1-u/.22;circ(x,y,R*.55*(.3+u*4),'#fff',null);g.globalAlpha=1}
 g.globalAlpha=fade*.16;circ(x,y,R*e*1.02,c,null);g.globalAlpha=fade;
 for(let k=0;k<3;k++){const rr_=R*[1,.68,.36][k],m=Math.round(n*[1,.75,.5][k]);for(let i=0;i<m;i++){const a=i/m*TAU+k*.2,d=rr_*e*(.95+.08*rnd(i+k*20)),sag=(o.g??40)*u*u*.5*(o.hold?0:1)+(o.hold?0:0);const ex=x+Math.cos(a)*d,ey=y+Math.sin(a)*d+sag,ix=x+Math.cos(a)*d*(.5+.2*k),iy=y+Math.sin(a)*d*(.5+.2*k)+sag*.5;line([[ix,iy],[ex,ey]],c,[13,11,9][k]*(R/300+.3));circ(ex,ey,([15,12,9][k]+3*Math.sin(t2*14+i*2))*(R/300+.25),k==1?(o.c2||'#fff'):c,null)}}g.globalAlpha=1}
let t2=0;const tick=t=>{t2=t};
function city(y,c1,c2){g.fillStyle=c1;const hs=[150,230,120,270,180,100,210,160,250,130];for(let i=0;i<10;i++)rr(i*112-20,y-hs[i],118,900,8,c1,C.ink,8);for(let i=0;i<10;i++)for(let r=0;r<2;r++)for(let k=0;k<2;k++)if(rnd(i*7+r*3+k)>.35)rr(i*112+14+k*42,y-hs[i]+34+r*56,24,30,4,c2,null)}
function rocket(x,y,s,t,o={}){at(x,y,s,o.r||0,()=>{rr(-9,90,18,330,8,C.wood,C.ink,8);
 if(o.fire)for(let k=0;k<2;k++){const f=1+.18*Math.sin(t*30+k);at(0,168,[1-k*.45,f*(1-k*.4)],0,()=>path('M-56,0 C-66,70 -20,96 0,170 C20,96 66,70 56,0Z',k?F.yel:F.org,C.ink,k?0.01:9))}
 path('M-100,70 L-150,178 L-88,160Z M100,70 L150,178 L88,160Z',C.tur,C.ink,9);
 rr(-104,-140,208,308,26,C.on,C.ink,11);S(()=>{g.beginPath();g.roundRect(-104,-140,208,308,26);g.clip();for(let i=-1;i<3;i++)path(`M-120,${128+i*300-300} l240,-70 l0,44 l-240,70Z`,C.on3,null,0)});rr(-104,-140,208,308,26,null,C.ink,11);
 path('M-132,-138 C-70,-190 -20,-262 0,-318 C20,-262 70,-190 132,-138Z',C.tur,C.ink,11);path('M-60,-172 C-36,-200 -20,-226 -10,-250',null,'#fff',12);
 at(0,0,.9,0,()=>face({mood:o.mood||'happy',look:o.look||0,blink:o.blink||0}))})}
function bucket(x,y,s,r=0){at(x,y,s,r,()=>{g.beginPath();g.arc(0,-70,104,PI,0);fs(null,C.ink,22);g.beginPath();g.arc(0,-70,104,PI,0);fs(null,C.steel2,9);
 path('M-120,-70 L-92,110 C-60,134 60,134 92,110 L120,-70Z',C.steel,C.ink,11);ell(0,-70,120,34,F.red,C.ink,10);path('M-70,-52 C-70,10 -78,30 -58,32 C-40,32 -46,0 -40,-44Z',F.red,C.ink,7);path('M10,-40 C8,40 4,74 26,76 C48,76 42,40 44,-42Z',F.red,C.ink,7);
 at(74,-150,1,.5,()=>{rr(-15,-150,30,170,13,C.wood,C.ink,8);rr(-30,14,60,36,6,C.steel2,C.ink,8);path('M-30,48 L30,48 C32,90 12,98 0,126 C-12,98 -32,90 -30,48Z',F.red,C.ink,8)})})}
function pellet(x,y,r,c,o={}){at(x,y,r/60,o.r||0,()=>{circ(0,0,60,c,C.ink,o.lw||10);g.beginPath();g.arc(0,0,42,PI*1.05,PI*1.4);fs(null,'#fff',10);if(o.face){for(const k of[-1,1]){ell(k*20,0,10,13,C.ink,null);circ(k*20+4,-5,4,'#fff',null)}path('M-14,20 C-8,32 8,32 14,20',null,C.ink,6)}})}
function tile(x,y,s,sym,name,c,tc=C.ink){if(s>.01)at(x,y,s,0,()=>{rr(-120,-130+14,240,270,32,C.ink,null);rr(-120,-130,240,270,32,c,C.ink,11);txt(sym,0,-28,150,tc);txt(name,0,86,name.length>8?42:52,tc)})}
function flame(x,y,s,t,c1,c2){for(let k=0;k<2;k++)at(x,y,[s*(1-k*.45),s*(1-k*.42)*(1+.06*Math.sin(t*21+k*2))],0,()=>path(`M0,-230 C${26+10*Math.sin(t*9)},-150 128,-96 112,6 C102,74 50,96 0,96 C-50,96 -102,74 -112,6 C-120,-60 -62,-84 -46,-150 C-30,-120 -16,-130 0,-230Z`,k?c2:c1,k?null:C.ink,k?0:11))}

function s1(t){tick(t);sky(t,{y:640});const bx=K.paint,wh=K.who;
 const cs=[F.red,F.yel,F.grn,F.blu2,'#FF7AC8'];
 [[250,660,250,-.5],[830,620,270,-.15],[540,800,230,.55],[190,930,190,1.1],[890,930,210,1.5],[300,640,260,1.95],[800,640,270,2.35],[540,860,200,2.75],[200,900,210,3.15]].forEach(([x,y,R,s],i)=>burst(x,y,R,cs[(i*2)%5],t-s,{life:1.7}));
 city(1230,'#2C1E6E',F.yel);g.fillStyle='#120B38';g.fillRect(-200,1225,1600,900);g.fillStyle=C.ink;g.fillRect(-200,1216,1600,14);
 const out=p(t,K.fire+.1,.7);rocket(430,1020+Math.sin(t*6)*5,.92,t,{look:t<wh?.9:0,mood:t<wh?'smug':'shock',r:Math.sin(t*3)*.05,blink:(t%1.9)>1.75?1:0});
 if(out<1)bucket(760+out*600,1090-Math.sin(out*PI)*260,.92,-.05+out*3+Math.sin(t*9)*.04);
 if(out<=0)mark(655,985,0,spr(t,bx,11,7)*1.15);
 const a=spr(t,-.35,10,6);at(540,330,a,-.03,()=>{txt('Who colors the',0,-34,96,C.white,C.ink,26);txt('fireworks?',0,76,146,C.ink,C.ink,56);txt('fireworks?',0,76,146,C.on,C.white,32)});
 const b=spr(t,wh,11,6);if(b>0)for(let i=0;i<3;i++)at([790,930,670][i],[1030,900,880][i],b,[-.1,.2,-.25][i]+Math.sin(t*5+i)*.08,()=>txt('?',0,0,[240,170,150][i],C.on,C.white,30))}

function s2(t){tick(t);const s=K.b1[0],op=eio(p(t,K.pack-.1,.5)),st=K.stars,m=K.metal;bg('#0F4C5C');S(()=>{g.globalAlpha=.5;rays(540,760,'#14596B',18,t*.1)});
 const e=spr(t,s-.25,9,5),zoom=eio(p(t,K.b2[0]-.1,.55));
 if(zoom<1)S(()=>{const z=1+zoom*5;g.translate(540,760);g.scale(z,z);g.translate(-540-zoom*205,-760-zoom*0);
  at(540,780,e,Math.sin(t*2.2)*.025*(1-zoom),()=>{const cols=[F.red,F.grn,F.yel,F.blu2];
   path('M0,-330 C20,-400 -50,-420 -10,-490',null,C.ink,24);path('M0,-330 C20,-400 -50,-420 -10,-490',null,'#E9D3A8',11);const fl=1+.3*Math.sin(t*25);for(let k=0;k<8;k++){const q=k*PI/4+t*3;line([[-10+Math.cos(q)*16,-494+Math.sin(q)*16],[-10+Math.cos(q)*40*fl,-494+Math.sin(q)*40*fl]],F.yel,9)}
   circ(0,0,345,C.wood2,C.ink,14);circ(0,0,308,'#F3D9AE',C.ink,9);circ(0,0,290,'#3B3147',null);
   for(let r=0;r<3;r++){const n=[18,12,6][r],R=[245,163,82][r];for(let i=0;i<n;i++){const a=i/n*TAU+r*.26+.0,pp=op>0?spr(t,K.pack+r*.12+i*.02,10,7):0;if(pp>0)pellet(Math.cos(a)*R,Math.sin(a)*R,37*pp,cols[(i+r)%4],{r:Math.sin(t*3+i)*.2,lw:13})}}pellet(0,0,37*(op>0?1:0),F.red,{lw:13});
   // lid
   if(op<1){g.globalAlpha=1;at(-760*op,-120*op,1,-op*.7,()=>{g.beginPath();g.arc(0,0,345,PI/2,PI*1.5);g.closePath();fs(C.wood,C.ink,14);path('M-40,-340 C-250,-200 -250,200 -40,340',null,C.wood2,14);path('M-250,-130 C-220,-190 -190,-215 -160,-235',null,'#F3D9AE',18)});at(760*op,-120*op,1,op*.7,()=>{g.beginPath();g.arc(0,0,345,-PI/2,PI/2);g.closePath();fs(C.wood,C.ink,14);path('M40,-340 C250,-200 250,200 40,340',null,C.wood2,14)})}})});
 if(zoom<.1){label('Inside a firework shell',540,1215,60,'#fff',C.ink,0,spr(t,s+.1,10,6));label('"Stars"',830,395,84,C.tur,C.ink,.08,spr(t,st,10,6))}
 if(zoom>.4){const q=spr(t,K.b2[0]+.05,8,5);at(540,780,q,0,()=>{circ(0,0,330,F.red,C.ink,15);g.globalAlpha=.25;circ(50,50,255,'#fff',null);g.globalAlpha=1;g.beginPath();g.arc(0,0,270,PI*1.08,PI*1.36);fs(null,'#fff',26);
   for(let i=0;i<40;i++){const a=i*2.4,r=30+245*Math.sqrt((i+.5)/40);const sh=.6+.4*Math.sin(t*8+i);at(Math.cos(a)*r,Math.sin(a)*r,(.7+.5*rnd(i))*(t>m?1.15+.2*sh:.8),a,()=>path('M-16,-10 L6,-16 L18,2 L2,16 L-15,9Z',t>m?(i%3?'#fff':F.yel):'#A92A35',C.ink,5))}
   });
  label('1 star, up close',540,385,60,'#fff',C.ink,0,spr(t,K.b2[0]+.15,10,6));label('Metals!',540,1180,110,C.tur,C.ink,-.04,spr(t,m,11,6))}}

function shaker(x,y,s,t,pour){at(x,y,s,pour*2.3+Math.sin(t*26)*.12*pour,()=>{path('M-62,-60 L-80,110 C-60,128 60,128 80,110 L62,-60Z','#fff',C.ink,10);path('M-72,30 L-80,110 C-60,128 60,128 80,110 L72,30Z',C.steel,null);path('M-62,-60 L-80,110 C-60,128 60,128 80,110 L62,-60Z',null,C.ink,10);path('M-66,-60 C-66,-130 66,-130 66,-60Z',C.steel2,C.ink,10);for(const k of[-28,0,28])circ(k,-88,7,C.ink,null);txt('SALT',0,10,46,C.ink)})}
function s3(t){tick(t);const A=K.c1[0],B=K.c2[0],Cc=K.c3[0];sky(t,{c:'#0E0B33'});
 const on=[K.red,K.grn,K.yel],X=[200,540,880],col=[F.red,F.grn,F.yel],st=[A-.1,B-.1,K.yel-.45];
 const sal=p(t,K.salt-.1,.3)*(1-p(t,K.yel-.1,.25));
 for(let i=0;i<3;i++){const u=t-on[i];
  if(t>st[i]&&u<0)line([[X[i],1010],[X[i],lerp(1010,620,eo(cl((t-st[i])/(on[i]-st[i]))))]],col[i],8);
  for(let n=0;n<4;n++){const q=u-n*1.5;if(q>0)burst(X[i]+(n%2?18:0),[620,690,640][i]+(n%2?-40:0),[196,196,210][i],col[i],q,{life:1.9,n:14,g:60})}
  tile(X[i],1105+(u>0?-16*Math.exp(-u*5)*Math.sin(u*18):0),spr(t,i==2?Cc+.05:st[i],10,6)*1.12,['Sr','Ba','Na'][i],['Strontium','Barium','Sodium'][i],col[i])}
 if(sal>0){shaker(600,760,sal*1.25,t,sal);for(let i=0;i<16;i++){const f=(t*1.8+rnd(i))%1;rr(700+rnd(i+4)*130+f*40,840+f*150,13,13,2,'#fff',C.ink,3)}}
 label("Don't try this at home",540,330,62,C.red,'#fff',-.02,spr(t,A+.2,10,6))}

function elec(x,y,s,t,ex){at(x,y,s*(1+.05*Math.sin(t*12)),0,()=>{circ(0,0,54,C.tear,C.ink,10);for(const k of[-1,1]){ell(k*19,-8,11,ex?16:13,C.ink,null);circ(k*19+4,-14,4,'#fff',null)}if(ex)ell(0,22,11,12,C.ink,null);else path('M-16,16 C-8,28 8,28 16,16',null,C.ink,6);circ(44,-44,23,'#fff',C.ink,7);line([[34,-44],[54,-44]],C.ink,7)})}
function wave(x,y,len,c,t,lw=20,amp=30,wl=.045){const P=[];for(let i=0;i<=len;i+=8)P.push([x+i,y+Math.sin(i*wl*1.0-t*14)*amp*Math.min(1,i/40,(len-i)/40+.0)]);if(P.length<3)return;line(P,C.ink,lw+14);line(P,c,lw);at(x+len,y,1,0,()=>path('M-8,-38 L48,0 L-8,38Z',c,C.ink,8))}
function s4(t){tick(t);const s=K.d1[0],kick=K.kicks+.15,fall=K.fall+.1,d3=K.d3[0];bg(C.night);S(()=>{g.globalAlpha=.5;rays(540,760,'#541B5C',16,-t*.12)});
 const out=eio(p(t,d3-.2,.45));
 if(out<1)S(()=>{g.translate(-1150*out,0);const lo=1000,hi=600;
  const shelf=(y,n,c)=>{rr(150,y+12,620,34,14,C.ink,null);rr(150,y,620,34,14,c,C.ink,9);label(n,300,y+78,46,'#fff',C.ink,0,spr(t,s+.2,10,6))};shelf(hi,'High energy',C.tur);shelf(lo,'Low energy',C.leaf2);
  const hot=p(t,K.heat-.1,.3);for(let i=0;i<3;i++)flame(420+i*130,1280,hot*(.72+(i==1?.16:0))*(1-.0),t+i,F.org,F.yel);
  const up=p(t,kick,.55),dn=p(t,fall,.4);let y=lo-54,x=480;if(t>=kick){y=lerp(lo-54,hi-54,eio(up))-Math.sin(up*PI)*70}if(t>=fall)y=lerp(hi-54,lo-54,dn*dn);
  if(up>0&&up<1)for(let k=-1;k<2;k++)line([[x+k*36,y+80],[x+k*36,y+150]],'#fff',10);
  if(t>fall+.38)burst(480,lo-50,170,F.yel,t-fall-.38,{life:.9,n:12,g:0});
  elec(x,y+(up==0?Math.sin(t*20)*6*hot:0),1.15,t,up>.3&&dn<1);
  label('Electron',x+220,y-20,54,C.tear,C.ink,.04,spr(t,K.elec,10,6)*(1-p(t,fall-.1,.15)));
  const u=t-fall-.38;if(u>0){const L=Math.min(470,u*900);wave(560,870,L*.85,F.yel,t,24,36);label('Light!',850,700,92,F.yel,C.ink,-.06,spr(t,K.light-.1,11,6))}});
 if(out>0)S(()=>{g.translate(1150*(1-out),0);label('Each metal has its own energy steps',540,345,49,'#fff',C.ink,0,spr(t,d3-.1,10,6));
  [['Strontium',F.red,150,.030],['Sodium',F.yel,180,.036],['Barium',F.grn,214,.046]].forEach(([n,c,gap,wl],i)=>{const y=640+i*300,u=t-d3-.15-i*.22;const f=(u*1.1)%1;rr(70,y,380,24,10,c,C.ink,8);rr(70,y-gap,380,24,10,c,C.ink,8);
   if(u>0){const d=cl(f/.3);elec(408,lerp(y-gap-40,y-40,d*d),.72,t,d<1)}label(n,212,y-gap/2+12,44,c,C.ink,0,spr(t,d3-.1+i*.15,10,6));if(u>.2)wave(510,y-gap/2+10,Math.min(430,(u-.2)*1000),c,t,22,34,wl*1.5)})})}

function s5(t){tick(t);const s=K.e1[0],bl=K.blue,cu=K.e2[0],hot=K.hot,br=K.brk,wash=p(t,K.wash-.35,.8);sky(t,{c:'#0B1030',y:700});
 const out=eio(p(t,cu-.15,.45));
 if(out<1)S(()=>{g.translate(-1150*out,0);burst(540,770,400,F.blu,t-bl,{life:9,n:22,g:10,c2:F.blu2});
  if(t<bl){const q=spr(t,s-.2,9,6);at(540,760,q*(1+.04*Math.sin(t*16)),Math.sin(t*5)*.07,()=>txt('?',0,40,500,'#fff',F.blu,50))}
  label('One of the hardest',540,370,80,'#fff',C.ink,-.03,spr(t,K.hard,10,6))});
 if(out>0)S(()=>{g.translate(1150*(1-out),0);const H=eio(p(t,hot-.45,1.3));
  const mix=(a,b,f)=>{const q=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),A=q(a),B=q(b);return`rgb(${A.map((v,i)=>Math.round(lerp(v,B[i],f)))})`};
  const shk=(H>.3&&t<br?1:0)*6;flame(430+Math.sin(t*60)*shk*.5,1085,2.35*(1+H*.16),t,mix(F.blu,'#FFF4DC',wash),mix(F.blu2,'#FFFFFF',wash));
  const sp=eo(p(t,br,.45)),jig=shk*Math.sin(t*70);
  if(sp>0&&sp<1)at(430,930,1+sp,0,()=>{g.globalAlpha=1-sp;for(let k=0;k<10;k++){g.save();g.rotate(k*TAU/10);line([[60,0],[110,0]],C.red,14);g.restore()}g.globalAlpha=1});
  const ps=spr(t,K.copper-.2,9,6);at(430,930,ps,0,()=>{if(!sp)line([[-110+jig,0],[120-jig,0]],C.ink,44),line([[-110+jig,0],[120-jig,0]],'#fff',24);
   const a=(x,y,r,c,l,sad)=>{circ(x,y,r,c,C.ink,11);txt(l,x,y-r*.28,r*.72,C.ink);for(const k of[-1,1])circ(x+k*r*.28,y+r*.28,r*.09,C.ink,null);if(sad)path(`M${x-r*.2},${y+r*.6} q${r*.2},${-r*.2} ${r*.4},0`,null,C.ink,7);else path(`M${x-r*.2},${y+r*.46} q${r*.2},${r*.2} ${r*.4},0`,null,C.ink,7)};
   a(-125+jig-sp*75,-sp*50,94,F.cu,'Cu',H>.5);a(130-jig+sp*95,-sp*60,80,C.leaf2,'Cl',H>.5)});
  label('Copper + chlorine',430,1240,58,F.cu,C.ink,0,spr(t,K.copper,10,6));
  // thermometer
  at(900,0,1,0,()=>{rr(-44,480,88,560,44,'#fff',C.ink,11);circ(0,1070,84,'#fff',C.ink,11);circ(0,1070,60,C.red,null);const h=lerp(190,500,H);rr(-22,1060-h,44,h,20,C.red,null);for(let i=0;i<6;i++)line([[-44,560+i*72],[-20,560+i*72]],C.ink,7);circ(-26,1046,14,'#FF8C8C',null)});
  label('Too hot!',540,370,100,C.red,'#fff',-.04,spr(t,hot,11,6)*(1-p(t,K.wash-.35,.15)));label('Blue washed out',540,370,84,'#fff',C.ink,-.03,spr(t,K.wash-.15,11,6))})}

function person(x,y,s,t,o){at(x,y+Math.sin(t*3+x)*4,s,0,()=>{path('M-170,330 C-170,150 -90,110 0,110 C90,110 170,150 170,330 L170,1300 L-170,1300Z',o.top,C.ink,11);rr(-38,60,76,80,20,o.sk2,C.ink,9);ell(-112,-6,22,30,o.sk,C.ink,9);ell(112,-6,22,30,o.sk,C.ink,9);
 if(o.long)path('M-124,-20 C-130,-170 130,-170 124,-20 C130,80 124,150 100,190 L-100,190 C-124,150 -130,80 -124,-20Z',o.hair,C.ink,10);else path('M-110,-20 C-120,-160 120,-160 110,-20 C110,60 60,92 0,92 C-60,92 -110,60 -110,-20Z',o.hair,C.ink,10);
 if(o.hat){path('M-122,-22 C-122,-170 122,-170 122,-22Z',o.hat,C.ink,10);rr(-134,-46,268,52,24,'#fff',C.ink,10);circ(0,-152,34,'#fff',C.ink,10)}})}
function s6(t){tick(t);const s=K.f1[0],d=K.deep;sky(t,{y:680});
 const sh=p(t,s-.1,d-s-.05);if(t<d){const y=lerp(1150,680,eo(sh));for(let i=0;i<9;i++)circ(540+Math.sin(i*2+t*20)*5,y+i*34,11-i,i%2?F.yel:F.org,null);circ(540,y,16,'#fff',null)}
 burst(540,680,400,F.blu,t-d,{life:9,n:24,g:8,c2:F.blu2});if(t>d+.5){burst(200,560,150,F.blu2,t-d-.5,{life:2.4,n:12,c2:'#fff'});burst(890,540,160,F.blu2,t-d-.9,{life:2.6,n:12,c2:'#fff'})}
 g.fillStyle='#153B2A';g.beginPath();g.ellipse(540,1700,1000,500,0,0,TAU);fs('#1B5A3E',C.ink,12);
 const lift=-18*Math.abs(Math.sin(t*6))*p(t,K.f2[0],.2);
 person(215,1110+lift*.5,.86,t,{top:C.on,sk:C.skin,sk2:C.skin2,hair:C.ink,long:1});person(865,1100+lift*.5,.9,t+1,{top:C.tur,sk:'#8A5A3A',sk2:'#6F4529',hair:'#1A0A1C'});person(540,1170+lift,.66,t+2,{top:C.leaf2,sk:'#F0C3A0',sk2:'#D9A37C',hair:'#7A3E1D',hat:C.red});
 label('Look for deep blue',540,345,76,'#fff',C.ink,-.02,spr(t,K.look,10,6)*(1-p(t,K.f2[0]-.1,.15)));
 label('Chemistry: expert level',540,345,72,C.tur,C.ink,-.03,spr(t,K.f2[0]+.1,11,6))}

function cues(w,c){return{paint:w('paint',c.a1[0]),fire:w('fireworks',c.a1[0])+.35,who:w('who',c.a1[0]),pack:w('packed',c.b1[0]),stars:w('stars',c.b1[0]),metal:w('metals',c.b2[0]),red:w('red',c.c1[0]),grn:w('green',c.c2[0]),salt:w('table',c.c3[0]),yel:w('yellow',c.c3[0]),heat:w('heat',c.d1[0]),kicks:w('kicks',c.d1[0]),elec:w('electrons',c.d1[0]),fall:w('fall',c.d2[0]),light:w('light',c.d2[0]),hard:w('hardest',c.e1[0]),blue:w('blue',c.e1[0]),copper:w('copper',c.e2[0]),hot:w('hot',c.e2[0]),brk:w('breaks',c.e2[0]),wash:w('washes',c.e2[0]),look:w('look',c.f1[0]),deep:w('deep',c.f1[0])}}
const SCENES=[['a1',s1],['b1',s2],['c1',s3],['d1',s4],['e1',s5],['f1',s6]];
const MASCOT=(x,y,s,t)=>rocket(x,y-30,s*.95,t,{mood:'happy',look:.5,r:.1+Math.sin(t*5)*.06,blink:(t%1.6)>1.42?1:0});
function sounds(K){const o=[],a=(...x)=>o.push(x);const boom=(t,v)=>{a(t,'hit',v);a(t+.05,'spray',v*.3)};
 boom(.02,.35);boom(.55,.25);a(K.paint,'pop',.35,420);a(K.fire+.1,'whoosh',.45);a(K.who,'pop',.3,620);boom(K.a2[0],.5);
 a(K.pack-.1,'crash',.4);for(let k=0;k<6;k++)a(K.pack+.05+k*.07,'pop',.16,460+k*60);a(K.stars,'ding',.12);a(K.b2[0],'whoosh',.3);a(K.metal,'hit',.5);a(K.metal+.08,'ding',.13);
 boom(K.red,.55);boom(K.grn,.55);for(let k=0;k<5;k++)a(K.salt+k*.11,'pop',.1,1100+k*40);boom(K.yel,.65);
 a(K.heat,'spray',.18);a(K.kicks+.15,'whoosh',.4);a(K.kicks+.6,'pop',.35,700);a(K.fall+.1,'blip',.25,1400);a(K.fall+.48,'ding',.15);for(let k=0;k<3;k++)a(K.d3[0]+.35+k*.22,'pop',.25,480+k*130);
 a(K.blue-.6,'riser',.25,.6);boom(K.blue,.7);a(K.copper,'pop',.35,420);a(K.hot-.45,'riser',.22,.9);a(K.brk,'crash',.55);a(K.wash,'whoosh',.25);
 a(K.f1[0]+.1,'riser',.2,.9);boom(K.deep,.8);boom(K.deep+.5,.25);boom(K.deep+.9,.25);a(K.f2[0]+.1,'ding',.14);return o}
