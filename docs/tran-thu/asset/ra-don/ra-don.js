// Combat drawing only. All distances are in stage pixels, all times are in
// the battle clock's ms. No timers, random stream, pixel reads or game state.
(function (root) {
'use strict';
const {sin,cos,PI,abs,min,max,pow,hypot,atan2,sqrt} = Math, TAU=PI*2;
const sat=x=>min(1,max(0,x)), mix=(a,b,q)=>a+(b-a)*q;
const step=(a,b,t)=>sat((t-a)/(b-a)), ease=x=>x*x*(3-2*x);
const S=(a,b,t)=>ease(step(a,b,t)), bell=(a,b,d,e,t)=>S(a,b,t)*(1-S(d,e,t));
const rand=n=>{const v=sin(n*791.43+12.12)*39141.86;return v-Math.floor(v)};
const lerp=(a,b,q)=>[mix(a[0],b[0],q),mix(a[1],b[1],q)];
const center=a=>[a.x,a.y-a.h*(a.aim??.54)], foot=a=>[a.x,a.y];
const PALE='#f4ffff',ICE='#89dcfa',SILVER='#a7bfe8',TEAL='#4df6db',GOLD='#ffcd54',
 RED='#ff424e',WINE='#a20739',FIRE='#ff761c',INK='#211436',LILAC='#bd97ff',JADE='#b9e775';
const clips={}, units={};
function group(id,title,file,scale,side,color,rows){
  units[id]={title,file,scale,side,color};
  for (const [code,label,impact,end,style,tint,marks] of rows) {
    const key=id+'.'+code;
    clips[key]={id,key,code,label,impact,end,style,color:tint||color,marks:marks||[impact]};
  }
}
// The first time is contact, the second one includes recovery. A multi-hit
// cast can be sampled whole or split at the original engine's hit boundaries.
group('huyetluyen','Huyết Luyện','huyetluyen.png',.29,1,RED,[
 ['atk','Đánh thường · Thế Công',240,620,'punch'],
 ['guard','Đánh thường · Thế Thủ',240,630,'guard',FIRE],
 ['bh','Huyết Quỷ Quyền Thức · Thế Thủ',210,540,'stance',FIRE],
 ['cong','Huyết Quỷ Quyền Thức · Thế Công',210,540,'stance'],
 ['tc','Toái Cốt · Thế Công',390,830,'crush'],
 ['wall','Toái Cốt · Thế Thủ',390,830,'crush',FIRE],
 ['qp','Huyết Quyền',270,650,'blood']
]);
group('voanh','Vô Ảnh','voanh.png',.29,1,SILVER,[
 ['atk','Đánh thường',240,610,'knife'],
 ['ambush','Đánh từ ẩn thân',240,610,'ambush',LILAC],
 ['sm','Sát Cơ',385,710,'prey',LILAC],
 ['ks','Đoạt Mệnh',360,1320,'reap',ICE,[360,990]],
 ['ks1','Đoạt Mệnh · Nhát trước',240,625,'slash',ICE],
 ['ks2','Đoạt Mệnh · Nhát sau',240,625,'cross',LILAC],
 ['kill','Kết liễu',160,495,'finish',RED]
]);
group('lucthiem','Lục Thiểm','rokusen.png',.27,1,GOLD,[
 ['atk','Đánh thường · Lôi Trống',320,515,'orb'],
 ['ag','Kim Lôi Thương',195,480,'spear'],
 ['armor','Kim Lôi Giáp',190,530,'armor'],
 ['pair','Kim Lôi Thần Khí · Song hành',220,610,'pair'],
 ['pl','Khu Lôi Quyết · Đơn mục tiêu',380,710,'bolt'],
 ['spread','Khu Lôi Quyết · Lan Dấu Lôi',380,1040,'spread'],
 ['team','Khu Lôi Quyết · Lan Giáp',515,1100,'team'],
 ['lk','Lôi Kiếp',160,1530,'storm',GOLD,[160,350,540,730,920,1110]],
 ['return','Kim Lôi Giáp · Phản sét',90,330,'return',ICE],
 ['spark','Kim Lôi Thương · Phóng điện',120,360,'spark']
]);
group('bachda','Bạch Dạ','bachda.png',.28,1,'#ff3157',[
 ['atk','Se Duyên · Đánh địch',300,760,'needle'],
 ['heal','Se Duyên · Hồi đồng minh',435,840,'suture',TEAL],
 ['tt','Thao Túng',510,865,'master'],
 ['thdm','Thiên Hạ Đồng Mệnh',715,1200,'lotus']
]);
group('quyanh','Quỷ Ảnh','quyanh_portrait.png',.28,1,LILAC,[
 ['shift','Dạ Hành · Đổi vật chủ',665,860,'shift'],
 ['urge','Dạ Hành · Gọi vật chủ',260,420,'urge'],
 ['self','Dạ Hành · Bóng phản kích',365,565,'self'],
 ['na','Như Ảnh',380,650,'twin'],
 ['echo','Như Ảnh · Đòn lặp',185,440,'echo'],
 ['th','Tuỳ Hình · Mượn hình',435,560,'copy']
]);
group('giaptrung','Giáp Trùng','shellbug.png',.135,-1,'#a6e1cc',[
 ['atk','Đánh thường',240,620,'ram'],['vo','Vỏ Sương',280,745,'shell']
]);
group('quynha','Quỷ Nha','duskwing.png',.12,-1,'#acbbff',[
 ['atk','Đánh thường',240,625,'swoop']
]);
group('lukhach','Lữ Khách','wanderer.png',.2,-1,'#efc395',[
 ['atk','Đánh thường',240,620,'sabre'],['dn','Đòn nặng',365,800,'cleave',FIRE]
]);
group('phonglinh','Phong Linh','razor.png',.19,-1,TEAL,[
 ['atk','Đánh thường',275,545,'wind'],['pn','Phong Nhận',410,840,'gale']
]);
group('thachtam','Thạch Tâm','stoneheart.png',.31,-1,JADE,[
 ['atk','Đánh thường',270,660,'rock'],['gs','Giáp sinh mệnh',220,585,'stone'],
 ['dc','Địa Chấn',375,860,'quake']
]);
group('misthound','Liệp Khuyển','misthound.png',.25,-1,'#ff7f72',[
 ['atk','Đánh thường',240,630,'bite'],['veil','Vụ Ảnh',210,555,'mist',SILVER],
 ['rage','Thị Huyết',240,610,'rage',RED]
]);
group('drake','Địa Hỏa Long','drake.png',.43,-1,FIRE,[
 ['atk','Đánh thường',270,670,'talon'],['claw','Địa Nham Trảo',385,790,'magma'],
 ['wave','Địa Hỏa Cuồng Triều',530,1060,'volcano'],
 ['scales','Hỏa Long Cương Giáp',150,495,'scales']
]);
group('devourer','Thôn Thiên','devourer.svg',.44,-1,LILAC,[
 ['atk','Đánh thường',280,690,'jaw'],['swallow','Thôn Thiên Phệ Địa',590,820,'devour'],
 ['fog','Hắc Vụ',360,710,'fog'],['digest','Tiêu hóa',305,700,'digest',RED],
 ['release','Phá Khiên · Giải cứu',340,800,'free',TEAL]
]);
group('mavu','Ma Vũ Điểu','mavu.webp',.418,-1,ICE,[
 ['atk','Đánh thường',250,620,'beak'],
 ['blade','Phong Nhận · Chậm',390,820,'feather'],
 ['storm','Long Quyển Phong',240,1900,'cyclone',ICE,[240,870,1500]],
 ['pulse','Long Quyển Phong · Một đợt',240,630,'pulse'],
 ['fly','Không Kích · Cất cánh',360,690,'rise'],
 ['dive','Không Kích · Bổ xuống',350,860,'dive'],
 ['block','Không Kích · Trụ chặn',350,860,'block','#ffc879'],
 ['land','Không Kích · Hạ cánh',300,670,'land']
]);
const borrow={vo:'giaptrung.vo',dn:'lukhach.dn',pn:'phonglinh.pn',dc:'thachtam.dc',
 claw:'drake.claw',wave:'drake.wave',blade:'mavu.blade',storm:'mavu.storm'};

function layer(c,a,paint){
 if(a<=.001)return;
 c.save();c.globalAlpha*=sat(a);paint();c.restore()
}
function oval(c,x,y,w,h,color,angle=0){
 c.beginPath();c.ellipse(x,y,abs(w),abs(h),angle,0,TAU);c.fillStyle=color;c.fill()
}
function line(c,points,width,color){
 if(width<=0)return;
 c.lineWidth=width;c.strokeStyle=color;c.beginPath();c.moveTo(...points[0]);
 for(let i=1;i<points.length;i++)c.lineTo(...points[i]);c.stroke()
}
function poly(c,p,col){
 c.beginPath();c.moveTo(...p[0]);for(let i=1;i<p.length;i++)c.lineTo(...p[i]);
 c.closePath();c.fillStyle=col;c.fill()
}
function ring(c,x,y,r,h,col,w,angle=0,start=0,span=TAU){
 if(w<.05)return;
 c.beginPath();c.ellipse(x,y,abs(r),abs(h),angle,start,start+span);c.strokeStyle=col;c.lineWidth=w;c.stroke()
}
function glow(c,x,y,size,col,a=1,ys=1){
 if(size<.01||a<=0)return;
 c.save();c.translate(x,y);c.scale(1,ys);c.globalAlpha*=sat(a);c.globalCompositeOperation='lighter';
 const g=c.createRadialGradient(0,0,0,0,0,size);
 g.addColorStop(0,col);g.addColorStop(.36,col+'78');g.addColorStop(1,col+'00');
 c.fillStyle=g;c.fillRect(-size,-size,size*2,size*2);c.restore()
}
function star(c,x,y,r,col,angle=0){
 glow(c,x,y,r*1.48,col,.62);
 c.save();c.translate(x,y);c.rotate(angle);
 for(let i=0;i<2;i++){
  const d=r*(i?.56:1);
  poly(c,[[-d,0],[0,-d*.095],[d,0],[0,d*.095]],PALE);c.rotate(PI/2)
 }
 c.restore()
}
// Tapered curved trails, built about the analytic normal of a quadratic.
function trail(c,a,k,b,w,col){
 if(w<=0)return;
 const l=[],r=[];
 for(let i=0;i<=18;i++){
  const q=i/18,t=1-q,x=t*t*a[0]+2*t*q*k[0]+q*q*b[0],y=t*t*a[1]+2*t*q*k[1]+q*q*b[1];
  const dx=t*(k[0]-a[0])+q*(b[0]-k[0]),dy=t*(k[1]-a[1])+q*(b[1]-k[1]);
  const h=sin(PI*q)*w/(hypot(dx,dy)||1);
  l.push([x-dy*h,y+dx*h]);r.push([x+dy*h,y-dx*h])
 }
 poly(c,l.concat(r.reverse()),col)
}
function arc(c,x,y,r,tilt,q,col,span=2.8,thin=1){
 if(q<=0||q>=1)return;
 c.save();c.translate(x,y);c.rotate(tilt);c.scale(1,.66);
 const z=1-(1-q)**3;
 for(const [w,offset,ink] of [[.16,0,col+'50'],[.088,0,col],[.034,.028,PALE],[.009,.15,col]]){
  const a=max(0,(q-.23)/.77),b=z,pts=[],inside=[];
  for(let i=0;i<=28;i++){
   const u=i/28,t=(mix(a,b,u)-.5)*span,R=r*(1+offset),d=sin(u*PI)*r*w*thin*(1-q*.75);
   pts.push([(R+d)*cos(t),(R+d)*sin(t)]);
   inside.push([(R-d)*cos(t),(R-d)*sin(t)])
  }
  poly(c,pts.concat(inside.reverse()),ink)
 }
 c.restore()
}
function scatter(c,p,r,q,col,n=14,grain=0,gravity=.66){
 if(q<=0||q>=1)return;
 layer(c,1-S(.42,1,q),()=>{
  for(let i=0;i<n;i++){
   const u=rand(i+grain+82),t=TAU*rand(i*23+grain),s=(.4+u*.85)*r;
   const k=1-(1-q)**2,x=p[0]+cos(t)*k*s,y=p[1]+sin(t)*k*s+gravity*q*q*r;
   const l=.14*s*(1-q)+1,dx=cos(t)*l,dy=sin(t)*l;
   poly(c,[[x-dy*.16,y+dx*.16],[x+dx,y+dy],[x+dy*.16,y-dx*.16],[x-dx*1.6,y-dy*1.6]],i%4?col:PALE)
  }
 })
}
function flash(c,p,r,age,col,i=0){
 const q=step(0,360,age);
 if(age<0||q>=1)return;
 const f=1-S(0,.51,q);
 if(f>0){star(c,...p,r*.6*f,col,.3+i*1.52);glow(c,...p,r,col,.78*f)}
 scatter(c,p,r,q,col,15,i*13)
}
function bolt(c,a,b,r,seed,col){
 const X=b[0]-a[0],Y=b[1]-a[1],D=hypot(X,Y)||1,dx=-Y/D,dy=X/D;
 const pts=[a];
 for(let i=1;i<13;i++){
  const q=i/13,n=sin(q*PI)*(rand(i*37+seed)-.5)*min(r*.38,D*.32);
  let x=a[0]+X*q+n*dx,y=a[1]+Y*q+n*dy;pts.push([x,y]);
  if(i===4||i===8){
   const k=(i===4?-1:1)*r*.18;
   line(c,[[x,y],[x+dx*k+X*.05,y+dy*k+Y*.05],[x+dx*k*.74+X*.1,y+dy*k*.74+Y*.1],[x+dx*k*1.8+X*.18,y+dy*k*1.8+Y*.18]],r*.009,col)
  }
 }
 line(c,pts,r*.083,col+'38');line(c,pts,r*.037,col);line(c,pts,r*.014,PALE)
}

// Cut-out joints. Coordinates are percentages of each original sprite.
// Each joint owns its weapon/feathers and pivots about the actual grip.
// Render a separate plate once per image instead of re-cutting each frame.
const PARTS={
 voanh:[
  [65,56,'arm','M63 53 L73 52 L100 56 L100 100 L87 100 L68 91 L72 76 L64 66Z'],
  [32,35,'cloth','M0 0H41L55 18L34 36L22 46L0 55Z'],
  [25,60,'leg','M0 67L24 57L35 65L25 81L29 100H0Z']
 ],
 huyetluyen:[
  [46,17,'hair','M0 0H42L47 13L30 26L21 36H0Z'],
  [47,50,'cloth','M0 47L45 49L50 56L20 68H0Z']
 ],
 huyetluyen_the:[
  [72,35,'arm','M68 32L85 22H100V48L78 44L69 40Z'],
  [36,19,'hair','M0 0H43L36 22L22 28L0 37Z'],
  [66,41,'backArm','M67 39L87 41L100 48V66L79 59L62 45Z']
 ],
 bachda:[
  [51,25,'arm','M49 19L67 9L78 7L100 0V40L68 35L55 33Z'],
  [40,44,'cloth','M0 24L34 20L30 34L47 48L28 56L0 63Z'],
  [48,62,'leg','M0 63L45 60L45 72L38 100H0Z']
 ],
 lucthiem:[[30,37,'backArm','M22 39L22 27L31 9L40 8L40 32L34 46Z']],
 giaptrung:[[19,66,'leg','M0 58L20 65L20 100H0Z'],[83,67,'backLeg','M76 65L100 56V100H85Z']],
 quynha:[
  [52,50,'wing','M42 48L58 24L90 0H100V64L70 62L57 57Z'],
  [34,52,'farWing','M0 0H39L32 41L40 52L32 54L0 49Z']
 ],
 lukhach:[
  [58,58,'blade','M52 56L59 49L100 72V100L87 97L58 73L54 69Z'],
  [57,29,'cloth','M58 8L100 4V60L70 49L57 32Z']
 ],
 thachtam:[
  [21,45,'arm','M0 34L25 39L22 67L28 85H0Z'],
  [78,47,'backArm','M74 36L100 27V100H93L85 84L61 84L56 69Z']
 ],
 misthound:[
  [18,57,'leg','M0 50L19 51L25 60L20 75L26 100H0Z'],
  [77,36,'tail','M75 0H100V64L83 58L79 43Z'],
  [20,34,'jaw','M0 39L12 44L23 34L19 54L0 60Z']
 ],
 drake:[
  [71,63,'tail','M66 48L76 30L67 0H100V73L81 75L73 71Z'],
  [33,43,'arm','M0 35L34 38L36 50L0 68Z'],
  [18,33,'jaw','M0 31L11 33L23 28L23 37L13 41L0 41Z']
 ],
 mavu:[[53,33,'wing','M40 0H100V44L89 67L59 44L49 36Z']],
 'mavu-air':[[47,47,'wing','M46 42L53 31L72 0H100V61L63 55L47 52Z'],
  [21,44,'farWing','M0 0H37L32 30L21 49L0 46Z']],
 devourer:[[50,79,'jaw','M25 70Q50 90 75 70L70 94L30 94Z']]
};
const partsCache=new WeakMap(),inkCache=new WeakMap();
function sheet(img){
 const c=document.createElement('canvas'),k=min(1,460/(img.naturalHeight||img.height||1));
 c.width=Math.round((img.naturalWidth||img.width)*k);c.height=Math.round((img.naturalHeight||img.height)*k);
 return c
}
function plates(img,id){
 if(!PARTS[id]||typeof document==='undefined')return null;
 if(partsCache.has(img))return partsCache.get(img);
 const base=sheet(img),g=base.getContext('2d');
 g.drawImage(img,0,0,base.width,base.height);
 g.scale(base.width/100,base.height/100);
 const limbs=PARTS[id].map(([x,y,b,d])=>{
  const pic=sheet(img),f=pic.getContext('2d'),mask=new Path2D(d);
  f.scale(pic.width/100,pic.height/100);f.clip(mask);f.drawImage(base,0,0,100,100);
  // Leave a small overlap at each hinge to prevent seams.
  g.save();g.clip(mask);g.globalCompositeOperation='destination-out';g.fill(mask);
  g.globalCompositeOperation='source-over';g.beginPath();g.ellipse(x,y,5.2,4.4,0,0,TAU);
  g.clip();g.drawImage(img,0,0,100,100);g.restore();
  return {x:x/100,y:y/100,b,pic}
 });
 const val={base,limbs};partsCache.set(img,val);return val
}
function ink(img){
 if(inkCache.has(img))return inkCache.get(img);
 const f=sheet(img),g=f.getContext('2d');g.drawImage(img,0,0,f.width,f.height);
 g.globalCompositeOperation='source-atop';g.fillStyle='#100826ee';g.fillRect(0,0,f.width,f.height);
 g.globalCompositeOperation='destination-in';
 const grad=g.createLinearGradient(0,0,0,f.height);grad.addColorStop(.55,'#fff');grad.addColorStop(.96,'#fff0');
 g.fillStyle=grad;g.fillRect(0,0,f.width,f.height);
 inkCache.set(img,f);return f
}
function phantom(c,a,p,s,opacity,flip=false,eyes=true){
 if(!a.img?.width||opacity<=0)return;
 const h=a.h*s,w=a.w*s;
 layer(c,opacity,()=>{
  c.translate(...p);if(flip)c.scale(-1,1);
  glow(c,0,-.6*h,w*.68,LILAC,.35);
  c.shadowColor='#906cf5';c.shadowBlur=6;c.drawImage(ink(a.img),-w/2,-h,w,h);c.shadowBlur=0;
  if(eyes){
   const [u,v]=a.eye||[.54,.18];
   const x=(u-.5)*w,y=(v-1)*h;
   glow(c,x,y,.096*h,LILAC,.95,.52);
   oval(c,x,y,.033*h,.006*h,PALE,.35)
  }
 })
}
const eyes={voanh:[.8,.383],bachda:[.535,.056],lucthiem:[.59,.39],huyetluyen:[.644,.105],
 giaptrung:[.27,.647],quynha:[.176,.65],lukhach:[.225,.151],phonglinh:[.385,.244],
 thachtam:[.42,.435],misthound:[.147,.304],drake:[.195,.288],devourer:[.36,.38],mavu:[.126,.55]};
const rush={knife:[.31,.33,.1],ambush:[.27,.36,.14],slash:[.3,.32,.18],cross:[.24,.41,.27],
 punch:[.66,.72,.05],guard:[.59,.63,.04],crush:[.68,.65,.26],blood:[.66,.65,.115],
 ram:[.56,.46,.19],swoop:[.34,.31,.35],sabre:[.58,.45,.05],cleave:[.54,.42,.23],
 bite:[.48,.59,.21],rock:[.55,.39,.04],talon:[.43,.53,.07],magma:[.47,.5,.12],beak:[.58,.46,.16],
 jaw:[.39,.4,.09],dive:[.46,.4,.28],block:[.48,.4,.31]};
const heavy=new Set(['rock','crush','cleave','dive','block','magma','ram','blood']);
function phase(clip,t,opts){
 let style=clip.style,hit=clip.impact,duration=clip.end,local=t;
 if(style==='reap'){
  const second=t>=750;style=second?'cross':'slash';hit=second?990:360;duration=630;local=t-hit+240
 }
 if(style==='cyclone'||style==='storm'){
  for(const stamp of clip.marks)if(t>=stamp-(style==='cyclone'?215:70))hit=stamp;
  if(style==='cyclone'){local=t-hit+240;duration=630}
 }
 const age=t-hit,wind=hit-t+local;
 const pre=(style==='storm'?115:wind),speed=heavy.has(style)?.53:.41;
 const pull=bell(-pre,-pre*speed,-pre*speed,0,age),strike=bell(-pre*speed,0,66,205,age);
 const active=bell(0,90,duration-128,duration,local);
 return {style,hit,duration,local,age,pre,pull,strike,active,attack:step(-pre,0,age),part:clip.marks.indexOf(hit),...opts}
}
function bodyPose(clip,a,dest,m){
 const {age,pull,strike,style:s,active,local,duration}=m,H=a.h;
 const [X,Y]=center(dest),side=units[clip.id].side;
 const dir=m.direction||((abs(X-a.x)<.5||a===dest||!rush[s])?(a.flip?-side:side):Math.sign(X-a.x));
 const face=dir*side, k=rush[s];
 let x=a.x,y=a.y,lean=0,sx=1,sy=1,alpha=1,lift=0;
 if(k){
  const [reach,high,leap]=k;
  const prog=S(-m.pre*.62,0,age),ret=S(96,duration-(local-age),age);
  // Approach from the near side. No backing up on neighbouring front slots.
  const range=max(0,abs(X-x)-reach*H);
  x+=dir*(range*prog*(1-ret)-pull*H*.084);
  lift=H*leap*4*(prog*(1-prog)+ret*(1-ret)*.4);
  y+=max(-H*.65,min(H*.46,Y+high*H-y))*prog*(1-ret)-lift;
  lean=dir*(-.11*pull+.105*strike-.10*4*ret*(1-ret));
  if(s==='swoop'||s==='beak')lean+=dir*.27*sin(prog*PI);
  if(s==='dive'||s==='block')lean+=dir*.47*bell(-195,-68,14,185,age);
  if(s==='ambush')alpha=.26+.74*S(-160,-30,age);
  if(s==='slash'||s==='cross')lean+=dir*(s==='slash'?-.24:.23)*strike
 }else{
  lean=dir*(.08*strike-.08*pull);
  if(s==='quake')lift=H*.29*4*m.attack*(1-m.attack);
  if(s==='gale'||s==='feather'||s==='storm'||s==='cyclone'||s==='pulse'||clip.id==='lucthiem')lift=H*(.12*pull+.04*active);
  if(s==='rise'||s==='land'){
   const v=S(0,duration,local);
   y-=H*(s==='rise'?v:1-v)*.35;
   alpha=s==='rise'?1-.38*v:.62+.38*v;lean=.095*sin(v*PI)
  }
  if(s==='prey')alpha=1-.73*S(70,m.hit,local);
  if(s==='mist')alpha=1-.63*active;
  if(s==='devour'||s==='jaw')sx+=.12*pull;
  if(s==='stance')sx+=.07*strike;
  y-=lift
 }
 sy-=.074*pull+(s==='quake'||s==='crush'?.14:.045)*strike;
 sx+=.042*pull+.045*strike;
 return {x,y,lean,sx,sy,dir,face,alpha,lift}
}
function jointAngles(id,m){
 const {strike:f,pull:p,active:a,style:s,age:e,local}=m;
 const slash=s==='cross'?-1:1;
 const beat=sin(local*.021)*a;
 const base={cloth:.12*p-.18*f+.06*beat,hair:.09*p-.14*f,leg:-.28*p+.18*f,
  backLeg:.23*p-.18*f,wing:.37*beat-.22*f,farWing:-.31*beat+.16*f,tail:-.17*p+.23*f,
  jaw:.18*p-.08*f,arm:.35*p-.52*f,backArm:.19*p-.35*f};
 if(id==='voanh')base.arm=slash*(.49*p-.84*f);
 if(id==='lukhach')base.blade=(s==='cleave'?1.86:1.29)*p-.63*f;
 if(id==='bachda')base.arm=-.43*p+.24*f;
 if(id==='lucthiem')base.backArm=.25*p-.42*f;
 if(id==='thachtam')base.arm=1.28*p-.28*f;
 if(id==='drake')base.arm=.74*p-.4*f;
 if(id==='devourer')base.jaw=0;
 if(id==='huyetluyen')base.arm=-.61*p+.3*f;
 if(id==='misthound')base.jaw=-.41*p+.05*f;
 if(s==='block')base.wing+=.24*sin(e*.083)*bell(15,30,140,230,e);
 return base
}
function actor(c,clip,a,m,b){
 const id=a.rig||clip.id,img=a.img;
 if(!img?.width)return false;
 if(a.ghost){phantom(c,{...a,eye:eyes[id]},[b.x,b.y],1,b.alpha,b.face<0);return true}
 const W=a.w,H=a.h,anchors=jointAngles(clip.id,m);
 const pack=plates(img,id);
 layer(c,b.alpha,()=>{
  c.shadowBlur=0;c.translate(b.x,b.y);c.rotate(b.lean);c.scale(b.face*b.sx,b.sy);
  const draw=pic=>c.drawImage(pic,-W/2,-H,W,H);
  if(pack&&m.active>.002){
   for(const l of pack.limbs){
    c.save();
    const u=W*(l.x-.5),v=H*(l.y-1);
    c.translate(u,v);c.rotate((anchors[l.b]||0)*m.active);
    if(l.b==='wing'||l.b==='farWing')c.scale(1,1+sin(m.local*.028)*.26*m.active);
    if(l.b==='jaw'&&id==='devourer')c.translate(0,.065*H*m.pull);
    c.translate(-u,-v);draw(l.pic);c.restore()
   }
   draw(pack.base)
  }else draw(img)
 });
 return true
}

// Combat brushwork. The fist has a two-link arm (shoulder, elbow, wrist)
// with a foreshortened gauntlet. Endpoint is locked to the chosen body.
function fist(c,a,b,m,tgt,col){
 const {age,pull,strike,style}=m,H=a.h,d=b.dir;
 const x=b.x+.12*H*d,y=b.y-.708*H;
 const [tx,ty]=center(tgt);
 const w=bell(-m.pre*.68,-40,52,180,age);
 if(!w)return;
 const p=lerp([x+.08*H*d,y-.015*H],[tx-d*H*.05,ty],strike);
 const D=hypot(p[0]-x,p[1]-y)||1;
 const l=max(.267*H,D*.506),off=sqrt(max(0,l*l-D*D*.25))*d;
 const ex=(x+p[0])/2-(p[1]-y)*off/D,ey=(y+p[1])/2+(p[0]-x)*off/D;
 layer(c,w,()=>{
  glow(c,...p,H*.37,col,.73);
  c.lineCap='round';
  // Segmented bracer, shaded across the bend with rim light from the hit.
  const limb=(u,v,r,tip)=>{
   c.save();c.translate(...u);
   const dx=v[0]-u[0],dy=v[1]-u[1],L=hypot(dx,dy);
   c.rotate(atan2(dy,dx));c.scale(1,d);
   const shade=c.createLinearGradient(0,-r,0,r);
   for(const [at,color] of [[0,'#e89b66'],[.12,'#83463c'],[.41,'#5d2e2c'],[.72,'#2d1721'],[.9,'#160e19'],[1,col]])shade.addColorStop(at,color);
   poly(c,[[0,-r*.91],[L*.5,-r],[L,-r*tip],[L,r*tip],[L*.48,r],[0,r]],shade);
   oval(c,0,0,r*.77,r*.95,shade);
   if(tip<.7)for(let j=0;j<8;j++){
    const X=L*(.16+.105*j),R=r*(1.09-.05*j);
    trail(c,[X-R*.43,-R],[X+R*.66,.3*R],[X,R],R*.16,j%2?'#c09679':'#672f33');
    trail(c,[X-R*.38,-R],[X+R*.45,-R*.57],[X,R*.53],R*.087,'#f7bf87')
   }
   c.restore()
  };
  limb([x,y],[ex,ey],H*.067,.78);
  limb([ex,ey],p,H*.081,.52);
  c.save();c.translate(...p);c.scale(d,1);c.rotate(-.31+.34*strike);
  const k=H*(style==='crush'?.108:.084);c.scale(k,k);
  poly(c,[[-1,-.52],[-.32,-.88],[.55,-.83],[.95,-.46],[.78,.72],[.12,.84],[-.9,.41]],'#371922');
  for(let j=0;j<4;j++){
   const X=.32-j*j*.028,Y=-.61+j*.38;
   oval(c,X,Y,.56,.224,'#502126');
   oval(c,X+.07,Y-.03,.49,.164,'#8a4436');
   oval(c,X+.23,Y-.07,.26,.072,'#d79b68');
   oval(c,X+.38,Y-.09,.14,.043,'#ffe3af')
  }
  oval(c,-.28,-.39,.61,.29,'#793934',-.71);
  c.restore();
  for(let j=0;j<4;j++)trail(c,[x-d*H*(.27+.12*pull),y+.15*H*(j-1)],[ex,ey-H*.125*j],p,H*.006,col+'af')
 })
}
function crack(c,p,R,q,col,count=7,hot=false){
 if(q<=0||q>=1)return;
 layer(c,1-S(.57,1,q),()=>{
  const z=1-(1-q)**4;
  for(let j=0;j<count;j++){
   const t=TAU*(j+rand(j)*.65)/count;
   const b=[p];
   for(let i=1;i<=6;i++){
    const k=i*.17*z*R*(.75+.45*rand(j)),v=t+.32*(rand(i*17+j)-.5);
    b.push([p[0]+k*cos(v),p[1]+k*sin(v)*.29])
   }
   line(c,b,.035*R,'#170e16');line(c,b,.013*R,col);
   if(hot)line(c,b,.005*R,'#fff1aa')
  }
  ring(c,...p,z*R*.86,z*R*.26,col,.017*R*(1-q));
  glow(c,...p,.81*R,col,.46,.28);
  for(let n=0;n<14;n++){
   const k=(rand(n)*2-1)*R*z,t=(.12+rand(n+81)*.62)*R*4*q*(1-q);
   const x=p[0]+k,y=p[1]-t+sin(n*25)*R*.12,d=R*(.012+.047*rand(n+8));
   poly(c,[[x-d,y],[x,y-d*1.7],[x+d,y-d*.2],[x+.38*d,y+d]],hot?'#8c381c':'#453633');
   line(c,[[x-d,y],[x,y-d*1.7],[x+d,y-d*.2]],d*.27,col)
  }
 })
}
function cut(c,p,R,q,angle,col,n=1){
 if(q<=0||q>=1)return;
 c.save();c.translate(...p);c.rotate(angle);
 const a=mix(-1.35,1.26,S(.25,1,q)),b=mix(-1.35,1.26,S(0,.44,q));
 for(let i=0;i<n;i++){
  const y=(i-(n-1)/2)*.165*R,mid=.5*(a+b)*R;
  for(const [w,clr] of [[.143,col+'50'],[.055,col],[.021,'#fffdeb']]){
   trail(c,[a*R,y],[mid,y+R*.215],[b*R,y-R*.04],w*R*(1-q),clr)
  }
 }
 c.restore()
}
function melee(c,clip,a,targets,b,m,col){
 const {style:s,age,pre,attack,pull,strike}=m,T=targets[0],p=center(T),r=a.h,d=b.dir;
 const [x,y]=p,h=min(r*1.25,max(r*.65,T.h*.72)),q=step(-89,245,age);
 const [sx,sy]=center(a);
 const origin=[b.x,b.y-r*.58];
 const large=heavy.has(s);
 if(s==='punch'||s==='guard'||s==='crush'||s==='blood'){
  fist(c,a,b,m,T,col);
  if(s==='crush'||s==='blood'){
   for(let i=0;i<3;i++){
    arc(c,...origin,r*(.35+i*.072),m.local*.009+i*2,step(-pre,95,age),i===1?'#ffbf72':col,4,.76);
   }
   if(s==='crush')crack(c,foot(T),r*.88,step(0,425,age),col);
   if(s==='blood')cut(c,p,h*.84,q,.2*d,col,3)
  }
  if(s==='guard')layer(c,bell(0,70,210,360,age),()=>{
   for(let i=0;i<2;i++)arc(c,x,y-h*.32,h*(.21+.13*i),-PI/2,step(0,385,age),col,2)
  })
 }else if(['bite','jaw'].includes(s)){
  layer(c,bell(-135,-26,63,202,age),()=>{
   for(const sign of [-1,1]){
    const k=1-S(-85,22,age),dy=sign*h*(.065+k*.32);
    for(let j=0;j<7;j++){
     const u=j-3,v=x+u*.096*h,Y=y+dy-sign*u*u*.014*h;
     const tip=[v+u*.013*h,Y-sign*h*(abs(u)===2?.24:.124)];
     poly(c,[[v-.05*h,Y],tip,[v+.05*h,Y]],col);
     poly(c,[[v-.022*h,Y],tip,[v+.039*h,Y]],PALE)
    }
    trail(c,[x-h*.55,y+dy-sign*.15*h],[x,y+dy+sign*.16*h],[x+h*.55,y+dy-sign*.15*h],h*.042,col)
   }
  })
 }else if(s==='ram'||s==='rock'){
  if(s==='rock')crack(c,foot(T),h,step(0,383,age),col);
  for(let i=0;i<2;i++)arc(c,x-d*r*.29,y,r*(.32+i*.12),d===1?0:PI,q,col,3)
 }else if(s==='dive'||s==='block'){
  for(const t of targets){
   crack(c,foot(t),r*.65,step(0,415,age),col,5);
   if(s==='block'){
    layer(c,bell(-100,0,90,310,age),()=>{
     ring(c,...center(t),r*.26,t.h*.53,col,3);
     star(c,t.x,t.y-t.h,r*.23,GOLD)
    })
   }else cut(c,center(t),r*.53,q,d*1.16,col,2)
  }
 }else{
  const sign=['cross','cleave','beak','swoop'].includes(s)?-1:1;
  const tilt=-sign*d*(s==='sabre'?.29:.88);
  if(s==='magma'||s==='talon'){
   cut(c,p,h*.73,q,tilt,col,3);
   if(s==='magma')flames(c,p,h*.49,age,18)
  }else{
   const n=s==='swoop'?3:s==='beak'?2:1;
   cut(c,p,h*(large?1.15:.88),q,tilt,col,n);
   const R=r*(s==='cleave'?.77:.56);
   arc(c,x-d*R*.76,y,R,(d===1?0:PI)+sign*.34,q,col,s==='cleave'?3.75:2.78);
   if(s==='cross')cut(c,p,h*.9,step(-30,147,age),-tilt,SILVER)
  }
 }
 if(pull>.01)glow(c,sx+d*r*.12,sy,r*.39,col,pull*(large?.55:.28));
 for(const [i,t] of targets.entries())flash(c,center(t),min(h*(large?.79:.52),t.h*.81),age,col,i);
 if(large)scatter(c,foot(T),h*.89,step(0,360,age),col,23,2,.17);
 if(attack<1&&attack>.34)glow(c,...origin,r*.43,col,.21)
}
function flames(c,p,r,age,n){
 if(age<0||age>530)return;
 for(let i=0;i<n;i++){
  const q=step(0,265+rand(i)*160,age-rand(i+17)*100);
  if(!q||q>=1)continue;
  const x=p[0]+(rand(i+22)-.5)*r*1.7,y=p[1]-q*r*.61;
  const R=r*(.11+rand(i+53)*.26)*sin(PI*q),d=(rand(i)-.5)*r*.52;
  glow(c,x,y,R*1.55,FIRE,.56);
  for(const [w,col] of [[.58,'#fb4319bc'],[.23,'#ffd477']])
   trail(c,[x,y+R*.44],[x-d*.61,y-R],[x+d,y-2*R],w*R,col);
 }
}
function rune(c,p,r,q,col,edges=6){
 if(q<=0||q>=1)return;
 layer(c,bell(0,.16,.65,1,q),()=>{
  const R=r*(.55+.45*(1-(1-q)**4));
  c.translate(...p);c.rotate(.34*q);
  for(let i=0;i<edges;i++){
   const a=TAU*i/edges,b=a+TAU/edges;
   const v=(t,k)=>[cos(t)*R*k,sin(t)*R*k];
   poly(c,[v(a,.93),v(b,.93),[0,0]],col+'17');
   line(c,[v(a,.92),v(b,.92)],.034*R,col);line(c,[v(a,.81),v(b,.81)],.012*R,PALE);
   line(c,[v(a-.14,1),v(a,1.09),v(a+.14,1)],.025*R,col)
  }
  ring(c,0,0,R*.53,R*.53,col,R*.012);
  glow(c,0,0,R,col,.26)
 })
}
function thunder(c,clip,a,targets,m,col){
 const {style:s,age,local:t,pre,attack,pull,part}=m;
 const p=targets[0],r=a.h,z=[a.x,a.y-r*.64],u=center(p),seed=Math.floor(t/46);
 if(s==='storm'){
  const prog=t/clip.end;
  layer(c,bell(0,.05,.79,1,prog),()=>{
   for(let i=0;i<6;i++){
    const A=TAU*i/6+prog*3,v=[z[0]+r*.49*cos(A),z[1]+r*.49*sin(A)];
    const lit=t>=clip.marks[i];glow(c,...v,r*.148,GOLD,lit?.14:.73);
    ring(c,...v,r*.09,r*.09,lit?'#f7995077':GOLD,r*.012);
    if(!lit)star(c,...v,r*.055,GOLD)
   }
  });
  for(const [j,mark] of clip.marks.entries()){
   const e=t-mark;if(e< -70||e>=310)continue;
   for(const [i,v] of targets.entries()){
    const b=center(v),k=min(r*.68,v.h*.71);
    const start=[b[0]+sin(i+j*4)*r*.27,max(0,v.y-v.h-r*.77)];
    layer(c,bell(-70,-10,15,140,e),()=>{
     bolt(c,start,b,k*(j===5?1.55:1.07),seed+i*8,j%2?ICE:GOLD);
    });
    flash(c,b,k*(j===5?1:.63),e,j%2?ICE:col,j);
    if(j===5)layer(c,1-S(0,300,e),()=>ring(c,...foot(v),v.h*.56*S(0,260,e),v.h*.12*S(0,260,e),col,2))
   }
  }
  return
 }
 if(s==='orb'){
  const q=S(80,pre,t),x=mix(z[0],u[0],q),y=mix(z[1],u[1],q)-sin(q*PI)*r*.21;
  layer(c,bell(0,80,pre,pre+45,t),()=>{
   const tail=lerp(z,u,max(0,q-.28));
   trail(c,tail,[x-r*.17,y-r*.1],[x,y],r*.032,GOLD);
   glow(c,x,y,r*.32,GOLD,.8);oval(c,x,y,r*.07,r*.07,PALE);
   ring(c,x,y,r*.13,r*.083,col,r*.01,t*.024);
   if(q<.1)ring(c,...z,r*.36*S(0,130,t),r*.36*S(0,130,t),GOLD,2)
  })
 }
 if(s==='armor'||s==='team'||s==='pair'){
  const group=s==='pair'?targets.slice(1):targets;
  for(const [i,v] of group.entries()){
   const src=s==='team'&&i?u:z,d=center(v),dt=s==='team'?(i?0:-200):0,e=age-dt;
   const q=S(-165,0,e);
   if(e<55&&e>=-165){
    const B=lerp(src,d,q);
    bolt(c,src,B,r*.57,seed+i,col);star(c,...B,r*.12,GOLD)
   }
   rune(c,d,v.h*.54,step(-72,s==='team'?360:298,e),col);
   if(e>=0)scatter(c,d,r*.39,step(0,300,e),col,10,12,-.27)
  }
  if(s!=='pair')return
 }
 if(s==='spear'||s==='pair'){
  layer(c,bell(-142,-90,25,186,age),()=>{
   const q=S(-155,0,age),v=lerp(z,u,q),angle=atan2(u[1]-z[1],u[0]-z[0]);
   bolt(c,z,v,r*.84,seed,GOLD);
   c.translate(...v);c.rotate(angle);
   poly(c,[[0,0],[-r*.35,-r*.08],[-r*.26,0],[-r*.35,r*.08]],GOLD);
   poly(c,[[0,0],[-r*.32,-r*.034],[-r*.26,0]],PALE)
  })
 }
 if(['bolt','spread','return','spark'].includes(s)){
  const big=s==='bolt'||s==='spread';
  if(big){
   glow(c,...z,r*.6,col,pull*.68);
   for(let i=0;i<4;i++)arc(c,...z,r*(.39-i*.035),i*1.57+t*.006,step(0,pre+45,t),GOLD,3,.55);
   star(c,...z,r*.31*pull,GOLD,t*.006)
  }
  layer(c,bell(-85,-8,40,big?231:125,age),()=>{
   const pt=lerp(z,u,S(-85,0,age));
   bolt(c,z,pt,r*(big?1.58:.66),seed,col);
   if(big)bolt(c,z,pt,r,seed+18,ICE)
  });
  if(s==='spread')for(const [i,x] of targets.slice(1).entries()){
   const d=center(x),e=age-228;
   layer(c,bell(-167,-110,0,87,e),()=>bolt(c,u,lerp(u,d,S(-167,0,e)),r*.59,seed+i,GOLD));
   rune(c,d,x.h*.23,step(0,370,e),GOLD,3)
  }
 }
 flash(c,u,min(r*.81,p.h*.78),age,col,part);
 if(s!=='spread')for(const x of targets.slice(s==='pair'?targets.length:1))flash(c,center(x),x.h*.47,age,col)
}

function silk(c,a,b,r,t,w=.009,col=RED,phase=0){
 const curve=r*.17*sin(t*.012+phase);
 c.beginPath();c.moveTo(...a);c.bezierCurveTo(a[0]+curve,mix(a[1],b[1],.46),b[0]-curve,mix(a[1],b[1],.74),...b);
 c.strokeStyle=col+'49';c.lineWidth=r*w*3.5;c.stroke();
 c.strokeStyle=col;c.lineWidth=max(.85,r*w);c.stroke()
}
function threads(c,a,ts,m,col){
 const {style:s,local:t,age,attack}=m,r=a.h,U=[a.x+.16*a.w,a.y-.84*r],B=center(ts[0]);
 if(s==='master'||s==='lotus'){
  const tops=ts.map(v=>[v.x,v.y-v.h*.89]);
  const origin=[tops.reduce((v,p)=>v+p[0],0)/tops.length,max(r*.66,min(...tops.map(p=>p[1]))-r*.21)];
  if(s==='lotus'){
   layer(c,bell(0,245,845,1190,t),()=>{
    const q=S(70,644,t),[x,y]=origin;
    c.translate(x,y);
    for(let i=-5;i<=5;i++){
     c.save();c.rotate(i*.268*q);
     const L=(.52-.038*abs(i))*r*q;
     for(let j=0;j<4;j++){
      c.beginPath();c.moveTo(0,0);
      const w=L*(.34-.079*j);
      c.bezierCurveTo(w,-L*.48,w*.5,-L*.75,0,-L);
      c.bezierCurveTo(-w*.5,-L*.75,-w,-L*.48,0,0);
      c.lineWidth=max(.7,r*(j?.0045:.009));
      c.strokeStyle=j===0?'#ffb785':col;c.stroke()
     }
     c.restore()
    }
    glow(c,0,0,r*.48,RED,.62);star(c,0,0,.17*r,RED)
   })
  }
  for(const [i,v] of ts.entries()){
   const d=tops[i],h=v.h,e=age;
   const top=s==='lotus'?origin:[d[0],max(0,d[1]-r*.77)];
   const chosen=s==='master'&&i===0,arrive=s==='master'&&i>0;
   const a1=chosen?1-S(-200,-17,e):arrive?bell(-200,-120,180,350,e):bell(-520,-314,180,480,e);
   layer(c,a1,()=>{
    for(let j=-1;j<=1;j++){
     const start=[top[0]+j*r*.16,top[1]],end=[d[0]+j*h*.08,d[1]+abs(j)*h*.09];
     const b=lerp(start,end,chosen?1:arrive?S(-200,0,e):S(-386,0,e));
     silk(c,start,b,r,t,.0065,chosen?RED:col,i+j);
     const p=lerp(start,b,step(-300,0,e));glow(c,...p,r*.051,col,.94)
    }
   });
   if(chosen){
    scatter(c,d,.39*r,step(-170,86,e),RED,16,9);
    for(let j=0;j<2;j++)cut(c,d,r*.3,step(-245,40,e),.68*(j?-1:1),RED)
   }else{
    if(arrive){
     const q=step(-224,0,e);
     layer(c,1-S(0,134,e),()=>star(c,...lerp(tops[0],d,q),r*.117,GOLD))
    }
    rune(c,d,h*.133,step(-45,310,e),s==='lotus'?RED:'#ffbd80',4);
    layer(c,bell(-95,0,162,374,e),()=>ring(c,...foot(v),h*.48,h*.079,RED,max(1,h*.013)))
   }
  }
  return
 }
 const heal=s==='suture',v=ts[0],q=S(75,m.hit,t);
 const up=[B[0],max(0,v.y-v.h-r*.67)],head=[B[0],v.y-v.h*.89];
 layer(c,bell(5,111,m.hit+93,m.hit+308,t),()=>{
  for(let i=-1;i<2;i++){
   const origin=[U[0],U[1]+r*.033*i];
   const pt=lerp(origin,B,q);pt[1]-=sin(q*PI)*r*(.23+.13*i);
   silk(c,origin,pt,r,t,.006,RED,i);star(c,...pt,.074*r,heal?TEAL:RED)
  }
 });
 layer(c,bell(-190,0,294,433,age),()=>{
  silk(c,up,lerp(up,head,S(-190,0,age)),r,t,.008,RED);star(c,...head,r*.079,RED)
 });
 if(heal){
  const f=step(-51,383,age);
  for(let i=0;i<3;i++)arc(c,B[0],v.y-v.h*(.14+f*.67),v.h*.4,i*PI,f,TEAL,3.9,.64);
  scatter(c,B,r*.36,f,TEAL,13,8,-.65);glow(c,...B,r*.55,TEAL,sin(f*PI)*.62)
 }else{
  cut(c,B,v.h*.67,step(-70,200,age),-.93,RED);
  flash(c,B,v.h*.51,age,RED)
 }
}
function shadows(c,a,ts,m,col){
 const {style:s,local:t,age,active,attack:q}=m,b=ts[0],A=center(a),B=center(b);
 const h=a.h,H=b.h;
 if(s==='shift'||s==='copy'||s==='self'){
  const shift=s==='shift',copy=s==='copy',src=copy?b:a,dst=copy?a:b,shape=b;
  const from=[src.x-src.w*.2,src.y-src.h*.83],to=[dst.x+(shift?-.2:.14)*dst.w,dst.y-dst.h*.89];
  const time=step(0,shift?860:copy?515:440,t);
  if(shift)phantom(c,a,[from[0],a.y-h*.12],1.13,1-S(.08,.41,time));
  for(let i=0;i<25;i++){
   const u=sat(time*1.75-rand(i+22)*.62),r=sin(u*PI);
   if(r<.01)continue;
   const v=lerp(from,to,u),amt=h*(.18+.31*rand(i+77));
   v[1]-=r*(amt+.14*h*sin(u*5+i));
   const d=to[0]-from[0],l=d*.29*r;
   trail(c,[v[0]-l,v[1]+r*h*.17],[v[0]-l*.45,v[1]-h*.14*r],[v[0]+l*.1,v[1]],r*h*(i%6?.035:.009),i%6?'#120d27dd':col)
  }
  const xy=[to[0],dst.y-dst.h*.12];
  if(!m.originalShade)phantom(c,shape,xy,dst.h/shape.h*1.12,S(.46,.92,time)*(shift?1:1-S(.91,1,time)),copy);
  glow(c,...to,H*.4,LILAC,sin(time*PI)*.72)
 }else if(s==='twin'){
  for(const d of [-1,1]){
   const x=a.x+d*.37*a.w*sin(PI*q*.64);
   phantom(c,a,[x,a.y-h*(.15+.09*q)],1.06,active*.9);
   arc(c,...A,h*.58,d*1.56,step(0,645,t),col,3.2,.45)
  }
  rune(c,A,h*.28,step(-121,232,age),col,4)
 }else if(s==='echo'){
  layer(c,active,()=>{
   trail(c,A,[(A[0]+B[0])*.5,A[1]-.67*h],B,h*.07,INK);
   trail(c,A,[(A[0]+B[0])*.5,A[1]-.62*h],B,h*.013,LILAC)
  });
  cut(c,B,.69*H,step(-78,199,age),.95,col,2);flash(c,B,.36*H,age,col)
 }else{
  for(let i=0;i<3;i++)arc(c,...A,h*.49,i*2.094,step(0,414,t),col,2.94,.52);
  glow(c,...A,h*.62,LILAC,.55*active);
  star(c,A[0],A[1]-.31*h,.16*h*active,PALE)
 }
}
function feather(c,x,y,l,angle,col){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(l,l);
 poly(c,[[-.71,-.06],[-.37,-.21],[-.02,-.19],[.5,0],[-.17,.157],[-.36,.13],[-.49,.07]],'#26445b');
 for(let j=-4;j<=4;j++){
  const s=j*.088;
  line(c,[[s,0],[s-.21,.17-abs(s)*.23]],.022,col);
  line(c,[[s,0],[s-.174,-.184+abs(s)*.23]],.012,col)
 }
 line(c,[[-1,0],[.47,0]],.023,PALE);c.restore()
}
function air(c,clip,a,ts,m,col){
 const {style:s,local:t,age,attack,pull,part}=m;
 const A=center(a),r=a.h;
 if(s==='land'||s==='rise'){
  const q=step(0,clip.end,t);
  for(let i=0;i<12;i++){
   const ang=TAU*rand(i+41)+q*(i%2?1:-1);
   layer(c,sin(PI*q),()=>feather(c,A[0]+cos(ang)*r*q,A[1]+sin(ang)*r*q*.62+r*.29*q,r*(.09+.135*rand(i)),ang+q*5,col))
  }
  for(let i=0;i<3;i++)arc(c,a.x,a.y-r*q*.67,r*(.58+.25*q),PI*i,q,ICE,4,.62);
  return
 }
 for(const [i,v] of ts.entries()){
  const B=center(v),h=v.h;
  const cyclone=s==='cyclone'||s==='pulse',e=age;
  if(cyclone){
   const q=step(-189,366,e),W=h*(.57+.12*sin(q*PI));
   layer(c,.81*sin(q*PI),()=>{
    for(let j=0;j<10;j++){
     const z=(j/10+q*.53)%1,K=W*(.24+.76*z),y=v.y-z*h*1.19;
     const ang=q*9+j*2.094;
     ring(c,B[0]+h*.1*sin(3*z+q*8),y,K,K*.23,j%2?col:PALE,h*(.008+.019*(1-z)),.085*sin(ang),ang,3.48)
    }
    glow(c,...B,h*.49,col,.28,1.31)
   });
   layer(c,.67,()=>flash(c,B,h*.32,e,col,part+i));continue
  }
  const q=S(-m.pre*.77,0,age),[x,y]=lerp(A,B,q),d=Math.sign(B[0]-A[0])||1;
  const yy=y-sin(PI*q)*r*(s==='gale'?.53:.2);
  layer(c,bell(-m.pre*.82,-m.pre*.67,7,131,age),()=>{
   const R=min(h,r)*.5;
   for(let j=0;j<3;j++)arc(c,x-d*.63*R,yy,R*(.86+.18*j),d>0?-.26:PI+.26,.37+.08*j,col,2.78,.86);
   if(s==='feather')feather(c,x,yy,r*.38,d===1?0:PI,col);
   trail(c,A,[(x+A[0])/2,yy-r*.42],[x,yy],r*.054,col+'74')
  });
  flash(c,B,h*.54,age,col,i);
  cut(c,B,h*.66,step(-53,232,age),s==='feather'?1.27:-.56,col,s==='feather'?2:1);
  if(s==='feather')for(let j=0;j<6;j++){
   const f=step(0,410,e);
   layer(c,sin(f*PI),()=>feather(c,B[0]+h*f*(rand(j)*2-1),B[1]+h*f*(rand(j+19)-.24),h*.18,j+6*f,col))
  }
 }
 if(pull>0)for(let i=0;i<3;i++)arc(c,...A,.58*r,1.6*i,attack,col,3,.69)
}

function special(c,clip,a,ts,m,col){
 const {style:s,age,local:t,pull,active}=m,r=a.h,A=center(a),q=step(0,clip.end,t);
 if(s==='stance'){
  const k=clip.code==='bh'?1-q:q;
  for(let i=0;i<4;i++)arc(c,...A,r*(.26+.52*k),PI*i/2+q*5,q,col,3.78,.81);
  glow(c,...A,r*.61,col,sin(PI*q)*.41);
  scatter(c,A,r*.62,step(0,320,age),col);
  if(clip.code==='bh')rune(c,A,r*.51,q,col,8);
  else flames(c,A,r*.53,t-124,13);
  return
 }
 if(s==='prey'||s==='finish'){
  if(s==='prey'){
   for(let j=0;j<16;j++){
    const n=rand(j+60),x=a.x-r*(n+.16)*q,y=a.y-r*rand(j+71);
    layer(c,sin(q*PI)*.69,()=>trail(c,[x,y],[x+.12*r,y+r*.08],[x+.4*r,y-.11*r],.042*r,j%4?INK:col))
   }
  }
  for(const v of ts){
   const B=center(v),R=v.h*.42;
   layer(c,bell(0,.36,.76,1,q),()=>{
    for(let j=0;j<4;j++){
     const ang=PI*.5*j+.6+pow(1-q,3)*3,d=1.37-S(0,.7,q)*.63;
     ring(c,...B,d*R,d*R,col,R*.033,ang,-.48,1);
     const vec=length=>[B[0]+cos(ang)*R*length,B[1]+sin(ang)*R*length];
     line(c,[vec(d*1.36),vec(d*.74)],R*.029,PALE)
    }
    star(c,...B,R*.29,RED)
   });
   if(s==='finish')for(const sign of [-1,1])cut(c,B,R*1.83,step(-100,224,age),sign*.79,col)
  }
  return
 }
 if(s==='quake'||s==='volcano'){
  const hot=s==='volcano';
  for(let i=0;i<4;i++)arc(c,a.x,a.y-r*.18,r*.58,i*PI*.5,m.attack,col,2.68);
  if(hot)flames(c,[a.x-r*.29,a.y-r*.57],r*.4,t-57,21);
  for(const [i,v] of ts.entries()){
   const B=center(v),f=foot(v),R=v.h;
   const to=lerp(foot(a),f,S(-175,0,age));
   layer(c,bell(-190,-131,17,183,age),()=>{
    const dy=sin(m.attack*PI)*r*.23;
    trail(c,foot(a),[(a.x+f[0])*.5,f[1]-dy],to,R*.046,col);
    glow(c,...to,R*.26,col,1,.48)
   });
   crack(c,f,R*.79,step(0,470,age),col,7,hot);
   if(hot){
    flames(c,[f[0],f[1]-.1*R],R*.74,age+36,22);
    const k=step(0,384,age);
    for(let n=-1;n<=1;n++)trail(c,f,[f[0]+n*R*.23,f[1]-R*.41],[f[0]-n*R*.23,f[1]-R*1.15*k],sin(k*PI)*R*.11,n?FIRE:GOLD)
   }
   flash(c,B,R*.5,age,col,i)
  }
  return
 }
 if(['fog','digest','devour','free'].includes(s)){
  const mouth=[a.x,a.y-r*.32],v=ts[0],B=center(v);
  if(s==='devour'||s==='free'){
   const leave=s==='free',z=step(0,1,leave?1-S(91,610,t):S(56,590,t)),P=lerp(foot(v),mouth,z);
   const size=v.h*(1-z),w=v.w*(1-z);
   if(v.img?.width&&size>0&&!m.hidePassenger){
    c.save();c.translate(P[0],P[1]-size/2-sin(z*PI)*r*.28);c.rotate(-z*2.35);
    c.drawImage(v.img,-w*.5,-size*.5,w,size);c.restore()
   }
   if(leave)scatter(c,mouth,r*.71,step(-227,400,age),TEAL,31);
   layer(c,active,()=>{
    for(let n=0;n<9;n++){
     const u=(t/410+n/9)%1,ang=n*1.49;
     const v=lerp(B,mouth,u),dx=.37*r*cos(ang)*(1-u),dy=.53*r*sin(ang)*(1-u);
     trail(c,[v[0]+dx,v[1]+dy],[v[0]-dy,v[1]+dx],mouth,r*.014*sin(PI*u),n%3?INK:col)
    }
   })
  }
  if(s==='fog')for(const [i,v] of ts.entries()){
   const B=center(v);
   layer(c,active,()=>{
    for(let j=0;j<12;j++){
     const u=(q*1.3+j/12)%1,x=v.x+v.h*(rand(j*29+i)-.5)*.96;
     oval(c,x,v.y-u*v.h*.91,v.h*.31,v.h*.18,'#29103658',.5*sin(t*.02+j))
    }
    arc(c,...B,v.h*.46,2,q,LILAC,4)
   })
  }
  layer(c,active,()=>{
   for(let i=0;i<7;i++)arc(c,...mouth,r*(.22+.12*sin(i*.66+q*PI)),i*.89-t*.009,q,i%2?INK:col,3);
   glow(c,...mouth,r*.32,col,.44);
   if(s!=='free')oval(c,...mouth,r*.179*active,r*.154*active,'#090415')
  });
  if(s==='digest')cut(c,mouth,r*.57,step(-63,250,age),.12,col,4);
  return
 }
 if(s==='stone'||s==='shell'||s==='scales'){
  for(const v of ts){
   const p=center(v),R=max(v.h*.56,v.w*.43);
   if(a!==v)layer(c,bell(-205,-111,0,95,age),()=>star(c,...lerp(A,p,S(-205,0,age)),r*.17,col));
   const n=step(-.63*m.pre,clip.end-clip.impact,age);
   rune(c,p,R,n,col,s==='scales'?8:6);
   layer(c,sin(PI*n),()=>{
    for(let j=0;j<6;j++){
     const k=(j-2.5)*.34,l=R*.2,x=p[0]+sin(k)*R*.84,y=p[1]+cos(k)*R*(.91-1.71*S(0,.67,n));
     const pts=[[x-l*.68,y-l],[x+l*.68,y-l],[x+l,y],[x,y+l],[x-l,y]];
     poly(c,pts,col+'4a');line(c,pts,l*.088,col)
    }
   })
  }
  return
 }
 if(s==='mist'||s==='rage'){
  if(s==='mist'){
   for(let j=0;j<18;j++){
    const x=A[0]+(rand(j+51)-.5)*r*1.16,y=a.y-(.22+.67*rand(j+19))*r;
    const f=sin(q*PI),p=[x-r*f*.32,y-.12*r*q];
    layer(c,f*.69,()=>trail(c,p,[x,y+.14*r*sin(q*7+j)],[x+.46*r,y-r*q*.12],r*.042,SILVER))
   }
  }else{
   const eye=[a.x-.35*a.w,a.y-.702*r];
   star(c,...eye,r*.29*sin(PI*q),RED);
   for(let i=-3;i<=3;i++){
    const x=a.x+i*r*.15;
    trail(c,[x,a.y],[x-r*.24,a.y-r*.46],[x+.18*r,a.y-r*(.5+rand(i)*.6)*q],r*.037*active,RED)
   }
  }
 }
}
// Hooks: a single normalized footprint for the source and for every target.
// Optional passes let the game keep HUD, ink and depth sorting independent.
function draw(c,key,source,targets,t,opts={}){
 const clip=clips[key];
 if(!clip||!source||!Number.isFinite(t)||t<0||t>=clip.end)return false;
 const ts=targets?.length?targets:[source],a=source,m=phase(clip,t,opts),s=m.style;
 const b=bodyPose(clip,a,ts[0],m),col=a.ghost?LILAC:clip.color;
 const canAct=clip.id!=='quyanh'&&s!=='return'&&s!=='finish';
 const front=opts.pass!=='body',body=opts.pass!=='fx'&&canAct;
 let painted=false;
 c.save();
 try{
  c.lineJoin='round';c.lineCap='round';c.shadowBlur=0;
  if(body){
   if(rush[s]&&m.age<71&&m.attack>.38){
    const z=S(-m.pre*.62,0,m.age);
    layer(c,sin(PI*z)*.78,()=>{
     for(let i=1;i<=3;i++){
      const p=lerp(foot(a),[b.x,b.y],1-.19*i);
      if(a.img?.width){
       c.save();c.translate(...p);c.scale(b.face,1);c.globalAlpha*=.28*(4-i)/3;
       c.drawImage(ink(a.img),-a.w/2,-a.h,a.w,a.h);c.restore()
      }
      const r=a.h*(.24+.11*i);
      trail(c,[a.x,a.y-r],[p[0],p[1]-r-b.lift*.43],[b.x,b.y-r],.024*a.h,col)
     }
    })
   }
   painted=actor(c,clip,a,m,b)
  }
  if(front){
   if(rush[s])melee(c,clip,a,ts,b,m,col);
   else if(clip.id==='lucthiem')thunder(c,clip,a,ts,m,col);
   else if(clip.id==='bachda')threads(c,a,ts,m,col);
   else if(clip.id==='quyanh')shadows(c,a,ts,m,col);
   else if(clip.id==='mavu'||clip.id==='phonglinh')air(c,clip,a,ts,m,col);
   else special(c,clip,a,ts,m,col)
  }
 }finally{c.restore()}
 return painted
}
// Maps for v1.4.0. A ghost still has the monster's id. No inferred status,
// cooldown, damage, turn, selected target or party membership in the renderer.
function hitKey(u,move,all,o={},moves={}){
 const id=u.id;
 const is=k=>!!moves[k]&&move===moves[k];
 if(o.nofx||o.storm||o.diving)return null;
 if(o.from)return 'lucthiem.return';
 if(id==='huyetluyen')return 'huyetluyen.'+(o.toai?(u.stance?'wall':'tc'):is('heavy')?'qp':u.stance?'guard':'atk');
 if(id==='voanh')return 'voanh.'+(o.cut===0?'ks1':o.cut===1?'ks2':u.emp?'ambush':'atk');
 if(id==='lucthiem')return 'lucthiem.'+(o.big?'pl':o.orb?'atk':o.drum?'spark':'ag');
 if(id==='lukhach'&&is('heavy'))return 'lukhach.dn';
 if(id==='phonglinh'&&all)return 'phonglinh.pn';
 if(id==='thachtam'&&is('quake'))return 'thachtam.dc';
 if(id==='drake')return 'drake.'+(is('wave')?'wave':is('blade')?'claw':'atk');
 if(id==='mavu')return 'mavu.'+(is('storm')?'pulse':is('blade')?'blade':'atk');
 return clips[id+'.atk']?id+'.atk':null
}
root.PoIMotion={clips,units,borrow,draw,hitKey,eyes,phantom};
})(typeof globalThis==='object'?globalThis:window);
