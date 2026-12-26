const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const page=fs.readFileSync(path.join(__dirname,'../games/tran-thu/index.html'),'utf8');
const code=page.match(/<script>([\s\S]*?)<\/script>/)[1];
// Stub only browser APIs, load all gameplay and input handlers as shipped.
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
    FAST=true;FIGHT='linh';newGame();
    // Cố định 5 mục tiêu để kiểm cả trường hợp nhiều mục tiêu và các mốc máu.
    const [hl,va,lt]=heroes();
    S.units=[hl,va,lt,...[...FOES,{...FOES[0],slot:4}].map((f,i)=>{
      const u=mk(f,'E');u.uid='u'+(i+3);u.hp=u.max=[54,18,24,20,54][i]*SCALE;return u;
    })];
    const [a,b,c,d,e]=foes();
    function turn(h){h.t=0;startHeroTurn(h);render()}
    (async()=>{${body}})()
  `,ctx);
}
test('Ấn trước hoặc sau chiêu · đổi đích, bỏ Ấn và huỷ không làm mất lượt',()=>run(`
  turn(va);S.marks.A=['Hoả'];arm(0);pick('atk');await tapUnit(a.uid);
  const boosted=forecast.after.units.find(x=>x.uid===a.uid).hp;
  assert.equal(a.hp,540);assert.equal(S.turn,0);assert.equal(S.marks.A.length,1);
  await arm(0);assert.ok(forecast.after.units.find(x=>x.uid===a.uid).hp>boosted);
  await tapUnit(c.uid);assert.equal(picks[0],c);assert.equal(S.turn,0);
  cv.click({clientX:0,clientY:0});assert.equal(forecast,null);assert.equal(mode,null);
  pick('atk');await tapUnit(a.uid);await arm(0);await tapUnit(a.uid);
  assert.equal(S.turn,1);assert.equal(a.hp,boosted);assert.equal(S.marks.A.length,0);
`));
test('Khu Lôi Quyết · tiêu cố định 3 trống, Công × 3 lên một địch, đổi đích không tiêu trống, +1 trống hành động',()=>run(`
  turn(lt);lt.drum=6;
  pick('pl');await tapUnit(a.uid);await tapUnit(c.uid);await tapUnit(a.uid);
  assert.equal(lt.drum,6);assert.equal(forecast.after.units[2].drum,4);
  const expected=forecast.after;await tapUnit(a.uid);
  assert.deepEqual(S.units.map(x=>x.hp),expected.units.map(x=>x.hp));
  assert.equal(a.hp,540-210);assert.equal(c.hp,240);assert.equal(lt.drum,4);
  assert.ok(!a.spark&&!c.spark);
  lt.drum=2;assert.ok(unavailable(lt,'pl'));
`));
test('Kim Lôi Thương · Đoạt Mệnh chém hai lần chỉ thêm một tia, lượt kế có thể kích lại',()=>run(`
  turn(lt);pick('ag');await tapUnit(a.uid);await tapUnit(a.uid);
  // Thần Khí lên địch đánh 100% trước, không kích Thương vừa đặt.
  assert.equal(a.hp,470);assert.equal(lt.drum,3);assert.equal(lt.cdk.ag,2);assert.equal(a.spearT,2);
  turn(va);await heroAct('ks',[a]);assert.equal(lt.drum,4);
  turn(hl);await heroAct('atk',[a]);assert.equal(lt.drum,5);
  // Thương đếm theo lượt của địch mang Thương, không theo lượt Lục Thiểm.
  await enemyTurn(a);await endTurn(a);assert.equal(a.spearBy,lt);assert.equal(a.spearT,1);
  turn(lt);await heroAct('wait',[]);assert.equal(a.spearT,1);assert.equal(lt.drum,5);
  await enemyTurn(a);await endTurn(a);assert.equal(a.spearBy,null);assert.equal(lt.spear,null);
`));
test('Chỉ Đoạt Mệnh kích hoạt ngưỡng kết liễu mới hiện hình đầu lâu',()=>run(`
  turn(va);a.hp=80;pick('atk');await tapUnit(a.uid);
  assert.doesNotMatch($('h_'+a.uid).innerHTML,/☠/);
  pick('ks');await tapUnit(a.uid);assert.equal(forecast.execute,undefined);
  a.hp=120;await refreshAim();assert.equal(forecast.execute,a.uid);
  assert.match($('h_'+a.uid).innerHTML,/☠/);
  await tapUnit(a.uid);assert.ok(a.dead);
`));
test('Sát Cơ giữ Ấn và liên kết Sơ Hở không trỏ sang trận thật',()=>run(`
  turn(va);S.marks.A=['Lôi'];arm(0);pick('sm');await tapUnit(a.uid);await tapUnit(a.uid);
  assert.equal(S.marks.A[0],'Lôi');assert.equal(armed,-1);
  const copy=copyBattle(S);assert.equal(copy.units[3].prey,copy.units[1]);
  assert.notEqual(copy.units[3].prey,va);info(a.uid);
  assert.match($('inspect').innerHTML,/Sơ Hở/);
`));
test('Lôi Giáp giữ Ấn, dự báo đúng khiên của Quỷ tộc',()=>run(`
  turn(lt);S.marks.A=['Thổ'];pick('ag');arm(0);await tapUnit(hl.uid);
  assert.equal(forecast.after.units[0].sh,96);assert.equal(hl.sh,0);
  await tapUnit(hl.uid);assert.equal(hl.sh,96);assert.equal(S.marks.A[0],'Thổ');
`));
test('Khu Lôi Quyết phá Giáp sinh mệnh, dự báo cả Địa Chấn',()=>run(`
  turn(lt);lt.drum=3;Object.assign(a,mk(ELITES[0],'E'));pick('pl');await tapUnit(a.uid);
  assert.equal(lt.hp,250);const expected=forecast.after;await tapUnit(a.uid);
  assert.equal(a.sh,0);assert.equal(lt.hp,223);assert.equal(lt.hp,expected.units[2].hp);
`));
test('Chỉ hiện 4 trạng thái, phần còn lại mở trong bảng thông tin',()=>run(`
  turn(va);Object.assign(a,{thi:20,rage:1,expo:1,sh:30,veil:true,rot:1,prey:va});render();
  assert.match($('h_'+a.uid).innerHTML,/[+]2</);info(a.uid);
  assert.equal(($('inspect').innerHTML.match(/class="effect"/g)||[]).length,6);
  closeInfo();assert.ok($('inspect').hidden);
`));
test('Huyết Chiến · hút 25% máu thực mất rồi cộng thưởng Quỷ tộc',()=>run(`
  turn(hl);hl.hp=110;assert.equal(hl.ls,.25);
  assert.match(unitSkills(hl)[0].d,/25%.*30%/);
  await heroAct('atk',[a]);assert.equal(a.hp,480);assert.equal(hl.hp,128);
  turn(hl);a.sh=60;await heroAct('atk',[a]);assert.equal(hl.hp,128);
  turn(hl);a.hp=20;await heroAct('atk',[a]);assert.equal(hl.hp,134);
`));
test('Thế Công · mỗi sát thương sau Khiên tích một Chiến Ý, dự báo khớp và dừng ở 150',()=>run(`
  for(const [shield,expected] of [[60,0],[30,30],[0,90],[0,150],[0,150]]){
    turn(hl);a.sh=shield;
    const before=hl.cy||0;
    const {after}=await predict(S,'atk',a,-1);
    assert.equal(hl.cy||0,before);
    assert.equal(after.units[0].cy||0,expected);
    await heroAct('atk',[a]);
    assert.equal(hl.cy||0,expected);
  }
  turn(hl);await heroAct('tc',[a]);
  assert.equal(hl.cy,0);
`));
test('Thế Công · ba cú đấm thường tích đủ 150 Chiến Ý, Toái Cốt vẫn chỉ hạ một địch',()=>run(`
  for(const expected of [60,120,150]){
    turn(hl);await heroAct('atk',[a]);assert.equal(hl.cy,expected);
  }
  turn(hl);await heroAct('tc',[a]);
  assert.ok(a.dead);assert.equal(b.hp,180);assert.equal(hl.cy,0);
`));
test('Toái Cốt · dưới 150 chỉ đấm một địch, tính cả nửa điểm Chiến Ý',()=>run(`
  turn(hl);hl.stance=true;
  for(const cy of [0,10,75,140,145.5]){
    hl.cy=cy;
    const {after}=await predict(S,'tc',a,-1);
    assert.equal(after.units[3].hp,540-(40+2*cy));
    assert.equal(after.units[4].hp,180);assert.equal(after.units[0].cy,0);
    assert.equal(hl.cy,cy);
  }
`));
test('Toái Cốt · 150 điểm, một lần tích gió, dự báo đúng hồi máu và cả hai thế',()=>run(`
  turn(hl);hl.cy=150;hl.hp=50;
  for(const f of foes())f.hp=f.max=1000;
  const attack=await predict(S,'tc',c,-1);
  assert.deepEqual(attack.after.units.slice(3).map(x=>x.hp),[1000,1000,490,1000,1000]);
  hl.stance=true;pick('tc');await tapUnit(b.uid);
  const expected=forecast.after;
  assert.equal(hl.cy,150);assert.equal(d.ch,0);assert.equal(hl.hp,50);
  assert.deepEqual(expected.units.slice(3).map(x=>x.hp),[1000,660,1000,1000,1000]);
  await tapUnit(b.uid);assert.equal(d.ch,1);assert.equal(hl.hp,152);
  assert.equal(hl.cy,0);assert.equal(hl.cdk.tc,3);assert.equal(S.turn,1);
  assert.deepEqual(S.units.map(x=>x.hp),expected.units.map(x=>x.hp));
`));
test('Toái Cốt · 4 địch, đổi đích khi xem trước, chỉ đích đã xác nhận mất 510 máu',()=>run(`
  turn(hl);hl.cy=150;S.units.pop();
  for(const f of foes())f.hp=f.max=1000;
  pick('tc');await tapUnit(a.uid);
  assert.deepEqual(forecast.after.units.slice(3).map(x=>x.hp),[490,1000,1000,1000]);
  await tapUnit(c.uid);
  assert.deepEqual(forecast.after.units.slice(3).map(x=>x.hp),[1000,1000,490,1000]);
  await tapUnit(c.uid);
  assert.deepEqual(foes().map(x=>x.hp),[1000,1000,490,1000]);
  assert.match(S.log,/510 sát thương/);
`));
test('Toái Cốt · hút máu chỉ tính máu mất sau Khiên, không tính sát thương dư',()=>run(`
  turn(hl);hl.stance=true;hl.cy=150;hl.hp=100;
  a.sh=140;a.hp=130;b.hp=20;c.sh=500;d.veil=true;e.dead=true;e.hp=0;
  await heroAct('tc',[a]);
  assert.ok(a.dead);assert.equal(b.hp,20);assert.equal(c.sh,500);assert.ok(d.veil);
  assert.equal(hl.hp,139);assert.equal(e.hp,0);
`));
test('Toái Cốt thế Thủ hút máu · Chiến Khôi chỉ nhận phần dư trên một địch dù đủ 150 điểm',()=>run(`
  turn(hl);hl.stance=true;hl.cy=150;hl.hp=350;hl.gear=[HELM];
  const expected=(await predict(S,'tc',a,-1)).after;
  assert.equal(expected.units[0].helmShield,52);
  await heroAct('tc',[a]);
  assert.equal(hl.hp,400);assert.equal(hl.sh,52);assert.equal(hl.helmShield,52);
  assert.deepEqual(foes().map(x=>x.hp),[200,180,240,200,540]);
`));
test('Toái Cốt · Bảo Giám chia đòn đơn ở cả 140 và 150 Chiến Ý',()=>run(`
  turn(hl);hl.gear=[MIRROR];for(const f of foes())f.hp=f.max=1000;
  for(const cy of [140,150]){
    hl.cy=cy;
    const after=(await predict(S,'tc',c,-1)).after;
    // 480 × 80% → 384, 510 × 80% → 408. Đích c được ưu tiên nhận phần dư.
    assert.deepEqual(after.units.slice(3).map(x=>x.hp),cy===140?[923,923,923,923,924]:[918,919,918,918,919]);
  }
  await heroAct('tc',[c]);assert.deepEqual(foes().map(x=>x.hp),[918,919,918,918,919]);
