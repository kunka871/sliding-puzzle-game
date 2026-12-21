const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const page=fs.readFileSync(path.join(__dirname,'../games/tran-thu/index.html'),'utf8');
const code=page.match(/<script>([\s\S]*?)<\/script>/)[1];
// Cùng khung với preview.test.cjs, đội có Bạch Dạ thay Lục Thiểm.
function run(body){
  const elements=new Map();
  function el(id){
    if(!elements.has(id))elements.set(id,{
      style:{},clientWidth:420,classList:{add(){},remove(){},toggle(){},contains(){return false}},
      getContext(){return {}},getBoundingClientRect(){return {left:0,top:0,width:70,height:30}},
      querySelectorAll(){return []},addEventListener(k,fn){this[k]=fn}
    });
    return elements.get(id);
  }
  const ctx={document:{getElementById:el,body:el('body'),querySelectorAll:()=>[]},
    window:{addEventListener(){}},Image:class{},innerWidth:844,innerHeight:390,
    performance,addEventListener(){},requestAnimationFrame(){},setTimeout(){},clearTimeout(){},console,assert};
  return vm.runInNewContext(code+`
    FAST=true;FIGHT='linh';setTeam(['huyetluyen','voanh','bachda']);newGame();
    const [hl,va,bd]=heroes();
    // a Giáp Trùng (ô 0), b Quỷ Nha (ô 3), c Lữ Khách (ô 1), d Phong Linh (ô 2).
    S.units=[hl,va,bd,...FOES.map((f,i)=>{const u=mk(f,'E');u.uid='u'+(i+3);u.hp=u.max=1000;return u})];
    const [a,b,c,d]=foes();
    function turn(h){h.t=0;startHeroTurn(h);render()}
    const ids=()=>(bd.threads||[]).map(x=>x.uid);
    (async()=>{${body}})()
  `,ctx);
}

test('Chỉ số gốc Bạch Dạ · 250 Máu, 50 Công, Tốc 8, đủ 100 điểm',()=>run(`
  assert.equal(bd.id,'bachda');assert.equal(bd.max,250);assert.equal(bd.dmg,50);assert.equal(bd.spd,8);
  assert.equal(BD.allocation.reduce((x,y)=>x+y,0),100);
  assert.equal(new Set(heroes().map(h=>h.slot)).size,3);
`));

test('Se Duyên · đánh địch 100% Công, hồi đồng minh 100% Công, tối đa 2 đầu, đầu thứ ba thay sợi cũ nhất',()=>run(`
  turn(bd);await heroAct('atk',[a]);
  assert.equal(a.hp,950);assert.deepEqual(ids(),[a.uid]);
  hl.hp=200;turn(bd);await heroAct('atk',[hl]);
  assert.equal(hl.hp,260); // 50 Công, thưởng Quỷ ×1,2
  assert.deepEqual(ids(),[a.uid,hl.uid]);
  turn(bd);await heroAct('atk',[b]);
  assert.deepEqual(ids(),[hl.uid,b.uid]);
  // Nối lại người đang có tơ: làm mới và thành sợi mới nhất.
  turn(bd);await heroAct('atk',[hl]);
  assert.deepEqual(ids(),[b.uid,hl.uid]);
  // Tự nối chính mình được.
  bd.hp=100;turn(bd);await heroAct('atk',[bd]);
  assert.equal(bd.hp,150);assert.deepEqual(ids(),[hl.uid,bd.uid]);
`));

test('Huyết Ti · truyền 30% máu thật mất, Khiên đỡ hết thì không truyền, không truyền tiếp',()=>run(`
  bd.threads=[{uid:hl.uid,left:2,set:-1},{uid:a.uid,left:2,set:-1}];
  hl.hp=200;turn(va);await heroAct('atk',[a]);
  // Vô Ảnh 70 Công: địch mất 70, Huyết Luyện hồi 21, thành 25 nhờ Quỷ tộc.
  assert.equal(a.hp,930);assert.equal(hl.hp,225);
  // Đồng minh mất máu: địch đầu kia chịu 30%.
  await enemyTurn(c);await endTurn(c);
  const lost=225-hl.hp;assert.ok(lost>0);
  assert.equal(a.hp,930-Math.round(lost*.3));
  // Khiên đỡ trọn: không truyền.
  const before=hl.hp;a.sh=500;turn(va);await heroAct('atk',[a]);
  assert.equal(hl.hp,before);
  // Hai địch nối nhau: chỉ truyền một lần, không dội ngược.
  a.sh=0;bd.threads=[{uid:a.uid,left:2,set:-1},{uid:b.uid,left:2,set:-1}];
  const [ha,hb]=[a.hp,b.hp];turn(va);await heroAct('atk',[a]);
  assert.equal(a.hp,ha-70);assert.equal(b.hp,hb-21);
`));

