// Bảng vẽ độc lập. Một đơn vị = 1 px ở 568 × 320. Mọi nét đều lấy mẫu theo thời gian, tua được.
const c=document.querySelector('canvas'), g=c.getContext('2d');
const W=568,H=320, tau=2*Math.PI;
g.scale(c.width/W,c.height/H);
const red='#ff325b',pink='#ff9cb6',white='#fff7e6',gold='#ffd455',mint='#54ffbc',
  blue='#68dcff',violet='#cd9aff',jade='#65f9ea',ink='#0b101e',orange='#ff8646';
const clamp=x=>Math.min(1,Math.max(x,0)),mix=(a,b,q)=>a+(b-a)*q,
  ease=q=>q*q*(3-2*q), lerp=([x,y],[a,b],q)=>[mix(x,a,q),mix(y,b,q)];
let now=0;
const at=(start,ms)=>clamp((now-start)/ms);
function during(start,ms,fn){const q=at(start,ms);if(q>0&&q<1)fn(q)}
function layer(a,fn){if(a<=0)return;g.save();g.globalAlpha*=clamp(a);fn();g.restore()}
function line(points,color,w=1,blur=0,dash=[]){
  g.save();g.beginPath();g.lineCap='round';g.lineJoin='round';g.setLineDash(dash);
  g.strokeStyle=color;g.lineWidth=w;g.shadowColor=color;g.shadowBlur=blur*2;
  points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.restore();
}
function ellipse(x,y,rx,ry,col,w=1,fill=false){
  g.beginPath();g.ellipse(x,y,rx,ry,0,0,tau);
  if(fill){g.fillStyle=col;g.fill()}else{g.strokeStyle=col;g.lineWidth=w;g.stroke()}
}
function halo([x,y],r,col){
  const a=g.createRadialGradient(x,y,0,x,y,r);
  a.addColorStop(0,col);a.addColorStop(.3,col+'80');a.addColorStop(1,col+'00');
  g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r);
}
function star([x,y],r,col){
  halo([x,y],r*1.6,col);line([[x-r,y],[x+r,y]],white,1.3);
  line([[x,y-r],[x,y+r]],white,1.3);ellipse(x,y,r*.24,r*.24,white,0,true);
}
function box(x,y,w,h,col,border,r=5){
  g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,r);g.fillStyle=col;g.fill();
  if(border){g.strokeStyle=border;g.lineWidth=1.2;g.stroke()}
}
function text([x,y],txt,col,size=13){
  g.font='bold '+size+'px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';
  g.lineJoin='round';g.strokeStyle='#060812';g.lineWidth=3;g.strokeText(txt,x,y);g.fillStyle=col;g.fillText(txt,x,y);
}
// Điểm neo mắt, thân, chân và khoảng trống dành cho biểu tượng ở từng cảnh chụp.
const Huy={head:[248,149],body:[250,194],foot:[250,237],pin:[250,80]},
 Luc={head:[130,102],body:[131,135],foot:[131,184],pin:[78,87]},
 Da={head:[211,111],body:[211,149],foot:[210,186],pin:[210,61]},
 Giap={head:[306,207],body:[318,217],foot:[318,237],pin:[318,113]},
 Lu={head:[397,178],body:[398,205],foot:[398,237],pin:[398,94]},
 Gio={head:[476,182],body:[478,204],foot:[477,237],pin:[477,84]},
 Rong={head:[353,128],body:[390,169],foot:[398,237],pin:[300,103]},
 An={head:[183,160],body:[170,195],foot:[170,237],pin:[95,147]},
 Thon={head:[398,132],body:[398,167],foot:[398,237],pin:[398,115]};
