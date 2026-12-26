// Bot tìm nước đi dùng chung cho mọi tướng. Đóng trên biến của game (chạy trong vm).
const SB={};
SB.alive=x=>!x.dead&&x.hp>0;
SB.E=st=>st.units.filter(x=>x.side==='E'&&SB.alive(x)&&!x.air);
SB.A=st=>st.units.filter(x=>x.side==='A'&&SB.alive(x));
SB.cands=function(st,u){
  const out=[],E=SB.E(st),A=SB.A(st);
  if(globalThis.NOSK===u.id){for(const t of E)out.push({flip:false,k:'atk',t:[t]});if(st.potions&&!potionBlock(st,u))out.push({flip:false,k:'potion',t:[u]});if(u.stance&&!u.swap)out.forEach(c=>c.flip=true);return out}
  const stances=KIT[u.id]?.some(it=>it.k==='bh')&&!unavailable(u,'bh')?[false,true]:[false];
  const legacy=kitOf(u).some(it=>it.k==='hold');
  for(const flip of stances)for(const it of kitOf(u)){
    const k=it.k;if(k==='bh')continue;
    if(k!=='atk'&&u.cdk[k])continue;
    if(unavailable(u,k))continue;
    if(k==='lk'&&!E.length)continue;
    // Bản cũ (còn nút Giữ thế): thế Thủ không được đánh thường. Chỉ dùng khi so A/B với bản trước v1.2.
    if(legacy&&k==='atk'&&(flip?!u.stance:u.stance))continue;
    if(it.tg==='E'){
      for(const t of E)out.push({flip,k,t:[t]});
      // Khu Lôi Quyết còn dùng được lên đồng đội đang mang Giáp của chính Lục Thiểm.
      if(k==='pl')for(const a of A)if(a.aeg===u)out.push({flip,k,t:[a]});
    }else if(it.tg==='A'){
      const paired=hasGear(u,HALO)&&E.length;
      for(const a of A){if(a.aeg&&k==='ag')continue;
        if(paired)for(const e of E)out.push({flip,k,t:[a,e]});else out.push({flip,k,t:[a]});}
      if(k==='ag'&&!paired)for(const e of E)out.push({flip,k,t:[e]});
    }else out.push({flip,k,t:[]});
  }
  out.push({flip:false,k:'wait',t:[]});
  if(st.potions&&!potionBlock(st,u))out.push({flip:false,k:'potion',t:[u]});
  return out;
};
SB.uid=(st,x)=>x&&st.units.find(v=>v.uid===x.uid);
SB.eval=function(st){
  if(st.over==='lose')return -1000;
  let v=0;
  for(const u of st.units){
    if(u.side==='A'){v+=u.dead?-2:(u.hp/u.max)+0.4*Math.min(u.sh||0,u.max)/u.max}
    else if(u.side==='E'){v-=u.dead?0:1+u.hp/u.max}
  }
  v+=0.32*(st.potions||0);
  if(st.over==='win')v+=100;
  return v;
};
SB.act=async function(st,u,c){
  if(c.flip){u.stance=!u.stance;u.swap=true}
  await battleEngine(st,true,{after:st}).resolve(c.k,c.t,-1);
};
// Một lượt của đơn vị đứng đầu thanh lượt trên bản sao st.
SB.step=async function(st,heroPolicy){
  const u=nextActor(st);const eng=battleEngine(st,true,{after:st});
  if(u.side==='A'){
    prepareHero(u);
    if(st.units.some(f=>f.side==='E'&&SB.alive(f)&&f.air)){await eng.resolve('wait',[st.rock],-1);return}
    const c=await heroPolicy(st,u);await SB.act(st,u,c);
  }else{await eng.enemyTurn(u);await eng.endTurn(u)}
};
SB.with=async function(st,fn){const old=S;S=st;try{return await fn()}finally{S=old}};
SB.n=0;
// Tham lam 1 bước: thử từng nước, chấm ngay sau nước đó.
SB.greedy=async function(st,u){
  const cs=SB.cands(st,u);let best=null,bv=-Infinity;
  for(const c of cs){
    const cl=copyBattle(st),cu=SB.uid(cl,u);
    const cc={flip:c.flip,k:c.k,t:c.t.map(x=>SB.uid(cl,x))};
    let v;
    try{await SB.with(cl,()=>SB.act(cl,cu,cc));v=SB.eval(cl);SB.n++}catch(e){continue}
    if(v>bv){bv=v;best=c}
  }
  return best||{flip:false,k:'atk',t:[SB.E(st)[0]]};
};
// Nhìn trước: thử từng nước, cho trận chạy tiếp (đồng đội tham lam, quái theo AI thật)
// đến khi chính tướng này đi thêm H lượt nữa, rồi chấm.
SB.look=function(H){return async function(st,u){
  const cs=SB.cands(st,u);if(cs.length===1)return cs[0];
  let best=null,bv=-Infinity;
  for(const c of cs){
    const cl=copyBattle(st),cu=SB.uid(cl,u);
    const cc={flip:c.flip,k:c.k,t:c.t.map(x=>SB.uid(cl,x))};
    let v;
    try{
      v=await SB.with(cl,async()=>{
        await SB.act(cl,cu,cc);SB.n++;
        let mine=0,guard=0;
        while(!cl.over&&guard++<60){
          const nx=nextActor(cl);
          if(nx===cu){if(mine>=H)break;mine++}
          await SB.step(cl,SB.greedy);
        }
        return SB.eval(cl);
      });
    }catch(e){continue}
    if(v>bv){bv=v;best=c}
  }
  return best||{flip:false,k:'atk',t:[SB.E(st)[0]]};
}};