`));
test('Toái Cốt · một Ấn lên đích chính, Lôi không tích ngược Chiến Ý',()=>run(`
  turn(hl);hl.cy=150;for(const f of foes())f.hp=f.max=1000;
  S.marks.A=['Hoả','Lôi'];
  const fire=(await predict(S,'tc',c,0)).after;
  assert.equal(fire.units[3].hp,1000);assert.equal(fire.units[5].hp,235);
  await arm(1);pick('tc');await tapUnit(c.uid);await tapUnit(c.uid);
  assert.equal(hl.cy,0);assert.equal(a.hp,873);assert.equal(c.hp,490);assert.equal(d.ch,1);
  assert.deepEqual(S.marks.A,['Hoả']);
`));
test('Toái Cốt · chỉ Thạch Tâm trúng đòn trước khi Địa Chấn hạ Huyết Luyện',()=>run(`
  turn(hl);hl.hp=10;hl.cy=150;hl.stance=true;
  Object.assign(a,mk(ELITES[0],'E'));a.uid='u3';
  await heroAct('tc',[a]);assert.ok(hl.dead);assert.equal(hl.hp,0);
  assert.equal(a.hp,345);assert.deepEqual([b.hp,c.hp,d.hp,e.hp],[180,240,200,540]);
`));
test('Kết Liễu theo tỷ lệ, Quấy Rối theo thời điểm sau lượt địch',()=>run(`
  assert.equal(Object.keys(AIM).length,4);
  assert.equal(new Set([...FOES,...ELITES].map(f=>f.aim)).size,4);
  hl.hp=20;lt.hp=17;va.hp=15;hl.sh=20;
  assert.equal(targetOf(b),hl);assert.equal(targetOf(ELITES[1]),hl);
  d.t=20;hl.t=21;lt.t=22;va.t=19;
  assert.equal(targetOf(d),hl);va.t=21;assert.equal(targetOf(d),va);
  va.stealth=true;assert.equal(targetOf(d),hl);hl.dead=true;assert.equal(targetOf(d),lt);
  lt.stealth=true;assert.equal(plan(c).k,'wait');
`));
test('Khiêu khích ép đòn đơn, không đổi khiên hoặc Phong Nhận',()=>run(`
  hl.lion=true;hl.hp=1;c.lastAttacker=va.uid;
  for(const f of [...foes(),...ELITES])assert.equal(targetOf(f),hl);
  d.ch=4;a.cd=0;
  for(const f of [a,d]){assert.equal(plan(f).k,'sk');assert.equal(plan(f).t,undefined)}
  hl.lion=false;hl.stance=true;assert.notEqual(targetOf(c),hl); // thế Thủ không còn khiêu khích toàn bộ
  hl.stance=false;hl.hp=hl.max;va.hp=va.max;lt.hp=lt.max;
  assert.equal(targetOf(b,[lt,va,hl]),hl);
`));
test('Trả Đũa · xem trước đổi đích, hủy không ảnh hưởng trận, sau lượt xóa người đánh',()=>run(`
  turn(hl);c.lastAttacker=lt.uid;
  assert.equal(plan(c).t,lt);
  pick('atk');await tapUnit(c.uid);
  assert.match($('h_'+c.uid).innerHTML,/Huyết Luyện/);
  assert.equal(plan(c).t,lt);
  pick('atk');assert.match($('h_'+c.uid).innerHTML,/Lục Thiểm/);
  pick('atk');await tapUnit(c.uid);await tapUnit(c.uid);
  assert.equal(plan(c).t,hl);
  const hp=hl.hp;await enemyTurn(c);assert.ok(hl.hp<hp);
  assert.equal(c.lastAttacker,null);
`));
test('Trả Đũa · khiên đỡ hết giữ đích cũ, mất máu chuyển sang đích mới',()=>run(`
  c.sh=100;c.lastAttacker=lt.uid;turn(va);
  await heroAct('atk',[c]);assert.equal(plan(c).t,lt);
  c.sh=0;turn(va);await heroAct('atk',[c]);assert.equal(plan(c).t,va);
  va.stealth=true;assert.equal(plan(c).t,hl);
`));
test('Biểu tượng hành vi theo dự báo, đổi đích khi ẩn mình, bảng tra đủ bốn',()=>run(`
  turn(va);va.hp=4;lt.hp=10;pick('sm');await tapUnit(b.uid);
  const html=$('h_'+b.uid).innerHTML;
  assert.match(html,/data-aim="wounded"/);assert.match(html,/Lục Thiểm/);
  assert.doesNotMatch(html,/% máu thấp nhất/);
  info(b.uid);
  assert.match($('inspect').innerHTML,/Sau chiêu/);
  assert.match($('inspect').innerHTML,/tỷ lệ máu thấp nhất/);
  assert.match($('inspect').innerHTML,/Lục Thiểm còn 10/);
  assert.equal(plan(b).t,va);
  aimGuide();assert.equal(($('inspect').innerHTML.match(/class="ruleRow"/g)||[]).length,4);
  aimGuide();assert.ok($('inspect').hidden);
  await tapUnit(b.uid);assert.equal(plan(b).t,lt);
`));
test('Báo Thù chỉ nhớ đòn lên đồng đội, kể cả khi đồng đội bị hạ',()=>run(`
  turn(lt);b.hp=1;await heroAct('atk',[b]);assert.ok(b.dead);
  assert.equal(a.lastAttacker,lt.uid);assert.equal(targetOf(a),lt);
  turn(va);await heroAct('atk',[a]);assert.equal(targetOf(a),lt);
  assert.equal(targetOf(e),va);assert.equal(c.lastAttacker,undefined);
  turn(va);c.sh=100;await heroAct('atk',[c]);assert.equal(targetOf(a),lt);
  c.sh=0;turn(va);await heroAct('atk',[c]);
  assert.equal(targetOf(a),va);assert.equal(targetOf(c),va);
  await enemyTurn(a);assert.equal(a.lastAttacker,null);assert.equal(c.lastAttacker,va.uid);
`));
test('Trí nhớ xem trước tách khỏi trận thật, Toái Cốt đánh Quỷ Nha chỉ kích Báo Thù của Giáp Trùng',()=>run(`
  turn(lt);S.marks.A=['Lôi'];
  const result=await predict(S,'atk',b,0);
  assert.equal(result.after.units[3].lastAttacker,lt.uid);
  assert.equal(result.after.units[5].lastAttacker,lt.uid);
  assert.equal(a.lastAttacker,undefined);assert.equal(c.lastAttacker,undefined);
  lt.t=90;turn(hl);hl.stance=true;hl.cy=15;await heroAct('tc',[b]);
  assert.equal(a.lastAttacker,hl.uid);assert.equal(c.lastAttacker,undefined);
`));
test('Quấy Rối dự báo đúng khi có Nhanh, xử lý hòa theo dòng lượt',()=>run(`
  d.t=20;va.t=10;hl.t=21;lt.t=15;
  assert.equal(targetOf(d),hl);
  va.t=15;va.haste=true;hl.t=24;lt.t=28;assert.equal(targetOf(d),va);
  va.t=20;va.haste=false;lt.t=25;assert.equal(targetOf(d),hl);
`));
test('Điều Tiết · Trảo đưa Vô Ảnh vào ngưỡng Cuồng Triều, bỏ qua người đã trong ngưỡng',()=>run(`
  FIGHT='drake';newGame();const f=foes()[0],wolf=heroes()[1];
  assert.deepEqual([f.hp,f.dmg,f.spd],[2260,80,5]);
  assert.equal(plan(f).t,wolf);assert.match(intent(f),/Trảo 120 → Vô Ảnh/);
  await enemyTurn(f);await endTurn(f);
  assert.equal(wolf.hp,60);assert.equal(wolf.burn,2);
  assert.match(intent(f),/Cuồng Triều · 60/);
  // Nếu Vô Ảnh đã gục vì đợt quét sắp tới, chọn người khác cho cú Trảo.
  newGame();const boss=foes()[0],[h,v,l]=heroes();v.hp=60;l.hp=200;
  assert.equal(plan(boss).t,l);
  boss.tauntBy=h;assert.equal(plan(boss).t,h);
`));
test('Điều Tiết · đòn thường tính đúng 80 sát thương, xét Khiên và ưu tiên thêm nạn nhân',()=>run(`
  FIGHT='drake';newGame();const f=foes()[0],[h,v,l]=heroes();
  f.n=2;v.hp=90;l.hp=140;
  assert.equal(plan(f).t,v);
  v.hp=60;assert.equal(plan(f).t,l);
  v.sh=40;assert.equal(plan(f).t,v);
  v.sh=0;l.hp=60;h.hp=40;
  assert.equal(plan(f).t,h);
  h.hp=400;l.hp=80;v.hp=130;
  assert.equal(plan(f).t,v); // Còn 50 sau đòn thường, Lục Thiểm sẽ gục ngay.
  await enemyTurn(f);await endTurn(f);
  assert.equal(v.hp,50);assert.ok(!v.burn);
  assert.equal(plan(f).t,l);
`));
test('Địa Long kháng nguyên tố, kích nổ giữ nguyên số tầng',()=>run(`
  FIGHT='drake';newGame();const f=foes()[0],team=heroes();
  assert.equal(f.allocation.reduce((a,b)=>a+b),300);
  assert.equal(elemental(f,'Hoả'),0);assert.equal(elemental(f,'Thuỷ'),1);
  assert.equal(elemental(f,'Lôi'),.5);assert.equal(elemental(f,null),1);
  team[1].stealth=true;assert.equal(plan(f).k,'claw');assert.equal(plan(f).t,team[2]);
  await enemyTurn(f);await endTurn(f);assert.equal(team[2].hp,130);assert.equal(team[2].burn,2);
  team[2].hp=250;team[0].burn=1;
  await enemyTurn(f);await endTurn(f);
  assert.deepEqual(team.map(h=>h.hp),[320,120,165]);assert.equal(team[2].burn,2);assert.equal(team[0].burn,1);
  await endTurn(team[2]);assert.equal(team[2].burn,1);assert.equal(team[2].hp,153);
`));
test('0.94 · Khiên vỡ, trả lại nạn nhân, phản 150% đúng một lần và khớp dự báo',()=>run(`
  FIGHT=null;CUR={kind:'cuoi',roster:[{id:'devourer'}]};RUN={dead:[],hp:{}};newGame();const f=foes()[0], [tank,wolf,mage]=heroes();
  assert.equal((f.hp+f.dmg*7)/SCALE+f.spd*5,500);
  f.n=1;tank.stance=true;assert.equal(plan(f).t,wolf);await enemyTurn(f);await endTurn(f);
  assert.equal(f.sh,830);assert.equal(f.countdown,3);assert.ok(!alive(wolf)&&!wolf.dead);
  f.sh=30;tank.stance=false;tank.t=1;
  const pre=await predict(S,'atk',f,-1);assert.ok(wolf.hidden);
  await heroAct('atk',[f]);assert.equal(f.hp,4150-1245-30);
  assert.equal(f.hp,pre.after.units.at(-1).hp);assert.equal(wolf.hp,180);assert.ok(alive(wolf));
  assert.ok(!f.captive&&!f.fog);assert.ok(wolf.t>1);
`));
test('0.94 · Chỉ tiêu hóa thành công mới sinh Hắc Vụ, lượt 6 nuốt tiếp',()=>run(`
  FIGHT=null;CUR={kind:'cuoi',roster:[{id:'devourer'}]};RUN={dead:[],hp:{}};newGame();const f=foes()[0],[tank,wolf,mage]=heroes();f.n=1;
  const go=async()=>{await enemyTurn(f);await endTurn(f)};
  tank.lion=true;await go();await go();await go();assert.ok(wolf.hidden&&!wolf.dead);assert.equal(f.countdown,1);
  await go();assert.ok(wolf.dead);assert.equal(f.fog,1);assert.equal(plan(f).k,'swallow');
  await go();assert.equal(tank.hp,160);assert.equal(mage.hp,225);assert.equal(f.captive,mage.uid);
