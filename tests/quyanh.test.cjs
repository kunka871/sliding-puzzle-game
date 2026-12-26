const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const page=fs.readFileSync(path.join(__dirname,'../games/tran-thu/index.html'),'utf8');
const code=page.match(/<script>([\s\S]*?)<\/script>/)[1];
// Cùng khung với bachda.test.cjs. Đội: hai thân thể và Quỷ Ảnh.
function run(body,team=['huyetluyen','voanh','quyanh']){
  const elements=new Map();
  function el(id){
    if(!elements.has(id))elements.set(id,{
      style:{},clientWidth:420,classList:{add(){},remove(){},toggle(){},contains(){return false}},
      getContext(){return {}},getBoundingClientRect(){return {left:0,top:0,width:70,height:30}},
      querySelectorAll(){return []},addEventListener(k,fn){this[k]=fn},insertAdjacentHTML(){}
    });
    return elements.get(id);
  }
  const ctx={document:{getElementById:el,body:el('body'),querySelectorAll:()=>[]},
    window:{addEventListener(){}},Image:class{},innerWidth:844,innerHeight:390,
    performance,addEventListener(){},requestAnimationFrame(){},setTimeout(){},clearTimeout(){},console,assert};
  return vm.runInNewContext(code+`
    FAST=true;FIGHT='linh';setTeam(${JSON.stringify(team)});newGame();
    const qa=shadeOf(),[A,B]=heroes();
    // a Giáp Trùng, b Quỷ Nha, c Lữ Khách, d Phong Linh. Máu 1000 cho dễ đếm.
    S.units=[qa,A,B,...FOES.map((f,i)=>{const u=mk(f,'E');u.uid='u'+(i+3);u.hp=u.max=1000;return u})];
    const [a,b,c,d]=foes();
    moveShade(S,A);
    function turn(h){h.t=0;for(const u of S.units)if(u!==h&&u.t<=0)u.t=1;startHeroTurn(h);render()}
    const gear=(id,h)=>{doffShadow(S);qa.slotGear=[id];moveShade(S,h||hostOf())};
    const snap=u=>JSON.stringify({n:u.n,cd:u.cd,ch:u.ch,cdk:u.cdk,t:u.t,puppet:u.puppet,rage:u.rage,sh:u.sh});
    (async()=>{${body}})()
  `,ctx);
}

test('Có lượt nhưng không có thân thể · dòng lượt ba tướng, hai thân thể, không bao giờ là đích',()=>run(`
  assert.equal(heroes().length,2);assert.ok(!alive(qa));
  assert.ok(preview(8).some(x=>x.u===qa));
  turn(qa);assert.equal(actor(),qa);
  A.stealth=B.stealth=true;
  assert.equal(targetOf(c),null);assert.equal(plan(c).k,'wait');
  A.stealth=B.stealth=false;
  const before=A.hp+B.hp;d.ch=4;await enemyTurn(d);
  assert.equal(before-A.hp-B.hp,60); // hai người, mỗi người 30
  assert.ok(!qa.dead&&qa.hp===0);
`));

test('Gọi vật chủ đánh · đánh ngay, giữ nguyên lượt, hồi chiêu và trạng thái theo lượt',()=>run(`
  B.t=9;moveShade(S,B);B.cdk.ks=2;turn(qa);const t=qa.t;
  await heroAct('atk',[B,a]);
  assert.equal(a.hp,930);assert.equal(B.t,9);assert.equal(B.cdk.ks,2);assert.equal(qa.t,t+12.5);
  assert.equal(hostOf(),B);
  // Vô Ảnh đang ẩn: hiện hình, hồi nhanh 1 lượt, chí mạng vẫn chờ lượt của chính mình.
  B.stealth=true;B.empNext=true;turn(qa);await heroAct('atk',[B,a]);
  assert.equal(a.hp,860);assert.ok(!B.stealth&&B.empNext);assert.equal(B.cdk.ks,1);
  // Lượt sau của Vô Ảnh vẫn chí mạng.
  turn(B);await heroAct('atk',[a]);assert.equal(a.hp,860-105);
  // Không gọi đánh lên đồng minh trừ Bạch Dạ.
  turn(qa);await assert.rejects(()=>heroAct('atk',[B,A]));
`));

