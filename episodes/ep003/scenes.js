// Episode 3: does boiling water make clear ice? (myth check)
const I={ice:'#CDEFFC',ice2:'#9ADBF5',edge:'#EAFBFF',wat:'#3FA9E8',wat2:'#2C8BD0',O:'#F0505A',H:'#FFFFFF',N:'#5B7BEA',Ca:'#56BF87',foam:'#FFF3DC',cool:'#E5383B'};
function spark(x,y,r,t,i=0){const k=Math.abs(Math.sin(t*3.2+i*1.9));if(r*k>1)at(x,y,r/50*k,.2*Math.sin(t+i),()=>path('M0,-60 C6,-14 14,-6 60,0 C14,6 6,14 0,60 C-6,14 -14,6 -60,0 C-14,-6 -6,-14 0,-60Z','#fff',C.ink,7))}
function bub(x,y,r,o={}){circ(x,y,r,o.f||'#fff',C.ink,o.lw||Math.max(3,r*.16));if(o.face&&r>20){g.beginPath();g.arc(x,y,r*.74,PI*1.1,PI*1.4);fs(null,'#fff',r*.14);for(const k of[-1,1])ell(x+k*r*.56,y+r*.2,r*.16,r*.1,C.on3,null);for(const k of[-1,1]){ell(x+k*r*.33,y-r*.08,r*.12,r*.17,C.ink,null)}if(o.sad){path(`M${x-r*.2},${y+r*.46} q${r*.2},${-r*.24} ${r*.4},0`,null,C.ink,r*.1)}else{g.beginPath();g.arc(x,y+r*.2,r*.26,.2,PI-.2);fs(null,C.ink,r*.1)}}else{g.beginPath();g.arc(x,y,r*.6,PI*1.05,PI*1.45);fs(null,I.ice2,Math.max(2,r*.16))}}
// the milky middle: many tiny bubbles on a soft white patch. k = 0..1
function cloud(x,y,R,k,t,n=46){if(k<=.01)return;g.globalAlpha=.75*cl(k);for(let i=0;i<7;i++){const a=i/7*TAU;circ(x+Math.cos(a)*R*.38*k,y+Math.sin(a)*R*.34*k,R*.52*k,'#fff',null)}g.globalAlpha=1;for(let i=0;i<n;i++){const a=i*2.4,d=R*.86*Math.sqrt((i+.5)/n)*k;bub(x+Math.cos(a)*d,y+Math.sin(a)*d+Math.sin(t*3+i)*1.5,(5+rnd(i+4)*9)*R/130*cl(k*1.3),{lw:3.2*R/130})}}
// one ice cube, 300 wide
function cube(x,y,s,t,o={}){if(s<=.01)return;at(x,y,s,o.r||0,()=>{g.globalAlpha=o.a??1;rr(-150,-150,300,300,46,o.f||I.ice,null);g.globalAlpha=1;
 S(()=>{g.beginPath();g.roundRect(-150,-150,300,300,46);g.clip();g.globalAlpha=.85;path('M-150,-150 L150,-150 L112,-108 L-112,-108 L-112,112 L-150,150Z',I.edge,null,0);path('M150,-150 L150,150 L-150,150 L-112,112 L112,112 L112,-108Z',I.ice2,null,0);g.globalAlpha=1});
 rr(-112,-108,224,220,30,null,'#fff',7);cloud(0,4,o.R||92,o.cloud||0,t,o.n);
 if(!o.noglint){line([[-88,-30],[-88,-76],[-50,-84]],'#fff',15);line([[-88,0],[-88,8]],'#fff',15)}
 rr(-150,-150,300,300,46,null,C.ink,12);if(o.mood)at(0,8,.92,0,()=>face({mood:o.mood,blink:o.blink||0,look:o.look||0}))})}
