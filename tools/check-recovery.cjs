const fs=require('fs');
// Thử trên giao diện chạm và bản lưu WebView, dùng dữ liệu cục bộ.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=process.argv[2]||path.join(__dirname,'../games/tran-thu');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  try{
    const p=await browser.newPage({hasTouch:true,viewport:{width:826,height:402}});
    p.setDefaultTimeout(8000);p.setDefaultNavigationTimeout(30000);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.route('https://game.test/**',r=>{const file=path.join(root,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(file)?r.fulfill({path:file}):r.fulfill({status:404,body:''})});
    await p.goto('https://game.test/index.html');
    const tap=sel=>p.locator(sel).first().tap();
    const btn=name=>p.getByRole('button',{name,exact:true}).first().tap();
    const ev=code=>p.evaluate(code);
    const check=async sel=>{
      const bad=await p.locator(sel).evaluateAll(nodes=>nodes.filter(el=>{
        const r=el.getBoundingClientRect();
        return r.width&&(r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1||
          !el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)));
      }).map(el=>el.outerHTML.slice(0,105)));
      assert.deepEqual(bad,[],sel+' '+p.viewportSize().width);
    };
    await tap('#home .main');await tap('#teamGo');
    await ev(`RUN.hp={huyetluyen:120,voanh:30,lucthiem:60};
      RUN.carry={marks:['Lôi'],team:{voanh:{cdk:{ks:3,sm:2},ambush:true}}};saveRun();renderMap()`);
    await tap('#carry');
    await tap('[data-rest="lucthiem"]');await tap('[data-rest="voanh"]');
    assert.equal(await ev('RUN.recovery'),'voanh');
    assert.equal(await p.locator('[data-rest][aria-pressed="true"]').count(),1);
    await tap('[data-rest="voanh"]');assert.ok(!await ev('RUN.recovery'));
    await tap('[data-rest="voanh"]');
    for(const [width,height] of [[480,320],[568,320],[826,402],[1024,768],[1920,540]]){
      await p.setViewportSize({width,height});await ev('resize();renderMap()');
      await check('#mbox button');
      if(process.env.REST_SHOTS)await p.screenshot({path:'/tmp/rest-'+width+'.png'});
      await btn('Đóng');
      await check('#carry,#map .tm,#bag,#map .ok');
      if(process.env.REST_SHOTS)await p.screenshot({path:'/tmp/party-'+width+'.png'});
      await tap('#map .tm.resting');
    }
    await btn('Đóng');await p.reload();await tap('#home .main');
    await p.waitForSelector('#map .tm.resting');
    await tap('#map .ok');
    for(const step of ['start','restart','reload']){
      if(step==='restart'){await tap('#menu');await btn('Đánh lại trận này');await btn('Đánh lại')}
      if(step==='reload'){await p.reload();await tap('#home .main')}
      await p.waitForFunction(()=>!!S&&!!actor()&&!busy);
      assert.deepEqual(await ev('heroes().map(h=>h.id)'),['huyetluyen','lucthiem']);
      assert.equal(await ev('RUN.hp.voanh'),30);
    }
    await tap('#menu');await btn('Thử nghiệm');await btn('Thắng ngay');
    await p.waitForSelector('.loot');
    assert.ok((await p.locator('#mbox').innerText()).includes('30 → 126/180'));
    await tap('.loot');await tap('#keepLoot');
    assert.equal(await ev('RUN.hp.voanh'),126);
    assert.equal(await ev('RUN.carry.team.voanh.cdk.ks'),3);
    await ev('RUN.map[1].forEach(n=>n.k="linh");renderMap()');
    await tap('#map .ok');
    await p.waitForFunction(()=>!!S);
    assert.deepEqual(await ev('heroes().map(h=>h.id)'),['huyetluyen','voanh','lucthiem']);
    assert.equal(await ev('heroes()[1].hp'),126);
    assert.deepEqual(errors,[]);
    console.log('OK · Dưỡng thương, đổi, hủy, đánh lại, tải lại, trở về đội và 5 cỡ màn hình');
  }finally{await browser.close()}
})();