`));
test('0.94 · Trọng số và lưu đội hình khi tiếp tục, tầng 5 có đường tránh',()=>run(`
  for(const f of [...FOES,...ELITES]){
    assert.equal(WEIGHTS[f.id].reduce((x,y)=>x+y),100);
    assert.equal(rollAim(f.id,0),'wounded');assert.equal(rollAim(f.id,.999),'avenge');
  }
  const m=genMap();assert.equal(m[4][0].k,'drake');assert.ok(m[3].every(n=>n.to.includes(0)&&n.to.length>=2));assert.equal(m[9][0].k,'cuoi');
  FIGHT=null;RUN={hp:{},dead:[]};CUR={kind:'tinhanh',floor:3};newGame();
  const roles=foes().map(f=>[f.id,f.slot,f.aim]);CUR=JSON.parse(JSON.stringify(CUR));newGame();assert.deepEqual(foes().map(f=>[f.id,f.slot,f.aim]),roles);
`));

test('0.95 · Tầng 10, tiếp tục trận, Không Kích đầu chỉ phá Khiên',()=>run(`
  FIGHT=null;RUN={hp:{voanh:10},dead:[]};CUR={kind:'cuoi',floor:9};newGame();
  assert.equal(CUR.roster[0].id,'mavu');CUR=JSON.parse(JSON.stringify(CUR));newGame();
  const f=foes()[0],hp=heroes().map(h=>h.hp);
  assert.equal(nextActor(),f);assert.equal((f.hp+7*f.dmg)/SCALE+5*f.spd,500);
  await enemyTurn(f);await endTurn(f);
  assert.ok(f.air&&!S.rock);assert.equal(plan(f).k,'dive');
  await assert.rejects(predict(S,'atk',f,-1),/rời sân/);
  while(nextActor()!==f){startHeroTurn(actor());await heroAct('wait',[])}
  await enemyTurn(f);await endTurn(f);
  assert.deepEqual(heroes().map(h=>h.hp),hp);
  assert.ok(heroes().every(h=>!h.sh));assert.equal(plan(f).k,'blade');
`));
test('0.95 · Phong Nhận chọn % thấp, Chậm nửa thanh. Long Quyển Phong đánh ba lần',()=>run(`
  FIGHT='cuoi';newGame();const f=foes()[0],[tank,wolf,mage]=heroes();
  for(const h of heroes())h.sh=0;
  f.n=2;tank.hp=240;wolf.hp=160;const before=tank.t;
  assert.equal(plan(f).t,tank);
  await enemyTurn(f);await endTurn(f);
  assert.equal(tank.hp,90);assert.equal(tank.t,before+50/tank.spd);assert.equal(f.cdk.blade,3);
  assert.equal(plan(f).k,'storm');
  tank.sh=10;tank.aeg=mage;
  await enemyTurn(f);await endTurn(f);
  assert.deepEqual(heroes().map(h=>h.hp),[40,100,190]);assert.equal(f.cdk.storm,6);
  assert.ok(f.hp<f.max);assert.equal(plan(f).k,'fly');
`));
test('0.95 · Không Ấn vẫn giải được, dự báo đúng, chỉ choáng một lượt và dùng hai trụ',()=>run(`
  FIGHT='cuoi';newGame();const f=foes()[0];
  for(const n of [4,8,12]){
    f.t=0;f.n=n;S.marks.A=['Hoả'];for(const h of heroes())h.t=1;
    await enemyTurn(f);await endTurn(f);
    if(n===12){assert.equal(S.rock,null);break}
    assert.ok(S.solution.every(m=>m.i===-1));assert.ok(await verifyPath(S,S.solution));
    assert.equal(f.pillars,n===4?1:0);
    const before=heroes().map(h=>h.hp),lo=S.rock.lo;
    while(nextActor()!==f){
      startHeroTurn(actor());const m=S.solution.shift();
      const k=m?.k||'wait',r=S.rock;
      const forecastRock=await predict(S,k,r,-1);await heroAct(k,[r]);
      assert.equal(S.rock.damage,forecastRock.after.rock.damage);assert.equal(lo,S.rock.lo);
    }
    assert.equal(pillarResult(S.rock),'blocked');
    await enemyTurn(f);await endTurn(f);
    assert.deepEqual(heroes().map(h=>h.hp),before);assert.equal(plan(f).k,'stun');
    await enemyTurn(f);await endTurn(f);assert.notEqual(plan(f).k,'stun');
  }
`));
test('0.95 · Ấn Hỏa tăng sát thương trụ, quá ngưỡng không chắn, không có lượt thì không mất trụ',()=>run(`
  FIGHT='cuoi';newGame();const f=foes()[0];f.n=4;for(const h of heroes())h.t=100;
  await enemyTurn(f);await endTurn(f);assert.ok(f.cancelled);assert.equal(f.pillars,2);assert.ok(!S.rock);
  await enemyTurn(f);await endTurn(f);assert.ok(heroes().every(h=>h.sh===200));
  f.n=8;f.t=0;heroes()[1].t=1;S.marks.A=['Hoả'];
  await enemyTurn(f);await endTurn(f);startHeroTurn(actor());
  const r=S.rock,base=await predict(S,'ks',r,-1),boost=await predict(S,'ks',r,0);
  assert.ok(boost.after.rock.damage>base.after.rock.damage);
  assert.equal(r.damage,0);r.hi=base.after.rock.damage-1;r.lo=r.hi-1;
  await arm(0);pick('ks');await tapRock();await tapRock();
  assert.equal(pillarResult(r),'broken');assert.equal(S.marks.A.length,0);
  await enemyTurn(f);await endTurn(f);assert.ok(!f.stunned);assert.ok(heroes().every(h=>!h.sh));
`));

test('Thuốc · chỉ tự uống, xem trước và hủy không trừ, uống tốn một lượt và không dùng Ấn',()=>run(`
  va.hp=50;va.cdk.ks=2;va.burn=2;turn(va);va.t=10;
  S.marks.A=['Hoả'];arm(0);pick('atk');await tapUnit(a.uid);
  offerPotion();$('cancelGame').onclick();
  assert.equal(S.turn,0);assert.equal(S.potions,2);assert.equal(va.hp,50);
  assert.equal(mode,'atk');assert.equal(armed,0);
  const preview=await predict(S,'potion',va,0);
  assert.equal(S.potions,2);assert.equal(preview.after.potions,1);
  assert.equal(preview.after.units[1].hp,113);
  offerPotion();const confirm=$('confirmGame').onclick;
  await confirm();await confirm();
  assert.equal(S.turn,1);assert.equal(va.hp,113);assert.equal(va.burn,1);
  assert.equal(va.cdk.ks,1);assert.equal(S.potions,1);
  assert.equal(S.marks.A[0],'Hoả');assert.notEqual(actor(),va);
`));
test('Thuốc · chặn sai người, đầy máu, Thối Rữa, hết bình và hết trận',()=>run(`
  turn(lt);va.hp=10;
  const drink=t=>battleEngine(S,true).resolve('potion',[t],-1);
  await assert.rejects(drink(va));await assert.rejects(drink(lt));
  lt.hp=240;lt.rot=1;await assert.rejects(drink(lt));
  lt.rot=0;S.potions=0;await assert.rejects(drink(lt));
  S.potions=1;S.over='win';await assert.rejects(drink(lt));
  assert.equal(S.turn,0);assert.equal(S.potions,1);
  S.over=null;await drink(lt);
  assert.equal(lt.hp,250);assert.equal(va.hp,10);assert.equal(S.potions,0);
`));
test('Thuốc · run cũ, thưởng Quỷ, đánh lại, chuyển trận, đấu thử và run mới',()=>run(`
  FIGHT=null;RUN={hp:{huyetluyen:80,voanh:60,lucthiem:50},dead:[]};
  CUR={floor:1,kind:'linh'};newGame();const h=heroes()[0];turn(h);
  await heroAct('potion',[h]);assert.equal(h.hp,272);assert.equal(S.potions,1);
  newGame();assert.equal(S.potions,2);
  const l=heroes()[2];turn(l);await heroAct('potion',[l]);assert.equal(l.hp,150);
  runEnd(true);assert.equal(RUN.potions,1);
  CUR={floor:2,kind:'linh'};newGame();assert.equal(S.potions,1);
  const v=heroes()[1];turn(v);await heroAct('potion',[v]);runEnd(true);
  assert.equal(RUN.potions,0);
  CUR={floor:3,kind:'linh'};newGame();assert.equal(S.potions,0);
  practiceBird();assert.equal(S.potions,2);assert.equal(RUN.potions,0);
  newRun();assert.equal(RUN.potions,2);
`));

test('Bom Khói thử nghiệm · giảm cả ba nhát Long Quyển Phong, chỉ một lượt địch',()=>run(`
  FIGHT='cuoi';newGame();
  const bird=foes()[0],v=heroes()[1];bird.n=2;bird.cdk.blade=2;bird.t=10;
  for(const h of heroes())h.sh=0;
  v.t=1;assert.equal(canSmoke(S,v),false);
  SET.smoke=true;assert.equal(canSmoke(S,v),true);
  await heroAct('smoke',[]);assert.equal(S.potions,2);assert.equal(S.turn,1);
  assert.match(intent(bird),/3 × 10/);
  await enemyTurn(bird);await endTurn(bird);
  assert.deepEqual(heroes().map(x=>x.hp),[370,150,220]);
  assert.equal(S.smoke,false);assert.equal(S.smokeUsed,true);
  assert.equal(incomingDamage(S,bird,200),200);
  assert.equal(canSmoke(S,actor()),false);
`));
for(const smoke of [false,true])test('Địa Hỏa Long · giữ cả đội sống với '+(smoke?'Bom Khói và một bình':'hai bình thuốc'),()=>run(`
  FIGHT=null;SET.smoke=${smoke};RUN={hp:{},dead:[]};CUR={floor:4,kind:'drake'};newGame();
  const [tank,wolf,mage]=heroes(),boss=foes()[0];
  async function play(h,k,t=boss){
    assert.equal(nextActor(),h);startHeroTurn(h);
    // 'guard': đánh thường ở thế Thủ để khiêu khích rồng; mọi nước khác của Huyết Luyện ở thế Công.
    if(h===tank&&!h.swap&&h.stance!==(k==='guard'))toggleStance(h);
    if(k==='guard')k='atk';
    assert.ok(!h.cdk[k]);await heroAct(k,[t]);
  }
  async function enemy(){
    assert.equal(nextActor(),boss);await enemyTurn(boss);await endTurn(boss);
  }
  // Rồng Tốc 5 (từ v1.2.2) chậm hơn cả đội: chu kỳ đầu cả ba tướng ra tay trước rồng.
  await play(wolf,'sm');await play(tank,'atk');await play(mage,'ag',mage);
  assert.equal(plan(boss).t,mage);await enemy();
  await play(wolf,'ks');await play(tank,'atk');await play(mage,'pl');await play(wolf,'atk');
  assert.equal(intent(boss),'Cuồng Triều · 60 + ♨');await enemy();
  assert.deepEqual(heroes().map(h=>h.hp),[340,120,96]);
  await play(wolf,'atk');await play(tank,'tc');await play(mage,'atk');
  assert.equal(plan(boss).t,mage);await enemy();assert.equal(mage.hp,4);
  await play(wolf,'sm');await play(tank,'guard');await play(mage,'potion',mage);await play(wolf,'ks');
  assert.equal(plan(boss).t,tank);assert.match(intent(boss),/Trảo 180/);await enemy();
  await play(tank,'atk');
  await play(mage,SET.smoke?'smoke':'pl',SET.smoke?mage:boss);
  await play(wolf,SET.smoke?'atk':'potion',SET.smoke?boss:wolf);await play(wolf,'atk');
  assert.equal(tank.burn,1);
  assert.equal(intent(boss),'Cuồng Triều · '+(SET.smoke?30:60)+' + ♨');
  await enemy();
  assert.deepEqual(heroes().map(h=>h.hp),SET.smoke?[108,90,74]:[78,120,44]);
  await play(tank,'atk');await play(mage,SET.smoke?'ag':'atk',SET.smoke?mage:boss);
  await play(wolf,'atk');await play(tank,'tc');
  assert.equal(S.over,'win');
  assert.deepEqual(heroes().map(h=>h.hp),SET.smoke?[106,90,74]:[76,120,44]);
  runEnd(true);assert.equal(RUN.potions,SET.smoke?1:0);
  CUR={floor:5,kind:'linh'};newGame();assert.equal(S.smokeUsed,SET.smoke);assert.ok(!S.smoke);