function steam(x,y,t,n=3,s=1){for(let i=0;i<n;i++){const f=(t*.7+i/n)%1;g.globalAlpha=Math.sin(f*PI)*.9;at(x+(i-(n-1)/2)*46*s+Math.sin(t*3+i*2)*12,y-f*170*s,s*(.6+f*.6),0,()=>path('M0,40 C-34,16 30,-10 0,-40',null,'#fff',20));g.globalAlpha=1}}
function kettle(x,y,s,t,o={}){at(x,y,s,o.r||0,()=>{
 g.beginPath();g.arc(0,-130,150,PI*1.08,PI*1.92);fs(null,C.ink,48);g.beginPath();g.arc(0,-130,150,PI*1.08,PI*1.92);fs(null,C.wood,28);
 path('M150,90 C230,70 220,-40 268,-112 L326,-88 C300,10 300,130 170,170Z',C.steel2,C.ink,11);
 path('M-196,180 C-240,-20 -150,-150 0,-150 C150,-150 240,-20 196,180 C190,206 -190,206 -196,180Z',C.steel,C.ink,12);
 path('M-164,20 C-150,-60 -110,-96 -74,-110',null,'#fff',18);path('M-204,140 C-100,168 100,168 204,140 L196,180 C190,206 -190,206 -196,180Z',C.steel2,C.ink,9);
 ell(0,-150,86,22,C.steel2,C.ink,10);circ(0,-184,24,C.red,C.ink,10);at(0,30,.95,0,()=>face(o))})}
function btn(x,y,s,l,c,down){if(s>.01)at(x,y+(down?12:0),s,0,()=>{rr(-205,-66+(down?8:20),410,140,44,C.ink,C.ink,10);rr(-205,-66,410,132,44,c,C.ink,10);txt(l,0,8,88,'#fff',C.ink,20)})}
function flake(x,y,r,a,c='#fff'){at(x,y,r/50,a,()=>{for(let i=0;i<6;i++){g.save();g.rotate(i*PI/3);line([[0,0],[0,-50]],c,9);line([[-15,-44],[0,-28],[15,-44]],c,8);g.restore()}})}
function arrow(x,y,s,r,c){if(s>.01)at(x,y,s,r,()=>path('M-34,-110 L34,-110 L34,10 L82,10 L0,110 L-82,10 L-34,10Z',c,C.ink,11))}

function s1(t){const cr=K.crys,fa=K.fals,m=K.a2[0]+.05;bg('#F2784B');S(()=>{g.globalAlpha=.55;rays(540,820,'#F78F5F',16,t*.22)});
 g.fillStyle='#8C3B2A';g.fillRect(-200,1110,1600,900);g.fillStyle=C.ink;g.fillRect(-200,1100,1600,13);
 const fill=eo(p(t,-.1,cr-.15)),fz=spr(t,cr,11,6),bad=p(t,m,.5),pour=1-p(t,cr-.25,.2),hit=t>m;
 kettle(300,860+Math.sin(t*22)*3*pour,.93,t,{r:.05+.2*pour+(hit?Math.sin(t*30)*.03*Math.exp(-(t-m)*3):0),mood:hit?'shock':'smug',look:hit?1:.8,blink:t%2>1.86?1:0});
 steam(t<cr?620:590,t<cr?730:740,t,2,.8);
 const X=800,Y=950;
 if(t<cr+.02){ // mold filling with hot water
  S(()=>{g.beginPath();g.roundRect(X-150,Y-150,300,300,34);g.clip();g.fillStyle='#FFE3D3';g.fillRect(X-150,Y-150,300,300);const h=300*fill;path(`M${X-160},${Y+150-h} q80,${-14*Math.sin(t*14)} 160,0 t160,0 L${X+160},${Y+160} L${X-160},${Y+160}Z`,I.wat,C.ink,7)});
  if(pour>0){path(`M${612},${846} C690,${800} 760,${840} 770,${Y+140-280*fill}`,null,C.ink,42*pour);path(`M${612},${846} C690,${800} 760,${840} 770,${Y+140-280*fill}`,null,C.tear2,24*pour)}
  rr(X-150,Y-150,300,300,34,null,C.ink,12)}
 else{cube(X,Y-10*Math.abs(Math.sin(t*4))*(hit?0:1),(.86+.14*fz)*1.06,t,{cloud:bad*1.05,r:hit?Math.sin(t*26)*.05*Math.exp(-(t-m)*4):0});if(!hit)for(let i=0;i<4;i++)spark([650,950,930,680][i],[790,770,1060,1060][i],50*fz,t,i);
  }
 const a=spr(t,-.35,10,6);at(540,366,a*(hit?.0001:.94),-.03,()=>{txt('Boiled water =',0,-38,104,C.white,C.ink,28);txt('clear ice?',0,78,158,C.ink,C.ink,58);txt('clear ice?',0,78,158,C.tear,C.white,32)});
 const pr=hit?1:0;btn(290,1230,spr(t,K.tru-.05,11,7)*(1-pr*.12),'TRUE',pr?'#9C8F92':C.leaf);btn(790,1230,spr(t,fa-.05,11,7)*(1+pr*.06),'FALSE',C.red,pr&&t<m+.3);
 if(hit){const z=spr(t,m,12,7);at(540,400,1.5-.5*z,-.06,()=>{g.globalAlpha=cl(z*2);rr(-400,-98,800,210,34,C.ink,null);rr(-400,-110,800,210,34,C.red,'#fff',14);txt('MOSTLY FALSE',0,6,104,'#fff',C.ink,26);g.globalAlpha=1})}}

