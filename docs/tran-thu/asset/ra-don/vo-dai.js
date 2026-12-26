'use strict';
const {units,clips,borrow,draw,phantom,eyes}=PoIMotion;
const $=id=>document.getElementById(id),c=$('arena').getContext('2d');
const PI=Math.PI, {sin,cos,min,max}=Math;
const sources=Object.fromEntries(Object.entries(units).map(([k,v])=>[k,v.file]));
Object.assign(sources,{huyetluyen_the:'huyetluyen_the.png','mavu-air':'mavu-air.webp',pillar:'pillar.svg',bg:'bg1.jpg'});
const imgs={},stages=[],groups=[],groupTitles=['Tướng','Mê Vụ','Tinh anh','Boss'];
for(const id of Object.keys(units)){
 const u=units[id],list=[];
 const add=(label,steps,params={})=>{
  let elapsed=0;
  const seq=steps.map(([k,ms])=>{
   const clip=clips[k],start=elapsed;elapsed+=ms||clip.end;
   return {key:k,start,end:elapsed}
  });
  const marks=seq.flatMap(n=>clips[n.key].marks.map(m=>m+n.start));
  const sc={id,u,label,seq,marks,end:elapsed,idx:stages.length,group:groups.length,...params};
  list.push(sc);stages.push(sc)
 };
 for(const v of Object.values(clips)){
  if(v.id!==id||['ks1','ks2','pulse'].includes(v.code))continue;
  if(id==='quyanh'&&['self','th','echo'].includes(v.code))continue;
  if(v.style==='urge'){add(v.label,[[v.key,320],['voanh.atk']]);continue}
  add(v.label,[[v.key]])
 }
 if(id==='quyanh'){
  add('Như Ảnh · Hai đích',[['quyanh.na'],['voanh.atk'],['voanh.atk']],{second:true});
  add('Như Ảnh · Cùng đích, nhát sau 50%',[['quyanh.na'],['voanh.atk'],['voanh.atk']],{second:true,same:true});
  for(const [enemy,x] of Object.entries(units))if(x.side<0){
   add('Bóng đánh lại · '+x.title,[['quyanh.self',420],[enemy+'.atk']],{enemy,self:true})
  }
  for(const key of Object.values(borrow)){
   const v=clips[key];add('Tuỳ Hình · '+v.label,[['quyanh.th'],[key]],{enemy:v.id,copy:true})
  }
 }
 if(id==='bachda')add('Thao Túng · Đổi đích Vỏ Sương',[['bachda.tt'],['giaptrung.vo']],{puppet:true});
 if(id==='lukhach')add('Đòn nặng · Bị Thao Túng',[['lukhach.dn']],{redirect:true});
 groups.push({id,name:u.title,list})
}
const ms0=175,ms1=380;
let current=0,clock=0,playing=true,whole=false,repeat=false,rate=0,ready=false;
const speeds=[1,.5,.25,1.5];
function sprite(id,x,y,h,alt=false,props={}){
 const rig=alt?id==='mavu'?'mavu-air':id+'_the':id;
 const img=imgs[rig];
 return {id,rig,img,x,y,h,w:h*img.naturalWidth/(img.naturalHeight||1),eye:eyes[id],...props}
}
function layout(sc,wide){
 const {id,enemy,seq}=sc,code=clips[seq[0].key].code,side=sc.u.side,scale=wide?.63:1;
 const QA=id==='quyanh',E=enemy||'lukhach';
 const form=(id,x,y,alt=false,back=false)=>{
  const u=units[id],v=id==='pillar'?.32:u.scale;
  const hh=wide?v*720:(v*713+115);
  let h=hh*(back?.88:1);
  if(id==='mavu')h=min(h,wide?262:307);
  if(id==='devourer')h*=.87;
  const s=sprite(id,x,y-(['quynha','lucthiem'].includes(id)?53*scale:0),h,alt);
  if(id==='mavu')s.x=min(s.x,1269-s.w/2);
  return s
 };
 const scene=[],arr=(...xs)=>{for(const item of xs)if(!scene.includes(item))scene.push(item)};
 const boss=['drake','devourer','mavu'].includes(E),air=id==='mavu'&&['block','dive','land'].includes(code);
 const main=QA?'voanh':id,def=id==='huyetluyen'&&['guard','wall','cong'].includes(code);
 const left=side===1;
 const x0=left?(wide?352:303):(wide?943:966);
 let a=form(main,x0,542,air||def);
 const line=(list,left)=>{
  const spots=left?[[426,557],[192,521],[317,422]]:[[851,557],[1103,510],[991,431]];
  return list.map((k,i)=>form(k,...spots[i],false,i===2))
 };
 const foes=line(left?[E,'quynha','phonglinh']:['huyetluyen','voanh','lucthiem'],!left);
 const many=['quake','volcano','cyclone','gale','fog','dive','storm','spread','lotus'].includes(clips[seq.at(-1).key].style);
 let other=left?form(E,boss?967:948,543):form('huyetluyen',308,542);
 if(many||sc.second||wide&&!boss){
  if(!boss){arr(...foes);other=foes[0]}
  else {arr(other);if(many)arr(form('giaptrung',708,572))}
 }
 let ts=many?scene.slice():[other],ally;
 arr(a,other);
 if(id==='lucthiem'&&['armor','pair','team','return'].includes(code)||id==='bachda'&&code==='heal'||QA&&code==='shift'){
  scene.length=0;a=form(main,218,492);ally=form('huyetluyen',561,552);
  ts=code==='pair'?[other,ally]:code==='team'?[ally,a,form('voanh',840,438,false,true)]:[ally];
  if(code==='return'){a=ally;ts=[other]}
  arr(a,...ts);if(!ts.includes(other)&&code!=='team'&&wide)arr(other)
 }
 if(id==='bachda'&&code==='tt'){
  scene.length=0;
  const first=form(sc.puppet?'giaptrung':'lukhach',923,440);
  const next=form(sc.puppet?'voanh':'misthound',620,560);
  ts=[first,next];arr(a,...ts)
 }
 if(sc.redirect){scene.length=0;ts=[form('misthound',645,517)];arr(a,...ts)}
 if(code==='vo'||sc.copy&&sc.enemy==='giaptrung'){
  scene.length=0;
  const mate=form(sc.copy?'huyetluyen':'lukhach',sc.copy?540:686,515);
  ts=[a,mate];arr(a,mate);if(sc.copy)arr(other)
 }
 if(id==='mavu'&&code==='block'){const rock=form('pillar',638,536);ts=[rock];arr(rock)}
 if(['stone','mist','rage','stance','scales','digest','twin','urge'].includes(clips[seq[0].key].style))ts=[a];
 if(id==='devourer'&&code==='release')ts=[other];
 if(wide&&!sc.redirect&&!sc.puppet){
  if(left&&!QA&&scene.filter(v=>v.x<610).length===1){
   arr(form(main==='huyetluyen'?'voanh':'huyetluyen',180,544),form(main==='lucthiem'?'bachda':'lucthiem',270,377,false,true))
  }else if(!left&&['giaptrung','quynha','lukhach','phonglinh'].includes(id)&&code!=='vo'){
   arr(form('misthound',1110,525),form('phonglinh',1010,371,false,true))
  }
 }
 return {a,ts,other,scene:scene.sort((a,b)=>a.y-b.y)}
}
function txt(text,x,y,size,color,align='left',font='Be Vietnam Pro',weight=600){
 c.save();c.fillStyle=color;c.font=weight+' '+size+'px "'+font+'"';c.textAlign=align;
 c.shadowBlur=5;c.shadowColor='#06050c';c.fillText(text,x,y);c.restore()
}
function diamond(x,y,k,col){
 c.save();c.translate(x,y);c.rotate(PI*.25);c.fillStyle=col;c.fillRect(-k,-k,k*2,k*2);c.restore()
}
function panel(){
 const bg=imgs.bg;c.drawImage(bg,0,72,1536,864,0,0,1280,720);
 const g=c.createLinearGradient(0,0,0,720);
 for(const [p,s] of [[0,'#070715ef'],[.25,'#15112650'],[.52,'#0e101c17'],[.74,'#09091940'],[.86,'#0a0b18c9'],[1,'#090811']])g.addColorStop(p,s);
 c.fillStyle=g;c.fillRect(0,0,1280,720)
}
function standing(v,t,alpha=1,jolt=0){
 const w=v.w,h=v.h,x=v.x+jolt,y=v.y+(['quynha','phonglinh','lucthiem'].includes(v.id)?4*sin(t*.003):0);
 c.save();c.globalAlpha=alpha;c.drawImage(v.img,x-w/2,y-h,w,h);c.restore()
}
function renderAt(index,elapsed,wide=whole,labels=true){
 const sc=stages[index],{u,label,id,seq,marks}=sc;
 const time=min(sc.end+ms1,elapsed),node=seq.find(n=>n.end>time)||seq.at(-1);
 const {a,ts,other,scene}=layout(sc,wide),clip=clips[node.key],t=time-node.start,on=t>=0&&t<clip.end;
 const s=clip.style,qa=id==='quyanh',isLast=node===seq.at(-1);
 let source=a,targets=ts;
 const first=seq[0]===node;
 if(sc.copy||sc.self){
  if(first)targets=[other];
  else{
   const hh=min(other.h,sc.self?300:227);
   source=sprite(other.id,sc.self?other.x+other.w*.18:a.x+126,sc.self?other.y-49:a.y-110,hh,false,{ghost:true,flip:!!sc.copy})
  }
 }
 if(sc.puppet&&!first){source=ts[0];targets=[ts[1]]}
 if(qa&&clip.id==='voanh')targets=[sc.second&&isLast&&!sc.same?scene.find(x=>x.id==='quynha'):other];
 if(s==='stance'&&t>=clip.impact)source=sprite(a.id,a.x,a.y,a.h,clip.code==='bh');
 if(id==='mavu'&&['dive','land','block'].includes(clip.code)&&t>=clip.impact)source=sprite(a.id,min(940,a.x),a.y,a.h);
 if(s==='rise'&&t>=clip.impact)source=sprite(a.id,a.x,a.y-(on?0:a.h*.35),a.h,true);
 if(s==='land'&&t<0)source={...a,y:a.y-a.h*.35};
 const age=time-(marks.filter(v=>v<=time).at(-1)??-500);
 const hit=!['prey','copy','shift','urge','twin','shell','armor','stance','stone','mist','suture','master','lotus','team','rise','free','devour','digest','scales'].includes(s);
 const q=age/217;
 const shake=hit&&q<1?sin(q*17)*(1-q)**2*(clip.impact>=350?7:3):0;
 c.save();c.translate(shake,shake*.32);
 panel();
 for(const v of scene){
  const h=v.h;
  c.save();c.translate(v.x,v.y);c.scale(1,.135);
  const d=c.createRadialGradient(0,0,0,0,0,v.w*.58);
  d.addColorStop(0,'#03030bc7');d.addColorStop(1,'#05041000');c.fillStyle=d;c.fillRect(-v.w,-v.w,2*v.w,2*v.w);c.restore();
  if(v===a||targets.includes(v)){
   c.strokeStyle=v===a?'#ffdb9370':clip.color+'72';c.lineWidth=1.5;c.beginPath();
   c.ellipse(v.x,v.y,min(v.w*.49,h*.54),max(6,h*.046),0,0,2*PI);c.stroke()
  }
 }
 if(qa&&s!=='shift'&&(s!=='twin'||!on)&&!sc.self)phantom(c,a,[a.x-a.w*.2,a.y-a.h*.09],1.18,.91);
 if(qa&&s==='shift'&&!on){
  const host=t<0?a:ts[0];phantom(c,host,[host.x-host.w*.2,host.y-host.h*.12],1.13,1)
 }
 const behind=s==='shift'||s==='twin'||s==='self';
 if(behind&&on)draw(c,node.key,source,targets,t,{pass:'fx'});
 if(sc.self&&!first&&on)draw(c,node.key,source,targets,t,{pass:'body'});
 const actorOn=on&&(!qa&&s!=='finish'||clip.id==='voanh');
 for(const v of scene){
  if(v===source&&actorOn||v===a&&source!==a&&!qa&&!sc.puppet)continue;
  if(v===other&&(s==='devour'&&t>=0||s==='free'&&t<clip.end))continue;
  const j=hit&&targets.includes(v)&&q<1?Math.sign(v.x-source.x)*v.h*.082*sin(PI*q):0;
  standing(v,time,v===a&&s==='prey'&&t>=clip.end?.28:1,j)
 }
 if(actorOn||sc.copy&&!first&&on){
  if(!draw(c,node.key,source,targets,t,{pass:'body'}))standing(source,time)
 }else if(source!==a&&!qa&&!sc.puppet)standing(source,time);
 if(on&&!behind)draw(c,node.key,source,targets,t,{pass:'fx'});
 if(sc.second&&isLast&&t>=55)draw(c,'quyanh.echo',a,targets,t-55);
 c.restore();
 if(!labels)return;
 const cat=groupTitles[sc.group<=4?0:sc.group<9?1:sc.group<11?2:3];
 const right=u.side<0&&ts.length>1,align=right?'right':'left';
 diamond(right?1221:59,50,6,'#efc68a');txt(cat.toUpperCase()+'    /    '+u.title.toUpperCase(),right?1201:79,58,21,'#eccb96',align);
 txt(label,right?1231:49,122,label.length>32?38:46,'#fff3df',align,'Be Vietnam Pro',800);
 txt(('0'+(index+1)).slice(-2)+'   /   '+stages.length,right?54:1226,64,24,'#ead5b0',right?'left':'right');
 const p=max(0,min(1,time/sc.end));
 c.fillStyle='#b9bfd04c';c.fillRect(54,648,1172,3);c.fillStyle='#f6d396';c.fillRect(54,648,p*1172,3);
 for(const v of marks)diamond(54+v/sc.end*1172,649,6,v<=time?'#fff2c9':'#b58755');
 diamond(54+p*1172,649,5,'#ffebc1');
 txt(wide?'Toàn sân':'Cận cảnh',54,691,19,'#d0cbd5');
 txt('Mốc diễn hoạt   '+marks.map(x=>x+'').join('  ·  ')+' ms',1225,691,19,'#d0cbd5','right')
}
function toggle(id,on){$(id).setAttribute('aria-pressed',String(on))}
function choose(i){
 current=(i+stages.length)%stages.length;clock=0;
 const sc=stages[current],list=groups[sc.group].list;
 $('who').value=sc.group;$('mobile').replaceChildren();$('buttons').replaceChildren();
 for(const v of list){
  $('mobile').add(new Option(v.label,v.idx));
  const b=document.createElement('button'),n=document.createElement('span');
  n.textContent=String(v.idx+1).padStart(2,'0');b.append(n,v.label);b.onclick=()=>{choose(v.idx);pause(false)};
  b.setAttribute('aria-pressed',String(v.idx===current));$('buttons').append(b)
 }
 const act=$('buttons').querySelector('[aria-pressed=true]');
 if(act)$('buttons').scrollTop=act.offsetTop-80;
 $('mobile').value=current;
 $('seek').max=sc.end;
 if(ready)refresh()
}
function refresh(){renderAt(current,clock-ms0);$('seek').value=max(0,clock-ms0)}
function pause(x){playing=!x;$('play').textContent=x?'Phát':'Dừng'}
$('prev').onclick=()=>{choose(current-1);pause(false)};
$('next').onclick=()=>{choose(current+1);pause(false)};
$('who').onchange=()=>{choose(groups[+$('who').value].list[0].idx);pause(false)};
$('mobile').onchange=()=>{choose(+$('mobile').value);pause(false)};
$('seek').oninput=()=>{pause(true);clock=+$('seek').value+ms0;refresh()};
$('play').onclick=$('arena').onclick=()=>pause(playing);
$('wide').onclick=()=>{toggle('wide',whole=!whole);refresh()};
$('loop').onclick=()=>toggle('loop',repeat=!repeat);
$('rate').onclick=()=>{rate=(rate+1)%speeds.length;$('rate').textContent='×'+String(speeds[rate]).replace('.',',')};
document.addEventListener('keydown',e=>{
 if(['SELECT','BUTTON','INPUT'].includes(e.target.tagName))return;
 if(e.code==='Space'){e.preventDefault();pause(playing)}
 if(e.code==='ArrowRight')$('next').click();
 if(e.code==='ArrowLeft')$('prev').click()
});
let last;
function tick(now){
 if(playing){
  clock+=min(88,now-(last??now))*speeds[rate];
  if(clock>stages[current].end+ms0+ms1)choose(repeat?current:current+1);
  refresh()
 }
 last=now;requestAnimationFrame(tick)
}
async function load(){
 await Promise.all(Object.entries(sources).map(async([id,file])=>{
  const im=new Image();im.src=window.SPRITES?.[file]||'../../../../games/tran-thu/'+file;
  try{await im.decode()}catch{throw Error('Thiếu '+file+' · Xem hướng dẫn đóng gói với bản #58.')}
  imgs[id]=im
 }));
 await Promise.all([document.fonts.load('800 30px "Be Vietnam Pro"','Địa Hỏa'),document.fonts.load('600 20px "Be Vietnam Pro"','Vô Ảnh')]);
 $('status').hidden=true;$('app').hidden=false;$('sum').textContent='· '+stages.length+' cảnh';
 groups.forEach((g,i)=>$('who').add(new Option(g.name,i)));
 ready=true;choose(0);
 if(!window.capture)requestAnimationFrame(tick)
}
load().catch(e=>{$('status').textContent=e.message;console.error(e)});
