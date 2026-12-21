const fs=require('fs');
// Bạch Dạ trên giao diện chạm: chọn đội, Se Duyên lên địch và đồng minh, Thao Túng, Thiên Hạ Đồng Mệnh.
// Đối số thứ hai (tuỳ chọn): thư mục lưu ảnh chụp để xem bằng mắt.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=process.argv[2]||path.join(__dirname,'../games/tran-thu');
const shots=process.argv[3]||'';
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  try{
    const p=await browser.newPage({hasTouch:true,viewport:{width:844,height:390},deviceScaleFactor:shots?2:1});
    p.setDefaultTimeout(8000);p.setDefaultNavigationTimeout(30000);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.route('https://game.test/**',r=>{const file=path.join(root,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(file)?r.fulfill({path:file}):r.fulfill({status:404,body:''})});
    await p.goto('https://game.test/index.html');
    const tap=sel=>p.locator(sel).first().tap();
    const ev=code=>p.evaluate(code);
    const shot=async name=>{if(shots){await p.waitForTimeout(450);await p.screenshot({path:path.join(shots,name+'.png')})}};
    const inside=async sel=>{
      const bad=await p.locator(sel).evaluateAll(nodes=>nodes.filter(el=>{
        const r=el.getBoundingClientRect();
        return r.width&&(r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1||
          !el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)));
      }).map(el=>el.outerHTML.slice(0,105)));
      assert.deepEqual(bad,[],sel);
    };
    // Chọn đội: bỏ Lục Thiểm, thêm Bạch Dạ.
    await tap('#home .main');
    assert.equal(await ev("document.querySelectorAll('[data-hero][aria-pressed=true]').length"),3);
    await tap('[data-hero="lucthiem"]');
    assert.ok(await ev("document.getElementById('teamGo').disabled"));
    await tap('[data-hero="bachda"]');
    await inside('#mbox button');await shot('1-chon-doi');
    await tap('#teamGo');
    assert.deepEqual(await ev('RUN.team'),['huyetluyen','voanh','bachda']);
    // Hành trang lấy chân dung theo tướng trong đội, không theo vị trí.
    await ev('loadout()');
    assert.deepEqual(await ev("[...document.getElementById('gearPanel').firstElementChild.shadowRoot.querySelectorAll('.face')].map(x=>x.className)"),['face f-huyetluyen','face f-voanh','face f-bachda']);
    await shot('6-hanh-trang');
    await ev("document.getElementById('gearPanel').firstElementChild.shadowRoot.getElementById('exit').click()");
    await ev("RUN.map[0][0].k='linh';FIGHT=null");
    await tap('#map .ok');await p.waitForFunction(()=>!busy&&!!actor());
    // Cho Bạch Dạ tới lượt ngay.
    const mine=`const bd=heroes().find(h=>h.id==='bachda');bd.t=Math.min(...S.units.map(u=>u.t))-1;startHeroTurn(bd);render();`;
    await ev(mine);
    assert.equal(await ev('actor().id'),'bachda');
    await shot('0-luot-bd');await inside('#acts button:not([disabled])');
    // Se Duyên lên địch.
    await tap('[data-k="atk"]');
    await ev("tapUnit(foes()[0].uid)");await p.waitForFunction(()=>!!forecast);
    await ev("tapUnit(foes()[0].uid)");await p.waitForFunction(()=>!busy&&!!actor());
    assert.equal(await ev("weaver().threads.length"),1);
    // Se Duyên hồi máu đồng minh.
    await ev(mine+"heroes()[0].hp=200;render()");
    await tap('[data-k="atk"]');
    await ev("tapUnit(heroes()[0].uid)");await p.waitForFunction(()=>!!forecast);
    assert.equal(await ev("forecast.after.units[0].hp"),260);
    await ev("tapUnit(heroes()[0].uid)");await p.waitForFunction(()=>!busy&&!!actor());
    assert.equal(await ev("heroes()[0].hp"),260);
    assert.equal(await ev("weaver().threads.length"),2);
    await ev(mine);await shot('2-hai-dau-to');
    // Thao Túng: chạm địch mang tơ, chạm đích mới, chạm lại để xác nhận.
    const enemy=await ev("foes().find(e=>!puppetBlock(e)).uid");
    const dest=await ev(`puppetTargets(S.units.find(u=>u.uid==='${enemy}')).find(x=>x.side==='E').uid`);
    await tap('[data-k="tt"]');
    await ev(`tapUnit('${enemy}')`);
    assert.match(await ev("$('log').textContent"),/Chọn đích mới/);
    await ev(`tapUnit('${dest}')`);await p.waitForFunction(()=>!!forecast);
    await shot('3-thao-tung-xem-truoc');
    await ev(`tapUnit('${dest}')`);await p.waitForFunction(()=>!busy&&!!actor());
    assert.equal(await ev(`S.units.find(u=>u.uid==='${enemy}').puppet`),dest);
    // Thiên Hạ Đồng Mệnh với đồng minh + địch.
    await ev(mine+`bd.cdk.thdm=0;bd.threads=[{uid:heroes()[0].uid,left:2,set:-1},{uid:foes().filter(alive)[0].uid,left:2,set:-1}];render()`);
    await tap('[data-k="thdm"]');await p.waitForFunction(()=>!!forecast);
    await tap('[data-k="thdm"]');await p.waitForFunction(()=>!busy&&!!actor());
    assert.ok(await ev("weaver().web.length>=1"));
    await ev("render()");await shot('4-dong-menh');
    // Xem chiêu bằng giữ nút: mô tả có định nghĩa Huyết Ti.
    await ev(mine);
    assert.ok(await ev("showSkillTip('tt')"));
    assert.match(await ev("$('inspect').innerHTML"),/Huyết Ti/);
    await shot('5-mo-ta-thao-tung');
    // Thử trang bị riêng khi đội không có Lục Thiểm: dùng đội mẫu, giữ đội của run.
    await ev('practiceRelic()');
    assert.deepEqual(await ev('heroes().map(h=>h.id)'),['huyetluyen','voanh','lucthiem']);
    assert.deepEqual(await ev('TEAM.map(b=>b.id)'),['huyetluyen','voanh','bachda']);
    // Chim bay khi chưa có trụ: Bạch Dạ chọn hồi máu thì hướng dẫn chạm lại đồng minh, không nhắc trụ.
    await ev("FIGHT='bird';CUR=null;newGame();for(const f of foes())if(f.id==='mavu')f.air=true;S.rock=null;"+mine.replace(/heroes\(\)/g,'heroes()'));
    if(await ev("heroes().some(h=>h.id==='bachda')")){
      await ev("clearAim();pick('atk');tapUnit(heroes()[0].uid)");await p.waitForFunction(()=>!!forecast);
      assert.match(await ev("$('log').textContent"),/Chạm lại .* để hồi máu/);
    }
    assert.deepEqual(errors,[]);
    console.log('OK · Bạch Dạ: chọn đội, Se Duyên, Thao Túng, Thiên Hạ Đồng Mệnh');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