function mold(x,y,s,t,wc){at(x,y,s,0,()=>{S(()=>{g.beginPath();g.roundRect(-150,-150,300,300,40);g.clip();g.fillStyle='#EAF7FC';g.fillRect(-160,-160,320,320);path(`M-160,-104 q80,${-12*Math.sin(t*5)} 160,0 t160,0 L160,160 L-160,160Z`,wc,C.ink,7)});rr(-150,-150,300,300,40,null,C.ink,12)})}
function s2(t){const s=K.b1[0],air=K.air,f=K.mid,cl2=K.cldy-.25;bg('#12706F');S(()=>{g.globalAlpha=.5;for(let i=0;i<9;i++)for(let j=0;j<14;j++)if((i+j)%2)g.fillStyle='#17807E',g.fillRect(i*130-30,j*150-20,130,150)});
 const X=[286,794],Y=800,sc=1.42,ic=spr(t,f-.2,11,6);
 for(let n=0;n<2;n++){const e=spr(t,s-.25+n*.12,9,6);
  if(t<f-.2){mold(X[n],Y,sc*e,t,I.wat);if(e>.9)for(let i=0;i<20;i++){const bx=X[n]+(rnd(i+n*30)-.5)*350,by=Y-100+rnd(i+70)*280,r=9+rnd(i+9)*12;
    const go=n==1&&i%5!=0?t-(air-.35+rnd(i+5)*.9):-1;
    if(go>0){const q=by-go*560;if(go<1){g.globalAlpha=1-go;bub(bx+Math.sin(go*9+i)*14,q,r*(1+go*.5));g.globalAlpha=1}}else bub(bx+Math.sin(t*2+i)*6,by+Math.sin(t*2.6+i)*7,r)}
   if(n==1)steam(X[1],545,t,3,1.1)}
  else{cube(X[n],Y,sc*(.9+.1*ic),t,{cloud:eo(p(t,cl2,.5))*(n?.68:1.08),n:n?30:50});if(t<cl2)for(let i=0;i<3;i++)flake(X[n]-130+i*130,545+Math.sin(t*4+i)*10,34,t+i)}
  label(n?'Boiled':'Not boiled',X[n],1100,66,n?C.tur:'#fff',C.ink,0,spr(t,s+.05+n*.12,10,6))}
 label('A little better',794,1225,50,C.leaf2,C.ink,-.04,spr(t,K.lit,10,6)*(1-p(t,f-.25,.15)));
 label('Both still cloudy!',540,380,88,C.red,'#fff',-.03,spr(t,cl2+.1,11,6));
 if(t<f-.2)label('Air bubbles escape',700,400,54,'#fff',C.ink,.03,spr(t,air-.1,10,6))}

