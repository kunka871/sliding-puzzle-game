// Bản sao engine.cjs có thêm: tắt bộ chiêu (NOSK), tắt nội tại (NOPAS), bot tự tìm nước đi (SBH), hệ số sức quái (DIFF).
// Chạy cùng mã trận đấu trong Node và Web Worker. Chỉ lấy mã từ bản game trong repo.
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

// Bản game chọn lính đi kèm tinh anh bằng sort với bộ so sánh ngẫu nhiên.
// Cố định thứ tự rút số như V8 của Node 24 trên mảng ngắn (tìm đoạn đã
// sắp rồi chèn nhị phân). Nếu dùng sort gốc, cùng seed cho quái khác trên Chromium.
function eliteOrder(pool){
  if(pool.length<2)return [...pool];
  const before=()=>Math.random()<.5;
  const descending=before();
  let i=2;
  while(i<pool.length&&before()===descending)i++;
  const result=pool.slice(0,i);
  if(descending)result.reverse();
  for(;i<pool.length;i++){
    let lo=0,hi=i;
    while(lo<hi){
      const mid=(lo+hi)>>1;
      if(before())hi=mid;
      else lo=mid+1;
    }
    result.splice(lo,0,pool[i]);
  }
  return result;
}

function source(){
  const html=fs.readFileSync(process.env.GAME||path.join(__dirname,'../../../games/tran-thu/index.html'),'utf8');
  const code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  function section(start,end){
    const a=code.indexOf(start),b=code.indexOf(end,a);
    if(a<0||b<0)throw Error('Thiếu đoạn mã '+start);
    return code.slice(a,b);
  }
  // Đánh dấu đúng lần hút máu. Không tính hồi từ thuốc, nghỉ chân hoặc Ấn Mộc.
  const call='heal(src,lost*src.ls)';
  const combat=section('const DMG_COST','// ===== Vẽ sân đấu');
  if(combat.split(call).length!==2)throw Error('Kiểm tra lại điểm đo hút máu');
  const shuffle='[...FOES].sort(()=>Math.random()-.5)';
  if(!combat.includes(shuffle))throw Error('Kiểm tra lại cách chọn lính trận tinh anh');
  return [
    eliteOrder.toString(),    'const SET={god:false,speed:1},document={body:{classList:{remove(){}}}};',
    'const dbg=()=>{},saveRun=()=>{},showMap=()=>{},showLoot=()=>{},$=()=>({style:{}});',
    section('const VER=','const SET='),
    combat.replace(shuffle,'eliteOrder(FOES)').replace(call,'observeSteal(src,lost*src.ls,heal)').replace("src.id==='voanh'&&!src.dead","src.id==='voanh'&&globalThis.NOPAS!=='voanh'&&!src.dead"),
    section('const NODE=','function saveRun'),
    section('function genMap','function showLoot('),
    section('async function botPlay','async function runSim'),
    fs.readFileSync(__dirname+'/lib.js','utf8'),'let observeSteal; return ('+experiment.toString()+')();'
  ].join('\n');
}