test('Gọi Bạch Dạ · hồi đồng minh hoặc đánh địch, gắn tơ theo luật của Bạch Dạ',()=>run(`
  const bd=heroes().find(h=>h.id==='bachda'),hl=heroes().find(h=>h.id==='huyetluyen');
  moveShade(S,bd);hl.hp=200;
  turn(qa);await heroAct('atk',[bd,hl]);assert.equal(hl.hp,260);
  turn(qa);await heroAct('atk',[bd,a]);
  assert.deepEqual(bd.threads.map(x=>x.uid),[hl.uid,a.uid]);
  bd.hp=100;turn(qa);await heroAct('atk',[bd,bd]);assert.equal(bd.hp,150);
`,['huyetluyen','bachda','quyanh']));

test('Gọi Lục Thiểm · đòn đánh cho 1 Trống, không cộng Trống của hành động',()=>run(`
  const lt=heroes().find(h=>h.id==='lucthiem');moveShade(S,lt);lt.drum=0;
  turn(qa);await heroAct('atk',[lt,a]);assert.equal(lt.drum,1);
  turn(lt);await heroAct('atk',[a]);assert.equal(lt.drum,3);
`,['huyetluyen','lucthiem','quyanh']));

test('Địch tự đánh mình · dùng Công hiện tại của nó, qua Khiên, vật chủ không đổi',()=>run(`
  c.sh=15;turn(qa);await heroAct('atk',[c]);
  assert.equal(c.sh,0);assert.equal(c.hp,1000-(c.dmg-15));assert.equal(hostOf(),A);
  a.dmg=30;a.thi=20;a.rage=2;turn(qa);await heroAct('atk',[a]);assert.equal(a.hp,930);
  // Quái ghi nhớ vật chủ, không ghi nhớ bóng.
  c.aim='retaliate';c.lastAttacker=null;turn(qa);await heroAct('atk',[c]);assert.equal(c.lastAttacker,A.uid);
  // Địa Hỏa Long không nhận Hỏa, nhưng đòn của bóng không mang hệ.
  const dr=mk(DRAKE,'E');dr.uid='dr';S.units.push(dr);const hp=dr.hp;
  turn(qa);await heroAct('atk',[dr]);assert.equal(hp-dr.hp,dr.dmg);
`));

test('Đổi vật chủ · người mới giảm 50% đến đầu lượt kế của bóng, không cộng dồn, dự báo tính đúng',()=>run(`
  c.dmg=40;c.cd=2;c.aim='retaliate';c.lastAttacker=B.uid;
  assert.ok(!covered(A)&&!covered(B));
  assert.equal(attackPower(c,plan(c),S),40);
  turn(qa);await heroAct('atk',[B]);
  assert.equal(hostOf(),B);assert.ok(covered(B)&&!covered(A));
  assert.equal(attackPower(c,plan(c),S),20);
  const hp=B.hp;await enemyTurn(c);assert.equal(hp-B.hp,20);
  // Thiêu Đốt không được giảm.
  const h2=B.hp;B.burn=1;await endTurn(B);assert.equal(h2-B.hp,fireAmount(B,1));
  turn(qa);assert.ok(!covered(B));
`));

test('Còn một đồng minh · tự chuyển sang, luôn giảm 50%; người gục trong cùng đợt không che cho đồng đội',()=>run(`
  A.hp=30;d.ch=4;const hp=B.hp;await enemyTurn(d);await endTurn(d);
  assert.ok(A.dead);assert.equal(hp-B.hp,30); // cùng đợt: chưa giảm
  assert.equal(hostOf(),B);assert.ok(covered(B));assert.equal(S.over,null);
  turn(qa);assert.ok(covered(B));
  const h2=B.hp;d.ch=4;await enemyTurn(d);assert.equal(h2-B.hp,15);
  B.hp=1;d.ch=4;await enemyTurn(d);await endTurn(d);
  assert.equal(S.over,'lose');
`));