test('Tơ không tự hết hạn; đánh lại đầu đang nối không mất đầu kia; sợi thứ ba đẩy sợi cũ; Bạch Dạ gục thì mất hết tơ',()=>run(`
  turn(bd);await heroAct('atk',[a]);
  turn(bd);await heroAct('atk',[b]);
  for(let i=0;i<4;i++){turn(bd);await heroAct('wait',[])}
  assert.deepEqual(ids(),[a.uid,b.uid]);
  turn(bd);await heroAct('atk',[b]);turn(bd);await heroAct('atk',[b]);
  assert.deepEqual(ids(),[a.uid,b.uid]);
  turn(bd);await heroAct('atk',[a]);assert.deepEqual(ids(),[b.uid,a.uid]);
  turn(bd);await heroAct('atk',[c]);assert.deepEqual(ids(),[a.uid,c.uid]);
  bd.hp=0;bd.dead=true;await endTurn(c);
  assert.deepEqual(ids(),[]);assert.equal(weaver(),undefined);
`));

test('Thao Túng · đổi đích hành động kế tiếp, tiêu tơ, không tự đánh mình, hết hiệu lực sau lượt của nó',()=>run(`
  bd.threads=[{uid:c.uid,left:2,set:-1}];
  assert.ok(!unavailable(bd,'tt'));
  assert.ok(!puppetTargets(c).includes(c));
  turn(bd);
  await assert.rejects(()=>heroAct('tt',[c,c]));busy=false;
  // Qua giao diện: chạm địch mang tơ, chạm đích mới, chạm lại để xác nhận.
  turn(bd);pick('tt');await tapUnit(c.uid);assert.deepEqual(picks,[c]);
  await tapUnit(d.uid);assert.ok(forecast);
  assert.equal(plan(forecast.after.units.find(x=>x.uid===c.uid),heroes(),forecast.after).t.uid,d.uid);
  await tapUnit(d.uid);
  assert.equal(c.puppet,d.uid);assert.deepEqual(ids(),[]);assert.equal(bd.cdk.tt,4);
  assert.equal(plan(c).t,d);assert.match(intent(c,true),/Thao Túng/);
  const [hp,dh]=[heroes().map(h=>h.hp),d.hp];
  await enemyTurn(c);await endTurn(c);
  assert.equal(d.hp,dh-c.dmg);assert.deepEqual(heroes().map(h=>h.hp),hp);
  assert.equal(c.puppet,undefined);assert.equal(plan(c).t.side,'A');
`));

test('Thao Túng · đích mới gục trước lượt quái thì quái chọn đích như thường',()=>run(`
  c.puppet=d.uid;d.hp=0;d.dead=true;
  assert.equal(plan(c).t.side,'A');
  // Đòn diện rộng bị Thao Túng đánh sang phe của đích mới.
  d.hp=1000;d.dead=false;d.ch=d.sk.charge;d.puppet=a.uid;
  const team=heroes().map(h=>h.hp);
  await enemyTurn(d);await endTurn(d);
  assert.deepEqual(heroes().map(h=>h.hp),team);
  assert.ok(a.hp<1000&&b.hp<1000&&c.hp<1000);assert.equal(d.hp,1000);
  // Giáp Trùng bị Thao Túng dựng Khiên cho đích mới (20% máu tối đa của đích, thưởng tộc theo đích).
  a.n=1;a.cd=0;a.puppet=hl.uid;const sh=hl.sh;
  await enemyTurn(a);await endTurn(a);
  assert.equal(hl.sh-sh,Math.floor(Math.floor(hl.max*.2)*6/5));
`));

