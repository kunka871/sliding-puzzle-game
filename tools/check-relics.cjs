const fs=require('fs');
// Thao tác chạm trong trận thử. Chọn lượt Lục Thiểm để cô lập hai hướng dùng trống.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=process.argv[2]||path.join(__dirname,'../games/tran-thu');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  try{
    const p=await browser.newPage({hasTouch:true,viewport:{width:826,height:402}});
    p.setDefaultTimeout(10000);p.setDefaultNavigationTimeout(30000);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.route('https://game.test/**',r=>{const file=path.join(root,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(file)?r.fulfill({path:file}):r.fulfill({status:404,body:''})});
    await p.goto('https://game.test/index.html');
    const tap=sel=>p.locator(sel).first().tap();
    const skill=k=>tap('#acts button[onclick*="'+k+'"]');
    const ev=code=>p.evaluate(code);
    await tap('#home button[onclick="openSettings()"]');
    await tap('button[onclick="practiceRelic()"]');
    await ev('SET.speed=3;S.marks.A=["Hoả"];render()');
    assert.deepEqual(await ev('heroes().map(h=>h.gear||[])'),[[9,10],[],[7]]);
    // Giữ nút chiêu đang hồi (nút mờ) hiện mô tả, thả tay thì đóng và không chọn chiêu.
    await ev('actor().cdk.ag=2;render()');
    const box=await p.locator('#acts button[data-k="ag"]').boundingBox();
    await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.mouse.down();
    await p.waitForTimeout(600);
    assert.ok(await ev('!$("inspect").hidden&&/Kim Lôi Thần Khí/.test($("inspect").innerHTML)&&/Còn 2 lượt/.test($("inspect").innerHTML)'));
    if(process.env.HOLD_SHOT)await p.screenshot({path:process.env.HOLD_SHOT});
    await p.mouse.up();
    // Thả tay: bảng vẫn mở để đọc và cuộn, chưa chọn chiêu.
    assert.ok(await ev('!$("inspect").hidden&&!mode'));
    assert.ok(await ev('(s=>s.scrollHeight>=s.clientHeight)($("inspect").querySelector("section"))'));
    // Chạm ra ngoài: chỉ đóng bảng, cú chạm không chọn chiêu nào.
    await p.waitForTimeout(450);
    await tap('#acts button[data-k="atk"]');
    assert.ok(await ev('$("inspect").hidden&&!mode'));
    await ev('actor().cdk.ag=0;render()');
    for(const [width,height] of [[480,320],[568,320],[1920,540],[826,402]]){
      await p.setViewportSize({width,height});
      await ev('resize()');
      const clipped=await p.locator('#acts button,#supplies button,#passTurn').evaluateAll(nodes=>nodes.filter(el=>{
        const r=el.getBoundingClientRect();
        return r.width&&(r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1||
          !el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)));
      }).map(el=>el.outerHTML.slice(0,120)));
      assert.deepEqual(clipped,[],width+'×'+height);
    }
    if(process.env.RELIC_SHOT)await p.screenshot({path:process.env.RELIC_SHOT});
    await skill('ag');await tap('#h_u0 .bar');await tap('#h_u4 .bar');
    assert.ok(await ev('forecast.after.units[2].drum===6&&actor().drum===6&&forecast.after.units[4].hp<foes()[1].hp'));
    await tap('#h_u4 .bar');
    await p.waitForFunction(()=>S.turn>0&&!busy);
    assert.ok(await ev('heroes()[0].aeg===heroes()[2]&&foes()[1].spearBy===heroes()[2]'));
    await ev('practiceRelic();for(const x of foes()){x.hp=x.max=2000;x.sh=0;x.veil=false}render()');
    await skill('lk');await p.waitForFunction(()=>!!forecast);
    await skill('lk');await p.waitForFunction(()=>S.turn>0);
    assert.ok(await ev('foes().every(f=>f.hp===1860)&&heroes()[2].drum===1'));
    assert.deepEqual(errors,[]);
    console.log('OK · Giữ xem chiêu (thả tay vẫn mở, chạm ngoài đóng), bốn cỡ màn hình, Giáp và Thương, sáu đợt sét');
  }finally{await browser.close()}
})();