test('Người ngoài gục · bóng giữ vật chủ; hai người gục cùng đòn thì thua',()=>run(`
  B.hp=10;d.ch=4;await enemyTurn(d);await endTurn(d);
  assert.ok(B.dead);assert.equal(hostOf(),A);assert.ok(covered(A));
  A.hp=5;d.ch=4;await enemyTurn(d);await endTurn(d);assert.equal(S.over,'lose');
`).then(()=>run(`
  A.hp=B.hp=10;d.ch=4;await enemyTurn(d);await endTurn(d);assert.equal(S.over,'lose');
`)));

test('Như Ảnh · thêm một đích, trả chi phí một lần, tính riêng từng đích',()=>run(`
  moveShade(S,B);turn(qa);await heroAct('na',[B]);
  assert.ok(B.twin);assert.equal(qa.cdk.na,3);
  // Đòn gọi từ bóng không tiêu Như Ảnh.
  turn(qa);assert.ok(unavailable(qa,'na'));await heroAct('atk',[B,d]);assert.ok(B.twin);
  c.sh=100;turn(B);await heroAct('ks',[a,c]);
  assert.equal(a.hp,825);assert.equal(c.sh,0);assert.equal(c.hp,925);assert.equal(B.cdk.ks,3);assert.ok(!B.twin);
  // Không có Như Ảnh: không được thêm đích.
  B.cdk.ks=0;turn(B);await assert.rejects(()=>heroAct('ks',[a,c]));
`));

test('Như Ảnh · Toái Cốt dùng cùng lượng Chiến Ý cho cả hai, tiêu một lần; đích phụ đã gục thì bỏ qua',()=>run(`
  A.cy=60;A.twin=true;turn(A);const n=totalDamage(A,null,MOVES.tc,null,{stacks:60});
  await heroAct('tc',[a,b]);
  assert.equal(a.hp,1000-n);assert.equal(b.hp,1000-n);assert.equal(A.cy,0);assert.equal(A.cdk.tc,3);
  // Lôi Ấn từ đòn đầu hạ luôn đích phụ: không lỗi, chuỗi dừng.
  A.twin=true;b.hp=5;S.marks.A=['Lôi'];turn(A);armed=0;await heroAct('atk',[a,b]);
  assert.ok(b.dead);assert.ok(!A.twin);
`));

test('Như Ảnh · được dồn hai lần vào một đích, kể cả boss đơn; đích gục ở lần đầu thì dừng',()=>run(`
  moveShade(S,B);
  for(const x of [b,c,d]){x.dead=true;x.hp=0}
  turn(qa);assert.ok(!unavailable(qa,'na'));await heroAct('na',[B]);
  turn(B);await heroAct('ks',[a,a]);assert.equal(a.hp,1000-175-88);assert.ok(!B.echo);assert.equal(B.cdk.ks,3);assert.ok(!B.twin);
  A.twin=true;A.cy=60;turn(A);const n=totalDamage(A,null,MOVES.tc,null,{stacks:60});a.hp=1000;
  await heroAct('tc',[a,a]);assert.equal(a.hp,1000-n-n/2);assert.equal(A.cy,0);
  // Chạm trên giao diện: mặc định trùng đích.
  b.dead=false;b.hp=1000;B.twin=true;turn(B);mode='atk';await tapUnit(a.uid);
  assert.equal(picks[0],a);assert.equal(picks[1],a);assert.match($('log').textContent,/Như Ảnh/);
  await tapUnit(b.uid);assert.equal(picks[1],b);
  const [x,y]=[a.hp,b.hp];await tapUnit(b.uid);assert.equal(x-a.hp,70);assert.equal(y-b.hp,70);
  a.hp=50;B.twin=true;turn(B);await heroAct('atk',[a,a]);assert.ok(a.dead);assert.ok(!B.twin);
`));