function s3(t){const s=K.c1[0],fr=K.ice-.1,k=eio(p(t,fr,1.9));bg('#0E3E78');S(()=>{for(let i=0;i<26;i++){const f=(t*.12+rnd(i))%1;g.globalAlpha=.5;flake(rnd(i+40)*1080,f*1700-60,14+rnd(i+3)*18,t*.6+i,'#8FC7F2')}g.globalAlpha=1});
 const e=spr(t,s-.25,9,5),h=335,inn=lerp(h-4,150,k);at(540,790,e,0,()=>{S(()=>{g.beginPath();g.roundRect(-h,-h,2*h,2*h,66);g.clip();g.fillStyle=I.ice;g.fillRect(-h,-h,2*h,2*h);
   for(let r=0;r<3;r++){const q=inn+(h-inn)*(r+1)/3.2;if(k>.08)rr(-q,-q,2*q,2*q,60,null,I.edge,9)}
   rr(-inn,-inn,2*inn,2*inn,lerp(66,60,k),I.wat,k>.02?C.ink:null,k>.02?8:0);
   g.globalAlpha=.5;path(`M${-inn*.7},${-inn*.55} q${inn*.3},-20 ${inn*.55},0`,null,C.tear2,12);g.globalAlpha=1;
   for(let i=0;i<30;i++){const R=inn-26;bub((rnd(i)*2-1)*R+Math.sin(t*3+i)*4,(rnd(i+80)*2-1)*R+Math.cos(t*2.6+i)*4,10+rnd(i+20)*12)}});
  rr(-h,-h,2*h,2*h,66,null,C.ink,14)});
 const b=Math.sin(t*9)*12;for(let i=0;i<4;i++){const a=i*PI/2;const q=spr(t,K.out-.5+i*.06,10,6);arrow(540-Math.sin(-a)*-1*(0)+[0,300,0,-300][i],790+[-300,0,300,0][i]+0,q*.62*1,[0,PI/2,PI,-PI/2][i],C.tur)}
 label('Ice',330,548,62,'#fff',C.ink,-.05,spr(t,fr+.75,10,6));label('Water',540,790,62,C.tear,C.ink,0,spr(t,s+.1,10,6));
 label('Inside an ice cube',540,350,72,'#fff',C.ink,0,spr(t,s,10,6))}

// water molecule: d1, d2 = directions of its two H atoms
function h2o(x,y,d1,d2){const q=82;for(const a of[d1,d2])line([[x,y],[x+Math.cos(a)*q,y+Math.sin(a)*q]],C.ink,20);for(const a of[d1,d2]){const X=x+Math.cos(a)*q,Y=y+Math.sin(a)*q;circ(X,Y,33,I.H,C.ink,8);txt('H',X,Y+3,38,C.ink)}circ(x,y,55,I.O,C.ink,9);txt('O',x,y+4,62,'#fff')}
function pair(x,y,r,c,l,n){at(x,y,1,r,()=>{for(let i=0;i<n;i++)line([[-50,(i-(n-1)/2)*17],[50,(i-(n-1)/2)*17]],C.ink,8);for(const k of[-1,1]){circ(k*60,0,40,c,C.ink,9);at(k*60,0,1,-r,()=>txt(l,0,4,50,'#fff'))}})}
function s4(t){const s=K.d1[0],lk=K.lock-.1,pa=K.patt-.1,pu=K.push;bg('#3B2A8C');S(()=>{g.globalAlpha=.4;for(let i=-1;i<8;i++)for(let j=-1;j<13;j++){const x=i*170+(j%2)*85,y=j*148;g.beginPath();for(let k=0;k<6;k++)g[k?'lineTo':'moveTo'](x+Math.cos(k*PI/3+PI/6)*98,y+Math.sin(k*PI/3+PI/6)*98);g.closePath();fs(null,'#5140AE',8)}});
 const cx=540,cy=775,R=236,k=eio(p(t,lk,.55)),pop=t>lk+.5?1+.05*Math.sin(cl((t-lk-.5)/.25)*PI):1;
 const P=[];for(let i=0;i<6;i++){const a=i*PI/3-PI/2;P.push([cx+Math.cos(a)*R,cy+Math.sin(a)*R,a])}
 const q=p(t,pa,.35);
 S(()=>{g.translate(cx,cy);g.scale(pop,pop);g.translate(-cx,-cy);
  if(q>0){g.beginPath();P.forEach((v,i)=>g[i?'lineTo':'moveTo'](v[0],v[1]));g.closePath();g.globalAlpha=q*.3;g.fillStyle=I.ice2;g.fill();g.globalAlpha=1;
   for(let i=0;i<6;i++){const a=P[i],b=P[(i+1)%6],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uy=(b[1]-a[1])/L;for(let j=0;j<3;j++){const d=132+j*22;if(q>j/3)circ(a[0]+ux*d,a[1]+uy*d,7,'#fff',null)}}}
  for(let i=0;i<6;i++){const v=P[i],n=P[(i+1)%6];let d1=Math.atan2(n[1]-v[1],n[0]-v[0]),w=1-k;const x=v[0]+w*(Math.sin(t*2.6+i*2)*46+Math.cos(i*3)*34),y=v[1]+w*(Math.cos(t*2.2+i*1.3)*46+Math.sin(i*5)*28),sp=w*(Math.sin(t*1.7+i)*1.3+i);
   h2o(x,y,d1+sp,v[2]+sp)}}); // both angles turn together, so H-O-H stays 120 in this flat view
 const go=eo(p(t,pu,.5));const Q=[[155,470,0],[925,470,1],[155,1100,2],[925,1100,0]];
 Q.forEach(([x,y,ty],i)=>{const e=spr(t,s-.1+i*.08,9,6),kn=Math.max(0,Math.sin(t*9+i*1.3))*20*(1-go),dx=Math.sign(cx-x),X=x+dx*(1-go)*36+dx*kn,Y=y+Math.sign(cy-y)*((1-go)*26+kn*.6);
  at(X,Y,e*(.94+.06*Math.sin(t*5+i)),0,()=>{if(ty==0)pair(0,0,Math.sin(t*2+i)*.35,I.N,'N',3);else if(ty==1)pair(0,0,Math.sin(t*2+i)*.35,'#F0505A','O',2);else{circ(0,0,70,I.Ca,C.ink,10);txt('Ca',-13,8,54,C.ink);txt('2+',34,-16,32,C.ink)}});
  if(t>pu&&t<pu+.6)for(let z=-1;z<2;z++){const a=Math.atan2(y-cy,x-cx)+z*.25;line([[cx+Math.cos(a)*350,cy+Math.sin(a)*350],[cx+Math.cos(a)*(350+50*go),cy+Math.sin(a)*(350+50*go)]],'#fff',9)}});
 label('Water molecules',540,345,68,'#fff',C.ink,0,spr(t,s,10,6)*(1-p(t,pa-.05,.1)));label('Ice pattern',540,345,80,C.tear,C.ink,-.02,spr(t,pa+.05,10,6)*(1-p(t,pu-.1,.12)));label('No room for you!',540,345,84,C.tur,C.ink,-.03,spr(t,pu+.02,11,6));
 label('Air',925,585,48,'#fff',C.ink,0,spr(t,K.dair,10,6));label('Mineral',165,1212,48,'#fff',C.ink,0,spr(t,K.miner,10,6))}