test('Thiên Hạ Đồng Mệnh · đồng minh nối tới 3 địch theo ô, hai địch nối toàn bộ, mất vào đầu lượt kế',()=>run(`
  bd.threads=[{uid:hl.uid,left:2,set:-1},{uid:hl.uid==='x'?'':a.uid,left:2,set:-1}];
  turn(bd);await heroAct('thdm',[bd]);
  assert.equal(bd.cdk.thdm,4);
  assert.deepEqual(bd.web,[[hl.uid,a.uid],[hl.uid,c.uid],[hl.uid,d.uid]]);
  const before=[a.hp,b.hp,c.hp,d.hp];
  hl.sh=0;await enemyTurn(b);await endTurn(b);
  const lost=hl.max-hl.hp,n=Math.round(lost*.3);
  assert.ok(lost>0);
  assert.deepEqual([a.hp,b.hp,c.hp,d.hp],[before[0]-n,before[1],before[2]-n,before[3]-n]);
  turn(bd);assert.equal(bd.web,undefined);
  // Hai địch: mọi địch nối từng đôi.
  bd.threads=[{uid:a.uid,left:2,set:-1},{uid:b.uid,left:2,set:-1}];bd.cdk.thdm=0;
  await heroAct('thdm',[bd]);assert.equal(bd.web.length,6);
  const hp=[a.hp,b.hp,c.hp,d.hp];turn(va);await heroAct('atk',[c]);
  assert.deepEqual([a.hp,b.hp,c.hp,d.hp],[hp[0]-21,hp[1]-21,hp[2]-70,hp[3]-21]);
  // Hai đồng minh: không dùng được.
  bd.threads=[{uid:hl.uid,left:2,set:-1},{uid:va.uid,left:2,set:-1}];bd.cdk.thdm=0;
  assert.ok(unavailable(bd,'thdm'));
`));

test('Miễn khống chế · Địa Hỏa Long sắp Cuồng Triều, Ma Vũ Điểu sắp Long Quyển Phong',()=>run(`
  const drake=mk(DRAKE,'E');drake.uid='dk';S.units=[hl,va,bd,drake];
  drake.n=1;assert.ok(uncontrollable(drake));assert.equal(plan(drake).k,'wave');
  bd.threads=[{uid:drake.uid,left:2,set:-1}];
  assert.match(puppetBlock(drake),/Miễn khống chế/);assert.ok(unavailable(bd,'tt'));
  assert.match(intent(drake,true),/Miễn khống chế/);
  // Thế Thủ không Khiêu khích được, Ấn Thủy không làm Chậm.
  hl.stance=true;turn(hl);await heroAct('atk',[drake]);assert.equal(drake.tauntBy,undefined);
  const t=drake.t;S.marks.A=['Thuỷ'];turn(va);armed=0;await heroAct('atk',[drake]);assert.equal(drake.t,t);
  drake.n=2;assert.ok(!uncontrollable(drake));assert.equal(puppetBlock(drake),'');
  const bird=mk(BIRD,'E');bird.cdk={blade:2,storm:0};bird.n=1;
  S.units=[hl,va,bd,bird];assert.equal(plan(bird).k,'storm');assert.ok(uncontrollable(bird));
  bird.cdk.blade=0;assert.equal(plan(bird).k,'blade');assert.ok(!uncontrollable(bird));
`));

test('Chọn đội · 3 trong 4 tướng, lưu theo run, đồ riêng của tướng vắng không rơi',()=>run(`
  FIGHT=null;newRun(['bachda','voanh','lucthiem']);
  assert.deepEqual(RUN.team,['voanh','lucthiem','bachda']);
  assert.deepEqual(TEAM.map(b=>b.id),RUN.team);
  assert.deepEqual(Object.keys(RUN.hp),RUN.team);
  const inv=inventory(RUN);assert.deepEqual(inv.party.map(p=>p.name),['Vô Ảnh','Lục Thiểm','Bạch Dạ']);
  const pool=lootPool(RUN,inv).map(x=>x.id);
  assert.ok(!pool.includes(HELM)&&!pool.includes(BOOK)&&pool.includes(HALO));
  enterNode(0);assert.deepEqual(heroes().map(h=>h.id),RUN.team);
  // Run cũ không có đội: về đội mặc định.
  setTeam(undefined);assert.deepEqual(TEAM.map(b=>b.id),DEFAULT_TEAM);
  newRun();assert.deepEqual(RUN.team,DEFAULT_TEAM);
`));