test('Như Ảnh · Nguyệt Hoa lan cả sân nên chọn đích nào lần hai cũng còn 50%; hồi trùng một người còn 50%',()=>run(`
  B.gear=[MIRROR];
  const dealt=async t2=>{for(const x of foes())x.hp=1000;B.twin=true;turn(B);await heroAct('atk',[a,t2]);return foes().reduce((n,x)=>n+1000-x.hp,0)};
  const one=await (async()=>{for(const x of foes())x.hp=1000;turn(B);await heroAct('atk',[a]);return foes().reduce((n,x)=>n+1000-x.hp,0)})();
  assert.equal(await dealt(a),one*1.5);assert.equal(await dealt(b),one*1.5);
`).then(()=>run(`
  const bd=heroes().find(h=>h.id==='bachda'),hl=heroes().find(h=>h.id==='huyetluyen');
  bd.twin=true;hl.hp=100;turn(bd);await heroAct('atk',[hl,hl]);assert.equal(hl.hp,100+60+30);
`,['huyetluyen','bachda','quyanh'])));

test('Như Ảnh · Sát Cơ cần hai đích khác nhau, gỡ cả hai Sơ Hở; còn một địch thì chờ tiếp',()=>run(`
  moveShade(S,B);
  for(const x of [b,c,d]){x.dead=true;x.hp=0}
  B.twin=true;turn(B);await heroAct('sm',[a]);assert.ok(B.twin);
  B.cdk={};b.dead=false;b.hp=1000;turn(B);await heroAct('sm',[a,b]);
  assert.ok(a.prey===B&&b.prey===B);assert.ok(!B.twin);
  turn(B);await heroAct('atk',[a]);assert.ok(!a.prey&&!b.prey);
`));

test('Như Ảnh · Khu Lôi Quyết tiêu 3 Trống một lần; Lôi Kiếp không tiêu Như Ảnh',()=>run(`
  const lt=heroes().find(h=>h.id==='lucthiem');lt.twin=true;lt.drum=6;
  turn(lt);await heroAct('pl',[a,b]);
  assert.equal(a.hp,790);assert.equal(b.hp,790);assert.equal(lt.drum,4);
  lt.twin=true;lt.drum=6;turn(lt);await heroAct('lk',[a]);assert.ok(lt.twin);
`,['huyetluyen','lucthiem','quyanh']));

test('Như Ảnh · Bạch Dạ hồi một người và đánh một địch trong một lượt, gắn cả hai đầu tơ',()=>run(`
  const bd=heroes().find(h=>h.id==='bachda'),hl=heroes().find(h=>h.id==='huyetluyen');
  bd.twin=true;hl.hp=200;turn(bd);await heroAct('atk',[hl,a]);
  assert.deepEqual(bd.threads.map(x=>x.uid),[hl.uid,a.uid]);assert.equal(a.hp,950);assert.equal(hl.hp,260);
`,['huyetluyen','bachda','quyanh']));

test('Tuỳ Hình · đòn đơn, diện rộng, Khiên; không đổi lượt, ý định hay hồi chiêu của nguồn',()=>run(`
  turn(qa);let s=snap(c);qa.mimic='dn';await heroAct('th',[c,a]);
  assert.equal(a.hp,1000-2*c.dmg);assert.equal(snap(c),s);assert.equal(qa.cdk.th,3);
  // Đánh chính nguồn.
  qa.cdk={};turn(qa);qa.mimic='dn';await heroAct('th',[c,c]);assert.equal(c.hp,1000-2*c.dmg);
  // Phong Nhận: mọi địch, kể cả nguồn, không cần Đốm Gió và không tiêu đốm.
  qa.cdk={};turn(qa);d.ch=1;const hp=foes().map(x=>x.hp);qa.mimic='pn';await heroAct('th',[d]);
  foes().forEach((x,i)=>assert.equal(hp[i]-x.hp,d.dmg));assert.equal(d.ch,2); // +1 vì phe nó vừa bị đánh trúng
  // Vỏ Sương che phe ta; quái không có Khiên.
  qa.cdk={};turn(qa);qa.mimic='vo';s=snap(a);await heroAct('th',[a]);
  assert.ok(A.sh>0&&B.sh>0);assert.equal(B.sh,Math.floor(B.max*.2));assert.equal(snap(a),s);assert.equal(d.sh,0);
  // Quỷ Nha không có chiêu.
  assert.equal(mimics(b).length,0);
  qa.cdk={};turn(qa);qa.mimic='vo';await assert.rejects(()=>heroAct('th',[b]));
`));

