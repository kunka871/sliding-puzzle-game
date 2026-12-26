// Hành trang chỉ mở ngoài trận. Tách các kiểu và sự kiện khỏi giao diện sân đấu.
const loadout=(()=>{
const host=document.getElementById('gearPanel');
const root=host.firstElementChild.attachShadow({mode:'open'});
root.innerHTML=`<link rel="stylesheet" href="gear/style.css">
<div id="rotate">Xoay ngang màn hình để xem hành trang</div>
<div id="stage">
  <header><h1>Hành trang</h1><span id="context"></span><button id="exit">Đóng ×</button></header>
  <main><section id="party" aria-label="Đội hình"></section><section id="item" aria-label="Chi tiết vật phẩm"></section></main>
  <footer></footer>
</div>
<dialog id="popup"></dialog><div role="status" id="toast"></div>`;
const $=selector=>root.querySelector(selector);
const modal=$('#popup');
const names=GEAR;
const ownerOf=id=>TEAM.findIndex(x=>x.id===OWNER[id]);
function chooseOwner(){
  const i=ownerOf(item);
  if(i>=0&&!party[i].dead)hero=i;
}
const stats=['Máu','Công','Tốc'];
const fmt=value=>Number(value.toFixed(2)).toLocaleString('vi-VN');
const art=i=>'<i aria-hidden="true" class="art i'+i+'" style="--x:'+i%4*100/3+'%;--y:'+(i>3?100:0)+'%"></i>';
function button(label,action,primary=false,disabled=false){
  return '<button class="btn '+(primary?'primary':'')+'" data-do="'+action+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
}
let party,bag,drops,mode,hero,item,source,awake,timer;
// Đội có Quỷ Ảnh: mỗi thân thể thêm một ô, bóng mang một ô đi theo vật chủ.
const shade=i=>!!TEAM[i].shade;
const cap=i=>shade(i)?1:TEAM.some(b=>b.shade)?4:3;
const mates=i=>party.filter((p,k)=>k!==i&&!p.dead&&!shade(k)).length;
function maxHp(i,gear=party[i].gear,points=party[i].points){
  return gearCap(i,gear,points);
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
  const slots=p.dead?'Đã gục':Array.from({length:cap(i)},(_,k)=>k).map(k=>tile(p.gear[k],'slot:'+i+':'+k,i===source&&p.gear[k]===item)).join('');
  return '<div class="hero '+(p.dead?'down':i===hero?'active':'')+(cap(i)===4?' four':'')+'"><button class="who" '+(p.dead?'disabled':'')+' data-do="hero:'+i+'" aria-pressed="'+(i===hero)+'"><i class="face f-'+TEAM[i].id+'"></i><span><strong>'+p.name+'</strong>'+(shade(i)?'<span class="hp bare">Ô theo vật chủ</span>':'<span class="hp" style="--hp:'+100*p.hp/max+'%">'+p.hp+' / '+max+'</span>')+'</span></button><div class="slots">'+slots+'</div></div>';
}
function describe(){
  const p=party[hero],own=hero===source;
  if(shade(hero)&&item!==PILL&&!OWNER[item]&&item!==LETTER)return [GEAR_DESC[item],
    'Chỉ người đang được bóng bám hưởng món này. Người đó đã đeo cùng món thì món ở ô bóng tạm nghỉ.',
    item===BOND?'Người gánh là đồng minh còn lại.':'Đổi vật chủ trong trận thì món này đi theo.'];
  if(OWNER[item])return [GEAR_DESC[item],[
    'Mỗi hiệu ứng chỉ kích hoạt một lần mỗi lượt.',
    'Không thể dùng Lôi Kiếp trong dạng thú. Con Mồi gục hoặc cạn trống thì hoàn hình.',
    'Hồi máu bị chặn không sinh Khiên.',
    'Mất khả năng chuyển sang thế Thủ.'
  ][item-HALO],[
    'Hai chiếc vòng bị chia lìa suốt trăm năm, vậy mà sấm sét vẫn tìm được đường nối chúng.',
    'Người ta dùng da của nó làm mặt trống, dùng xương của nó làm dùi. Đêm giông, chiếc trống lại tự mình cất tiếng.',
    'Mỗi lần lưỡi đao chạm vào chiến khôi, người đội lại nghe thêm một nhịp tim.',
    'Quỷ tộc thời thượng cổ tin rằng sinh mệnh vốn là thứ hữu hạn. Muốn sống lâu hơn, chỉ có thể đoạt lấy của kẻ khác.'
  ][item-HALO]];
  if(item>=SAND)return [GEAR_DESC[item],[
    'Kỹ năng chịu thêm lượt hồi kể cả khi sang trận sau.',
    'Có thể đốt nhiều lần. Hết trận chỉ khôi phục trần máu.',
    'Lượt cũ của đồng đội bị xóa. Hồi còn lại được giữ qua trận.',
    'Thua mất đấu sĩ. Thư dùng một lần, không cần đeo.'
  ][item-SAND],[
    'Cát vàng chưa kịp rơi đã tìm đường trở lại.',
    'Đến lần thứ ba thắp đèn, hắn mới hiểu nó đốt thứ gì.',
    'Mũi tên vừa rời dây, người đứng sau đã kịp bước lên đỡ.',
    'Mũi tên cắm trước doanh môn, trên thân buộc một phong thư.'
  ][item-SAND]];
  switch(item){
    case 0:{
      const cap=maxHp(hero,own?p.gear.filter(x=>x!==0):p.gear.concat(0));
      return ['+50% hút máu. Cộng với Huyết Chiến trước khi làm tròn.','−30% máu tối đa. Tháo ra không hồi máu.',
        own?'Tháo ra còn '+p.hp+'/'+cap+' máu.':'Đeo vào còn '+Math.min(p.hp,cap)+'/'+cap+' máu.'+(TEAM[hero].id==='huyetluyen'?' Tổng hút máu '+(lifeSteal(HL,p.gear.concat(GU))*100)+'% trước thưởng tộc Quỷ.':'')];
    }
    case 1:return ['Gây trên 120 sát thương trong lượt mình → cuối lượt nhận '+(TEAM[hero].tribe==='Quỷ'?'72 Khiên (60 gốc + thưởng tộc Quỷ).':'60 Khiên.'),
      'Khiêu khích tới đầu lượt kế. Tàng hình được ưu tiên.',
      'Cộng mọi đích, kể cả Khiên địch. Bỏ qua trụ đá. Khiên cộng dồn đến khi vỡ.'];
    case 2:return ['Chia đều đòn đơn chủ động cho mọi địch hợp lệ. Xét kết liễu từng đích.',
      'Chỉ giảm 20% khi chia cho ít nhất 2 địch. Ấn và Sơ Hở chỉ áp lên đích chính.',
      'Áp dụng cả với Toái Cốt. Trừ sét Lôi Thú, Lôi Kiếp, phản đòn và trụ đá.'];
    case 3:return ['Hạ địch trong lượt mình → thêm ngay 1 lượt. Lượt thêm không sinh lượt mới.',
      'Tốc bằng đơn vị sống chậm nhất không đeo nhẫn trừ 0,5. Bỏ qua mọi tăng giảm Tốc.',
      'Dùng chung mốc. Không tính phản đòn ngoài lượt.'];
    case 4:return ['Khi còn tối đa 50% máu, +20 Công và +2 Tốc.','Hồi vượt nửa máu sẽ mất hiệu ứng.',
      (p.hp*2<=maxHp(hero)?'Đang kích hoạt. ':'Chưa kích hoạt. ')+(p.gear.includes(3)?'Nhẫn vô hiệu phần tăng Tốc.':'Tốc mới áp từ lần xếp lượt kế.')];
    case 5:return ['Người đeo chịu nửa đòn. Đồng đội gánh nửa còn lại.',
      'Nếu một người gục, người kia mất 50% máu tối đa của chính mình.',
      own?(p.link==null?'Liên kết đã đứt. Chọn lại tại Nghỉ chân.':'Người gánh đòn cho '+p.name+' là '+party[p.link].name+'.'):'Chọn đồng đội khi đeo. Đổi tại Nghỉ chân.'];
    case 6:return ['Đổi ngang giá Máu, Công hoặc Tốc. Không tốn ô.',
      'Chỉ 1 viên mỗi run. Dùng xong mất viên, không thể hoàn tác.',
      'Chỉ dùng ngoài trận. Xem chỉ số trước khi nuốt.'];
  }
}
function actions(){
  const p=party[hero],own=hero===source;
  if(item===LETTER)return mode===0?button('Cất thư','stash',true):'<span class="note">Có thể gửi thư ngay trước trận.</span>';
  if(mode===2&&item!==PILL)return '<span class="note">Đổi đồ tại Nghỉ chân · Tướng gục sẽ mất đồ đang đeo.</span>';
  if(item===BOND&&!own&&!mates(shade(hero)?-1:hero))return '<span class="note">Cần một đồng đội còn sống.</span>'+(mode===0?button('Cất túi','stash'):'');
  if(mode===0&&source!==null)return '<span class="note">Chỉ đổi đồ đang đeo tại Nghỉ chân.</span>';
  const stash=mode===0?button('Cất túi','stash'):'';
  if(OWNER[item]&&hero!==ownerOf(item))return '<span class="cost">Chỉ '+party[ownerOf(item)].name+' có thể đeo.</span>'+stash;
  if(own&&OWNER[item])return button('Tháo về túi','remove',true);
  if(item===6&&shade(hero))return '<span class="note">Quỷ Ảnh không có chỉ số để đổi.</span>'+stash;
  if(item===6)return stash+button('Dùng cho '+p.name,'pill',true);
  if(own)return button('Chuyển','transfer',false,party.filter(v=>!v.dead).length<2)+(item===5&&!shade(hero)?button('Đổi liên kết','relink',false,!mates(hero)):'')+button('Tháo về túi','remove',true);
  if(p.gear.includes(item))return '<span class="cost">'+p.name+' đã đeo món này.</span>'+stash;
  return (source!==null?button('Hủy chuyển','cancelMove'):stash||'<span class="note">Chọn tướng bên trái</span>')+
    button((p.gear.length>=cap(hero)?'Thay đồ · ':source!==null?'Chuyển cho ':'Đeo cho ')+p.name,'equip',true);
}
function selectFirst(){
  const available=mode===0?drops:bag;
  item=available.findIndex(Boolean);source=null;chooseOwner();
  if(item<0&&mode!==0){
    source=party.findIndex(p=>!p.dead&&p.gear.length);
    if(source>=0){hero=source;item=party[source].gear[0]}
  }
}
function render(){
  $('#context').textContent=['Vừa nhặt','Nghỉ chân','Trên đường'][mode];
  if(mode===0)$('#exit').textContent='Cất túi và đóng';
  else $('#exit').textContent='Đóng ×';
  $('#party').innerHTML=party.map(partyRow).join('');
  const stock=mode===0?drops:bag;
  $('footer').innerHTML='<div><h2>'+(mode===0?'Vừa nhặt':'Túi chung')+'</h2><small>'+(mode===0?'Đeo hoặc cất':mode===1?'Đeo · Tháo · Chuyển':'Dùng đan · Xem đồ')+'</small></div><div class="belt">'+(stock.some(Boolean)?stock.map((n,i)=>tile(i,'bag:'+i,i===item&&source===null,n)).join(''):'<small>Chưa có vật phẩm trong túi.</small>')+'</div>';
  if(item<0){
    $('#item').innerHTML='<h2>Hành trang trống</h2><p>Thắng một trận để nhận vật phẩm. Có thể đeo ngay hoặc cất vào túi chung.</p>';
    return;
  }
  const [good,cost,note]=describe();
  let label=source===null?(item===6?'Phụ trợ hiếm':mode===0?'Vừa nhặt':'Trang bị chung'):'Đang đeo · '+party[source].name;
  if(OWNER[item])label='Trang bị riêng · '+party[ownerOf(item)].name;
  if(item===LETTER)label='Thư khiêu chiến · Tiêu hao';
  const icon=item===3&&awake?'<i class="art awake" style="--x:100%;--y:100%"></i>':art(item);
  const image=item===3?'<button data-do="wake" title="Xem nhẫn thức tỉnh" aria-label="Xem nhẫn thức tỉnh">'+icon+'</button>':icon;
  if(item===3)label+=awake?' · Đã thức tỉnh':' · Chạm để xem thức tỉnh';
  $('#item').innerHTML='<div class="scroll"><div class="name">'+image+'<div><span class="kicker">'+label+'</span><h2>'+names[item]+'</h2></div></div>'+
    (OWNER[item]?'<p class="note"><i>“'+note+'”</i></p>':'')+
    '<p class="effect good">'+good+'</p><p class="effect cost">'+cost+'</p>'+
    (OWNER[item]?'':'<p class="note">'+note+'</p>')+'</div><div class="actions">'+actions()+'</div>';
}
function takeOff(i,id){
  party[i].gear.splice(party[i].gear.indexOf(id),1);
  if(id===5)delete party[i].link;
  limit(i);
}
function equip(replace=-1,link=-1){
  const p=party[hero];
  if(item===LETTER||mode===2||p.dead||p.gear.includes(item)||(OWNER[item]&&hero!==ownerOf(item)))return;
  if(p.gear.length>=cap(hero)&&replace<0){
    dialog('Thay món nào?', '<p>'+p.name+' đã đủ '+cap(hero)+' ô. Món bị thay sẽ về túi chung.</p>'+
      p.gear.map((id,i)=>'<button class="choice" data-do="replace:'+i+'">'+art(id)+names[id]+'</button>').join(''));
    return;
  }
  if(item===5&&link<0&&!shade(hero)){chooseLink(replace);return}
  modal.close();
  if(source!==null)takeOff(source,item);
  else (mode===0?drops:bag)[item]--;
  if(replace>=0){
    const old=p.gear[replace];bag[old]++;
    if(old===5)delete p.link;
    p.gear[replace]=item;
  }else p.gear.push(item);
  if(item===5&&!shade(hero))p.link=link;
  limit(hero);
  notice(p.name+' đã đeo '+names[item]);
  source=hero;commit();render();
}
function chooseLink(slot){
  dialog('Ai gánh đòn cho '+party[hero].name+'?', '<p class="cost">Nếu một người gục, người còn lại mất nửa máu tối đa.</p>'+
    party.map((p,i)=>i===hero||p.dead||shade(i)?'':'<button class="choice" data-do="link:'+slot+':'+i+'">'+p.name+' · '+p.hp+'/'+maxHp(i)+' máu</button>').join(''));
}
// Hoán Cốt Đan đổi điểm gốc, sau đó áp thưởng tộc và trần từ trang bị.
function trade(){
  const a=+$('#minus').value,b=+$('#plus').value;
  const p=party[hero],step=[a,b].includes(2)?10:DMG_COST;
  const max=Math.floor((p.points[a]-[10,2*DMG_COST,2*SPD_COST][a])/step);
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
  const display=(j,x)=>fmt(j===0?maxHp(hero,p.gear,[x]):j===1?powerFrom(x,TEAM[hero].tribe):x/SPD_COST);
  $('#preview').innerHTML=[a,b].map(j=>stats[j]+' <b class="'+(j===a?'cost':'good')+'">'+display(j,p.points[j])+' → '+display(j,points[j])+'</b>').join('  ·  ')+
    (p.gear.includes(3)&&[a,b].includes(2)?'<br>Nhẫn vẫn quyết định Tốc trong trận.':'');
  return points;
}
function pill(){
  const options=stats.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('');
  dialog('Hoán Cốt Đan · '+party[hero].name,
    '<p class="note">Chỉ số gốc trước thưởng tộc và trang bị. Tăng trần máu không hồi máu.</p><div class="row"><label>Giảm<select id="minus">'+options+'</select></label><label>Tăng<select id="plus">'+options+'</select></label><label>Đổi<select id="amount"></select></label></div><p id="preview"></p><p class="cost">Tiêu 1 viên duy nhất. Không thể hoàn tác trong run.</p>',button('Xác nhận nuốt','drink',true));
  if(party[hero].points[0]<20)$('#minus').value=1;
  $('#plus').value=2;trade();
}
modal.addEventListener('change',trade);
root.addEventListener('click',e=>{
  const target=e.target.closest('[data-do]');
  if(!target)return;
  const [op,x,y]=target.dataset.do.split(':'),i=Number(x),j=Number(y);
  $('#toast').textContent='';
  if(op!=='wake')awake=false;
  switch(op){
    case 'close':modal.close();return;

    case 'bag':item=i;source=null;chooseOwner();break;
    case 'slot':source=hero=i;item=party[i].gear[j];break;
    case 'hero':
      hero=i;
      if(mode!==1&&source!==null)selectFirst();
      break;
    case 'transfer':
      dialog('Chuyển cho ai?',party.map((p,k)=>k===hero||p.dead?'':'<button class="choice" data-do="give:'+k+'" '+(p.gear.includes(item)?'disabled':'')+'>'+p.name+' · '+(p.gear.includes(item)?'Đã đeo món này':p.gear.length+'/'+cap(k)+' ô')+'</button>').join(''));
      return;
    case 'give':modal.close();hero=i;break;
    case 'cancelMove':hero=source;break;
    case 'wake':awake=!awake;break;
    case 'stash':close();return;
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

  if(['remove','link','drink'].includes(op))commit();
  render();
});
function commit(){
  limitHelmCarry(RUN);
  party.forEach((p,i)=>RUN.hp[TEAM[i].id]=p.hp);
  if(mode===0&&!drops.some(Boolean)){mode=2;selectFirst()}
  saveRun();renderMap();
}
function close(){
  if(modal.open){modal.close();return}
  stashLoot(RUN);saveRun();host.close();renderMap();
}
host.addEventListener('cancel',e=>{e.preventDefault();close()});
$('#exit').onclick=close;
return function openLoadout(){
  if(!RUN||CUR||RUN.fight||S||host.open)return;
  const inv=inventory(RUN);
  party=inv.party;bag=inv.bag;drops=inv.drops;
  party.forEach((p,i)=>{p.hp=RUN.hp[TEAM[i].id];p.dead=RUN.dead.includes(TEAM[i].id)});
  mode=drops.some(Boolean)?0:RUN.map[RUN.f]?.[RUN.i]?.k==='nghi'?1:2;
  hero=party.findIndex((p,i)=>!p.dead&&!shade(i));if(hero<0)return;
  awake=false;$('#toast').textContent='';selectFirst();render();host.showModal();
};
})();
