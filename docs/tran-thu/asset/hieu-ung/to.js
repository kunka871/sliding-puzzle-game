// Tơ gốc, tơ Đồng Mệnh và tín hiệu truyền dùng chung trục neo.
function thread(u,age=0,q=1,power=0){
  if(!q)return;
  const web=age===3, col=web?pink:red,[x,y]=u.head;
  const top=[u===Luc?92:u.pin[0],-3],end=lerp(top,u.head,q);
  if(u===Luc&&q===1)line([[78,87],[92,92],[126,102]],red,1.6,3);
  const dash=web?[5,4]:[],w=web?1.65:2.35;
  const sway=2*Math.sin(now*.003+x);
  line([top,end],'#220716',w+2,0,dash);
  for(let s of [-1,1]){
    const curve=Array.from({length:15},(_,i)=>{
      const t=i/14,[a,b]=lerp(top,end,t);
      return [a+s*(9-7*t+3*Math.sin(t*8))+sway*(1-t),b];
    });
    line(curve,web?'#ffaacaa8':'#ff4264dc',1.1,2,dash);
  }
  line([top,end],col,w+power*1.6,5,dash);
  line([top,end],web?'#fff1fc':power>.3?white:'#ffb2be',.8,dash.length?0:2,dash);
  if(q<1){star(end,8,col);return}
  base(u,col,web?19:24);
  star([x,y-1],4.8+power*4,col);
  const [a,b]=u.pin;
  if(web){lotus(u.pin,13,1);return}
  const edge=age===1?'#ffa770':pink;
  const frame=[[a,b-14],[a+12,b],[a,b+14],[a-12,b],[a,b-14]];
  line(frame,edge,2,4);g.fillStyle=age===1?'#37141b':'#7d092a';g.fill();
  if(age===1)line([[a-10,b-13],[a-6,b-9],[a-9,b-6]],white,1.6);
  if(age===0)ellipse(a,b,3,3,white,0,true);
  else text([a,b+1],age,white,14);
  if(power)layer(power,()=>ellipse(a,b,17,17,pink,1.5));
}
function lotus([x,y],size,q){
  g.save();g.translate(x,y);g.scale(size/52,size/52);
  for(let i of [-3,3,-2,2,-1,1,0]){
    g.save();g.rotate(i*.456*q);
    const h=(48-2*Math.abs(i))*(.6+.4*q);
    g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-13,10,-12,h*.64,0,h);
    g.bezierCurveTo(12,h*.64,13,10,0,0);
    g.fillStyle='#760825aa';g.fill();g.strokeStyle=red;g.lineWidth=2.6;g.stroke();
    for(let k=-2;k<=2;k++){
      g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(k*6,h*.5,0,h);
      g.strokeStyle=k?pink:white;g.lineWidth=k?.8:1.4;g.stroke();
    }
    g.restore();
  }
  star([0,0],8,pink);g.restore();
}
function snap(u,t,age=1,fall=false){
  if(now<t){thread(u,age);return}
  during(t,390,q=>{
    const [x,y]=u.pin;
    layer(1-q,()=>{
      const dy=fall?90*q*q:-y*q;
      line([[x,dy],[x,y+dy-38*q]],red,2.4,4);
      line([[x+20*q,y+12*q],[u.head[0],u.head[1]+38*q]],pink,2);
      line([[x-14,y+7],[x+14,y-7]],white,2.2,4);
      burst(u.pin,red,q,10,23);
    });
  });
}
function bind(u,heal=false){
  const col=heal?mint:orange;
  during(120,320,q=>comet(hand,u.body,q,col,17));
  during(440,330,q=>burst(u.body,col,q));
  number(u,heal?'+60':'−50',col,440,1120);
  during(580,220,q=>comet(hand,[215,0],q,red));
  thread(u,0,ease(at(800,350)),1-at(1150,350));
  during(1150,290,q=>{
    const [x,y]=u.head;
    ellipse(x,y,22-19*q,9-7*q,pink,2);
  });
}
function transfer(from,targets,heal,amount,received,web=false){
  const col=heal?mint:red;
  thread(from,1,1,Math.sin(at(220,390)*Math.PI));
  targets.forEach((u,i)=>thread(u,i&&web?3:2,1,Math.sin(at(790,500)*Math.PI)));
  during(190,345,q=>burst(from.body,orange,q));
  number(from,'−'+amount,orange,210,1240);
  during(270,440,q=>{const [x,y]=from.body;line([[x-8,y+6],[x,y-3],[x+8,y+6]],white,2.4,4)});
  during(380,320,q=>comet(from.head,[from===Luc?92:from.pin[0],0],q,pink));
  for(const u of targets){
    during(700,340,q=>comet([u===Luc?92:u.pin[0],0],u.head,q,col));
    during(1040,390,q=>{burst(u.body,col,q);glyph(u.body,heal?'plus':'blade',white,15)});
    if(now>=1040){base(u,col);line([[u.foot[0]-8,u.foot[1]-8],[u.foot[0],u.foot[1]-3],[u.foot[0]+8,u.foot[1]-8]],col,2.5)}
    number(u,(heal?'+':'−')+received,col,1040);
  }
}
function control(t,attack=false){
  if(now>=t)thread(Huy);
  if(t){if(now<t)thread(Huy,1);snap(Lu,t,2)}
  if(now<t)return;
  const q=ease(at(t,220));
  if(q>0)badge(Lu.pin,'control',violet,14*q);
  for(let i of [-1,0,1])line([[398+i*8,106],[398+i*18,192]],violet,1.3,3);
  base(Lu,violet);
  if(!attack||now<470){
    base(Huy,'#a0a1b1');glyph([250,251],'cut','#ffacaa',10);
    base(Gio,violet);glyph([477,251],'target',violet);
  }
}
function intent(t,attack){
  const q=ease(at(t,220));
  // Thay chân dung ngay trong vùng ý định cũ.
  if(q>.8){
    box(398,138,76,27,ink,violet,11);
    glyph([372,138],'control',violet,9);text([391,139],'40',white,12);
    g.save();g.beginPath();g.arc(421,138,10,0,tau);g.clip();
    g.drawImage(boards.linh,908,357,92,92,410,127,22,22);g.restore();
    ellipse(421,138,10,10,violet);
    if(!attack){
      box(402,61,198,24,'#100d1fee',violet);
      text([402,62],'Huyết Luyện  →  Phong Linh',white,12);
    }
  }
}
function commandStrike(){
  if(now<1570){
    during(90,320,p=>comet([398,103],Lu.head,p,violet));
    during(410,260,p=>comet(Lu.body,Gio.body,p,violet,13));
    during(670,360,p=>burst(Gio.body,violet,p,12));
    number(Gio,'−40',violet,670);
  }
}
function weave(mixed,fade=false){
  const pair=mixed?[Huy,Giap]:[Giap,Lu],extra=mixed?[Lu,Gio]:[Gio];
  pair.forEach((u,i)=>thread(u,i+1));
  const t=fade?0:300;
  if(!fade){
    during(30,270,q=>comet(hand,[355,46],q,red,24));
    during(t,1100,q=>layer(Math.min(1,(1-q)*3),()=>{
      lotus([359,47],63,ease(clamp(q*2.3)));
    }));
  }
  for(const u of extra){
    const q=fade?1-at(590,400):ease(at(680,420));
    layer(q,()=>thread(u,3,fade?1:q));
    if(fade)during(590,400,p=>comet(u.head,[u.pin[0],8],p,pink));
  }
}
const scenes=[];
function scene(name,tip,peak,draw,board='linh',length=2200){
  scenes.push({name,tip,peak,draw,board,length,group});
}
let group='Huyết Ti';
scene('Truyền hồi máu','Lữ Khách mất 50 máu  •  Lục Thiểm hồi 15',1190,()=>transfer(Lu,[Luc],true,50,15));
scene('Hai đầu tơ','1  Sợi cũ, sẽ mất khi nối người thứ ba     2  Sợi mới',860,()=>{thread(Huy,1);thread(Lu,2)});
scene('Se Duyên lên địch','Đánh Giáp Trùng trước, thắt tơ sau',1250,()=>bind(Giap));
scene('Se Duyên lên đồng minh','Huyết Luyện hồi 60 nhờ thưởng tộc Quỷ rồi nhận tơ',1280,()=>bind(Huy,true));
scene('Nối lại','Giáp Trùng thành đầu mới nhất  •  Cả hai sợi đều còn',840,()=>{
  thread(Lu,now<650?2:1);thread(Giap,now<650?1:2,1,Math.sin(at(470,650)*Math.PI));
  during(470,520,q=>burst(Giap.pin,pink,q,9,21));
});
scene('Đẩy sợi cũ','Tơ trên Giáp Trùng đứt  •  Tơ Lữ Khách vẫn còn',760,()=>{
  snap(Giap,590);thread(Lu,now<590?2:1);thread(Gio,2,ease(at(600,400)));
});
scene('Đồng minh chịu đòn','Huyết Luyện mất 40 máu  •  Lữ Khách mất 12',1220,()=>transfer(Huy,[Lu],false,40,12));
scene('Hai địch','Giáp Trùng mất 50 máu  •  Lữ Khách mất 15',1220,()=>transfer(Giap,[Lu],false,50,15));
scene('Hai đồng minh','Huyết Luyện mất 40 máu  •  Lục Thiểm hồi 12',1220,()=>transfer(Huy,[Luc],true,40,12));
scene('Khiên chặn hết','Khiên đỡ 40  •  Máu không đổi, tơ đứng yên',760,()=>{
  thread(Huy,1);thread(Lu,2);shield(Huy.body,blue);
  during(120,300,q=>comet(Lu.body,Huy.body,q,orange));
  during(420,570,q=>burst(Huy.body,blue,q,10,24));
  number(Huy,'−40 ◆',blue,420);
});
scene('Thao Túng','Sợi trên Lữ Khách bị tiêu  •  Dấu tay điều khiển xuất hiện',800,()=>control(520));
scene('Chờ hành động','Lữ Khách đổi đích từ Huyết Luyện sang Phong Linh',750,()=>control(0));
scene('Giật dây','Lữ Khách ra đòn theo lệnh của Bạch Dạ',820,()=>{control(0,true);commandStrike()},'linh',1570);
scene('Miễn khống chế','Rồng sắp dùng Cuồng Triều  •  Không thể đổi đích',720,()=>{
  thread(Rong,1);thread(Huy,2);badge([508,111],'lock',blue,17);
  during(270,650,q=>{shield(Rong.body,blue,36);burst([508,111],blue,q)});
},'drake');
scene('Thiên Hạ Đồng Mệnh','Huyết Luyện nối với ba địch  •  Nét đứt là tơ thêm',1110,()=>weave(true));
scene('Cả phe địch','Hai đầu gốc trên địch  •  Mọi địch nối từng đôi',1150,()=>weave(false));
scene('Truyền đồng thời','Huyết Luyện mất 40 máu  •  Mỗi địch mất 12',1220,()=>transfer(Huy,bich,false,40,12,true));
scene('Đến lượt Bạch Dạ','Tơ thêm rút lên  •  Hai sợi gốc vẫn còn',795,()=>weave(true,true));
scene('Người mang tơ gục','Giáp Trùng gục  •  Chỉ còn một đầu, chưa thể truyền',810,()=>{
  snap(Giap,580,1,true);thread(Lu,now<580?2:0);
  if(now>=580)badge(Giap.body,'skull',pink);
});
scene('Bạch Dạ gục','Toàn bộ tơ rơi  •  Lệnh đã đặt vẫn còn hiệu lực',740,()=>{
  snap(Giap,540,1,true);snap(Huy,540,2,true);badge(Lu.pin,'control',violet);
  if(now>=540)badge(Da.body,'skull',pink);
});