test('Tuỳ Hình · chiêu của boss: Trảo, Cuồng Triều, Phong Nhận, Long Quyển Phong; Không Kích và Nuốt bị chặn có lý do',()=>run(`
  const dr=mk(DRAKE,'E'),bird=mk(BIRD,'E');dr.uid='dr';bird.uid='bi';bird.cdk={blade:0,storm:0};S.units.push(dr,bird);
  turn(qa);qa.mimic='claw';await heroAct('th',[dr,a]);
  assert.equal(a.hp,1000-totalDamage(dr,null,MOVES.blade));assert.equal(a.burn,2);
  qa.cdk={};turn(qa);qa.mimic='claw';const hp=dr.hp;await heroAct('th',[dr,dr]);
  assert.equal(hp-dr.hp,120);assert.ok(!dr.burn);
  qa.cdk={};turn(qa);const ah=a.hp;qa.mimic='wave';await heroAct('th',[dr]);
  assert.equal(ah-a.hp,60+100); // 75% của 80, rồi nổ 2 tầng trên 1000 máu
  qa.cdk={};turn(qa);const t=a.t;qa.mimic='blade';await heroAct('th',[bird,a]);assert.equal(a.t,t+50/a.spd);
  qa.cdk={};turn(qa);const bh=b.hp;qa.mimic='storm';await heroAct('th',[bird]);assert.equal(bh-b.hp,60);
  assert.ok(mimics(bird).find(m=>m.k==='fly').no);assert.ok(mimics(mk(DEVOURER,'E'))[0].no);
  qa.cdk={};turn(qa);qa.mimic='fly';await assert.rejects(()=>heroAct('th',[bird]));
`));

test('Ô bóng · A → B → A không nhân chỉ số, trùng món thì tạm nghỉ, tự bật lại',()=>run(`
  const base=h=>[h.max,h.dmg,h.spd,h.ls||0,(h.gear||[]).length].join();
  const [a0,b0]=[base(A),base(B)];
  for(const id of [GU,PACT,RING,BOND,SAND,ORDER,MIRROR,LION,LAMP]){
    gear(id,A);assert.ok(hasGear(A,id),GEAR[id]);assert.ok(!hasGear(B,id));
    moveShade(S,B);assert.equal(base(A),a0,GEAR[id]);assert.ok(hasGear(B,id));
    moveShade(S,A);assert.equal(base(B),b0,GEAR[id]);
    doffShadow(S);assert.equal(base(A),a0,GEAR[id]);assert.equal(A.bond||null,null);
  }
  B.gear=[MIRROR];gear(MIRROR,B);assert.ok(qa.idle);assert.equal(B.gear.length,1);
  moveShade(S,A);assert.ok(!qa.idle&&hasGear(A,MIRROR));assert.deepEqual(B.gear,[MIRROR]);
`));

test('Ô bóng · Huyết Cổ cắt máu khi nhập, tháo ra không hồi; hồi của Lệnh và Sa Lậu đi theo món',()=>run(`
  gear(GU,A);assert.equal(A.max,280);assert.equal(A.hp,280);
  moveShade(S,B);assert.equal(A.max,400);assert.equal(A.hp,280);assert.equal(B.max,120);
  gear(ORDER,A);A.cdk.order=5;A.orders=2;moveShade(S,B);
  assert.equal(B.cdk.order,5);assert.equal(B.orders,2);assert.ok(!A.cdk.order);
`));

