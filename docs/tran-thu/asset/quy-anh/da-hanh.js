// Mẫu Canvas riêng cho tài liệu. Hai vật chủ mẫu có điểm neo mắt khác nhau.
// Dùng máy chủ HTTP cùng nguồn với ảnh để Canvas đọc được alpha của vật chủ.
const src = ['bg1.jpg','voanh.png','huyetluyen.png','shellbug.png','wanderer.png','razor.png']
  .map(name => '../../../../games/tran-thu/' + name);
const $=id=>document.getElementById(id),cv=$('stage'),c=cv.getContext('2d');
const {cos,sin,PI,pow,min,max,abs,sqrt}=Math,TAU=2*PI;
const clamp=x=>max(0,min(1,x)),lerp=(a,b,t)=>a+(b-a)*t,sm=x=>clamp(x)**2*(3-2*clamp(x)),S=(a,b,x)=>sm((x-a)/(b-a));
const fade=(a,b,d,e,t)=>S(a,b,t)*(1-S(d,e,t)),rn=i=>{let n=sin(i*341.795+3.51)*32890;return n-Math.floor(n)};
const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
function canvas(w=1280,h=720){let el=document.createElement('canvas');el.width=w;el.height=h;return el}
function ellipse(x,y,w,h,color){c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);c.fillStyle=color;c.fill()}
function glow(x,y,w,h,rgb,a=1){if(w<=0||h<=0||a<=0)return;c.save();c.translate(x,y);c.scale(w,h);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(.5,'rgba('+rgb+','+a*.36+')');g.addColorStop(1,'rgba('+rgb+',0)');box(-1,-1,2,2,g);c.restore()}
function stroke(points,w,color){c.beginPath();for(let [x,y] of points)c.lineTo(x,y);c.lineWidth=w;c.strokeStyle=color;c.stroke()}
function label(s,x,y,size,color,align='center',family='Be Vietnam Pro',weight=600){c.save();c.fillStyle=color;c.font=weight+' '+size+'px "'+family+'"';c.textAlign=align;c.fillText(s,x,y);c.restore()}
function diamond(x,y,k,color){c.save();c.translate(x,y);c.rotate(PI/4);box(-k,-k,k*2,k*2,color);c.restore()}
function path(d,col){c.fillStyle=col;c.fill(new Path2D(d))}
let pics,night,shade=[],light=[];
const close=[{x:435,y:540,h:321,ax:.51,eye:[.808,.382],name:'Vô Ảnh'},{x:912,y:540,h:342,ax:.5,eye:[.606,.105],name:'Huyết Luyện'}];
const field=[{...close[0],x:286,y:530,h:208},{...close[1],x:551,y:530,h:208}];
function prep(){
 night=canvas();const g=night.getContext('2d');
 g.drawImage(pics[0],0,72,1536,864,0,0,1280,720);
 const grad=g.createLinearGradient(0,0,0,720);for(const [k,col] of [[0,'#040716b5'],[.33,'#09061b34'],[.64,'#0f0a2045'],[.8,'#09071982'],[1,'#060713ff']])grad.addColorStop(k,col);
 g.fillStyle=grad;g.fillRect(0,0,1280,720);
 for(let i=0;i<2;i++){
  const img=pics[i+1],w=Math.round(img.width*.57),h=Math.round(img.height*.57);
  for(let j=0;j<2;j++){
   let f=canvas(w,h),s=f.getContext('2d');s.drawImage(img,0,0,w,h);s.globalCompositeOperation='source-in';
   const fade=s.createLinearGradient(0,0,0,h);fade.addColorStop(0,'#100d21');fade.addColorStop(.6,'#080714');fade.addColorStop(1,'#0a0610');
   s.fillStyle=j?'#c2afff':fade;s.fillRect(0,0,w,h);
   (j?light:shade).push(f);
  }
 }
}
function eyes(x,y,k,op,t,dir=1,blink=true){
 if(op<=0)return;
 c.save();c.translate(x,y);c.scale(k*dir,k);c.globalAlpha*=op;
 const a=blink?1-.97*pow(max(0,cos(2.6*t-1.8)),130):1;
 glow(0,0,52,16,'112,85,255',.45*a);
 for(let f of [-1,1]){
  c.save();c.scale(f,a);glow(18,0,22,11,'176,146,255',1);
  c.shadowBlur=7;c.shadowColor='#9871ff';
  path('M5 3 Q14 -2 34 -7 Q27 2 16 4.5 Q10 6 5 3','#fffaff');
  c.restore();
 }
 c.restore()
}
function ribbon(points,thicks,col){
 c.beginPath();for(let j of [1,-1])for(let i=0;i<points.length;i++){
 const p=j===1?i:points.length-1-i,[x,y]=points[p];
 c.lineTo(x,y+thicks[p]*j)}
 c.closePath();c.fillStyle=col;c.fill()
}
function silk(curve,w,color,t,phase,flutter=8){
 const [x,y,bx,by,cx,cy,dx,dy]=curve;
 let l=[],r=[];
 for(let i=0;i<=32;i++){
  let u=i/32,a=1-u,X=a**3*x+3*a*a*u*bx+3*a*u*u*cx+u**3*dx,Y=a**3*y+3*a*a*u*by+3*a*u*u*cy+u**3*dy;
  const vx=3*(a*a*(bx-x)+2*a*u*(cx-bx)+u*u*(dx-cx)),vy=3*(a*a*(by-y)+2*a*u*(cy-by)+u*u*(dy-cy));
  const mag=Math.hypot(vx,vy)||1, nx=-vy/mag,ny=vx/mag;
  let drift=flutter*u*(sin(7*u-t*2.7+phase)+.58*cos(15*u-t*3.9+phase));
  let h=w*(.76+.26*sin(5*u+phase-t))*(1-u)**.94;
  l.push([X+nx*(drift+h),Y+ny*(drift+h)]);r.push([X+nx*(drift-h),Y+ny*(drift-h)])
 }
 c.beginPath();for(const pt of l.concat(r.reverse()))c.lineTo(...pt);c.closePath();c.fillStyle=color;c.fill();
}
let ground=false;
const ghosts=[[],[]],dust=[[],[]],temp=canvas(540,540);
// Tạo sẵn bóng lơ lửng (0) và bóng chạm đất (1) để đối chiếu.
function inks(){
 for(let i=0;i<2;i++){
  const s=shade[i],w=s.width,h=s.height,im=pics[i+1];
  for(let a=0;a<2;a++){
   let f=canvas(w,h),g=f.getContext('2d',{willReadFrequently:true});
   g.drawImage(im,0,0,w,h);
   const rgba=g.getImageData(0,0,w,h),pix=rgba.data;
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    let j=4*(x+y*w);
    if(!pix[j+3])continue;
    const v=(pix[j]*.32+pix[j+1]*.45+pix[j+2]*.23)/255;
    const z=x/w,r=y/h;
    let edge=0;
    for(let offset of [-2,-2*w,-w+2])if((pix[j+4*offset+3]||0)<104)edge=.8;
    const m=v*v*.82+v*.12;
    pix[j]=6+52*m+edge*73;pix[j+1]=5+39*m+edge*59;pix[j+2]=18+93*m+edge*105;
    if(!a)pix[j+3]*=1-S(i?.39:.46,i?.73:.78,r+.044*sin(z*11)+.028*sin(z*21+r*14));
    else pix[j+3]*=1-.23*r;
   }
   g.putImageData(rgba,0,0);
   let fx=canvas(w,h),fc=fx.getContext('2d');fc.shadowBlur=12;fc.shadowColor='#8975df';fc.drawImage(f,0,0);fc.shadowBlur=0;fc.drawImage(f,0,0);
   ghosts[i][a]=fx;
   if(a===1)for(let n=0;n<1400;n++){
    let u=rn(n*4+1),v=rn(n*4+2);
    if(pix[4*(Math.floor(u*w)+w*Math.floor(v*h))+3]>170)dust[i].push([u,v,rn(9*n+79)])
   }
  }
 }
}
function loc(i,A,t){
 const a=A[i],k=a.h/340,h=a.h*(i?1.22:1.31),w=h*shade[i].width/shade[i].height;
 let x=a.x-w*a.ax-k*(i?(ground?102:78):(ground?61:48));
 let y=a.y-h-k*(ground?3:(i?26:30)+4*sin(t*2.46));
 return {i,k,x,y,h,w,ex:x+a.eye[0]*w,ey:y+a.eye[1]*h,cx:x+w*(i?.54:.57),cy:y+h*(i?.26:.42)}
}
function gustShape(a,t,str,dir,lit){
 const {i,k,x,y,h,w,ex,ey,cx,cy}=a;
 if(str<.001)return;
 c.save();c.globalAlpha=sm(str*1.45);
 const img=ghosts[i][+ground];
 glow(cx,cy,w*.89,h*.60,'126,86,227',.43+lit*.34);
 if(!ground){
  c.save();c.translate(cx,cy);c.scale(k,k);
  for(let j=0;j<19;j++){
   let r=rn(j+10),s=rn(j+3),X=-12-r*(i?35:61),Y=14+r*54;
   silk([X,Y,-145-s*50,Y+55*s,-42-r*157,135+s*28,74-r*58,166+sin(j)*35],(j<4?2:7+r*8),j<4?'#9681e7ac':j===7?'#55458389':'#0d0920bf',t,j*.28,13)
  }
  c.restore()
 }
 for(let n=0;n<32;n++){
  let u=(rn(5*n+1)+t*.52)%1;
  let xx=cx-(.1+rn(5*n+2)*.51)*w-50*k*u,yy=cy+(rn(n+3)*.58-.16)*h-u*58*k;
  c.save();c.translate(xx,yy);c.rotate(.5+.55*sin(t*2+n));c.scale(k,k);c.globalAlpha*=sin(u*PI)*.8;
  if(n%5===0)diamond(0,0,1.7,'#c9b6ff');else path('M0 0 Q-2 -5 1 -12 L3 -5Z','#120d24');
  c.restore();
 }
 if(str>.995)c.drawImage(img,x,y,w,h);
 else{
  const g=temp.getContext('2d');g.clearRect(0,0,540,540);g.drawImage(img,0,0);
  g.globalCompositeOperation='destination-in';
  g.beginPath();g.moveTo(0,0);
  for(let v=0;v<=img.width+3;v+=2){
    const z=v/img.width;
    const r=-.27+1.56*str+.05*sin(z*16+t*12)+.023*cos(z*46)+.08*sin(z*6+t*10)+.14*dir*(z-.5);
    g.lineTo(v,img.height*r)
  }
  g.lineTo(img.width+4,0);g.closePath();g.fillStyle='#fff';g.fill();
  g.globalCompositeOperation='source-over';c.drawImage(temp,0,0,img.width,img.height,x,y,w,h);
 }
 c.restore();
 const visible=S(i?.18:.35,i?.36:.53,str);
 if(visible<=.01)return;
 c.save();c.globalAlpha=visible;c.translate(ex,ey);c.scale(k,k);c.rotate(i?-.04:.17);
 const blink=1-.93*pow(max(0,cos(2.5*t-1.25)),140);
 glow(0,0,41,23,'151,102,255',.83*blink);
 c.scale(1,blink);c.shadowBlur=9;c.shadowColor='#d3aaff';
 path('M-17 -7 Q-8 -5 9 3 Q-1 8 -10 1Z','#ffffff');
 c.shadowBlur=0;
 path('M-9 -1 Q-28 -1 -45 -8 Q-21 2 -4 2Z','#b08cff99');c.restore();
}
// Các sợi khí và hạt mực bay từ dáng cũ tới dáng mới theo tiến độ p.
function drift(a,b,t,p){
 if(p<=0||p>=1)return;
 const k=(a.k+b.k)*.5,d=a.cx<b.cx?1:-1;
 const center=S(.09,.91,p);
 function flow(u,seed,height,spread){
  const q=clamp(u),z=sin(q*PI);
  const wind=sin(3*PI*q+seed+4*t)*18+12*cos(8*q+seed*.8-6*t);
  const x=lerp(a.cx,b.cx,q)+k*(cos(seed*5)*spread*(1-z*.59)+11*z*sin(4*q+seed));
  const y=lerp(a.cy,b.cy,q)+k*(height*(1-z*.65)+z*(-84+wind)+16*sin(6*q+seed));
  return [x,y]
 }
 const amount=fade(.02,.30,.68,.98,p);
 let [x,y]=flow(center,0,0,0);
 glow(x,y,161*k,101*k,'121,90,220',.46*amount);
 c.save();c.globalAlpha=amount;
 for(let j=0;j<75;j++){
  const r=rn(j+110),seed=rn(j+8)*6.28;
  const tail=S(.23+.20*r,.96,p),head=S(.06,.59+.19*r,p);
  const pts=[],th=[];
  for(let ii=0;ii<=32;ii++){
    const v=ii/32,u=lerp(tail,head,v);
    const [X,Y]=flow(u,seed,(rn(j+27)-.49)*176,107*r);
    pts.push([X,Y]);th.push(k*(j<16||j%9===0?.7+r*2:3+r*13)*pow(max(0,sin(v*PI)),.74))
  }
  ribbon(pts,th,j<16?'#a591f199':j<28?'#49307da8':j%9===0?'#9281e6ae':j%4===0?'#241b41b3':'#090717e5');
 }
 c.restore();
 for(let n=0;n<min(dust[a.i].length,dust[b.i].length,290);n++){
  const [sx,sy,v]=dust[a.i][n],[tx,ty]=dust[b.i][n];
  const u=S(.05+.32*(1-sy)+v*.065,.57+ty*.29+.09*v,p);
  const rad=sin(PI*u);
  if(rad<.01)continue;
  const bend=40*cos(3*PI*u+TAU*v)+26*sin(10*u+n);
  const X=lerp(a.x+sx*a.w,b.x+tx*b.w,u),Y=lerp(a.y+sy*a.h,b.y+ty*b.h,u)+k*rad*(bend-136);
  const L=(6+v*30)*k*rad;
  c.save();c.globalAlpha=sm(rad*3)*(.4+.55*v);c.translate(X,Y);c.rotate(d*(.42*(2*u-1)+.28*cos(7*u+n)));c.scale(d,1);
  ribbon([[-L,0],[-L*.12,-1],[L*.3,0]],[0,k*(.6+3*v),0],n%8===0?'#c1aeff':n%5===0?'#584299':'#080717');c.restore();
 }
}
function spirit(A,t,from,p){
 const a=loc(from,A,t),b=loc(1-from,A,t),dir=from?-1:1;
 gustShape(a,t,1-S(0,.418,p),dir,fade(0,.08,.14,.3,p));
 gustShape(b,t,S(.56,.978,p),-dir,fade(.62,.8,.84,1,p));
 drift(a,b,t,p)
}
function actor(a,i,t,rim){
 let img=pics[i+1],h=a.h,w=h*img.width/img.height;
 const dx=a.x-w*a.ax,y=a.y-h;
 if(rim>.01){
  c.save();c.globalAlpha=rim*.85;c.shadowColor='#9468ff';c.shadowBlur=22*a.h/330;
  c.drawImage(light[i],dx-2,y-2,w+4,h+4);c.restore()
 }
 c.drawImage(img,dx,y,w,h);
}
function emblem(x,y,k){
 c.save();c.translate(x,y);c.scale(k,k);
 c.beginPath();c.arc(0,0,35,.95,TAU-.25);c.strokeStyle='#c7b3ff';c.lineWidth=1.4;c.stroke();
 path('M-12 -27C-43 -9 -25 32 8 27C-18 22 -24 -10 -12 -27','#cdbbff');
 eyes(6,0,.64,1,0,1,false);diamond(27,21,4,'#e9d4ac');c.restore()
}
function paint(t,from,p,wide=false,slow=false){
 p=clamp(p);const to=1-from,A=wide?field:close;
 const exit=1-S(.015,.26,p),enter=S(.66,.91,p),arrival=fade(.5,.68,.74,1,p);
 c.drawImage(night,0,0);
 for(let i=1;i<47;i++){
  let x=(rn(i)*1340+sin(t*.47+i)*16),y=420-((rn(i+5)*430+t*9)%380);
  glow(x,y,4,4,'204,190,233',.2+.18*sin(t*2+i))
 }
 if(wide){
  for(let [i,x,y,h] of [[3,790,520,132],[4,1097,525,214],[5,940,435,169]]){
   let im=pics[i],w=im.width/im.height*h;
   glow(x,y,w*.6,21,'0,0,0',.88);c.drawImage(im,x-w/2,y-h,w,h);
  }
 }

 for(const a of A){let k=a.h/340;glow(a.x,a.y,182*k,24*k,'0,0,0',.8);ellipse(a.x,a.y,103*k,10*k,'#06081266')}
 spirit(A,t,from,p);
 for(const [i,a] of A.entries()){
  let amt=i===from?exit:enter;
  actor(a,i,t,amt*.21+arrival*.32*(i===to?1:0));

 }
 for(const [i,a] of A.entries()){
  const hot=i===from?exit:enter;
  c.save();c.shadowColor='#000';c.shadowBlur=6;
  label(a.name,a.x,wide?624:640,wide?26:29,hot>.45?'#f5edff':'#b5b9c6');
  if(hot>0){
   c.globalAlpha=hot;const xx=a.x,yy=wide?658:677;
   stroke([[xx-105,yy-6],[xx-52,yy-6]],1,'#bbaaff');stroke([[xx+52,yy-6],[xx+105,yy-6]],1,'#bbaaff');
   label('Dạ Hành',xx,yy,19,'#d4baff')
  }c.restore();
 }
 emblem(80,71,.95);label('Quỷ Ảnh',136,79,54,'#ffeece','left','Cormorant SC',700);
 label('DẠ HÀNH',140,109,17,'#c3b7e7','left');
 let stamp=(ground?'B   Chạm đất':'A   Lơ lửng')+(slow?'  ·  ×0,35':wide?'  ·  Toàn sân':'');
 c.save();c.shadowBlur=6;c.shadowColor='#000';
 diamond(1222,65,5,'#d3b77e');label(stamp,1198,73,21,'#e0d8c9','right');c.restore()
}
let ready=false;
async function init(){
 pics=await Promise.all(src.map(async u=>{let i=new Image();i.src=u;await i.decode();return i}));
 await Promise.all([document.fonts.load('600 20px "Be Vietnam Pro"','Huyết Luyện Dạ Hành 0'),document.fonts.load('700 54px "Cormorant SC"','Quỷ Ảnh')]);
 prep();inks();ready=true;paint(0,0,0);
}
let t=0,from=0,start=null,last=0,stay=1.5,auto=true,slow=false,wide=false,paused=false,duration=.86;
function frame(ms){
 let dt=last?Math.min(.09,(ms-last)/1000):0;last=ms;
 if(!paused){
   t+=dt*(slow?.35:1);
   if(auto&&start===null&&t>=stay)start=t;
   let p=start===null?0:(t-start)/duration;
   if(p>=1){from=1-from;start=null;stay=t+(slow?.55:1.58);p=0}
   paint(t,from,p,wide,slow)
 }
 requestAnimationFrame(frame)
}
function toggle(id,value){$(id).setAttribute('aria-pressed',String(value));return value}
function pause(v){paused=v;$('pause').textContent=v?'Tiếp tục':'Tạm dừng'}
function move(){if(start===null)start=t;pause(false)}
$('pause').onclick=()=>pause(!paused);
$('auto').onclick=()=>{auto=toggle('auto',!auto);if(auto)pause(false)};
$('speed').onclick=()=>{slow=toggle('speed',!slow);pause(false)};
$('wide').onclick=()=>{wide=toggle('wide',!wide);paint(t,from,start===null?0:(t-start)/duration,wide,slow)};
$('again').onclick=move;
cv.onclick=e=>{let x=e.offsetX/cv.clientWidth*1280;const A=wide?field:close;let id=abs(A[0].x-x)<abs(A[1].x-x)?0:1;if(id!==from){auto=toggle('auto',false);move()}};
function mode(v){ground=v;toggle('rise',!v);toggle('stand',v);paint(t,from,start===null?0:(t-start)/duration,wide,slow)}
$('rise').onclick=()=>mode(false);$('stand').onclick=()=>mode(true);
init().then(()=>{requestAnimationFrame(frame)});
