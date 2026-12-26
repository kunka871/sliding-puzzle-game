// Bài so sánh cố định. Số chuẩn bị sẵn, không chạy lại mô phỏng chiến đấu.
group='Thử chọn';
const choices=[
  [Lu,'435 → 405','Khiên −20', 'Mất 30 máu thực  •  Lục Thiểm hồi 9  •  Giữ cả hai đầu'],
  [Giap,'750 → 700','Sợi mới','Giáp Trùng mất 50  •  Sợi trên Lục Thiểm sẽ đứt'],
  [Gio,'525 → 475','Sợi mới','Phong Linh mất 50  •  Sợi trên Lục Thiểm sẽ đứt'],
  [Huy,'227 → 287','Sợi mới','Huyết Luyện hồi 60  •  Sợi trên Lục Thiểm sẽ đứt'],
  [Luc,'175 → 225','1 → 2','Lục Thiểm hồi 50  •  Lữ Khách thành đầu cũ'],
  [Da,'250 → 250','Sợi mới','Bạch Dạ đầy máu  •  Sợi trên Lục Thiểm sẽ đứt']
];
function projected([x,y],s,col=jade){
  box(x,y,Math.max(s.length*7.1+10,58),19,'#06151ded',col,5);
  text([x,y+1],s,col,12);
}
for(const [i,[target,hp,label,tip]] of choices.entries()){
  const name=['Lữ Khách','Giáp Trùng','Phong Linh','Huyết Luyện','Lục Thiểm','Bạch Dạ'][i];
  scene('Chọn '+name,tip,800,()=>{
    const drop=target!==Luc&&target!==Lu;
    thread(Lu,2);layer(drop ? .46 : 1,()=>thread(Luc,1));
    if(drop)layer(.68,()=>line([[target.pin[0],0],target.head],jade,2,2,[3,4]));
    if(drop){
      glyph(Luc.pin,'cut',red,17);
      projected([110,203],'Sẽ đứt',pink);
    }
    if(target!==Lu)projected([396,251],'20 ◆',blue);
    if(target===Lu)projected([123,202],'175 → 184',mint);
    const [x,y]=target.foot;
    base(target,jade);
    projected([x,y+17],hp);
    if(target===Lu)projected([398,219],label,blue);
    else if(target.foot[1]<230)projected([x,y+37],label);
    else projected(target===Huy?[268,69]:target.pin,label);
    if(target===Luc)projected([398,228],'2 → 1',pink);
  });
}
const firstChoice=scenes.length-choices.length;
function pickTarget(e){
  if(current<firstChoice)return false;
  const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
  const hit=choices.map(([u],i)=>[Math.hypot(x-u.body[0],y-u.body[1]),i]).sort((a,b)=>a[0]-b[0])[0];
  if(hit[0]<50)choose(firstChoice+hit[1],800);
  return true;
}
scene('Trước khi đánh','Chạm một nhân vật để xem trước  •  Lữ Khách có 20 Khiên',800,()=>{
  thread(Luc,1);thread(Lu,2);
  projected([396,251],'20 ◆',blue);
});
