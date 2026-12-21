group='Trạng thái';
function speed(u,fast,t){
  const color=fast?jade:'#77adff',dir=fast?-1:1;
  base(u,color);
  for(let i=0;i<3;i++){
    const q=clamp((now-t-i*120)/630);
    layer(Math.sin(q*Math.PI),()=>glyph([u.body[0],u.body[1]+dir*(q-.5)*37],fast?'fast':'slow',color,14));
  }
  badge(u.pin,fast?'fast':'slow',color,12);
}
scene('Choáng','Ba sao xoay  •  Mất lượt hành động',675,()=>{
  base(Lu,gold);
  for(let i=0;i<3;i++){
    const a=now*.006+i*tau/3;
    glyph([398+21*Math.cos(a),95+8*Math.sin(a)],'stun',gold,8);
  }
});
scene('Chậm','Mũi tên lam trượt xuống',675,()=>speed(Lu,false,190));
scene('Nhanh','Mũi tên ngọc bật lên',675,()=>speed(Luc,true,190));
scene('Lộ sơ hở','Vết nứt còn lại trên mục tiêu',610,()=>{
  during(140,570,q=>burst(Lu.body,gold,q));if(now>280)badge(Lu.pin,'crack',gold);
});
scene('Tăng Khiên','Mặt Khiên khép từ dưới lên',655,()=>{
  const q=ease(at(150,480));shield([250,214-q*20],blue,q*28);number(Huy,'+60 ◆',blue,395);
});
scene('Vỡ Khiên','Hai nửa văng ra  •  Hiện khi lớp Khiên cuối cùng vỡ',600,()=>{
  if(now<420)shield(Huy.body,blue);
  during(420,570,q=>layer(1-q,()=>{
    burst(Huy.body,blue,q,14,36);
    for(const s of [-1,1]){
      const x=250+s*q*27;
      line([[x,171],[x+s*20,182],[x+s*16,202],[x,217],[x+s*5,195],[x,171]],blue,2,3);
    }
  }));
});
for(const blocked of [false,true])scene(blocked?'Chặn hồi':'Hồi máu',blocked?'Dấu cộng bị gạch  •  Không cộng máu':'Hạt ngọc đi lên  •  Chỉ hiện máu thực nhận',680,()=>{
  const p=Huy.body;
  if(!blocked)for(let i=0;i<5;i++){
    const q=(now*.001+i*.2)%1;
    layer(Math.sin(q*Math.PI),()=>glyph([220+i*14,233-71*q],'plus',mint,6));
  }
  badge(p,'plus',mint,15);
  if(blocked)line([[232,213],[268,175]],red,4,4);
  else number(Huy,'+60',mint,400);
});
function taunt(targets){
  base(Huy,orange);
  for(const u of targets){
    during(200,530,q=>comet(u.body,Huy.body,q,orange,-38));
    if(now>=390)badge(u.pin,'target',orange,12);
  }
  if(now>=680)glyph(Huy.body,'target',orange,17);
}
scene('Khiêu khích','Lữ Khách bị kéo về Huyết Luyện',617,()=>taunt([Lu]));
scene('Miễn khống chế','Khóa xanh chặn tác động  •  Ý định được giữ',680,()=>{
  badge([502,107],'lock',blue);shield(Rong.body,blue,39);
  during(300,560,q=>burst(Rong.body,blue,q));
},'drake');
function cross(board,q){layer(q,()=>g.drawImage(boards[board],0,0,W,H))}
for(let i=0;i<3;i++)scene(['Ẩn mình','Hiện hình','Giữ tàng hình'][i],
  ['Khói chụm vào Vô Ảnh','Khói tản ra khi Vô Ảnh lộ diện','Mắt khép thêm một nhịp'][i],765,()=>{
    const q=ease(at(240,580));
    if(i!==2)cross(i?'va':'an',q);
    const p=[91,148];badge(p,'eye',violet);
    if(i===2||(i===1?q<.6:q>.4))line([[81,158],[101,138]],violet,2.3);
    for(let n=0;n<8;n++){
      const a=n*tau/8+now*.002,r=i===0?56-45*q:i===1?12+43*q:29;
      layer(.4,()=>halo([170+Math.cos(a)*r,194+Math.sin(a)*r],18,violet));
    }
  },i?'an':'va');