const bich=[Giap,Lu,Gio],ta=[Luc,Da,Huy],hand=[226,133];
function base(u,col,r=26){
  const [x,y]=u.foot;
  ellipse(x,y,r+1,7,ink,3);ellipse(x,y,r,6,col,2);ellipse(x,y,r-5,4,col+'88',1);
  for(let s of [-1,1])line([[x+s*(r-4),y-3],[x+s*r,y],[x+s*(r-4),y+3]],white,1.4);
}
function burst(p,col,q,n=12,r=32){
  if(q>=1)return;
  layer(1-q,()=>{
    const d=1-(1-q)**3;halo(p,r*(1-q)+1,col);
    ellipse(...p,r*d,r*d,col,2*(1-q)+.4);
    for(let i=0;i<n;i++){
      const a=tau*i/n+.4,off=t=>[p[0]+Math.cos(a)*t,p[1]+Math.sin(a)*t];
      const len=r*(.72+.49*Math.sin(13*i)**2);
      line([off(len*d*.65),off(len*d+2)],i%3?col:white,1.6);
    }
  });
}
function to(a,b,q,bow=0){
  const [x,y]=lerp(a,b,q);return [x,y-bow*4*q*(1-q)];
}
function comet(a,b,q,col,bow=0){
  for(let k=8;k>0;k--)layer(1-k/9,()=>line([to(a,b,clamp(q-k*.034),bow),to(a,b,clamp(q-(k-1)*.034),bow)],col,5-k*.45,4));
  star(to(a,b,q,bow),7,col);
}
function number(u,str,col,start,hold=850){
  during(start,hold,q=>{
    const [x,y]=u.foot;
    layer(Math.min(q*10,(1-q)*6),()=>{
      const pos=[x,y+28-10*(1-(1-q)**3)];
      box(...pos,Math.max(37,str.length*8+11),20,'#080b14ef',col,7);
      text(pos,str,col,14);
    });
  });
}
function bolt(a,b,q,col=gold,bow=0){
  const points=[a],phase=Math.floor(q*6);
  for(let i=1;i<=16;i++){
    const t=i/16, [x,y]=to(a,b,t,bow);
    const j=(i===16?0:Math.sin(i*96+phase*14)*6);
    const pt=[x+j*.63,y+j];
    if(i%5===0)line([pt,[x+j*2,y-4],[x+12,y-12+j]],col,1,3);
    points.push(pt);
  }
  line(points,col,3.4,6);line(points,white,1.3);
}
function shield([x,y],col,r=23){
  const pt=[[0,-1],[-.85,-.65],[-.72,.32],[0,1],[.72,.32],[.85,-.65],[0,-1]].map(([a,b])=>[x+r*a,y+r*b]);
  line(pt,col,2.4,5);g.beginPath();pt.forEach(p=>g.lineTo(...p));g.fillStyle=col+'3d';g.fill();
  line([[x,y-r*.65],[x,y+r*.68]],white,1.3);
}
// Tranh đường nét ở hệ toạ độ 24 × 24, không dùng emoji hay font biểu tượng.
const icons={
  'Lôi':'M3 -10 L-8 2 H-1 L-4 10 L8 -3 H1 Z',
  'Thuỷ':'M0 -10 C-15 7 -3 11 0 9 C12 8 7 -1 0 -10 Z M-4 2 Q-4 6 0 6',
  'Mộc':'M-6 6 Q-10 -6 8 -9 Q10 7 -6 6 L3 -4 M-6 6 L-9 10',
  'Hoả':'M0 10 C-11 9 -10 1 -6 -4 L-4 0 Q0 -4 -2 -10 Q6 -7 5 0 L8 -3 Q12 8 0 10 Z M0 9 Q-3 6 1 2 L3 8',
  'Thổ':'M-9 6 L-2 -8 L2 -2 L5 -5 L10 6 Z M-6 9 H7 M-5 0 L-1 2 L2 -2',
  'Phong':'M-10 -4 H3 C10 -4 7 -12 3 -8 M-8 0 H7 Q11 0 9 -4 M-10 4 H1 C9 4 5 12 1 8',
  'Kim':'M-9 -4 L-5 -9 H5 L9 -4 L0 10 Z M-9 -4 H9 M-4 -4 L0 9 L4 -4',
  eye:'M-10 0 Q0 -12 10 0 Q0 12 -10 0 M-3 0 A3 3 0 1 0 3 0 A3 3 0 1 0 -3 0',
  control:'M-10 -6 L9 -9 M-7 -6 V3 M0 -7 V0 M7 -8 V3 M-7 3 L0 8 L7 3',
  lock:'M-9 -7 L0 -10 L9 -7 L7 4 L0 10 L-7 4 Z M-4 -4 L4 4 M4 -4 L-4 4',
  stun:'M0 -10 L3 -3 L10 -2 L5 3 L6 10 L0 6 L-7 10 L-5 3 L-10 -2 L-3 -3 Z',
  drum:'M-9 -4 Q0 -12 9 -4 V5 Q0 12 -9 5 Z M-9 -4 Q0 3 9 -4 M-8 -2 L-3 6 L0 0 L4 6 L8 -2',
  target:'M-10 0 H-4 M10 0 H4 M0 -10 V-4 M0 10 V4 M-7 0 A7 7 0 1 0 7 0 A7 7 0 1 0 -7 0',
  plus:'M0 -8 V8 M-8 0 H8',cut:'M-8 -8 L8 8 M-8 8 L8 -8',
  fast:'M-9 3 L0 -4 L9 3 M-9 -3 L0 -10 L9 -3 M-9 9 L0 2 L9 9',
  slow:'M-9 -3 L0 4 L9 -3 M-9 3 L0 10 L9 3 M-9 -9 L0 -2 L9 -9',
  crack:'M-8 -9 H0 L-4 0 H2 L-2 10 M5 -9 L1 -3 H8 L3 9',
  blade:'M-8 8 L6 -9 L10 -10 L9 -4 L-6 9 Z M-9 1 L-2 9',
  turn:'M-8 -3 A9 9 0 1 1 -7 6 M-10 -10 L-8 -2 L-1 -5',
  skull:'M-5 9 V5 C-14 0 -9 -9 0 -9 C9 -9 14 0 5 5 V9 Z M-5 -2 L-3 0 M5 -2 L3 0 M0 6 V9',
  chain:'M-2 4 L-5 7 Q-11 10 -9 3 L-4 -2 Q1 -4 1 0 M2 -4 L5 -7 Q11 -10 9 -3 L4 2 Q-1 4 -1 0 M-4 4 L4 -4'
};
function glyph([x,y],name,col,r=11){
  g.save();g.translate(x,y);g.scale(r/11,r/11);g.lineCap=g.lineJoin='round';
  const path=new Path2D(icons[name]);g.lineWidth=4;g.strokeStyle=ink;g.stroke(path);
  g.lineWidth=2;g.strokeStyle=col;g.stroke(path);g.restore();
}
function badge(pos,name,col,r=14,seal=false){
  const [x,y]=pos;halo(pos,r*1.65,col);
  ellipse(x,y,r,r,ink,0,true);ellipse(x,y,r,r,col,1.6);
  if(seal)for(let i=0;i<4;i++){
    const a=i*tau/4;ellipse(x+r*Math.cos(a),y+r*Math.sin(a),2,2,white,0,true);
  }
  glyph(pos,name,col,r*.8);
}