function s5(t){const s=K.e1[0],tr=K.trap,ce=K.cen-.05,z=eio(p(t,K.e2[0]-.15,.5));bg('#0B5A73');S(()=>{g.globalAlpha=.45;rays(540,790,'#0F6C88',20,-t*.12)});
 const sq=eio(p(t,s-.1,ce-s)),hw=lerp(400,262,sq),hh=lerp(300,240,sq),cy=850;
 if(z<1)S(()=>{const m=1-.62*z;g.translate(540,cy);g.scale(m,m);g.translate(-540,-cy);const sh=(t>tr&&t<ce?1:0)*Math.sin(t*50)*3;
  rr(540-620,cy-1300,1240,2600,80,I.ice,null);S(()=>{g.globalAlpha=.9;for(let i=0;i<4;i++)line([[40+i*60-90,cy-300+i*140],[130+i*40-90,cy-390+i*140]],'#fff',16);for(let i=0;i<4;i++)line([[950+i*12,cy-200+i*150],[1030+i*12,cy-280+i*150]],'#fff',16)});
  rr(540-hw+sh,cy-hh,hw*2,hh*2,70,I.wat,C.ink,13);
  const B=[];for(let i=0;i<15;i++){const a=i*2.4,d=Math.sqrt((i+.4)/15);B.push([Math.cos(a)*d,Math.sin(a)*d,42+rnd(i+2)*14])}
  B.map((b,i)=>[b,i]).forEach(([b,i])=>bub(540+b[0]*(hw-66)+Math.sin(t*(4+sq*9)+i)*6,cy+b[1]*(hh-62)+Math.cos(t*(4+sq*8)+i*2)*6,b[2],{face:1,sad:t>tr-.1,f:'#D6F1FD'}));
  for(let i=0;i<4;i++){const dx=[0,1,0,-1][i],dy=[-1,0,1,0][i];arrow(540+dx*(hw+82),cy+dy*(hh+82),.46*(1-p(t,ce,.3)),[0,PI/2,PI,-PI/2][i],C.tur)}});
 if(z<.5)label(t<ce?'Ice is closing in!':'Trapped!',540,345,84,t<ce?'#fff':C.red,t<ce?C.ink:'#fff',-.02,t<ce?spr(t,s,10,6):spr(t,ce,11,6));
 if(z>.35){const q=spr(t,K.e2[0]+.05,8,5);cube(440,800,2.05*q,t,{cloud:1,R:96,n:60});
  const u=spr(t,K.tiny-.25,9,6);if(u>.01)at(770,1040,u,0,()=>{line([[120,120],[215,215]],C.ink,64);line([[120,120],[215,215]],C.wood,40);circ(0,0,186,C.ink,null);circ(0,0,176,'#DDF4FD','#fff',12);S(()=>{g.beginPath();g.arc(0,0,168,0,TAU);g.clip();for(let i=0;i<17;i++){const a=i*2.4,d=165*Math.sqrt((i+.3)/15);bub(Math.cos(a)*d,Math.sin(a)*d+Math.sin(t*3+i)*4,24+rnd(i+6)*17)}});circ(0,0,176,null,C.ink,12)});
  label('Tiny bubbles!',540,385,98,C.tur,C.ink,-.03,spr(t,K.tiny,11,6))}}