scene('Chí mạng','Hai vệt chém hội tụ trên mục tiêu',600,()=>{
  during(315,570,q=>{
    burst(Lu.body,orange,q,15,43);
    for(const s of [-1,1])line([[398-26*s,231],[398+24*s,180]],orange,3,5);
  });
  number(Lu,'−140',gold,390);
});
scene('Kết liễu','Lưỡi chém khép lại  •  Đầu lâu ở nơi mục tiêu gục',690,()=>{
  during(230,470,q=>{for(const s of [-1,1])comet([398+s*45,178],[398-s*30,230],q,red)});
  if(now>480)badge(Lu.body,'skull',pink,18);
});
scene('Giảm hồi chiêu','Vòng quay ngược ngay trên nút chiêu được giảm',700,()=>{
  badge([479,253],'turn',jade,17);text([513,254],'−1',jade,16);
  during(180,680,q=>star([479+21*Math.cos(-q*tau),253+21*Math.sin(-q*tau)],5,jade));
});
scene('Tiềm Long Giới Chỉ','Thêm lượt cho người đeo  •  Vòng vàng quay về chính chủ',720,()=>{
  badge(Huy.pin,'turn',gold);base(Huy,gold);
  during(100,920,q=>star([250+32*Math.cos(q*tau),194+40*Math.sin(q*tau)],6,gold));
  number(Huy,'+1',gold,350);
});
scene('Sĩ khí','Phe thắng quyết đấu nhận thêm Công',805,()=>{
  ta.forEach((u,i)=>{
    const q=ease(at(150+i*80,500));
    glyph([u.body[0],u.body[1]+20-20*q],'blade',gold,16*q);base(u,gold);
    number(u,'+10',gold,400+i*80);
  });
});
scene('Phản đòn','Đòn tới rồi bật ngược về đúng kẻ đánh',970,()=>{
  during(100,370,q=>comet(Lu.body,Huy.body,q,orange,5));
  during(470,410,q=>burst(Huy.body,blue,q));
  during(618,510,q=>comet(Huy.body,Lu.body,q,blue,-37));
  during(1128,350,q=>burst(Lu.body,blue,q));
});
group='Chiêu riêng';
for(const def of [true,false])scene(def?'Vào thế Thủ':'Vào thế Công',def?'Vòng máu khép thành Khiên':'Vòng máu tách thành lưỡi đao',730,()=>{
  const q=ease(at(200,550));cross(def?'thu':'linh',q);
  during(170,750,p=>burst(Huy.body,red,p,14,47));
  badge(Huy.pin,def?'lock':'blade',red,15);base(Huy,red);
},def?'linh':'thu');
scene('Toái Cốt','Một cú nện  •  Vết nứt tỏa từ chân địch',625,()=>{
  during(30,390,q=>comet(Huy.body,Lu.body,q,red,18));
  during(420,570,q=>{
    burst(Lu.body,red,q,13,39);
    for(let i=-3;i<=3;i++)line([[398,232],[398+8*i,240],[397+6*i,246],[398+17*i*q,253]],orange,1.7,3);
  });
});
scene('Đoạt Mệnh','Hai nhát chém nối tiếp của Vô Ảnh',645,()=>{
  for(const s of [-1,1])during(s<0?180:480,590,q=>{
    layer(1-q,()=>line([[398+s*33,175],[398-s*33,233]],violet,4,6));
    burst(Lu.body,violet,q,8,24);
  });
},'va');
scene('Mãnh Sư Hộ Uyển','Huyết Luyện kéo cả bầy  •  Chỉ đánh dấu địch bị tác động',628,()=>taunt(bich));
scene('Lôi Trống','Một nhịp nảy trên trống  •  Chỉ phát khi thật sự tăng',630,()=>{
  during(160,680,q=>burst([131,151],gold,q,8,27));badge([82,118],'drum',gold);number(Luc,'+1',gold,280);
});
scene('Hắc Vụ','Sương đen từ Thôn Thiên tràn xuống cả đội',900,()=>{
  for(let i=0;i<16;i++){
    const q=at(80+i*21,910);
    layer(.55,()=>halo([402-288*q+Math.sin(i*3)*74,201+Math.sin(i*5+now*.004)*33],48,'#552182'));
  }
  for(const u of ta){
    during(630,460,q=>burst(u.body,violet,q,8,28));
    number(u,u===Huy?'−40':'−25',violet,710);
  }
},'nuot');
scene('Thị Huyết','Liệp Khuyển tăng Công sau lượt của nó',650,()=>{
  for(let i=-1;i<=1;i++)during(140,580,q=>comet([393+40*i,236],[395,195],q,red));
  badge([395,74],'blade',red);number(Lu,'+20',red,400);
},'cho');
scene('Nuốt','Huyết Luyện bị giữ trong bụng  •  Phá Khiên để cứu',960,()=>{
  during(120,600,q=>comet(Huy.body,[397,189],q,violet,17));
  cross('giam',ease(at(500,270)));
  if(now>680){shield([398,191],blue,27);glyph([398,191],'chain',gold)}
},'nuot');
scene('Đồng Sinh Giáp','Gánh 20 trong đòn 40  •  Hai phần tách ngay khi trúng',849,()=>{
  for(const u of [Huy,Luc])badge(u.pin,'chain',pink,13);
  during(330,580,q=>comet(Huy.body,Luc.body,q,pink,-43));
  number(Huy,'−20',orange,370,1260);number(Luc,'−20',pink,880);
});
scene('Đứt Đồng Sinh','Huyết Luyện gục  •  Lục Thiểm mất nửa trần máu',815,()=>{
  badge(Huy.body,'skull',pink);badge(Luc.pin,'chain',pink);
  during(400,640,q=>burst(Luc.pin,red,q,12,26));
  if(now>470)glyph(Luc.pin,'cut',red,14);
  number(Luc,'−125',pink,570);
});
for(const due of [false,true])scene(due?'Trả nợ':'Ghi nợ',due?'Trừ máu nợ ở cuối lượt  •  Tơ đứng yên':'Sinh Mệnh Đăng hoãn một phần sát thương',720,()=>{
  thread(Huy,1);thread(Giap,2);
  const pos=[188,210];
  badge(pos,'Hoả',violet);
  during(230,630,q=>comet(...(due?[pos,Huy.body]:[Huy.body,pos]),q,violet));
  if(due)number(Huy,'−20',violet,610);
  else text([188,235],'20',violet);
});
