group='Lôi và Ấn';
function spark(u){
  const [x,y]=u.pin;
  line([[x,y-16],[x+13,y],[x,y+16],[x-13,y],[x,y-16]],gold,2,4);
  g.fillStyle='#302009';g.fill();glyph([x,y],'Lôi',gold);
  base(u,gold,15);
}
function lightning(from,targets,t,ms,col,impact){
  targets.forEach((u,i)=>{
    const a=from.body,b=u.body,bow=i%2?-15:9;
    during(t,ms,q=>{
      const k=clamp(q*1.9);
      layer(clamp((1-q)*3),()=>{
        bolt(a,to(a,b,k,bow),q,col,bow*k);
        star(to(a,b,k,bow),6,col);
      });
    });
    during(t+ms*.53,320,q=>burst(b,col,q,10,24));
    if(now>=t+ms*.53)impact(u);
  });
}
scene('Khu Lôi Quyết','Từ Thương trên Lữ Khách  •  Dấu Lôi đọng trên hai địch còn lại',770,()=>{
  const [x,y]=Lu.pin;
  line([[x-5,y+15],[x+4,y-11]],gold,3,4);
  line([[x-2,y-6],[x+5,y-15],[x+6,y-3]],white,2);
  during(50,400,q=>bolt(Luc.body,Lu.body,q,gold,-26));
  during(375,400,q=>burst(Lu.body,gold,q));
  lightning(Lu,[Giap,Gio],470,560,gold,spark);
});
scene('Kích Dấu Lôi','Đòn kế tiếp làm dấu vỡ ngay tại Giáp Trùng  •  Không lan',648,()=>{
  if(now<410)spark(Giap);
  during(150,260,q=>comet(hand,Giap.body,q,white));
  during(410,450,q=>{
    burst(Giap.pin,gold,q,9,30);
    bolt(Giap.pin,Giap.body,q);
    for(let i=0;i<5;i++){
      const a=tau*i/5;
      layer(1-q,()=>bolt(Giap.body,[318+Math.cos(a)*42*q,217+Math.sin(a)*30*q],q));
    }
  });
  number(Giap,'−35',gold,680);
});
scene('Ấn Lôi nổ lan','80 sát thương gốc  •  Mỗi địch khác nhận 20, không để lại Dấu',1035,()=>{
  during(0,540,q=>badge(Lu.body,'Lôi',blue,17+q*6,true));
  during(540,490,q=>burst(Lu.body,blue,q,18,41));
  number(Lu,'−80',orange,540,1170);
  lightning(Lu,[Giap,Gio],605,575,blue,()=>{});
  for(const u of [Giap,Gio])number(u,'−20',blue,910);
});
scene('Kim Lôi Giáp lan','Từ người đã có Giáp  •  Cả đội nhận lớp Giáp mới',870,()=>{
  shield(Huy.body,gold);
  during(0,440,q=>bolt(Luc.body,Huy.body,q));
  lightning(Huy,[Luc,Da],420,510,gold,()=>{});
  if(now>680)for(const u of ta){
    const [x,y]=u.body;
    shield(u.body,gold,24+5*Math.sin(at(680,440)*Math.PI));
    glyph([x,y],'Lôi',white);
    layer(.8,()=>ellipse(x,y,29,35,gold,1.4));
  }
});
const elements=['Lôi','Mộc','Thuỷ','Kim','Thổ','Phong','Hoả'];
const colors=[blue,mint,'#77adff','#ffebad','#ffa663',jade,'#ff5b39'];
scene('Nhận Ấn','Đủ ba đòn cùng hệ  •  Ấn đi vào kho của phe gây đòn',640,()=>{
  for(let i=0;i<3;i++)if(now>=i*150&&now<680)star([Giap.pin[0]+(i-1)*15,117],5,blue);
  during(330,400,q=>badge(Giap.body,'Lôi',blue,18,true));
  during(730,520,q=>badge(to(Giap.body,[80,241],q,8),'Lôi',blue,17-q*4,true));
  if(now>=1250)badge([80,241],'Lôi',blue,13,true);
});
scene('Gắn Ấn vào đòn','Bảy Ấn cùng khung  •  Biểu tượng trên đích chỉ hiện trong lúc đánh',1120,()=>{
  elements.forEach((e,i)=>badge([98+i*46,249],e,colors[i],14,true));
  during(210,710,q=>badge(to([144,249],Lu.body,q,40),'Mộc',mint,15,true));
  during(920,600,q=>badge(Lu.body,'Mộc',mint,17,true));
  during(1520,450,q=>burst(Lu.body,mint,q));
});
const results=['','Máu về người đánh','Chậm  •  Lượt của đích lùi lại','Sơ hở khi đích không có Khiên','Khiên về người đánh','Nhanh  •  Người đánh được đẩy lượt lên','Sát thương đòn đánh tăng'];
for(let i=1;i<elements.length;i++){
  const el=elements[i],col=colors[i];
  scene('Ấn '+el,results[i],i===1||i===4?1100:880,()=>{
    during(0,510,q=>badge(Lu.body,el,col,14+q*6,true));
    during(510,400,q=>burst(Lu.body,col,q,14));
    if(now<510)return;
    if(i===1||i===4){
      during(510,430,q=>comet(Lu.body,Luc.body,q,col,-29));
      if(now>=940){
        if(i===1)glyph(Luc.body,'plus',mint,17);else shield(Luc.body,col);
        number(Luc,i===1?'+17':'+35 ◆',col,940);
      }
    }else if(i===2||i===5){
      const u=i===2?Lu:Luc;
      speed(u,i===5,510);
    }else if(i===3){
      glyph(Lu.body,'crack',col,21);base(Lu,col);
    }else{
      for(let j=-1;j<=1;j++){
        const q=(at(510,780)+.22*j+1)%1;
        glyph([398+j*12,226-29*q],el,col,10+6*q);
      }
      number(Lu,'−105',col,550);
    }
  });
}
scene('Ấn Kim xuyên Khiên','Đường cắt lướt qua Khiên còn nguyên  •  Không gắn Sơ hở',740,()=>{
  shield(Lu.body,blue,26);
  if(now<470)badge(Lu.body,'Kim',gold,16,true);
  during(470,490,q=>{line([[366,230],[420,185]],gold,3,6);comet([366,230],[420,185],q,white)});
  number(Lu,'−70',orange,720);
});