test('Ô bóng · Huyết Khế và Tiềm Long đổi Tốc rồi trả đúng',()=>run(`
  A.hp=100;gear(PACT,A);assert.equal(A.dmg,60);assert.equal(A.spd,8);
  A.gear=[...A.gear,RING];refreshGear(S);assert.equal(A.spd,2.5);
  moveShade(S,B);assert.equal(A.dmg,40);assert.equal(A.spd,2.5);
`));

test('Xem trước không đổi trận thật; vật chủ, che và Như Ảnh nằm trong bản sao',()=>run(`
  turn(qa);const s=JSON.stringify([qa.host,qa.cover,a.hp,A.twin]);
  let p=await predict(S,'atk',B,-1);assert.equal(p.after.units[0].host,B.uid);
  p=await predict(S,'atk',A,-1,a);assert.ok(p.after.units.find(u=>u.uid===a.uid).hp<1000);
  p=await predict(S,'na',A,-1);assert.ok(p.after.units.find(u=>u.uid===A.uid).twin);
  qa.mimic='dn';p=await predict(S,'th',c,-1,a);assert.ok(p.after.units.find(u=>u.uid===a.uid).hp<1000);
  assert.equal(JSON.stringify([qa.host,qa.cover,a.hp,A.twin]),s);
`));

test('Run · 4 ô mỗi thân thể, giữ vật chủ và hồi chiêu sang trận sau, đồ ô bóng trả về trước khi lưu',()=>run(`
  newRun(['huyetluyen','voanh','quyanh']);
  assert.equal(RUN.hp.quyanh,0);const inv=inventory(RUN);
  const i=TEAM.findIndex(b=>b.shade);inv.party[i].gear=[GU];
  RUN.f=0;RUN.i=0;CUR={kind:'linh',floor:0};newGame();
  const sh=shadeOf();assert.deepEqual(sh.slotGear,[GU]);assert.equal(hostOf().max,280);
  moveShade(S,heroes()[1]);sh.cdk.na=2;
  for(const f of foes()){f.hp=0;f.dead=true}
  S.over='win';runEnd(true);
  assert.equal(RUN.carry.team.quyanh.host,'voanh');assert.equal(RUN.carry.team.quyanh.cdk.na,2);
  assert.ok(!RUN.dead.includes('quyanh'));assert.ok(!canRecover(TEAM[i]));
  const saved=JSON.parse(JSON.stringify(RUN));RUN=saved;setTeam(RUN.team);
  assert.deepEqual(RUN.inventory.party[i].gear,[GU]);
  CUR={kind:'linh',floor:1};newGame();
  assert.equal(hostOf().id,'voanh');assert.equal(hostOf().max,120);assert.equal(heroes()[0].max,400);
`));

test('Quyết đấu · bóng đứng ngoài, sau đó theo người còn sống',()=>run(`
  assert.ok(startDuel(S,{hero:A.uid,foe:a.uid}));
  assert.equal(shadeOf(),undefined);assert.ok(!covered(A));
  A.hp=1;a.t=0;await enemyTurn(a);A.hp=0;A.dead=true;await endTurn(a);
  assert.ok(!S.duel);assert.equal(hostOf(),B);assert.ok(covered(B));
`));

test('Trụ đá · bóng gọi vật chủ đánh trụ, đề luôn có lời giải kiểm chứng được',()=>run(`
  FIGHT='cuoi';for(let i=0;i<4;i++){newGame();await botPlay(POL.smart);assert.ok(S.over)}
`));

test('Bot đánh trọn nhiều trận với mọi cặp đội, không lỗi, không kẹt',()=>run(`
  const ids=['huyetluyen','voanh','lucthiem','bachda'];
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(const k of ['linh','tinhanh','drake']){
    setTeam([ids[i],ids[j],'quyanh']);FIGHT=k;
    for(let n=0;n<6;n++){newGame();await botPlay(POL.smart);assert.ok(S.over,ids[i]+ids[j]+k);assert.ok(S.turn<300)}
  }
`));