// cooler cut in half: d = ice depth 0..1, wat = 0..1
function cooler(x,y,s,t,o={}){at(x,y,s,o.r||0,()=>{const L=-300,T=-250,iw=470,ih=430;
 rr(L,T,600,500,46,I.cool,C.ink,13);path('M-284,-190 L-284,200 M284,-190 L284,200',null,'#FF7B7B',10);rr(-262,T,524,464,30,I.foam,C.ink,9);
 S(()=>{g.beginPath();g.roundRect(-iw/2,T-4,iw,ih,[0,0,24,24]);g.clip();g.fillStyle='#FFFFFF';g.fillRect(-300,-300,600,600);const top=-205,bot=T+ih,wl=lerp(bot+10,top,o.wat??1);
  path(`M-240,${wl} q60,${(o.d||o.out)?0:-9*Math.sin(t*6)} 120,0 t120,0 t120,0 t120,0 L240,300 L-240,300Z`,I.wat,C.ink,8);
  const fr=top+(bot-top)*(o.d||0);if(o.d>0&&!o.out){g.fillStyle=I.ice;g.fillRect(-240,top,480,fr-top);line([[-240,top],[240,top]],C.ink,9);line([[-240,fr],[240,fr]],C.ink,9);line([[-205,top+40],[-205,Math.max(top+42,fr-40)]],'#fff',13)}
  const a=o.out?top+(bot-top)*.62:Math.max(fr+20,wl+24);if((o.wat??1)>.5)for(let i=0;i<32;i++)bub(-212+rnd(i)*424+Math.sin(t*3+i)*4,lerp(a,bot-20,rnd(i+60))+Math.cos(t*3+i)*3,7+rnd(i+11)*10)});
 path(`M${-iw/2},${T} L${-iw/2},${T+ih-24} Q${-iw/2},${T+ih} ${-iw/2+24},${T+ih} L${iw/2-24},${T+ih} Q${iw/2},${T+ih} ${iw/2},${T+ih-24} L${iw/2},${T}`,null,C.ink,10);
 if(o.lid!==undefined)at(o.lid*620,T-40+(o.ly||0)-Math.sin(cl(o.lid)*PI)*220,1,o.lid*1.5,()=>{rr(-320,-44,640,84,30,'#fff',C.ink,13);rr(-90,-72,180,36,16,C.steel2,C.ink,10)})})}
function freezer(t){bg('#BFE6F7');g.fillStyle='#D8F2FC';for(let i=0;i<6;i++)g.fillRect(-20,260+i*190,1120,90);g.fillStyle='#8CC4E0';g.fillRect(-200,1180,1600,900);g.fillStyle=C.ink;g.fillRect(-200,1172,1600,13);
 for(let i=0;i<20;i++){const f=(t*.16+rnd(i))%1;flake(rnd(i+30)*1080,200+f*960,12+rnd(i+5)*14,t+i,'#fff')}}