// Hàm này đóng trên các biến của game ở trên. Không dùng trạng thái toàn cục của Node.
function experiment(){
  FAST=true;
  let seed,record,subject;
  Math.random=()=>{
    seed=(seed+0x6D2B79F5)>>>0;
    let x=Math.imul(seed^(seed>>>15),seed|1);
    x^=x+Math.imul(x^(x>>>7),x|61);
    return ((x^(x>>>14))>>>0)/4294967296;
  };
  const smart=POL.smart;
  POL.smart=h=>{
    if(globalThis.NOSK===h.id){if(h.id==='huyetluyen'&&h.stance&&!h.swap){h.stance=false;h.swap=true}return ['atk',[foes().filter(alive).sort((a,b)=>a.hp-b.hp)[0]]]}
    if((h.id!==HL.id||globalThis.HLPOT)&&h.hp<=h.max*.4&&S.potions)return ['potion',[h]];
    const [k,targets]=smart(h);
    const wind=k==='sm'&&foes().find(f=>alive(f)&&f.id==='phonglinh');
    return [k,wind?[wind]:targets];
  };
  observeSteal=function(h,n,heal){
    const hp=h.hp,shield=h.helmShield||0;
    heal(h,n);
    if(h.id!==subject||!heroes().includes(h))return;
    record.heal+=h.hp-hp;
    record.shield+=(h.helmShield||0)-shield;
  }
  // Đếm nước bot chọn theo loại trận (tiêu chí cân bằng: không nước nào gần 0% hay 100% ở mọi loại trận).
  function moveLabel(u,c){
    const t=c.t[0];
    if(c.k==='potion')return 'Thuốc';
    if(c.k==='wait')return u.id==='voanh'&&typeof canHoldVeil==='function'&&canHoldVeil(u)?'Chờ giữ ẩn':'Bỏ lượt';
    if(u.id==='lucthiem'){
      if(c.k==='ag')return c.t.length>1?'Thần Khí đôi':t.side==='A'?'Thần Khí · Giáp':'Thần Khí · Thương';
      if(c.k==='pl')return t.side==='A'?'Khu Lôi · lan Giáp':t.spearBy===u?'Khu Lôi · lan Dấu':'Khu Lôi · đánh thẳng';
      return c.k==='lk'?'Lôi Kiếp':'Đánh thường';
    }
    if(u.id==='huyetluyen')return (c.k==='tc'?'Toái Cốt':'Đánh thường')+' · '+((c.flip?!u.stance:u.stance)?'Thủ':'Công');
    if(c.k==='atk')return u.stealth?'Đánh thường (ẩn)':'Đánh thường';
    return SK[c.k]?.n||c.k;
  }
  function logMove(u,c){
    const kind=CUR?.kind||'?',book=(globalThis.MOVELOG[kind]??={}),hero=(book[u.sn]??={});
    const label=moveLabel(u,c);hero[label]=(hero[label]||0)+1;
  }
  async function sbPlay(){
    const pol=SB.look(globalThis.SBH);
    while(!S.over&&S.turn<300){const u=nextActor();
      if(u.side==='A'){startHeroTurn(u);
        if(foes().some(f=>f.air)){const move=S.solution?.shift();await heroAct(move?.k||'wait',[S.rock]);continue}
        const s0=seed;seed=(s0^0x5bd1e995)>>>0;
        const c=await pol(S,u);
        seed=s0;
        if(globalThis.MOVELOG)logMove(u,c);
        await SB.act(S,u,c);
      }else{
        if(globalThis.MOVELOG&&u.id==='mavu'&&plan(u,heroes()).k==='dive'){
          const d=(globalThis.MOVELOG.dive??={blocked:0,broken:0,miss:0,cancel:0,nosol:0});
          const r=pillarResult(S.rock);d[u.cancelled?'cancel':r==='blocked'?'blocked':r==='broken'?'broken':'miss']++;
        }
        if(globalThis.MOVELOG&&u.id==='mavu'&&u.air&&S.rock&&!S.solution?.length&&pillarResult(S.rock)!=='blocked')(globalThis.MOVELOG.dive??={}).nosol=(globalThis.MOVELOG.dive.nosol||0)+1;
        await enemyTurn(u);await endTurn(u)}}
    return S.over;
  }
  const builds={
    bare:[[],[],[]],
    noHelm:[[],[PACT],[HALO]],
    noPact:[[HELM],[],[HALO]],
    pact:[[HELM],[PACT],[HALO]],
    gu:[[HELM],[GU],[HALO]]
  };
  const order=['nghi','linh','tinhanh','drake','cuoi'];
  async function play(cfg,variant,i){
    subject=cfg.hero;globalThis.NOSK=variant.nosk?cfg.hero:null;globalThis.NOPAS=variant.nosk===2?cfg.hero:null;
    record={win:0,reach:0,alive:0,floors:0,heal:0,shield:0};
    // Mỗi tầng có chuỗi ngẫu nhiên riêng. Đánh lâu ở tầng trước không đổi quái tầng sau.
    const mapSeed=Math.imul(cfg.seed+i,0x9e3779b1)>>>0;
    seed=mapSeed;
    newRun();
    const party=inventory(RUN).party;
    party.forEach((p,j)=>p.gear=[...builds[cfg.build][j]]);
    const index=TEAM.findIndex(h=>h.id===subject);
    (variant.vec||[variant.points,0,0]).forEach((d,k)=>party[index].points[k]+=d);
    for(const h of TEAM)RUN.hp[h.id]=outfitted(h).hp;
    for(let f=0;f<FLOORS;f++){
      const row=RUN.map[f];
      const rank=j=>cfg.drake&&row[j].k==='drake'?-1:order.indexOf(row[j].k);
      const node=[...avail()].sort((a,b)=>rank(a)-rank(b))[0];
      seed=(mapSeed+Math.imul(f+1,0x85ebca6b))>>>0;
      enterNode(node);
      if(row[node].k!=='nghi'){
        const h=heroes().find(x=>x.id===subject);
        if(h){
          h.ls=(Math.round((h.ls||0)*100)+variant.bonus)/100;if(globalThis.NOPAS===h.id)h.ls=0;
          if(f===FLOORS-1)record.reach=1;
        }
        if(globalThis.DIFF)for(const f of foes()){f.hp=f.max=Math.round(f.max*globalThis.DIFF);f.dmg=Math.round(f.dmg*globalThis.DIFF)}
        const boss=f===FLOORS-1&&foes()[0]?.id;
        const outcome=await (globalThis.SBH?sbPlay():botPlay(POL.smart));
        if(boss&&globalThis.MOVELOG){const b=((globalThis.MOVELOG.boss??={})[boss]??={win:0,lose:0,turns:0});b[outcome==='win'?'win':'lose']++;b.turns+=S.turn}
        if(!outcome)throw Error('Vượt giới hạn lượt ở bản đồ '+(i+cfg.seed));
        if(outcome!=='win')break;
        if(f===FLOORS-1){
          record.win=1;
          record.alive=Number(!!h&&!h.dead);
          record.floors+=record.alive;
          break;
        }
        runEnd(true);
        if(globalThis.MOVELOG)(globalThis.MOVELOG.helm??=[]).push(RUN.carry?.team?.huyetluyen?.helmShield||0);
        // Không nhận đồ rơi. Cùng trang bị từ tầng đầu tới hết run.
        delete inventory(RUN).offer;
      }
      if(!RUN.dead.includes(subject))record.floors++;
    }
    return record;
  }
  async function run(options={},progress=()=>{}){
    const cfg={hero:HL.id,build:'pact',drake:false,seed:1,n:100,bonus:10,max:12,...options};
    const base=TEAM.find(h=>h.id===cfg.hero);
    if(!base||!Object.hasOwn(builds,cfg.build)||typeof cfg.drake!=='boolean')throw Error('Sai tướng, trang bị hoặc đường đi');
    for(const [key,limit] of Object.entries({n:5000,max:40,seed:1000000000,bonus:100})){
      if(!Number.isInteger(cfg[key])||cfg[key]<1||cfg[key]>limit)throw Error('Sai tham số '+key);
    }
    const gear=builds[cfg.build][TEAM.indexOf(base)];
    const start=Math.round(lifeSteal(base,gear)*100);
    const variants=cfg.variants||[{points:0,bonus:cfg.bonus},...Array.from({length:cfg.max+1},(_,points)=>({points,bonus:0}))];globalThis.HLPOT=!!cfg.hlpot;
    const rows=[],target=[];
    for(const v of variants){
      const pts=[...base.allocation];
      pts[0]+=v.points;
      const row={...v,hp:0,ls:start+v.bonus,
        win:0,reach:0,alive:0,floors:0,heal:0,shield:0,better:0,worse:0};
      for(let i=0;i<cfg.n;i++){
        const result=await play(cfg,v,i);
        if(rows.length===0)target.push(result.win);
        for(const key of Object.keys(result))row[key]+=result[key];
        if(target[i]>result.win)row.better++;
        if(target[i]<result.win)row.worse++;
        if((i+1)%25===0||i+1===cfg.n)progress(rows.length*cfg.n+i+1,variants.length*cfg.n);
      }
      rows.push(row);
    }
    return {version:VER,cfg,name:base.sn,items:builds[cfg.build].flat().map(x=>GEAR[x]),rows};
  }
  return run;
}
function createRunner(){
  return vm.compileFunction(source(),['Math'])(Object.create(Math));
}
module.exports={source,createRunner};