`));

test('Huyết Luyện · thế Thủ đánh thường khiêu khích riêng con bị đánh, hút máu đảo giữa đánh thường và Toái Cốt',()=>run(`
  hl.hp=200;turn(hl);toggleStance(hl);assert.ok(hl.stance);
  assert.deepEqual(kitOf(hl).map(it=>it.k),['bh','tc','atk']);
  await heroAct('atk',[b]);assert.equal(b.hp,140);assert.equal(hl.hp,200);assert.equal(hl.cy||0,0);
  assert.equal(b.tauntBy,hl);assert.ok(!c.tauntBy);assert.equal(targetOf(b),hl);
  await enemyTurn(b);await endTurn(b);assert.ok(!b.tauntBy);
  hl.hp=200;hl.cy=0;turn(hl);await heroAct('tc',[a]);assert.equal(a.hp,500);assert.equal(hl.hp,212);
  hl.hp=200;turn(hl);toggleStance(hl);await heroAct('atk',[a]);assert.ok(hl.hp>200&&!a.tauntBy&&hl.cy>0);
  hl.hp=200;hl.cdk.tc=0;turn(hl);await heroAct('tc',[a]);assert.equal(hl.hp,200);
`));
test('Thế Thủ · tích cả phần Khiên đỡ, giữ qua đổi thế và chạm trần',()=>run(`
  turn(hl);pick('bh');await offerPass();await $('confirmGame').onclick();assert.ok(hl.stance);
  assert.equal(hl.cy||0,0);hl.sh=60;
  const strike=async()=>{b.tauntBy=hl;assert.equal(plan(b).t,hl);await enemyTurn(b);await endTurn(b)};
  await strike();assert.equal(hl.sh,30);assert.equal(hl.hp,400);assert.equal(hl.cy,30);
  await strike();assert.equal(hl.sh,0);assert.equal(hl.hp,400);assert.equal(hl.cy,60);
  await strike();assert.equal(hl.hp,370);assert.equal(hl.cy,90);
  hl.burn=1;turn(hl);await offerPass();await $('confirmGame').onclick();assert.equal(hl.cy,110);
  await strike();assert.equal(hl.cy,140);
  await strike();assert.equal(hl.cy,150);
  turn(hl);pick('bh');assert.equal(hl.stance,false);assert.equal(hl.cy,150);
`));
test('Thế Thủ · Khiên đỡ hết Thiêu Đốt vẫn tích điểm, dự báo khớp với lượt thật',()=>run(`
  turn(hl);hl.stance=true;hl.sh=50;hl.burn=1;
  const {after}=await predict(S,'wait',hl,-1);
  assert.equal(after.units[0].cy,20);assert.equal(hl.cy||0,0);
  await heroAct('wait',[]);
  assert.equal(hl.hp,400);assert.equal(hl.sh,30);assert.equal(hl.cy,20);
`));
test('Thế Thủ · Lôi Giáp đỡ đủ ba nhát Long Quyển Phong, không tính thêm sát thương phản',()=>run(`
  FIGHT='cuoi';newGame();
  const bird=foes()[0],[tank,,mage]=heroes();
  bird.n=2;bird.cdk.blade=2;tank.stance=true;tank.sh=0;
  turn(mage);bird.t=1;await heroAct('ag',[tank]);
  assert.equal(tank.sh,96);assert.equal(tank.cy||0,0);
  assert.equal(plan(bird).k,'storm');await enemyTurn(bird);
  assert.equal(tank.hp,400);assert.equal(tank.sh,36);assert.equal(tank.cy,60);
  assert.ok(bird.hp<bird.max);
`));
test('Chiến Ý · vẫn thấy điểm lẻ khi nhiều hiệu ứng, Toái Cốt hiện trước và sau, hủy giữ nguyên',()=>run(`
  Object.assign(hl,{cy:45.5,stance:true,sh:40,burn:1,expo:1});
  turn(hl);
  const hud=()=>$('h_'+hl.uid).innerHTML;
  assert.match(hud(),/Chiến Ý 45,5\\/150/);
  info(hl.uid);assert.match($('inspect').innerHTML,/Chiến Ý.*45,5\\/150/);
  pick('tc');await tapUnit(a.uid);
  // Toái Cốt tiêu hết điểm rồi Khiên đỡ 20 Thiêu Đốt cuối lượt.
  assert.match(hud(),/Chiến Ý 45,5 → 20/);assert.equal(hl.cy,45.5);
  pick('tc');assert.match(hud(),/Chiến Ý 45,5\\/150/);
  pick('tc');await tapUnit(a.uid);await tapUnit(a.uid);render();
  assert.equal(hl.sh,20);assert.equal(hl.cy,20);assert.match(hud(),/Chiến Ý 20\\/150/);
`));

test('Lôi Kiếp · chủ động, sáu đợt tổng 2 × Công mỗi địch, tốn một lượt, gõ lại 1 trống hành động',()=>run(`
  for(const n of [5,3,2,1]){
    S.units=[hl,va,lt,...[a,b,c,d,e].slice(0,n)];S.marks.A=[];
    for(const f of foes()){f.hp=f.max=1000;f.elc={}}
    lt.drum=6;turn(lt);const before=S.turn;
    await pick('lk');const predicted=forecast.after;
    assert.equal(lt.drum,6);assert.equal(S.turn,before);assert.equal(a.hp,1000);
    await pick('lk');assert.equal(S.turn,before+1);
    assert.ok(foes().every(x=>x.hp===860&&!x.elc['Lôi']));
    assert.deepEqual(S.units.map(x=>x.hp),predicted.units.map(x=>x.hp));
    assert.equal(lt.drum,1);assert.deepEqual(S.marks.A,['Lôi']);
  }
`));
test('Lôi Kiếp · dừng ở mục tiêu gục, giữ hệ số và chỉ kích Thương một lần',()=>run(`
  S.units=[hl,va,lt,a,b,c];a.hp=a.max=1000;a.sh=70;
  b.hp=c.hp=20;turn(lt);await heroAct('ag',[a]);
  lt.drum=6;turn(lt);await heroAct('lk',[a]);
  assert.ok(b.dead&&c.dead);assert.equal(a.sh,0);
  assert.equal(a.hp,1000-(140+70+35-70));assert.equal(lt.drum,2);
`));
test('Lôi Kiếp · không tự kích sau phản sét, giữ kháng Lôi của Địa Hỏa Long',()=>run(`
  FIGHT='drake';newGame();const boss=foes()[0],tank=heroes()[0],mage=heroes()[2];
  mage.drum=5;tank.lion=true;tank.sh=10;tank.aeg=mage;
  await enemyTurn(boss);
  assert.equal(boss.hp,boss.max-18);assert.equal(mage.drum,6);
  await endTurn(boss);turn(mage);await heroAct('lk',[boss]);
  assert.equal(boss.hp,boss.max-88);assert.equal(mage.drum,1);assert.deepEqual(S.marks.A,['Lôi']);
`));
test('Lôi Kiếp · Địa Chấn phản đúng một lần khi tia thứ ba phá Giáp sinh mệnh',()=>run(`
  Object.assign(a,mk(ELITES[0],'E'),{uid:'u3'});
  S.units=[hl,va,lt,a];turn(lt);await heroAct('ag',[hl]);lt.drum=6;turn(lt);
  const {after}=await predict(S,'lk',a,-1);
  assert.equal(a.sh,70);assert.equal(va.hp,180);
  await heroAct('lk',[a]);
  assert.equal(a.hp,615-(140-70)-35);assert.equal(a.sh,0);
  assert.equal(lt.drum,2);
  assert.equal(va.hp,153);assert.equal(lt.hp,223);assert.equal(hl.sh,69);
  assert.equal(hl.cy||0,0); // Ở thế Công, Khiên đỡ đòn không tích điểm.
  assert.deepEqual(S.units.map(u=>u.hp),after.units.map(u=>u.hp));
`));

test('Địa Chấn · cả đội trúng cùng lúc dù Lôi Giáp của người đầu hạ Thạch Tâm',()=>run(`
  Object.assign(a,mk(ELITES[0],'E'),{uid:'u3',hp:20});
  hl.sh=10;hl.aeg=lt;turn(va);
  const {after}=await predict(S,'atk',a,-1);
  assert.equal(a.sh,70);assert.equal(va.hp,180);
  await heroAct('atk',[a]);
  assert.ok(a.dead);assert.equal(hl.sh,0);assert.equal(lt.drum,1);
  assert.deepEqual(heroes().map(u=>u.hp),[383,153,223]);
  assert.deepEqual(S.units.map(u=>u.hp),after.units.map(u=>u.hp));
`));
test('Phong Nhận của Phong Linh · một đợt xuyên ẩn thân, không ngắt khi bị phản chết',()=>run(`
  d.hp=10;d.ch=d.sk.charge;
  va.stealth=true;hl.aeg=lt;hl.sh=10;
  await enemyTurn(d);
  assert.ok(d.dead);assert.equal(d.ch,0);assert.equal(lt.drum,1);
  assert.deepEqual(heroes().map(u=>u.hp),[380,150,220]);
  assert.equal(va.stealth,true);
`));
test('Phong Nhận diện rộng · chỉ mục tiêu đầu nhận Ấn Hỏa, người đã gục không bị đánh',()=>run(`
  hl.hp=0;hl.dead=true;d.ch=d.sk.charge;S.marks.E=['Hoả'];
  await enemyTurn(d);
  assert.deepEqual(heroes().map(u=>u.hp),[0,135,220]);assert.equal(S.marks.E.length,0);
`));

test('Qua trận · hạ địch giữ Tập Kích, hồi chiêu, trống, Chiến Ý và Ấn qua nghỉ chân và tải lại',()=>run(`
  FIGHT=null;RUN={map:genMap(),dead:[],hp:{},path:[],f:0,i:0};RUN.map[0][0].to=[0];RUN.map[1][0].k='nghi';
  CUR={floor:0,kind:'linh'};S.units=[hl,va,lt,a];a.hp=100;
  Object.assign(hl,{hp:160,cy:120,stance:true,sh:90,burn:2,aeg:lt,cdk:{tc:1}});
  lt.drum=5;lt.cdk.ag=2;S.marks.A=['Lôi'];S.marks.E=['Hoả'];
  turn(va);await heroAct('ks',[a]);assert.equal(S.over,'win');
  runEnd(true);takeLoot(RUN,RUN.inventory.offer[0]);enterNode(0);
  RUN=JSON.parse(JSON.stringify(RUN));assert.ok(RUN.hp.huyetluyen>160);
  CUR=RUN.fight={floor:2,kind:'linh'};newGame();
  const [h,v,l]=heroes();
  assert.equal(h.cy,120);assert.equal(h.cdk.tc,1);assert.equal(l.cdk.ag,2);
  assert.equal(l.drum,5);assert.equal(v.cdk.ks,3);
  assert.ok(!h.stance&&!h.sh&&!h.aeg&&!h.burn);
  assert.deepEqual(S.marks,{A:['Lôi'],E:[]});
  assert.ok(v.stealth&&v.empNext&&!v.preyOn);
  turn(v);assert.ok(v.emp);await heroAct('atk',[foes()[0]]);
  // Đánh thường trúng khi đang ẩn giảm thêm 1 lượt hồi Đoạt Mệnh.
  assert.ok(!v.stealth&&!v.emp&&!v.empNext);assert.equal(v.cdk.ks,1);
  assert.equal(foes()[0].max-foes()[0].hp,105);
  h.cy=0;l.drum=0;S.marks.A.pop();
  newGame();
  assert.equal(heroes()[0].cy,120);assert.equal(heroes()[2].drum,5);
  assert.equal(heroes()[1].cdk.ks,3);assert.ok(heroes()[1].empNext);
  assert.deepEqual(S.marks.A,['Lôi']);
  // Không còn tự gõ trống đầu lượt; bỏ lượt cũng không được trống.
  turn(heroes()[2]);assert.equal(heroes()[2].drum,5);
  await heroAct('wait',[]);assert.equal(heroes()[2].drum,5);
