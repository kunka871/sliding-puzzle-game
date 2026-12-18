// Bản mẫu giao diện độc lập. Không đọc hay ghi dữ liệu run của game.
'use strict';
const $=selector=>document.querySelector(selector);
const modal=$('#popup');
const modes=['Nhặt đồ','Nghỉ chân','Trong trận'];
const names=['Huyết Cổ','Mãnh Sư Hộ Uyển','Nguyệt Hoa Bảo Giám','Tiềm Long Giới Chỉ','Huyết Khế','Đồng Sinh Giáp','Hoán Cốt Đan'];
const heroNames=['Huyết Luyện','Vô Ảnh','Lục Thiểm'];
const stats=['Máu','Sát thương','Tốc'];
const fmt=value=>Number(value.toFixed(2)).toLocaleString('vi-VN');
const art=i=>'<i aria-hidden="true" class="art i'+i+'" style="--x:'+i%4*100/3+'%;--y:'+(i>3?100:0)+'%"></i>';
function button(label,action,primary=false,disabled=false){
  return '<button class="btn '+(primary?'primary':'')+'" data-do="'+action+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
}
let party,bag,drops,mode,hero,item,source,awake,timer;
function reset(){
  // Ngân sách gốc trước thưởng tộc. Đồ và máu còn lại chỉ để thử giao diện.
  party=[
    {name:heroNames[0],hp:35,points:[40,30,30],gear:[1,3]},
    {name:heroNames[1],hp:9,points:[15,45,40],gear:[2]},
    {name:heroNames[2],hp:19,points:[25,45,30],gear:[]}
  ];
  mode=0;hero=1;item=1;source=null;awake=false;
  bag=[1,1,1,1,1,1,0];
  drops=[1,1,1,1,1,1,1];
  render();
}
function maxHp(i,gear=party[i].gear,points=party[i].points){
  return Math.floor(points[0]*(i===1?1.2:1)*(gear.includes(0)?.7:1)+1e-8);
}
function limit(i){party[i].hp=Math.min(party[i].hp,maxHp(i))}
function notice(msg){
  clearTimeout(timer);$('#toast').textContent=msg;
  timer=setTimeout(()=>$('#toast').textContent='',2200);
}
function dialog(title,body,actions=''){
  $('#toast').textContent='';
  modal.innerHTML='<h2>'+title+'</h2>'+body+'<div class="actions">'+button('Hủy','close')+actions+'</div>';
  if(!modal.open)modal.showModal();
}
function tile(id,action,selected,qty){
  if(id==null)return '<span class="tile empty" aria-label="Ô trống"></span>';
  return '<button class="tile '+(selected?'on':'')+'" aria-pressed="'+selected+'" aria-label="'+names[id]+'" title="'+names[id]+'" data-do="'+action+'" '+(qty===0?'disabled':'')+'>'+art(id)+(qty>1?'<small>×'+qty+'</small>':'')+'</button>';
}
function partyRow(p,i){
  const max=maxHp(i);
  const slots=[0,1,2].map(k=>tile(p.gear[k],'slot:'+i+':'+k,i===source&&p.gear[k]===item)).join('');
  return '<div class="hero '+(i===hero?'active':'')+'"><button class="who" data-do="hero:'+i+'" aria-pressed="'+(i===hero)+'"><i class="face p'+i+'"></i><span><strong>'+p.name+'</strong><span class="hp" style="--hp:'+100*p.hp/max+'%">'+p.hp+' / '+max+'</span></span></button><div class="slots">'+slots+'</div></div>';
}
function describe(){
  const p=party[hero],own=hero===source;
  switch(item){
    case 0:{
      const cap=maxHp(hero,own?p.gear.filter(x=>x!==0):p.gear.concat(0));
      return ['+50% hút máu. Cộng với Huyết Chiến trước khi làm tròn.','−30% máu tối đa. Tháo ra không hồi máu.',
        own?'Tháo ra còn '+p.hp+'/'+cap+' máu.':'Đeo vào còn '+Math.min(p.hp,cap)+'/'+cap+' máu.'+(hero===0?' Huyết Chiến và Huyết Cổ cộng thành 100% trước thưởng tộc Quỷ.':'')];
    }
    case 1:return ['Gây trên 12 sát thương trong lượt mình → cuối lượt nhận '+(hero===0?'7 Khiên (6 gốc + thưởng tộc Quỷ).':'6 Khiên.'),
      'Khiêu khích tới đầu lượt kế. Tàng hình được ưu tiên.',
      'Cộng mọi đích, kể cả Khiên địch. Bỏ qua trụ đá. Khiên cộng dồn đến khi vỡ.'];
    case 2:return ['Chia đều đòn đơn chủ động cho mọi địch hợp lệ. Xét kết liễu từng đích.',
      'Tổng sát thương giảm. Ấn và Sơ Hở chỉ áp lên đích chính.',
      'Trừ tia nảy, Lôi Kiếp, Toái Cốt diện rộng, phản đòn và trụ đá.'];
    case 3:return ['Hạ địch trong lượt mình → thêm ngay 1 lượt. Tối đa 1 lần mỗi lượt.',
      'Tốc bằng đơn vị sống chậm nhất không đeo nhẫn trừ 0,5. Bỏ qua mọi tăng giảm Tốc.',
      'Dùng chung mốc. Không tính phản đòn ngoài lượt.'];
    case 4:return ['Khi còn tối đa 50% máu, +30% sát thương cơ bản và +2 Tốc.','Hồi vượt nửa máu sẽ mất hiệu ứng.',
      (p.hp*2<=maxHp(hero)?'Đang kích hoạt. ':'Chưa kích hoạt. ')+(p.gear.includes(3)?'Nhẫn vô hiệu phần tăng Tốc.':'Tốc mới áp từ lần xếp lượt kế.')];
    case 5:return ['Người đeo chịu nửa đòn. Đồng đội gánh nửa còn lại.',
      'Nếu một người gục, người kia mất 50% máu tối đa của chính mình.',
      own?'Người gánh đòn cho '+p.name+' là '+party[p.link].name+'.':'Chọn đồng đội khi đeo. Đổi tại Nghỉ chân.'];
    case 6:return ['Đổi ngang giá Máu, Sát thương hoặc Tốc. Không tốn ô.',
      'Chỉ 1 viên mỗi run. Dùng xong mất viên, không thể hoàn tác.',
      'Chỉ dùng ngoài trận. Xem chỉ số trước khi nuốt.'];
  }
}
function actions(){
  const p=party[hero],own=hero===source;
  if(mode===2)return '<span class="note">Khóa đồ trong trận · Tướng gục sẽ mất đồ đang đeo.</span>';
  if(mode===0&&source!==null)return '<span class="note">Chỉ đổi đồ đang đeo tại Nghỉ chân.</span>';
  const stash=mode===0?button('Cất túi','stash'):'';
  if(item===6)return stash+button('Dùng cho '+p.name,'pill',true);
  if(own)return button('Chuyển','transfer')+(item===5?button('Đổi liên kết','relink'):'')+button('Tháo về túi','remove',true);
  if(p.gear.includes(item))return '<span class="cost">'+p.name+' đã đeo món này.</span>'+stash;
  return (source!==null?button('Hủy chuyển','cancelMove'):stash||'<span class="note">Chọn tướng bên trái</span>')+
    button((p.gear.length===3?'Thay đồ · ':source!==null?'Chuyển cho ':'Đeo cho ')+p.name,'equip',true);
}
function selectFirst(){
  const available=mode===0?drops:bag;
  item=available.findIndex(Boolean);source=null;
  if(item<0&&mode!==0){
    source=party.findIndex(p=>p.gear.length);
    if(source>=0){hero=source;item=party[source].gear[0]}
  }
}
function render(){
  $('nav').innerHTML=modes.map((s,i)=>'<button data-do="mode:'+i+'" aria-pressed="'+(mode===i)+'" class="'+(mode===i?'on':'')+'">'+s+'</button>').join('');
  $('#party').innerHTML=party.map(partyRow).join('');
  const stock=mode===0?drops:bag;
  $('footer').innerHTML='<div><h2>'+(mode===0?'Đồ nhặt được':'Túi chung')+'</h2><small>'+(mode===0?'Chọn món để thử':mode===1?'Đeo · Tháo · Chuyển':'Chỉ xem')+'</small></div><div class="belt">'+stock.map((n,i)=>tile(i,'bag:'+i,i===item&&source===null,n)).join('')+'</div>';
  if(item<0){
    $('#item').innerHTML='<h2>Đã nhận hết đồ</h2><p>Vào Nghỉ chân để sắp xếp lại trang bị.</p>'+button('Nghỉ chân','mode:1',true);
    return;
  }
  const [good,cost,note]=describe();
  let label=source===null?(item===6?'Phụ trợ hiếm':mode===0?'Vừa nhặt':'Trang bị chung'):'Đang đeo · '+party[source].name;
  const icon=art(item===3&&awake?7:item);
  const image=item===3?'<button data-do="wake" title="Thử hiệu ứng nhận lượt" aria-label="Thử hiệu ứng nhận lượt">'+icon+'</button>':icon;
  if(item===3)label+=awake?' · Đã thức tỉnh':' · Chạm nhẫn để thử';
  $('#item').innerHTML='<div class="scroll"><div class="name">'+image+'<div><span class="kicker">'+label+'</span><h2>'+names[item]+'</h2></div></div>'+
    '<p class="effect good">'+good+'</p><p class="effect cost">'+cost+'</p><p class="note">'+note+'</p></div><div class="actions">'+actions()+'</div>';
}
function takeOff(i,id){
  party[i].gear.splice(party[i].gear.indexOf(id),1);
  if(id===5)delete party[i].link;
  limit(i);
}
function equip(replace=-1,link=-1){
  const p=party[hero];
  if(mode===2||p.gear.includes(item))return;
  if(p.gear.length===3&&replace<0){
    dialog('Thay món nào?', '<p>'+p.name+' đã đủ 3 ô. Món bị thay sẽ về túi chung.</p>'+
      p.gear.map((id,i)=>'<button class="choice" data-do="replace:'+i+'">'+art(id)+names[id]+'</button>').join(''));
    return;
  }
  if(item===5&&link<0){chooseLink(replace);return}
  modal.close();
  if(source!==null)takeOff(source,item);
  else (mode===0?drops:bag)[item]--;
  if(replace>=0){
    const old=p.gear[replace];bag[old]++;
    if(old===5)delete p.link;
    p.gear[replace]=item;
  }else p.gear.push(item);
  if(item===5)p.link=link;
  limit(hero);
  notice(p.name+' đã đeo '+names[item]);
  source=hero;render();
}
function chooseLink(slot){
  dialog('Ai gánh đòn cho '+party[hero].name+'?', '<p class="cost">Nếu một người gục, người còn lại mất nửa máu tối đa.</p>'+
    party.map((p,i)=>i===hero?'':'<button class="choice" data-do="link:'+slot+':'+i+'">'+p.name+' · '+p.hp+'/'+maxHp(i)+' máu</button>').join(''));
}
// Hoán Cốt Đan minh họa trên ngân sách gốc. Không tự áp mức đổi vào game.
function trade(){
  const a=+$('#minus').value,b=+$('#plus').value;
  const p=party[hero],step=[a,b].includes(2)?10:7;
  const max=Math.floor((p.points[a]-[10,14,10][a])/step);
  const amount=$('#amount');
  const count=Math.min(max,Math.max(1,+amount.value||1));
  amount.innerHTML=Array.from({length:max},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)*step+' điểm</option>').join('');
  amount.value=count;
  const invalid=a===b||max<1;
  $('[data-do="drink"]').disabled=invalid;
  if(invalid){
    $('#preview').textContent=a===b?'Chọn hai chỉ số khác nhau.':'Không đủ điểm để đổi mà vẫn giữ mức sàn.';
    return;
  }
  const points=p.points.slice();points[a]-=step*count;points[b]+=step*count;
  const display=(j,x)=>fmt(x/[1,7,5][j]);
  $('#preview').innerHTML=[a,b].map(j=>stats[j]+' <b class="'+(j===a?'cost':'good')+'">'+display(j,p.points[j])+' → '+display(j,points[j])+'</b>').join('  ·  ')+
    (p.gear.includes(3)&&[a,b].includes(2)?'<br>Nhẫn vẫn quyết định Tốc trong trận.':'');
  return points;
}
function pill(){
  const options=stats.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('');
  dialog('Hoán Cốt Đan · '+party[hero].name,
    '<p class="note">Chỉ số gốc trước thưởng tộc và trang bị. Mức đổi minh họa.</p><div class="row"><label>Giảm<select id="minus">'+options+'</select></label><label>Tăng<select id="plus">'+options+'</select></label><label>Đổi<select id="amount"></select></label></div><p id="preview"></p><p class="cost">Tiêu 1 viên duy nhất. Không thể hoàn tác trong run.</p>',button('Xác nhận nuốt','drink',true));
  if(hero===1)$('#minus').value=1;
  $('#plus').value=2;trade();
}
modal.addEventListener('change',trade);
document.addEventListener('click',e=>{
  const target=e.target.closest('[data-do]');
  if(!target)return;
  const [op,x,y]=target.dataset.do.split(':'),i=Number(x),j=Number(y);
  $('#toast').textContent='';
  if(op!=='wake')awake=false;
  switch(op){
    case 'close':modal.close();return;
    case 'reset':modal.close();reset();return;
    case 'mode':mode=i;selectFirst();break;
    case 'bag':item=i;source=null;break;
    case 'slot':source=hero=i;item=party[i].gear[j];break;
    case 'hero':
      hero=i;
      if(mode!==1&&source!==null)selectFirst();
      break;
    case 'transfer':
      dialog('Chuyển cho ai?',party.map((p,k)=>k===hero?'':'<button class="choice" data-do="give:'+k+'" '+(p.gear.includes(item)?'disabled':'')+'>'+p.name+' · '+(p.gear.includes(item)?'Đã đeo món này':p.gear.length+'/3 ô')+'</button>').join(''));
      return;
    case 'give':modal.close();hero=i;break;
    case 'cancelMove':hero=source;break;
    case 'wake':awake=!awake;break;
    case 'stash':bag[item]++;drops[item]--;notice('Đã cất '+names[item]);selectFirst();break;
    case 'remove':takeOff(hero,item);bag[item]++;source=null;notice('Đã tháo '+names[item]);break;
    case 'equip':return equip();
    case 'replace':return equip(i);
    case 'relink':return chooseLink(-2);
    case 'link':
      if(i!==-2)return equip(i,j);
      party[hero].link=j;modal.close();break;
    case 'pill':return pill();
    case 'drink':{
      const points=trade();if(!points)return;
      party[hero].points=points;limit(hero);drops[6]=bag[6]=0;modal.close();selectFirst();
      notice(party[hero].name+' đã dùng Hoán Cốt Đan');break;
    }
  }
  render();
});
$('#reset').onclick=()=>dialog('Đặt lại bản mẫu?', '<p>Khôi phục đội hình, trang bị và viên đan ban đầu.</p>',button('Đặt lại','reset',true));
reset();