function s6(t){const s=K.f1[0],di=K.dir,f2=K.f2[0],li=K.lid,fz=K.frz,gr=K.grow-.35;freezer(t);
 const o1=eio(p(t,f2-.2,.4));
 if(o1<1)S(()=>{g.translate(-1150*o1,0);const sp=t<di?(di-t)*9:0,e=spr(t,s-.2,9,6);circ(540,800,330,'#fff',C.ink,14);for(let i=0;i<12;i++){const a=i*PI/6;line([[540+Math.cos(a)*285,800+Math.sin(a)*285],[540+Math.cos(a)*310,800+Math.sin(a)*310]],C.ink,9)}
  arrow(540,800,e*2.1*(1+.1*Math.exp(-Math.max(0,t-di)*6)*(t>di?1:0)),sp,t<di?C.tur:C.leaf2);label('One way only!',540,375,92,C.leaf2,C.ink,-.03,spr(t,di,11,6))});
 if(o1>0)S(()=>{g.translate(1150*(1-o1),0);const d=.68*eio(p(t,gr,1.7));
  cooler(540,930,1.16,t,{wat:eo(p(t,K.fill,.9)),d,lid:t<li-.1?0:eo(p(t,li-.1,.6))*1.9,ly:-900*(1-eo(p(t,li-.75,.4)))-70});
  const wp=p(t,K.fill-.25,.15)*(1-p(t,K.fill+.75,.15));if(wp>0){const Y=lerp(1140,710,eo(p(t,K.fill,.9)));line([[540,440],[540,Y]],C.ink,70*wp);line([[540,440],[540,Y]],I.wat,50*wp);line([[530,450],[530,Y-20]],C.tear2,12*wp)}
  const ar=spr(t,fz-.1,10,6);for(let i=0;i<3;i++)arrow(340+i*200,540+Math.sin(t*9+i*.5)*16,ar*.66,0,C.tear);
  label('Small cooler',540,370,84,'#fff',C.ink,-.02,spr(t,K.coo-.1,10,6)*(1-p(t,li-.15,.12)));label('Lid off!',540,370,100,C.tur,C.ink,-.03,spr(t,li,11,6)*(1-p(t,gr-.05,.12)));
  label('Top to bottom',540,370,92,C.tear,C.ink,-.02,spr(t,gr+.1,11,6));
  if(d>.25)label('Clear ice',540,850,62,'#fff',C.ink,0,spr(t,gr+.8,10,6))})}

function mitt(x,y,s,f){at(x,y,[s*f,s],0,()=>{path('M-250,60 L-60,40 L-60,150 L-250,190Z',C.leaf,C.ink,11);path('M-90,20 C-40,-20 60,-40 92,0 C112,30 100,150 60,168 C10,186 -60,180 -90,164Z',C.on,C.ink,11);path('M-20,-6 C-26,-70 40,-90 52,-40 C56,-10 40,10 24,20',C.on,C.ink,11);rr(-112,8,44,170,18,'#fff',C.ink,10)})}
function s7(t){const s=K.g1[0],lf=K.lift,bo=K.bot,c=K.clr,z=eio(p(t,c-.3,.4));
 if(z<1)S(()=>{g.translate(-1150*z,0);freezer(t);const up=eo(p(t,lf-.05,.9));cooler(540,985,1.06,t,{out:1,wat:1-.38*up});
  const y=940-380*up+Math.sin(t*5)*6*up;rr(540-236,y-135,472,270,30,I.ice,C.ink,13);rr(540-206,y-106,412,212,20,null,'#fff',8);line([[350,y+20],[350,y-64],[420,y-64]],'#fff',16);
  for(let i=0;i<4;i++){const f=(t*1.5+i/4)%1;if(up>.5)drop(390+i*100,y+160+f*130,13)}
  mitt(300,y-70,.9,1);mitt(780,y-70,.9,-1);for(let i=0;i<3;i++)spark([420,640,560][i],[y-50,y+50,y-90][i],38*up,t,i);
  label('Cloudy part stays behind',540,1225,58,'#fff',C.ink,0,spr(t,bo-.15,10,6))});
 if(z>0)S(()=>{g.translate(1150*(1-z),0);bg('#F58FB5');S(()=>{g.globalAlpha=.55;rays(540,820,'#FBA9C7',18,t*.25)});g.fillStyle='#A3356A';g.fillRect(-200,1190,1600,900);g.fillStyle=C.ink;g.fillRect(-200,1182,1600,13);
  const e=spr(t,c-.15,8,5);flask(540,890,1.12,t,{happy:1,nohalo:1,blink:t%1.7>1.58?1:0});
  // see-through block: the flask behind it stays visible
  at(540,880,e*2.15,Math.sin(t*2)*.015,()=>{g.globalAlpha=.34;rr(-150,-150,300,300,40,I.ice2,null);g.globalAlpha=.8;rr(-118,-118,236,236,24,null,'#fff',5);g.globalAlpha=1;line([[-128,-20],[-128,-120],[-70,-130]],'#fff',13);line([[128,40],[128,112]],'#fff',10);rr(-150,-150,300,300,40,null,C.ink,7)});
  for(let i=0;i<6;i++)spark([190,890,860,230,540,930][i],[620,600,1120,1130,545,860][i],62*e,t,i);
  label('Clear as glass!',540,375,104,C.tear,C.ink,-.03,spr(t,c,11,6))})}