test('Thử trang bị riêng khi đội không có Lục Thiểm · dùng đội mẫu, giữ đội của run',()=>run(`
  CUR=null;FIGHT='relic';newGame();
  assert.deepEqual(heroes().map(h=>h.id),['huyetluyen','voanh','lucthiem']);
  assert.equal(heroes().find(h=>h.kiep).t,0);
  assert.deepEqual(TEAM.map(b=>b.id),['huyetluyen','voanh','bachda']);
`));

test('Gương: đòn chia chừa 1 Khiên, Huyết Ti lấy nốt thì không kích Địa chấn; đòn chia phá Khiên thì kích một lần',()=>run(`
  const st=mk(ELITES.find(e=>e.id==='thachtam'),'E');st.uid='u9';st.hp=st.max=1000;S.units.push(st);
  va.gear=[MIRROR];
  const keep=S.units.map(u=>[u,u.hp,u.sh]),reset=()=>keep.forEach(([u,hp,sh])=>{u.hp=hp;u.sh=sh});
  // Đo phần Gương chia cho Thạch Tâm.
  st.sh=1000;turn(va);await heroAct('atk',[a]);const share=1000-st.sh;reset();
  assert.ok(share>0);
  // Đòn chia chừa đúng 1 Khiên, tơ từ Giáp Trùng lấy nốt.
  st.sh=share+1;bd.threads=[{uid:a.uid},{uid:st.uid}];
  const hp0=heroes().map(h=>h.hp);
  turn(va);await heroAct('atk',[a]);
  assert.equal(st.sh,0);assert.ok(st.hp<1000);
  assert.deepEqual(heroes().map(h=>h.hp),hp0,'không được Địa chấn');
  // Đối chứng: đòn chia phá Khiên thì Địa chấn đánh cả đội đúng một lần.
  reset();bd.threads=[];st.sh=share-1;
  turn(va);await heroAct('atk',[a]);
  const lost=heroes().map((h,i)=>hp0[i]-h.hp);
  assert.ok(lost.every(x=>x>0),'Địa chấn phải đánh cả đội: '+lost);
  assert.ok(lost.every(x=>x<=Math.ceil(st.dmg*0.45*1.3)),'chỉ một lần: '+lost);
`));

test('Huyết Ti truyền cả khi mất máu ngoài đòn: trả Nợ, Kết liễu, Đứt Đồng Sinh',()=>run(`
  // Trả nợ cuối lượt: Huyết Luyện mất 100 máu thật, địch đầu kia mất 30.
  bd.threads=[{uid:hl.uid},{uid:a.uid}];
  hl.debt=100;const h0=hl.hp;
  turn(hl);await heroAct('wait',[]);
  assert.equal(h0-hl.hp,100);assert.equal(a.hp,970);
  // Kết liễu: phần máu bị xóa cũng truyền, Bạch Dạ hồi theo cả 150 máu địch mất (trước đây chỉ 26).
  bd.threads=[{uid:b.uid},{uid:bd.uid}];b.hp=150;bd.hp=50;
  turn(va);va.cdk.ks=0;await heroAct('ks',[b]);
  assert.ok(b.dead);
  assert.ok(bd.hp-50>=healingFor(bd,44),'Bạch Dạ hồi '+(bd.hp-50));
  // Đứt Đồng Sinh: người còn lại mất nửa máu tối đa, đầu tơ bên kia nhận 30%.
  bd.threads=[{uid:hl.uid},{uid:c.uid}];hl.hp=hl.max;va.bond=hl.id;hl.bond=va.id;va.hp=0;va.dead=true;
  turn(hl);await heroAct('wait',[]);
  assert.equal(c.hp,1000-Math.round(Math.ceil(hl.max/2)*.3));
`));