`));
test('Qua trận · Sát Cơ không mang dấu con mồi hay Tập Kích sang, bỏ tướng gục, cách ly đấu thử và run mới',()=>run(`
  FIGHT=null;RUN={hp:{},dead:[]};CUR={floor:0,kind:'linh'};
  turn(va);await heroAct('sm',[a]);assert.ok(va.empNext&&va.stealth);
  lt.dead=true;lt.hp=0;hl.cy=90;S.marks.A=['Kim'];runEnd(true);
  assert.ok(!RUN.carry.team.lucthiem);
  CUR={kind:'linh',floor:1};newGame();
  assert.equal(heroes().length,2);
  const v=heroes()[1];assert.equal(v.cdk.sm,3);assert.ok(!v.empNext&&!v.stealth&&!v.preyOn);
  practiceBird();assert.equal(heroes().length,3);assert.equal(heroes()[0].cy||0,0);
  assert.deepEqual(S.marks.A,[]);assert.equal(RUN.carry.team.huyetluyen.cy,90);
  newRun();enterNode(0);
  assert.equal(heroes().length,3);assert.deepEqual(S.marks.A,[]);
  assert.equal(heroes()[0].cy||0,0);assert.deepEqual(heroes()[1].cdk,{});
`));
test('Bỏ lượt · xem trước và hủy giữ nguyên, xác nhận trừ hồi chiêu và Thiêu Đốt, không tiêu Ấn',()=>run(`
  Object.assign(va,{stealth:true,empNext:true,stT:-1,burn:1,cdk:{sm:2}});
  S.marks.A=['Thổ'];turn(va);await arm(0);pick('atk');await tapUnit(a.uid);
  await offerPass();assert.match($('mbox').innerHTML,/Lượt tiếp theo/);
  $('cancelGame').onclick();assert.equal(S.turn,0);assert.equal(va.hp,180);
  assert.equal(armed,0);assert.equal(picks[0],a);assert.ok(forecast);
  await offerPass();const confirm=$('confirmGame').onclick;await confirm();await confirm();
  assert.equal(S.turn,1);assert.equal(va.hp,171);assert.equal(va.cdk.sm,1);
  // Vô Ảnh bỏ lượt khi đang ẩn: giữ ẩn và chí mạng sang lượt kế.
  assert.ok(va.stealth&&va.empNext&&va.veilHeld&&!va.emp&&!va.burn);assert.equal(a.hp,540);
  assert.equal(va.t,100/va.spd);assert.deepEqual(S.marks.A,['Thổ']);
`));

test('Vô Ảnh · bỏ lượt giữ ẩn một lần liền, đánh thường khi ẩn giảm hồi chiêu, không giữ khi còn một mình',()=>run(`
  Object.assign(va,{stealth:true,empNext:true,stT:-1,cdk:{sm:3,ks:2}});
  turn(va);assert.ok(va.emp);await heroAct('wait',[]);
  assert.ok(va.stealth&&va.empNext&&va.veilHeld);assert.deepEqual(va.cdk,{sm:2,ks:1});
  turn(va);assert.ok(va.emp&&!canHoldVeil(va));await heroAct('wait',[]);
  assert.ok(!va.stealth&&!va.empNext&&!va.veilHeld);
  Object.assign(va,{stealth:true,stT:-1,cdk:{sm:3,ks:3}});
  turn(va);await heroAct('atk',[a]);assert.ok(a.hp<540&&!va.stealth);
  assert.deepEqual(va.cdk,{sm:1,ks:1});
  Object.assign(va,{stealth:false,emp:false,empNext:false,cdk:{sm:3}});
  turn(va);await heroAct('atk',[a]);assert.equal(va.cdk.sm,2);
  hl.dead=lt.dead=true;hl.hp=lt.hp=0;
  Object.assign(va,{stealth:true,stT:-1});
  turn(va);assert.ok(!canHoldVeil(va));await heroAct('wait',[]);assert.ok(!va.stealth);
`));

test('Thanh máu hiển thị dự báo đúng đích và trở lại bình thường khi hủy',()=>run(`
  turn(va);pick('atk');await tapUnit(a.uid);
  const hp=forecast.after.units.find(u=>u.uid===a.uid).hp;
  const bar=u=>$('h_'+u.uid).innerHTML;
  assert.ok(bar(a).includes('<span>540 → '+hp+'</span>'));
  await tapUnit(c.uid);
  assert.ok(bar(a).includes('<span>540/540</span>'));
  assert.ok(bar(c).includes('<span>240 → '));
  cv.click({clientX:0,clientY:0});
  assert.ok(bar(c).includes('<span>240/240</span>'));
  assert.equal(S.turn,0);
`));

test('Huyết Cổ · giữ trần khi vào trận, cộng hút máu trước thưởng tộc, không ghi vào run khi xem trước',()=>run(`
  RUN={hp:{huyetluyen:400},dead:[]};CUR={floor:0,kind:'linh'};
  inventory(RUN).party[0].gear=[GU];
  newGame();
  const tank=heroes()[0],target=foes()[0];
  assert.equal(tank.hp,280);assert.equal(tank.max,280);assert.equal(tank.ls,.75);assert.match(unitSkills(tank)[0].d,/75%.*90%/);
  tank.hp=100;turn(tank);
  const after=(await predict(S,'atk',target,-1)).after;
  assert.equal(after.units[0].hp,154);assert.equal(tank.hp,100);
  await heroAct('atk',[target]);
  assert.equal(tank.hp,154);assert.equal(RUN.hp.huyetluyen,400);
  newGame();assert.equal(heroes()[0].hp,280);
`));
test('Hộ uyển · cần trên 120 kể cả Khiên, ưu tiên ẩn thân, hết khi đến lượt, trụ không tính',()=>run(`
  hl.gear=[LION];a.sh=400;hl.dmg=80;turn(hl);
  await heroAct('atk',[a]);assert.equal(a.sh,280);assert.ok(!hl.lion);
  hl.dmg=90;turn(hl);await heroAct('atk',[a]);
  assert.equal(hl.sh,72);assert.equal(hl.lion,true);
  a.aim='wounded';va.hp=10;assert.equal(targetOf(a),hl);
  hl.stealth=true;assert.equal(targetOf(a),va);hl.stealth=false;
  turn(hl);assert.equal(hl.lion,false);
  S.rock=makePillar();await heroAct('atk',[S.rock]);assert.equal(hl.sh,72);
`));
test('Gương · chia đòn, Ấn và Sơ Hở giữ đúng đích, dự báo bằng đánh thật, trụ không chia',()=>run(`
  va.gear=[MIRROR];va.dmg=250;a.prey=va;b.prey=va;
  turn(va);S.marks.A=['Hoả'];
  const before=foes().map(x=>x.hp);
  const after=(await predict(S,'atk',a,0)).after;
  armed=0;await heroAct('atk',[a]);
  assert.deepEqual(foes().map((x,i)=>before[i]-x.hp),[90,40,40,40,40]);
  assert.deepEqual(S.units.map(x=>x.hp),after.units.map(x=>x.hp));
  S.rock=makePillar();turn(va);await heroAct('atk',[S.rock]);assert.equal(S.rock.damage,250);
`));
test('Gương · Đoạt Mệnh xét kết liễu riêng, hạ nhiều địch chỉ nhận một lượt nhẫn',()=>run(`
  va.gear=[MIRROR,RING];va.dmg=250;b.hp=60;c.hp=70;turn(va);
  const after=await predict(S,'ks',a,-1);
  assert.ok(after.executions.includes(b.uid)&&after.executions.includes(c.uid));
  await heroAct('ks',[a]);assert.ok(b.dead&&c.dead);assert.ok(va.bonusTurn);
  assert.equal(nextActor(),va);assert.equal(preview(1)[0].u,va);
  startHeroTurn(va);await heroAct('wait',[]);assert.ok(!va.bonusTurn);assert.ok(va.t>0);
`));
test('Hai nhẫn · dùng chung mốc, không bị Huyết Khế đẩy Tốc hay nhận thêm lượt do phản đòn',()=>run(`
  hl.gear=[RING];va.gear=[RING,PACT];va.hp=90;
  for(const f of foes())f.spd=5;
  a.spd=3;refreshGear(S,true);
  assert.equal(hl.spd,2.5);assert.equal(va.spd,2.5);
  a.dead=true;refreshGear(S);assert.equal(hl.spd,4.5);assert.equal(va.spd,4.5);
  assert.equal(va.t,40);
  hl.sh=200;hl.lion=true;hl.aeg=va;b.hp=10;b.t=0;b.aim='wounded';b.cd=9;
  await enemyTurn(b);await endTurn(b);
  assert.ok(b.dead);assert.ok(!va.bonusTurn);
`));
test('Huyết Khế · qua ngưỡng nửa máu, thay Tốc nhưng giữ lịch và phục hồi sát thương gốc',()=>run(`
  lt.gear=[PACT];const initial=lt.t,base=lt.dmg;
  lt.hp=120;refreshGear(S);assert.equal(lt.t,initial);assert.equal(lt.spd,8);
  assert.equal(lt.dmg,base+20);turn(lt);
  await heroAct('potion',[lt]);assert.equal(lt.spd,6);assert.equal(lt.dmg,base);assert.equal(lt.t,100/6);
`));
test('Đồng Sinh · hai chiều không lặp, phần chuyển ăn Khiên và tích Chiến Ý, đứt một lần',()=>run(`
  hl.gear=[BOND];hl.bond=va.id;va.gear=[BOND];va.bond=hl.id;
  va.lion=true;hl.stance=true;hl.sh=100;
  b.t=0;b.aim='wounded';b.dmg=60;b.cd=10;va.hp=80;
  await enemyTurn(b);await endTurn(b);
  assert.equal(va.hp,50);assert.equal(hl.sh,70);assert.equal(hl.cy,30);
  va.hp=10;b.t=0;await enemyTurn(b);await endTurn(b);
  assert.equal(va.dead,true);assert.equal(hl.hp,200);assert.equal(hl.sh,40);assert.ok(!hl.bond);
`));
test('Run · mất đồ khi gục, không mất đồ trong túi, viên đan đã nhặt không thể rơi lại',()=>run(`
  RUN={hp:{},dead:[]};CUR={floor:0,kind:'linh'};const inv=inventory(RUN);
  inv.party[0].gear=[BOND];inv.party[0].link=1;inv.party[1].gear=[GU,LION];inv.bag[1]=2;
  va.dead=true;va.hp=0;Math.random=()=>0;
  runEnd(true);assert.equal(inv.party[1].gear.length,0);assert.equal(inv.bag[1],2);
  assert.equal(inv.party[0].link,undefined);assert.ok(takeLoot(RUN,PILL));assert.equal(inv.drops[6],1);
  stashLoot(RUN);inv.bag[6]=0;rollLoot(RUN);assert.equal(inv.drops[6],0);
  assert.ok(!inv.offer.includes(PILL));assert.ok(!inv.offer.includes(GU));
`));

test('Đồng Sinh · diện rộng khóa đích gánh trước nhát đầu, không phụ thuộc thứ tự đội',()=>run(`
  hl.gear=[BOND];hl.bond=va.id;va.gear=[BOND];va.bond=hl.id;
  va.hp=20;d.dmg=60;d.ch=d.sk.charge;d.t=0;
  const trial=copyBattle(S);
  trial.units.reverse();
  for(const state of [S,trial]){
    const wind=state.units.find(x=>x.uid===d.uid);
    const engine=battleEngine(state,true,{});
    await engine.enemyTurn(wind);await engine.endTurn(wind);
    const tank=state.units.find(x=>x.uid===hl.uid);
    assert.equal(tank.hp,140);assert.equal(tank.bond,null);
  }
