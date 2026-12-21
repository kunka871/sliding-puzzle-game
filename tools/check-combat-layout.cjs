const fs=require('fs');
// Chromium + Playwright. Kiểm tra vùng chạm tại nhiều tỷ lệ trên cùng một trận.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=process.argv[2]||path.join(__dirname,'../games/tran-thu');
const sizes=[[826,402],[568,320],[480,320],[667,375],[915,412],[1024,768],[1280,720],[1680,720],[1920,540]];
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  try{
    const p=await browser.newPage({hasTouch:true});
    p.setDefaultTimeout(6500);
    p.setDefaultNavigationTimeout(30000);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.route('https://game.test/**',r=>{const file=path.join(root,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(file)?r.fulfill({path:file}):r.fulfill({status:404,body:''})});
    await p.goto('https://game.test/index.html');
    await p.evaluate(async()=>{
      await document.fonts.ready;
      await Promise.all(Object.values(IMG).filter(x=>x.decode).map(x=>x.decode()));
    });
    const check=async selector=>{
      errors.push(...await p.locator(selector).evaluateAll(nodes=>nodes.flatMap(el=>{
        const r=el.getBoundingClientRect();
        if(!r.width)return [];
        const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
        if(r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1&&el.contains(hit))return [];
        return [innerWidth+'×'+innerHeight+' '+(el.id||el.className)+' '+Math.round(r.left)+','+Math.round(r.top)+' → '+(hit?.id||hit?.className)];
      })));
    };
    const tap=sel=>p.locator(sel).first().tap();
    async function checkPortrait(width,height){
      await p.setViewportSize({width,height});
      await p.waitForSelector('#rotateNotice');
      await check('#rotateNotice');
      assert.equal(await p.locator('body > :visible:not(#rotateNotice)').count(),0);
      assert.equal(await p.locator('button:visible').count(),0);
    }
    for(const [w,h] of [[320,568],[390,844],[768,1024]])await checkPortrait(w,h);
    for(const [width,height] of sizes){
      await p.setViewportSize({width,height});
      await p.evaluate(()=>{showHome();SET.smoke=true});
      await p.waitForSelector('#home .hb button');
      assert.equal(await p.locator('#rotateNotice').isVisible(),false);
      await check('#home .hb button');
      assert.equal(await p.title(),'Path of Infinity');
      assert.equal(await p.locator('#home .t1').innerText(),'Path of Infinity');
      assert.equal(await p.locator('#home .ver').innerText(),await p.evaluate(()=>'v'+VER));
      assert.ok(await p.locator('#home .t1').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'Tiêu đề tràn ở '+width+'×'+height);
      await p.evaluate(()=>{leaveHome();newRun()});
      await check('#map .ok,#mgear,#bag,#carry');
      await p.evaluate(()=>{
        FAST=true;
        CUR={kind:'tinhanh',floor:2,roster:['thachtam','giaptrung','quynha','phonglinh'].map((id,i)=>({
          id,slot:[1,0,3,4][i],aim:['retaliate','avenge','wounded','next'][i]
        }))};
        newGame();startHeroTurn(actor());S.marks.A=['Lôi'];buildHud();render();FAST=false;
      });
      await check('.aimBox,.hud .bar,#aimHelp,#passTurn,#menu,#supplies button,#acts button');
      assert.equal(await p.locator('.aimBox').count(),4);
      await tap('#acts .mk');await tap('#acts .big');await tap('#h_u3 .bar');
      await p.waitForSelector('.aimBox.after');
      if(width===826){
        await checkPortrait(402,826);
        await p.touchscreen.tap(201,413);
        await p.setViewportSize({width,height});
        await p.waitForSelector('.aimBox.after');
        assert.ok(await p.evaluate(()=>S.turn===0&&armed===0&&mode==='atk'&&forecast&&picks[0]===foes()[0]));
      }
      await tap('#h_u3 .aimBox');
      assert.match(await p.locator('#inspect').innerText(),/Trả Đũa/);
      await check('#inspect button');
      await tap('[data-tab=skills]');
      assert.match(await p.locator('#inspect').innerText(),/Địa chấn/);
      await tap('[data-tab=effects]');
      assert.ok(await p.locator('#inspect section:visible').count()===1);
      await tap('.dismiss');
      assert.ok(await p.evaluate(()=>S.turn===0&&armed===0&&mode==='atk'&&forecast&&picks[0]===foes()[0]));
      await tap('#aimHelp');await check('#inspect button');await tap('.dismiss');
      for(const id of ['drake','mavu','devourer']){
        await p.evaluate(async id=>{
          FAST=true;CUR={kind:'cuoi',floor:9,roster:[{id}]};newGame();
          if(id==='mavu'){const f=foes()[0];await enemyTurn(f);await endTurn(f)}
          buildHud();render();FAST=false;
        },id);
        await check('.aimBox,#menu,#aimHelp,#supplies button,#passTurn,#perch');
        await tap('.aimBox');await check('#inspect button');await tap('.dismiss');
      }
      console.log(width,height,errors.length?"Check failed":"OK");
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
