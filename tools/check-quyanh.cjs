const fs=require('fs');
// Quỷ Ảnh trên giao diện chạm: chọn đội, ô bóng, chọn vật chủ, ba cách đánh thường, Như Ảnh, Tuỳ Hình.
// Đối số: thư mục game, thư mục lưu ảnh chụp (tuỳ chọn), cỡ màn hình rộng×cao (tuỳ chọn, ví dụ 640x360).
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=process.argv[2]||path.join(__dirname,'../games/tran-thu');
const shots=process.argv[3]||'';
const [width,height]=(process.argv[4]||'844x390').split('x').map(Number);
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  try{
    const p=await browser.newPage({hasTouch:true,viewport:{width,height},deviceScaleFactor:shots?2:1});
    p.setDefaultTimeout(8000);p.setDefaultNavigationTimeout(30000);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.route('https://game.test/**',r=>{const file=path.join(root,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(file)?r.fulfill({path:file}):r.fulfill({status:404,body:''})});
    await p.goto('https://game.test/index.html');
    const tap=sel=>p.locator(sel).first().tap();
    const ev=code=>p.evaluate(code);
    const shot=async(name,wait=450)=>{if(shots){await p.waitForTimeout(wait);await p.screenshot({path:path.join(shots,name+'.png')})}};
    const ready=()=>p.waitForFunction(()=>!busy&&!!actor());
    const inside=async sel=>{
      const bad=await p.locator(sel).evaluateAll(nodes=>nodes.filter(el=>{
        const r=el.getBoundingClientRect();
        return r.width&&(r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1||
          !el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)));
      }).map(el=>el.outerHTML.slice(0,105)));
      assert.deepEqual(bad,[],sel);
    };
    // Chọn đội.
    await tap('#home .main');
    await tap('[data-hero="lucthiem"]');await tap('[data-hero="quyanh"]');
    await inside('#mbox [data-hero]');await inside('#teamGo');await shot('1-chon-doi');
    await tap('#teamGo');
    assert.deepEqual(await ev('RUN.team'),['huyetluyen','voanh','quyanh']);
    // Hành trang: 4 ô mỗi thân thể, bóng một ô.
    await ev("inventory(RUN).bag[MIRROR]=2;inventory(RUN).bag[PACT]=1;RUN.f=0;RUN.i=0;RUN.map[0][0].k='nghi';loadout()");
    const gear=code=>ev("(root=>{"+code+"})(document.getElementById('gearPanel').firstElementChild.shadowRoot)");
    assert.deepEqual(await gear("return [...root.querySelectorAll('.slots')].map(x=>x.children.length)"),[4,4,1]);
    await gear("root.querySelector('[data-do=\"bag:'+MIRROR+'\"]').click();root.querySelector('[data-do=\"hero:2\"]').click();root.querySelector('[data-do=\"equip\"]').click()");
    assert.deepEqual(await ev('RUN.inventory.party[2].gear'),[2]);
    await shot('2-hanh-trang');
    await gear("root.getElementById('exit').click()");
    await ev("showCarry()");await shot('3-doi-hinh');await ev('closeM()');
    await ev("RUN.f=-1;RUN.i=-1;RUN.map[0][0].k='linh';FIGHT=null;renderMap()");
    await tap('#map .ok');
    // Chọn vật chủ trước lượt đầu.
    await p.waitForSelector('[data-host]');await inside('[data-host]');await shot('4-chon-vat-chu');
    await tap('[data-host]');await ready();
    assert.equal(await ev('actor().id'),'quyanh');
    assert.equal(await ev('hostOf().id'),'huyetluyen');
    assert.ok(await ev('hasGear(hostOf(),MIRROR)'));
    await inside('#acts button:not([disabled])');await shot('5-luot-bong',900);
    // Giữ trận ổn định khi thử: quái nhiều máu, bóng tới lượt ngay.
    const mine=(id='quyanh')=>ev(`foes().forEach(f=>{f.hp=f.max=2000});var me=S.units.find(h=>h.id==='${id}');me.t=Math.min(...S.units.map(u=>u.t))-1;startHeroTurn(me);clearAim();render();`);
    const tapU=async code=>{await ev(`tapUnit((${code}).uid)`);await p.waitForTimeout(60)};
    await mine();
    // Gọi vật chủ đánh.
    await tap('[data-k="atk"]');await shot('6-danh-thuong');
    await tapU('hostOf()');await tapU('foes()[0]');await p.waitForFunction(()=>!!forecast);await shot('7-goi-danh');
    await tapU('foes()[0]');await ready();assert.ok(await ev('foes()[0].hp<2000||foes().some(f=>f.hp<2000)'));
    // Địch tự đánh mình.
    await mine();await tap('[data-k="atk"]');await tapU('foes()[1]');await p.waitForFunction(()=>!!forecast);
    await ev(`tapUnit(foes()[1].uid)`);await shot('8-dich-tu-danh',400);await ready();
    // Đổi vật chủ.
    await mine();await tap('[data-k="atk"]');await tapU("heroes().find(h=>h!==hostOf())");await p.waitForFunction(()=>!!forecast);
    await ev(`tapUnit(heroes().find(h=>h!==hostOf()).uid)`);await shot('9-doi-chu',330);await p.waitForFunction(()=>hostOf().id==='voanh');
    await p.waitForTimeout(900);await shot('10-chu-moi',100);await ready();
    // Như Ảnh rồi Vô Ảnh dồn vào một đích.
    await mine();await ev('actor().cdk={}');await ev('render()');
    await tap('[data-k="na"]');await p.waitForFunction(()=>!!forecast);await tap('[data-k="na"]');await shot('11-nhu-anh',300);await ready();
    assert.ok(await ev('hostOf().twin'));
    await mine('voanh');await tap('[data-k="atk"]');await tapU('foes()[0]');await p.waitForFunction(()=>!!forecast);
    assert.ok(await ev('picks.length===2&&picks[0]===picks[1]'));await shot('12-don-hai-lan');
    await tapU('foes()[1]');await p.waitForFunction(()=>!!forecast&&picks[0]!==picks[1]);await shot('13-hai-dich');
    await tapU('foes()[1]');await p.waitForFunction(()=>!hostOf().twin);await ready();
    // Tuỳ Hình.
    await ev("Object.assign(foes()[0],{id:'lukhach',name:'Mê Vụ Lữ Khách',sk:FOES[2].sk})");
    await mine();await ev('actor().cdk={};render()');
    await tap('[data-k="th"]');await tapU('foes()[0]');await p.waitForSelector('[data-mimic]');await inside('[data-mimic]');await shot('14-tuy-hinh');
    await tap('#noMimic');assert.equal(await ev('picks.length'),0);
    await tapU('foes()[0]');await tap('[data-mimic="dn"]');await tapU('foes()[1]');await p.waitForFunction(()=>!!forecast);
    await ev(`tapUnit(foes()[1].uid)`);await shot('15-tuy-hinh-danh',480);await ready();
    // Bảng của bóng.
    await mine();await tap('#who');assert.ok(await ev("!$('inspect').hidden"));await shot('16-bang-bong');
    await ev('closeInfo()');
    assert.deepEqual(errors,[]);
    console.log('Quỷ Ảnh · giao diện chạm ổn '+width+'×'+height);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