`));
test('Nhẫn và Hộ Uyển · không tính sát thương dư, không tính giao chiến trên trụ',()=>run(`
  va.gear=[LION,RING,MIRROR];va.dmg=100;turn(va);
  S.rock=makePillar();
  await heroAct('atk',[S.rock]);
  assert.equal(S.rock.damage,100);assert.ok(!va.bonusTurn);assert.equal(va.sh,0);
  va.gear=[LION,RING];a.hp=1;turn(va);await heroAct('atk',[a]);
  assert.equal(va.sh,0);assert.equal(va.bonusTurn,true);
`));

test('Lôi Hoàn · chọn địch trước, phản sét dẫn Thương, không ăn phần Khiên ngoài',()=>run(`
  lt.gear=[HALO];hl.sh=100;hl.stance=true;b.dmg=48;b.hp=b.max=250;turn(lt);
  pick('ag');await tapUnit(b.uid);assert.ok(!forecast);
  await tapUnit(hl.uid);assert.ok(forecast);assert.equal(hl.sh,100);
  await tapUnit(hl.uid);assert.equal(hl.goldLeft,96);assert.equal(lt.drum,3);assert.equal(b.hp,180);
  await enemyTurn(b);assert.equal(lt.drum,5);
  assert.equal(b.hp,110);assert.equal(hl.goldLeft,24);assert.equal(hl.sh,124);
  await endTurn(b);turn(va);await heroAct('atk',[b]);
  assert.equal(hl.sh,100);assert.ok(!b.spearBy&&!hl.aeg);assert.equal(lt.drum,6);
`));
test('Khu Lôi Quyết · đánh địch mang Thương lan Dấu Lôi dùng một lần, Lôi Kiếp không kích dấu',()=>run(`
  for(const f of foes())f.hp=f.max=1000;
  turn(lt);await heroAct('ag',[a]);assert.equal(lt.drum,3);
  turn(lt);pick('pl');await tapUnit(hl.uid);assert.equal(picks.length,0);
  await tapUnit(a.uid);await tapUnit(a.uid);
  assert.ok(!a.spark&&[b,c,d,e].every(f=>f.spark===lt));
  assert.equal(lt.drum,2); // −3, +1 Thương dẫn sét, +1 hành động
  turn(va);const hp=b.hp;await heroAct('atk',[b]);
  assert.ok(!b.spark);assert.equal(lt.drum,3);assert.equal(hp-b.hp,70+35);
  turn(hl);const hp2=b.hp;await heroAct('atk',[b]);assert.equal(lt.drum,3);assert.ok(hp2-b.hp<70+35);
  lt.drum=6;turn(lt);await heroAct('lk',[c]);
  assert.ok([c,d,e].every(f=>f.spark===lt&&alive(f)));
  // Đánh địch không mang Thương: không lan thêm, đòn này kích luôn dấu của chính nó.
  lt.drum=3;turn(lt);await heroAct('pl',[c]);assert.ok(!c.spark&&!b.spark&&d.spark===lt);
`));
test('Khu Lôi Quyết · dùng lên đồng đội mang Giáp lan Giáp cả đội, phản sét tính cho người đeo',()=>run(`
  turn(lt);lt.drum=3;await assert.rejects(()=>heroAct('pl',[hl]));
  turn(lt);await heroAct('ag',[hl]);assert.equal(lt.drum,6);
  turn(lt);await heroAct('pl',[hl]);assert.equal(lt.drum,4);
  for(const h of heroes()){assert.equal(h.aeg,lt);assert.equal(h.goldT,2);assert.ok(h.goldLeft>=Math.floor(h.max*.2))}
  assert.equal(lt.guard,hl);assert.equal(hl.goldLeft,96);
  a.aim='retaliate';a.ch=0;const target=plan(a).t;
  await enemyTurn(a);assert.equal(a.lastAttacker,target.uid);
  await endTurn(a);turn(va);await heroAct('wait',[]);
  turn(va);await heroAct('atk',[b]);assert.ok(!va.aeg&&hl.aeg===lt);
`));
test('Lôi Hoàn · Giáp hết hạn trả lại phần Khiên khác, Thương biến mất',()=>run(`
  lt.gear=[HALO];hl.sh=40;turn(lt);await heroAct('ag',[hl,a]);assert.equal(hl.sh,136);
  // Lượt Lục Thiểm không làm Giáp hay Thương hết hạn; mỗi bên đếm lượt của chính mình.
  for(let i=0;i<2;i++){turn(lt);await heroAct('wait',[])}
  assert.equal(hl.sh,136);assert.equal(hl.goldT,2);assert.equal(a.spearT,2);
  for(let i=0;i<2;i++){turn(hl);await heroAct('wait',[])}
  assert.equal(hl.sh,40);assert.ok(!hl.aeg&&a.spearBy===lt);
  await endTurn(a);assert.equal(a.spearT,1);await endTurn(a);assert.ok(!a.spearBy&&!lt.spear);
`));
test('Cổ Thư và Chiến Khôi · mất thế Thủ, đòn 200% sau đánh thường, chỉ giữ hồi dư',()=>run(`
  FIGHT=null;RUN={hp:{},dead:[]};CUR={floor:0,kind:'linh'};
  inventory(RUN).party[0].gear=[BOOK,HELM];newGame();
  const h=heroes()[0],f=foes()[0];f.hp=f.max=1000;turn(h);
  toggleStance(h);assert.ok(!h.stance);assert.equal(h.ls,.5);assert.match(unitSkills(h)[0].d,/50%.*60%/);assert.ok(unavailable(h,'qp'));
  await heroAct('atk',[f]);assert.equal(h.sh,36);assert.ok(!unavailable(h,'qp'));
  turn(h);await heroAct('qp',[f]);assert.equal(f.hp,820);
  assert.equal(h.sh,108);assert.ok(unavailable(h,'qp'));
  h.sh+=60;RUN.carry=carryTeam();newGame();assert.equal(heroes()[0].sh,108);
  RUN.inventory.party[0].gear=[];newGame();assert.equal(heroes()[0].sh,0);
`));
test('Hành trang · di trú túi 7 ô, đồ riêng không rơi trùng hoặc rơi cho tướng gục',()=>run(`
  const run={dead:['lucthiem']},inv=inventory(run);
  inv.bag.length=7;inv.bag[1]=1;stashLoot(run);
  assert.equal(inv.bag.length,15);assert.equal(inv.bag[1],1);
  assert.ok(inv.bag.every(Number.isInteger));inv.party[0].gear=[BOOK];inv.bag[HELM]=1;
  Math.random=()=>.55;rollLoot(run);assert.equal(inv.offer.length,2);assert.ok(inv.offer.every(id=>!OWNER[id]));
`));

test('Chiến Khôi · 120 máu chỉ tạo 120 Khiên, dự báo và nguồn Khiên khác độc lập',()=>run(`
  FIGHT=null;RUN={hp:{},dead:[]};CUR={floor:0,kind:'linh'};
  Object.assign(inventory(RUN).party[0],{gear:[HELM,BOOK],points:[12,58,30]});
  newGame();const h=heroes()[0],f=foes()[0];
  h.sh=170;h.helmShield=100;h.cy=150;turn(h);
  // Cổ Thư luôn ở thế Công: Toái Cốt không hút máu, đánh thường hút.
  await heroAct('tc',[f]);assert.equal(h.sh,170);assert.equal(h.helmShield,100);
  turn(h);const g=foes().find(alive),{after}=await predict(S,'atk',g,-1);
  assert.equal(h.helmShield,100);assert.equal(after.units[0].helmShield,120);assert.equal(after.units[0].sh,190);
  await heroAct('atk',[g]);assert.equal(h.sh,190);
  turn(h);await heroAct('atk',[foes().find(alive)]);assert.equal(h.sh,190);
  assert.equal(carryTeam().team.huyetluyen.helmShield,120);
`));
test('Chiến Khôi · lưu cũ 3000 Khiên, hạ trần khi đổi điểm và cộng riêng Phước lành',()=>run(`
  FIGHT=null;RUN={hp:{},dead:[],carry:{team:{huyetluyen:{helmShield:3000,cdk:{}}},marks:[]}};
  const p=inventory(RUN).party[0];p.gear=[HELM];CUR={floor:9,kind:'cuoi'};
  newGame();assert.equal(heroes()[0].sh,600);
  limitHelmCarry(RUN);const prior=RUN.carry.team.huyetluyen;assert.equal(prior.helmShield,400);
  p.points=[12,58,30];limitHelmCarry(RUN);assert.equal(prior.helmShield,120);
  newGame();assert.equal(heroes()[0].sh,320);
  p.gear.push(GU);limitHelmCarry(RUN);assert.equal(prior.helmShield,80);
  p.gear.pop();limitHelmCarry(RUN);assert.equal(prior.helmShield,80);
  p.gear=[];limitHelmCarry(RUN);assert.equal(prior.helmShield,undefined);
`));

test('Dưỡng thương · chỉ một tướng đủ điều kiện, đổi hoặc hủy trước trận, tự trở lại khi thắng',()=>run(`
  FIGHT=null;newRun();
  toggleRecovery('voanh');assert.ok(!RUN.recovery);
  RUN.hp.voanh=30;RUN.hp.lucthiem=60;
  RUN.carry={marks:[],team:{voanh:{cdk:{ks:2},ambush:true}}};
  const party=inventory(RUN).party;party[0].gear=[BOND];party[0].link=1;
  toggleRecovery('voanh');toggleRecovery('lucthiem');assert.equal(RUN.recovery,'lucthiem');
  toggleRecovery('lucthiem');assert.ok(!RUN.recovery);
  toggleRecovery('voanh');enterNode(0);
  assert.equal(heroes().length,2);assert.ok(!heroes().some(h=>h.id==='voanh'));
  assert.equal(heroes()[0].bond,null);assert.equal(party[0].link,1);
  toggleRecovery('lucthiem');assert.equal(RUN.fight.recovery,'voanh');
  assert.equal(RUN.hp.voanh,30);runEnd(true);
  assert.equal(RUN.hp.voanh,126);assert.ok(!RUN.recovery);
  assert.deepEqual(RUN.carry.team.voanh,{cdk:{ks:2},ambush:true});
  takeLoot(RUN,RUN.inventory.offer[0]);showMap();enterNode(avail()[0]);assert.equal(heroes().length,3);
  assert.equal(heroes()[1].hp,126);assert.equal(heroes()[0].bond,'voanh');
`));

test('Dưỡng thương · Nghỉ chân không tính là trận, không tiêu trống hay hồi chiêu của tướng nghỉ',()=>run(`
  FIGHT=null;newRun();RUN.hp.lucthiem=10;
  RUN.carry={marks:[],team:{lucthiem:{cdk:{ag:1},drum:5}}};
  RUN.map[0][0].k='nghi';toggleRecovery('lucthiem');enterNode(0);
  assert.equal(RUN.hp.lucthiem,110);assert.equal(RUN.recovery,'lucthiem');
  enterNode(avail()[0]);assert.ok(!heroes().some(h=>h.id==='lucthiem'));
  runEnd(true);assert.equal(RUN.hp.lucthiem,175);
  assert.deepEqual(RUN.carry.team.lucthiem,{cdk:{ag:1},drum:5});
`));

test('Dưỡng thương · tính theo trần máu sau Hoán Cốt, hủy nếu đã đạt mốc, giữ Khiên Chiến Khôi',()=>run(`
  FIGHT=null;newRun();RUN.hp.huyetluyen=85;
  const p=inventory(RUN).party[0];p.gear=[HELM];
  RUN.carry={marks:[],team:{huyetluyen:{cdk:{},cy:70,helmShield:100}}};
  toggleRecovery('huyetluyen');assert.equal(RUN.recovery,'huyetluyen');
  p.points=[12,58,30];saveRun();assert.ok(!RUN.recovery);
  RUN.hp.huyetluyen=20;toggleRecovery('huyetluyen');enterNode(0);runEnd(true);
  assert.equal(RUN.hp.huyetluyen,84);
  assert.deepEqual(RUN.carry.team.huyetluyen,{cdk:{},cy:70,helmShield:100});
