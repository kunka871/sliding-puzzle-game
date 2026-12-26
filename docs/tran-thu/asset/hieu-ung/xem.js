const $=q=>document.querySelector(q), boards={}, groups=[...new Set(scenes.map(s=>s.group))];
let current=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,auto=true;
const note=$('#note').textContent;
const nav=$('nav'),list=$('aside'),range=$('input'),output=$('output');
function protect(id){
  // Che nét tại HUD theo đúng hình hộp của sân mẫu. Trong game chỉ cần đặt HUD ở lớp cao hơn.
  const normal=[[280,144,77,46],[359,123,78,46],[439,113,77,60]];
  const enemies={
    drake:[[318,39,160,44],[386,82,22,15]],nuot:[[330,29,135,64]],giam:[[287,14,222,80]],
    cho:[normal[0],[359,94,78,61],normal[2]]
  };
  const allies=['va','an'].includes(id)?[[137,133,66,15]]:id==='giam'?[]:[[209,106,82,17],[217,123,66,17]];
  for(const [x,y,w,h] of [[115,0,319,44],[97,59,68,18],[113,77,35,16],[176,86,68,17],...allies,...(enemies[id]||normal)]){
    g.beginPath();g.rect(0,0,W,H);g.rect(x,y,w,h);g.clip('evenodd');
  }
}
function paint(index,ms){
  const s=scenes[index];now=ms;
  g.drawImage(boards[s.board],0,0,W,H);g.save();protect(s.board);s.draw();g.restore();
  if(s.name==='Thao Túng'||s.name==='Chờ hành động'||s.name==='Giật dây')intent(s.name==='Thao Túng'?520:0,s.name==='Giật dây');
  if(s.name==="Bạch Dạ gục")intent(0,false);
  const fill=g.createLinearGradient(0,265,0,320);fill.addColorStop(0,'#06091500');fill.addColorStop(1,'#080915');
  g.fillStyle=fill;g.fillRect(0,265,568,55);
  g.textBaseline='middle';g.textAlign='left';g.fillStyle=gold;g.font='bold 16px Arial';g.fillText(s.name,16,284);
  g.font='13px Arial';g.fillStyle=white;g.fillText(s.tip,16,305,537);
  g.textAlign='right';g.fillStyle='#cec4b3';g.font='bold 11px Arial';g.fillText(s.group.toUpperCase()+'   /   '+String(index+1).padStart(2,'0'),551,284);
}
function view(){
  paint(current,now);
  range.value=Math.round(now);
  output.value=Math.round(now)+' ms';
  $('#play').textContent=playing?'Dừng':'Phát';
}
function choose(index,ms=0){
  current=(index+scenes.length)%scenes.length;
  const s=scenes[current];now=ms;range.max=s.length;
  const preview=current>=firstChoice;
  $('#hint').hidden=!preview;
  if(preview)playing=false;
  c.setAttribute('aria-label',s.name+' · '+s.tip);
  $('#note').textContent=preview?'Chạm một trong sáu nhân vật trên sân để so sánh. Lữ Khách có sẵn 20 Khiên. Màu ngọc là dự báo. Chọn lại tùy ý, chưa tiêu lượt.':note;
  for(const el of [range,output,$('#peak'),$('#play'),$('select'),$('#auto')])el.hidden=preview;
  nav.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===s.group));
  const scroll=list.dataset.group===s.group?list.scrollTop:0;
  list.dataset.group=s.group;list.replaceChildren();
  scenes.forEach((item,i)=>{
    if(item.group!==s.group)return;
    const b=document.createElement('button');
    b.innerHTML='<span>'+String(i+1).padStart(2,'0')+'</span>'+item.name;
    b.setAttribute('aria-pressed',current===i);
    b.onclick=()=>{playing=true;choose(i)};list.append(b);
  });
  list.scrollTop=scroll;
  const selected=list.querySelector('[aria-pressed=true]');
  const diff=selected.getBoundingClientRect().top-list.getBoundingClientRect().top;
  if(diff<0||diff+selected.offsetHeight>list.clientHeight)list.scrollTop+=diff-6;
  view();
}
function pause(ms){playing=false;now=ms;view()}
function start(){
  for(const group of groups){
    const b=document.createElement('button');b.textContent=group;
    b.onclick=()=>{playing=true;choose(group==='Thử chọn'?scenes.length-1:scenes.findIndex(s=>s.group===group))};
    nav.append(b);
  }
  c.onclick=e=>{if(!pickTarget(e))$('#play').click()};
  $('#play').onclick=()=>{playing=!playing;view()};
  $('#prev').onclick=()=>choose(current-1,playing?0:scenes[(current+scenes.length-1)%scenes.length].peak);
  $('#next').onclick=()=>choose(current+1,playing?0:scenes[(current+1)%scenes.length].peak);
  $('#peak').onclick=()=>pause(scenes[current].peak);
  $('#auto').onclick=e=>{auto=!auto;e.target.setAttribute('aria-pressed',auto)};
  range.oninput=()=>pause(+range.value);
  choose(0,playing?0:scenes[0].peak);
  let last=performance.now();
  function update(stamp){
    const dt=Math.max(0,Math.min(70,stamp-last));last=stamp;
    if(playing){
      now+=dt*Number($('select').value);
      if(now>=scenes[current].length){if(auto)choose((current+1)%firstChoice);else now=0}
      view();
    }
    requestAnimationFrame(update);
  }
  requestAnimationFrame(update);window.ready=true;
}
Promise.all(['linh','drake','nuot','giam','cho','va','an','thu'].map(id=>{
  const img=boards[id]=new Image();img.src=id+'.jpg';return img.decode()
})).then(start).catch(err=>{output.value='Thiếu ảnh';console.error(err)});