function cues(w,c){return{crys:w('crystal',c.a1[0]),tru:w('true',c.a1[0]),fals:w('false',c.a1[0]),air:w('air',c.b1[0]),lit:w('helps',c.b1[0]),mid:w('middle',c.b2[0]),cldy:w('cloudy',c.b2[0]),ice:w('ice',c.c1[0]),out:w('outside',c.c1[0]),lock:w('locks',c.d1[0]),patt:w('pattern',c.d1[0]),push:w('pushes',c.d2[0]),dair:w('air',c.d2[0]),miner:w('minerals',c.d2[0]),trap:w('trapped',c.e1[0]),cen:w('center',c.e1[0]),tiny:w('tiny',c.e2[0]),dir:w('direction',c.f1[0]),fill:w('fill',c.f2[0]),coo:w('cooler',c.f2[0]),lid:w('lid',c.f2[0]),frz:w('freeze',c.f2[0]),grow:w('grows',c.f3[0]),lift:w('lift',c.g1[0]),bot:w('bottom',c.g1[0]),clr:w('clear',c.g1[0])}}
const SCENES=[['a1',s1],['b1',s2],['c1',s3],['d1',s4],['e1',s5],['f1',s6],['g1',s7]];
const MASCOT=(x,y,s,t)=>cube(x+10,y-60,s*1.7,t,{mood:'happy',look:.6,r:Math.sin(t*5)*.07,blink:(t%1.6)>1.45?1:0});
function sounds(K){const o=[],a=(...x)=>o.push(x);
 a(.02,'spray',.3);a(K.crys,'ding',.16);a(K.crys-.05,'pop',.35,700);a(K.tru-.05,'pop',.35,520);a(K.fals-.05,'pop',.35,400);a(K.a2[0]+.05,'hit',.6);a(K.a2[0]+.1,'bell',.12);
 for(let k=0;k<8;k++)a(K.air-.3+k*.12,'pop',.16,480+rnd(k)*500);a(K.lit,'ding',.1);a(K.mid-.2,'chop',.3);a(K.cldy-.25,'whoosh',.35);a(K.cldy-.1,'hit',.35);
 a(K.ice-.1,'riser',.22,1.5);for(let k=0;k<4;k++)a(K.out-.5+k*.06,'pop',.25,420+k*80);a(K.ice+.7,'chop',.2);
 a(K.lock-.1,'whoosh',.3);a(K.lock+.42,'chop',.5);a(K.patt,'ding',.13);a(K.push,'whoosh',.5);a(K.push+.08,'hit',.35);a(K.dair,'pop',.3,760);a(K.miner,'pop',.3,520);
 a(K.trap-.1,'riser',.25,1.2);a(K.cen-.05,'hit',.5);a(K.e2[0]-.15,'whoosh',.35);for(let k=0;k<5;k++)a(K.tiny+k*.07,'pop',.18,700+k*110);
 a(K.f1[0],'whoosh',.3);a(K.dir,'hit',.4);a(K.dir+.03,'ding',.12);a(K.fill,'spray',.3);a(K.lid-.1,'whoosh',.45);a(K.lid,'pop',.35,380);a(K.frz,'chop',.25);a(K.grow-.35,'riser',.22,1.4);
 a(K.lift-.05,'whoosh',.4);a(K.bot-.1,'pop',.3,460);a(K.clr-.3,'whoosh',.3);a(K.clr,'ding',.2);a(K.clr+.3,'ding',.1);return o}