`));

test('Dưỡng thương · không hồi sinh, không bỏ trống đội và không cứu run nếu toàn đội ra trận gục',()=>run(`
  FIGHT=null;newRun();RUN.hp={voanh:30,huyetluyen:0,lucthiem:0};RUN.dead=['huyetluyen','lucthiem'];
  toggleRecovery('voanh');assert.ok(!RUN.recovery);
  RUN.dead.pop();RUN.hp.lucthiem=50;toggleRecovery('huyetluyen');assert.ok(!RUN.recovery);
  toggleRecovery('voanh');enterNode(0);assert.equal(heroes().length,1);
  const only=heroes()[0];only.hp=0;only.dead=true;await endTurn(only);
  assert.equal(S.over,'lose');runEnd(false);assert.equal(RUN,null);
`));

test('Tầng 1–9 · chỉ tăng máu tới 30%, giữ Công và Tốc của cả sáu loại quái',()=>run(`
  for(const [base,hp,power] of [
    [FOES[0],[750,863,975],30], [FOES[1],[510,587,663],30],
    [FOES[2],[435,500,566],40], [FOES[3],[525,604,683],30],
    [ELITES[0],[615,707,800],60], [ELITES[1],[510,587,663],30]
  ]){
    assert.deepEqual([0,4,8].map(f=>scaledEnemy(base,f).hp),hp,base.id);
    for(let i=0;i<=8;i++){
      const mob=scaledEnemy(base,i);
      assert.equal(mob.hp,Math.round(base.hp*(100+i*3.75)/100));
      assert.equal(mob.dmg,power);
      assert.equal(mob.spd,base.spd);
    }
    assert.equal(scaledEnemy(base,99).hp,hp[2]);
    assert.equal(scaledEnemy(base,-1).hp,hp[0]);
  }
`));

test('Đánh lại giữ nguyên máu, Phong Nhận khớp dự báo và hai boss giữ chỉ số',()=>run(`
  FIGHT=null;RUN={hp:{},dead:[]};
  for(const floor of [0,4,8]){
    CUR={floor,kind:'tinhanh',roster:[{id:'misthound',slot:1},{id:'phonglinh',slot:2}]};
    for(let attempt=0;attempt<2;attempt++){
      newGame();
      const [hound,wind]=foes();
      assert.equal(hound.dmg,30);assert.equal(wind.dmg,30);
      assert.equal(wind.max,[525,604,683][floor/4]);assert.equal(wind.hp,wind.max);
      wind.ch=wind.sk.charge;
      assert.ok(intent(wind).includes('30 cả đội'));
      await enemyTurn(wind);
      for(const h of heroes())assert.equal(h.max-h.hp,30);
    }
  }
  for(const [kind,floor,hp,power,spd] of [['drake',4,2260,80,5],['cuoi',9,4050,100,5]]){
    CUR={kind,floor};newGame();const boss=foes()[0];
    assert.deepEqual([boss.max,boss.dmg,boss.spd],[hp,power,spd]);
  }
`));

test('Chiến lợi phẩm · cả 14 món còn lại đều có thể rơi khi đủ đội, Lôi Thú đã gỡ, trang bị riêng bị loại nếu chủ nhân gục',()=>run(`
  for(const dead of [[],['lucthiem'],['huyetluyen']]){
    const possible=new Set();
    for(let i=0;i<=100;i++){
      const run={dead};
      const rolls=[i===0?0:.5,(i+.5)/101,.5,.6];Math.random=()=>rolls.shift();
      rollLoot(run);
      const {offer,drops}=inventory(run);
      assert.equal(offer.length,2);assert.notEqual(offer[0],offer[1]);
      assert.ok(!drops.some(Boolean));
      for(const id of offer)possible.add(id);
    }
    assert.deepEqual([...possible].sort((a,b)=>a-b),GEAR.map((_,i)=>i).filter(i=>i!==BEAST&&!dead.includes(OWNER[i])));
    if(dead.length===0)assert.equal(possible.size,14);
  }
`));

test('Đoạt Mệnh · tính cả phần kết liễu cho Mãnh Sư',()=>run(`
  va.gear=[LION];a.max=1000;a.hp=200;va.dmg=48;turn(va);
  await heroAct('ks',[a]);assert.ok(a.dead);assert.equal(va.sh,60);
`));
test('Thôn Thiên · nuốt Lục Thiểm kết thúc cả Giáp và Thương, giữ Khiên khác',()=>run(`
  const boss=mk(DEVOURER,'E');boss.uid='u3';boss.n=1;S.units=[hl,lt,boss];
  lt.gear=[HALO];hl.sh=40;turn(lt);await heroAct('ag',[hl,boss]);
  assert.equal(hl.sh,136);await enemyTurn(boss);
  assert.ok(lt.hidden);assert.equal(hl.sh,40);assert.ok(!hl.aeg&&!boss.spearBy);
`));
test('Tiềm Long · bốn địch một máu chỉ cho hai lượt liên tiếp',()=>run(`
  va.gear=[RING];S.units.pop();for(const f of foes())f.hp=10;
  turn(va);await heroAct('atk',[a]);assert.equal(nextActor(),va);
  startHeroTurn(va);await heroAct('atk',[b]);assert.notEqual(nextActor(),va);
  assert.ok(!va.bonusTurn);
`));
test('Ấn Lôi của đồng đội · từng tia lan cho Lục Thiểm một trống',()=>run(`
  S.marks.A=['Lôi'];turn(va);
  const human=(await predict(S,'atk',a,0)).after;assert.equal(human.units[2].drum,4);
  armed=0;await heroAct('atk',[a]);
  assert.equal(lt.drum,4);assert.equal(a.hp,540-70);
`));

test('Sa Lậu · lấy 3 lượt miễn phí, trả 2 đúng một lần, bản dự báo không tiêu nợ',()=>run(`
  va.gear=[SAND];va.cdk.ks=3;va.cdk.sm=1;turn(va);
  assert.deepEqual(sandChoices(va),['sm','ks']);
  assert.ok(useSand(va,'ks'));assert.equal(va.cdk.ks,0);assert.equal(va.cdk.sand,3);
  assert.ok(!useSand(va,'sm'));assert.equal(S.turn,0);
  const state=(await predict(S,'ks',a,-1)).after;
  assert.equal(state.units[1].cdk.ks,5);assert.equal(va.sandDebt.ks,2);
  await heroAct('ks',[a]);assert.equal(va.cdk.ks,5);assert.equal(va.cdk.sand,2);
  assert.ok(!va.sandDebt.ks);
  va.cdk.ks=0;turn(va);await heroAct('ks',[a]);assert.equal(va.cdk.ks,3);
`));
test('Sa Lậu · trả nợ và hồi trang bị qua trận ngay cả khi chưa dùng chiêu',()=>run(`
  lt.gear=[SAND];lt.cdk.ag=2;turn(lt);assert.ok(useSand(lt,'ag'));
  await heroAct('wait',[]);RUN={hp:{},dead:[],carry:carryTeam()};CUR={kind:'linh',floor:2};
  inventory(RUN).party[2].gear=[SAND];newGame();
  const mage=heroes()[2];assert.equal(mage.cdk.sand,1);assert.equal(mage.sandDebt.ag,1);
  turn(mage);await heroAct('ag',[mage]);assert.equal(mage.cdk.ag,3);
  assert.equal(mage.cdk.sand,0);
`));
test('Đăng · trừ Khiên trước, trả nợ cuối lượt sau xuyên Khiên và dự báo khớp',()=>run(`
  hl.gear=[LAMP];hl.sh=30;hl.stance=true;b.dmg=100;
  await enemyTurn(b);await endTurn(b);
  assert.equal(hl.hp,365);assert.equal(hl.debt,35);assert.equal(hl.sh,0);
  turn(hl);hl.sh=100;
  const state=(await predict(S,'wait',hl,-1)).after;
  assert.equal(state.units[0].hp,330);assert.equal(hl.hp,365);
  await heroAct('wait',[]);assert.equal(hl.hp,330);assert.equal(hl.sh,100);assert.equal(hl.debt,0);
`));
test('Đăng · đốt nhiều lần theo trần gốc, không hồi miễn phí, không xóa nợ phát sinh sau đó',()=>run(`
  hl.gear=[LAMP];hl.hp=280;hl.debt=60;turn(hl);
  await heroAct('burn',[]);assert.equal(hl.max,360);assert.equal(hl.hp,280);
  hl.debt=40;hl.burn=2;turn(hl);await heroAct('burn',[]);
  assert.equal(hl.max,320);// Thiêu Đốt 16 sau khi đốt đèn: chịu 8, hoãn 8 thành nợ mới.
  assert.equal(hl.hp,280-fireAmount(hl,1)/2);assert.equal(hl.debt,8);
  RUN={hp:{huyetluyen:hl.hp},dead:[],carry:carryTeam()};CUR={kind:'linh',floor:2};
  inventory(RUN).party[0].gear=[LAMP];newGame();assert.equal(heroes()[0].max,400);assert.equal(heroes()[0].hp,hl.hp);
`));
test('Đăng · dư nợ chuyển trận và không hạ trần máu xuống 0',()=>run(`
  hl.gear=[LAMP];hl.max=40;hl.originalMax=400;hl.debt=50;assert.ok(!canBurn(hl));
  RUN={hp:{huyetluyen:120},dead:[],carry:carryTeam()};CUR={kind:'linh',floor:2};
  inventory(RUN).party[0].gear=[LAMP];newGame();const h=heroes()[0];
  turn(h);await heroAct('wait',[]);assert.equal(h.hp,70);assert.equal(h.debt,0);
`));
test('Lệnh · ưu tiên cả khi hòa tốc độ chờ, không giữ lượt cũ, hồi 2 rồi 4, qua trận giữ hồi',()=>run(`
  va.gear=[ORDER,LAMP];va.cdk.ks=2;va.debt=30;va.t=2;hl.t=20;b.t=2;startHeroTurn(va);
  assert.ok(!canOrder(va,va,S.units));
  const expected=(await predict(S,'burnOrder',hl,-1)).after;
  assert.equal(preview(2,expected)[0].u.id,'huyetluyen');assert.equal(hl.t,20);
  await heroAct('burnOrder',[hl]);assert.equal(va.max,162);assert.equal(va.debt,0);
  assert.equal(va.cdk.ks,1);assert.equal(va.cdk.order,2);assert.equal(va.t,14.5);
  assert.equal(nextActor(),hl);assert.equal(hl.t,2);assert.equal(b.t,2);
  startHeroTurn(hl);await heroAct('wait',[]);
  assert.equal(hl.t,2+100/hl.spd);assert.equal(nextActor(),b);
  for(let i=0;i<2;i++){turn(va);await heroAct('wait',[])}
  turn(va);await heroAct('order',[lt]);assert.equal(va.cdk.order,4);
  RUN={dead:[],hp:{},carry:carryTeam()};CUR={kind:'linh',floor:2};
  inventory(RUN).party[1].gear=[ORDER];newGame();assert.equal(heroes()[1].cdk.order,4);assert.ok(!heroes()[1].orders);
`));
test('Chiến Thư · chọn kín, đúng một thư, đánh lại giữ nguyên cặp, người ngoài đứng yên',()=>run(`
  FIGHT=null;newRun();const inv=inventory(RUN);inv.bag[LETTER]=2;enterNode(0);
  const h=heroes()[1],f=challengePick(S.units),other=heroes()[0],when=other.t;
  assert.ok(confirmDuel(RUN,CUR,S,h,f));assert.equal(inv.bag[LETTER],1);
  assert.ok(!confirmDuel(RUN,CUR,S,h,f));assert.equal(S.units.length,2);
  assert.equal(nextActor(),h);assert.equal(other.t,when);newGame();
  assert.deepEqual(S.units.map(x=>x.uid),[h.uid,f.uid]);assert.equal(inv.bag[LETTER],1);
  const fighter=heroes()[0],enemy=foes()[0],old=S.duel.all[0];
  enemy.hp=10;turn(fighter);await heroAct('atk',[enemy]);
  assert.ok(!S.duel);assert.equal(S.over,null);assert.equal(heroes().length,3);
  assert.equal(old.t,when);assert.equal(old.dmg,HL.dmg+10);assert.ok(enemy.dead);
  assert.ok(heroes().every(x=>x.morale));assert.ok(foes().every(x=>!x.morale));
