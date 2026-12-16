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
    performance,addEventListener(){},requestAnimationFrame(){},setTimeout(){},console,assert};
  return vm.runInNewContext(code+`
    FAST=true;FIGHT='linh';newGame();
    const [hl,va,lt]=heroes(),[a,b,c,d,e]=foes();
    function turn(h){h.t=0;startHeroTurn(h);render()}
    (async()=>{${body}})()
  `,ctx);
}
test('Ấn trước hoặc sau chiêu · đổi đích, bỏ Ấn và huỷ không làm mất lượt',()=>run(`
  turn(va);S.marks.A=['Hoả'];arm(0);pick('atk');await tapUnit(a.uid);
  const boosted=forecast.after.units.find(x=>x.uid===a.uid).hp;
  assert.equal(a.hp,54);assert.equal(S.turn,0);assert.equal(S.marks.A.length,1);
  await arm(0);assert.ok(forecast.after.units.find(x=>x.uid===a.uid).hp>boosted);
  await tapUnit(c.uid);assert.equal(picks[0],c);assert.equal(S.turn,0);
  cv.click({clientX:0,clientY:0});assert.equal(forecast,null);assert.equal(mode,null);
  pick('atk');await tapUnit(a.uid);await arm(0);await tapUnit(a.uid);
  assert.equal(S.turn,1);assert.equal(a.hp,boosted);assert.equal(S.marks.A.length,0);
`));
test('Tỷ lệ máu, máu tuyệt đối, hòa, loại mục tiêu chính và đơn vị đã gục',()=>run(`
  turn(lt); b.hp=18;c.hp=20;d.hp=18;e.dead=true;
  assert.equal(bounceTarget(foes(),a,0),b);
  c.hp=24;assert.equal(bounceTarget(foes(),a,0),c);
  b.max=b.hp=24;assert.equal(bounceTarget(foes(),a,0),b);
  assert.equal(bounceTarget(foes(),a,.99),c);
  b.dead=c.dead=d.dead=true;assert.equal(bounceTarget(foes(),a,0),null);
`));
test('Đổi đích và quay lại giữ nguyên đích nảy, preview trùng kết quả',()=>run(`
  turn(lt);for(const u of foes())u.hp=u.max=30;
  pick('pl');await tapUnit(a.uid);const uid=forecast.bounce;
  assert.ok(uid&&uid!==a.uid);await tapUnit(c.uid);await tapUnit(a.uid);
  assert.equal(forecast.bounce,uid);assert.match($('h_'+uid).innerHTML,/Nảy/);
  const expected=forecast.after;await tapUnit(a.uid);
  assert.deepEqual(S.units.map(x=>x.hp),expected.units.map(x=>x.hp));
  assert.equal(S.units.find(x=>x.uid===uid).hp,26);
`));
test('Chỉ Đoạt Mệnh kích hoạt ngưỡng kết liễu mới hiện hình đầu lâu',()=>run(`
  turn(va);a.hp=8;pick('atk');await tapUnit(a.uid);
  assert.doesNotMatch($('h_'+a.uid).innerHTML,/☠/);
  pick('ks');await tapUnit(a.uid);assert.equal(forecast.execute,undefined);
  a.hp=16;await refreshAim();assert.equal(forecast.execute,a.uid);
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
  assert.equal(forecast.after.units[0].sh,9);assert.equal(hl.sh,0);
  await tapUnit(hl.uid);assert.equal(hl.sh,9);assert.equal(S.marks.A[0],'Thổ');
`));
test('Chưởng Tâm Lôi qua Địa Chấn không mất sát thương gốc',()=>run(`
  turn(lt);Object.assign(a,mk(ELITES[0],'E'));pick('pl');await tapUnit(a.uid);
  const target=foes().find(u=>u.uid===forecast.bounce);
  const hp=target.hp;assert.equal(lt.hp,25);await tapUnit(a.uid);
  assert.equal(target.hp,hp-4);assert.ok(lt.hp<25);
`));
test('Chỉ hiện 4 trạng thái, phần còn lại mở trong bảng thông tin',()=>run(`
  turn(va);Object.assign(a,{rage:1,expo:1,sh:3,veil:true,rot:1,prey:va});render();
  assert.match($('h_'+a.uid).innerHTML,/[+]2</);info(a.uid);
  assert.equal(($('inspect').innerHTML.match(/class="effect"/g)||[]).length,6);
  closeInfo();assert.ok($('inspect').hidden);
`));