`));
test('Chiến Thư · kẻ nhanh đi trước, phe địch thắng nhận Sĩ khí và đấu sĩ gục thật',()=>run(`
  hl.hp=10;assert.ok(startDuel(S,{hero:hl.uid,foe:b.uid}));
  assert.equal(nextActor(),b);await enemyTurn(b);await endTurn(b);
  assert.ok(hl.dead);assert.equal(S.over,null);assert.ok(!S.duel);
  assert.ok(foes().every(f=>f.morale));assert.ok(!va.morale);
  assert.equal(heroes().length,3);
`));
test('Chiến Thư · boss đơn ứng chiến, hạ Ma Vũ Điểu kết thúc trận ngay',()=>run(`
  FIGHT='cuoi';newGame();const bird=challengePick(S.units),wolf=heroes()[1];
  assert.equal(bird.id,'mavu');assert.ok(startDuel(S,{hero:wolf.uid,foe:bird.uid}));
  assert.equal(nextActor(),wolf);bird.hp=10;turn(wolf);
  await heroAct('atk',[bird]);assert.equal(S.over,'win');assert.equal(heroes().length,3);
`));

test('v1 · Công cộng sau thưởng tộc, mọi mốc trống và chuỗi sát thương đều bảo toàn tổng',()=>run(`
  assert.deepEqual(heroes().map(h=>h.dmg),[40,70,70]);
  assert.equal(totalDamage(lt,a,{pct:200,add:30}),170);
  assert.equal(totalDamage(lt,a,{pct:100,add:-30}),40);
  assert.deepEqual([0,1,2,3,4,5].map(i=>hitShare(14,6,i)),[2,3,2,2,3,2]);
  for(let power=2;power<=20;power++){
    lt.dmg=power;
    const total=totalDamage(lt,a,MOVES.lk);
    assert.equal(total,2*power);
    for(let stacks=1;stacks<=6;stacks++){
      const hit=totalDamage(lt,a,MOVES.pl,null,{stacks});
      assert.equal(hit,power*stacks);
      if(stacks===6)assert.equal(hit,total*3);
    }
    for(const n of [2,3,6]){
      const list=Array.from({length:n},(_,i)=>hitShare(total,n,i));
      assert.equal(list.reduce((a,b)=>a+b),total);
      assert.ok(Math.max(...list)-Math.min(...list)<=1);
    }
  }
`));
test('v1 · Huyết Khế cộng đúng 20 Công một lần, dự báo Lôi Kiếp khớp khi đổi máu',()=>run(`
  lt.gear=[PACT];lt.hp=100;lt.drum=6;
  for(const x of foes())x.hp=x.max=1000;
  refreshGear(S);refreshGear(S);turn(lt);
  assert.equal(lt.dmg,90);assert.ok(unitSkills(lt).find(x=>x.n==='Lôi Kiếp').d.includes('(180) mỗi địch'));
  const preview=(await predict(S,'lk',a,-1)).after;
  await heroAct('lk',[a]);
  assert.deepEqual(S.units.map(u=>u.hp),preview.units.map(u=>u.hp));
  assert.ok(foes().every(f=>f.hp===820));
`));
test('v1 · Bảo Giám giữ đòn gốc khi chỉ còn một đích chọn được',()=>run(`
  for(const f of [b,c,d,e])f.dead=true;
  b.dead=false;b.air=true;
  hl.gear=[MIRROR];turn(hl);
  const expected=await predict(S,'atk',a,-1);
  await heroAct('atk',[a]);
  assert.equal(a.hp,480);assert.equal(b.hp,180);
  assert.equal(expected.after.units[3].hp,480);
`));
test('v1 · Bảo Giám chia phần dư cho đích chọn, điểm 0 không phá Vụ Ảnh',()=>run(`
  S.units=[hl,va,lt,a,b,c];hl.gear=[MIRROR];turn(hl);
  await heroAct('atk',[c]);
  assert.deepEqual(foes().map(x=>x.hp),[524,164,224]);
  hl.dmg=2;b.veil=true;turn(hl);await heroAct('atk',[c]);
  assert.deepEqual(foes().map(x=>x.hp),[523,164,223]);assert.ok(b.veil);
`));
test('v1 · bản lưu có Hoán Cốt giữ nguyên 100 điểm, Công và máu khớp khi vào trận',()=>run(`
  RUN={hp:{},dead:[],v:'0.103.0'};CUR={kind:'linh',floor:1};
  const party=inventory(RUN).party;
  assert.deepEqual(party.map(p=>p.points),[[40,30,30],[15,45,40],[25,45,30]]);
  party[2].points=[18,52,30];RUN=JSON.parse(JSON.stringify(RUN));
  for(let i=0;i<2;i++){
    newGame();const mage=heroes()[2];
    assert.deepEqual([mage.max,mage.dmg,mage.spd],[180,80,6]);
    assert.deepEqual(inventory(RUN).party[2].points,[18,52,30]);
  }
`));
test('v1 · Thị Huyết tăng đúng 20 Công sau mỗi lượt, ý định bằng sát thương thật',()=>run(`
  const wolf=mk(ELITES[1],'E');S.units=[hl,va,lt,wolf];hl.stance=true;
  for(let i=0;i<3;i++){
    const old=hl.hp;
    assert.equal(attackPower(wolf,plan(wolf),S),30+20*i);
    await enemyTurn(wolf);await endTurn(wolf);
    assert.equal(old-hl.hp,30+20*i);
  }
`));
test('v1 · Ấn Mộc chỉ hút máu thực mất, Ấn Thổ cộng thưởng Quỷ rồi mới làm tròn',()=>run(`
  hl.hp=100;hl.cy=150;a.hp=10;turn(hl);hl.stance=true;S.marks.A=['Mộc'];armed=0;
  await heroAct('tc',[a]);assert.equal(hl.hp,106); // Thế Thủ: Toái Cốt hút máu 3 và Ấn Mộc 3, cùng tính trên 10 máu thực mất.
  turn(hl);hl.stance=false;hl.dmg=30;S.marks.A=['Thổ'];armed=0;
  await heroAct('atk',[c]);assert.equal(hl.sh,27);
`));

test('Phần thưởng · bốc một lần, giữ qua tải lại, chỉ nhận đúng một món',()=>run(`
  let r={dead:[]};
  rollLoot(r);const offered=[...r.inventory.offer];
  r=JSON.parse(JSON.stringify(r));rollLoot(r);
  assert.deepEqual(r.inventory.offer,offered);
  assert.equal(takeLoot(r,-1),false);
  assert.ok(takeLoot(r,offered[1]));
  assert.equal(takeLoot(r,offered[0]),false);
  rollLoot(r);assert.ok(!r.inventory.offer);
  stashLoot(r);stashLoot(r);
  assert.equal(r.inventory.bag[offered[1]],1);
  assert.equal(r.inventory.bag.reduce((a,b)=>a+b),1);
  rollLoot(r);assert.ok(r.inventory.offer.every(id=>!offered.includes(id)));
`));
test('Phần thưởng · có trong túi hoặc đang đeo giảm 75% trọng số, không phạt thêm bản thứ hai',()=>run(`
  const r={dead:[]},inv=inventory(r);
  inv.party[0].gear=[MIRROR];inv.bag[LION]=2;
  const pool=lootPool(r,inv);
  const weight=id=>pool.find(x=>x.id===id)?.weight;
  assert.equal(weight(MIRROR),weight(RING)/4);
  assert.equal(weight(LION),weight(RING)/4);
  inv.lastOffer=[GU,MIRROR];assert.ok(!lootPool(r,inv).some(x=>x.id===MIRROR));
  inv.lastOffer=[SAND,BOND];assert.ok(lootPool(r,inv).some(x=>x.id===MIRROR));
`));
test('Phần thưởng · Đan có 8% cơ hội trong cả cặp, bỏ qua vẫn có thể gặp lại sau một trận',()=>run(`
  const r={dead:[]},inv=inventory(r);
  Math.random=()=>.08;rollLoot(r);assert.ok(!inv.offer.includes(PILL));
  takeLoot(r,inv.offer[0]);stashLoot(r);
  Math.random=()=>.0799;rollLoot(r);assert.ok(inv.offer.includes(PILL));
  takeLoot(r,inv.offer.find(id=>id!==PILL));stashLoot(r);assert.ok(!inv.pillFound);
  rollLoot(r);assert.ok(!inv.offer.includes(PILL));
  takeLoot(r,inv.offer[0]);stashLoot(r);rollLoot(r);
  assert.ok(takeLoot(r,PILL));assert.ok(inv.pillFound);
  stashLoot(r);inv.bag[PILL]=0;
  for(let i=0;i<5;i++){
    rollLoot(r);assert.ok(!inv.offer.includes(PILL));
    takeLoot(r,inv.offer[0]);stashLoot(r);
  }
`));
test('Phần thưởng · tải bản cũ đang chờ cất đồ và giữ luật cả đội khi chỉ còn Vô Ảnh',()=>run(`
  const r={dead:['lucthiem','huyetluyen']},inv=inventory(r);
  inv.drops[LION]=1;rollLoot(r);assert.ok(!inv.offer);
  stashLoot(r);assert.equal(inv.bag[LION],1);
  inv.bag.fill(1);inv.pillFound=true;
  for(let i=0;i<100;i++){
    rollLoot(r);assert.equal(new Set(inv.offer).size,2);
    assert.ok(inv.offer.every(id=>GEAR[id]&&!OWNER[id]&&!inv.lastOffer?.includes(id)));
    takeLoot(r,inv.offer[0]);stashLoot(r);
  }
`));
test('×10 · run lưu trước bản ×10 được nhân máu, Khiên Chiến Khôi, nợ và Chiến Ý đúng một lần',()=>run(`
  const old={map:[],hp:{huyetluyen:28,voanh:9},carry:{team:{huyetluyen:{cdk:{},cy:7.5,helmShield:12,debt:3}},marks:[]}};
  upscaleRun(old);upscaleRun(old);
  assert.deepEqual(old.hp,{huyetluyen:280,voanh:90});assert.equal(old.scale,SCALE);
  assert.deepEqual(old.carry.team.huyetluyen,{cdk:{},cy:75,helmShield:120,debt:30});
  newRun();const fresh=JSON.parse(JSON.stringify(RUN));upscaleRun(fresh);
  assert.deepEqual(fresh.hp,RUN.hp);assert.equal(fresh.hp.huyetluyen,400);
`));
test('Giữ nút chiêu · mô tả đủ kèm số thực tế, cả chiêu đang hồi, thả tay vẫn mở và chặn cú chạm',()=>run(`
  turn(hl);hl.cy=50;hl.cdk.tc=2;
  assert.ok(showSkillTip('tc'));const box=$('inspect');
  assert.ok(!box.hidden);assert.match(box.innerHTML,/Toái Cốt/);assert.match(box.innerHTML,/Còn 2 lượt/);
  assert.ok(box.innerHTML.includes(String(totalDamage(hl,null,MOVES.tc,null,{stacks:50}))));
  holdOpen=true;holdEnd();assert.ok(!box.hidden);assert.ok(tipOpen);assert.ok(holdSwallow>0);
  closeInfo();assert.ok(box.hidden);assert.ok(!tipOpen);
  assert.ok(showSkillTip('atk'));assert.match(box.innerHTML,/150%/);
  hl.t=99;turn(lt);lt.drum=1;assert.ok(unavailable(lt,'pl'));
  assert.ok(showSkillTip('pl'));assert.match(box.innerHTML,/Khu Lôi Quyết/);
  assert.equal(skillTip('ks'),null);
  // Hai lớp: dòng chính ngắn, thuật ngữ in đậm và định nghĩa một lần bên dưới.
  assert.ok(showSkillTip('ag'));const html=box.innerHTML;
  assert.ok(html.includes('<dt>Kim Lôi Giáp</dt>')&&html.includes('<dt>Kim Lôi Thương</dt>'));
  assert.equal(html.split('<dt>Trống</dt>').length,2);
  const ring=explain(GEAR_DESC[RING]);
  assert.ok(ring.includes('<b class="kw">Chậm</b>')&&!ring.includes('<b class="kw">chậm'));
  for(const k of Object.keys(SK))assert.ok(SK[k].d.split(' ').length<=45,k+' quá dài');
`));
