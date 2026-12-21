const fs=require('fs');
// Chạy với Playwright và Chromium. Thử các nút Android với bridge giả, không gửi báo cáo.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=process.argv[2]||path.join(__dirname,'../games/tran-thu');
async function check(browser,width,height){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true});
  p.setDefaultTimeout(5000);
  p.setDefaultNavigationTimeout(30000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://game.test/**',r=>{const file=path.join(root,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(file)?r.fulfill({path:file}):r.fulfill({status:404,body:''})});
  await p.addInitScript(()=>{window.AndroidApp={exit(){window.exited=true},copy(t){window.copied=t},share(t){window.shared=t}}});
  const tap=selector=>p.locator(selector).first().tap();
  const btn=name=>p.getByRole('button',{name,exact:true}).first().tap();
  const evaluate=x=>p.evaluate(x);
  const closed=()=>p.waitForSelector('#modal',{state:'hidden'});
  const checkBounds=async selector=>{
    const misses=await p.locator(selector).evaluateAll(nodes=>nodes.filter(el=>{
      const r=el.getBoundingClientRect();
      return r.width&&(r.bottom>innerHeight+1||r.top<0||r.left<0||r.right>innerWidth+1||
        !el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)));
    }).map(el=>el.outerHTML.slice(0,100)));
    assert.deepEqual(misses,[],width+'×'+height+' '+selector);
  };
  try{
    await p.goto('https://game.test/index.html');
    await btn('Run mới');await tap('#teamGo');
    await checkBounds('#map .ok, #mgear, #bag, #carry');
    await tap('#carry');await btn('Đóng');
    if(width===667){
      await tap('#map .ok');await p.waitForFunction(()=>!busy&&!!actor());
      await checkBounds('#passTurn,#potion');
      await tap('#passTurn');await btn('Hủy');
      assert.equal(await evaluate('S.turn'),0);
      await tap('#passTurn');await tap('#confirmGame');
      await p.waitForFunction(()=>!busy&&!!actor()&&S.turn>0);
      await evaluate(`heroes()[0].cy=12;heroes()[1].cdk.sm=2;heroes()[2].drum=5;S.marks.A=['Lôi']`);
      await tap('#menu');await btn('Thử nghiệm');await btn('Thắng ngay');await tap('.loot');await tap('#keepLoot');
      await p.reload();await tap('#home .main');
      await tap('#carry');
      const note=await p.locator('#mbox').innerText();
      for(const value of ['Chiến Ý 12/15','Sát Cơ còn 2 lượt','Trống 5/6','Lôi'])assert.ok(note.includes(value));
      await btn('Đóng');await tap('#map .ok');await p.waitForFunction(()=>!busy&&!!actor());
      assert.ok(await evaluate("heroes()[0].cy===12&&heroes()[1].cdk.sm===2&&heroes()[2].drum===5&&S.marks.A[0]==='Lôi'"));
      await tap('#menu');await btn('Menu chính');await btn('Về menu');
      await btn('Run mới');await tap('#confirmGame');await tap('#teamGo');
    }
    await tap('#bag');await btn('Đóng');
    await tap('#mgear');
    await btn('3×');await btn('Tắt');
    const audio=p.locator('.pref').filter({hasText:'Âm thanh'});
    await audio.getByText('Tắt').tap();
    assert.equal(await evaluate('soundBus.master.gain.value'),0);
    await audio.getByText('Nhỏ').tap();
    assert.ok(await evaluate('soundBus.master.gain.value>0'));
    await p.waitForFunction(()=>soundBus.ctx.state==='running'&&soundBus.storm);
    assert.ok(await evaluate('thunderClips.length===8&&thunderClips.every(([at,len])=>at>=0&&len>0&&at+len<=soundBus.storm.duration)'));
    await p.waitForFunction(()=>!!soundBus.melee);
    assert.ok(await evaluate('Object.values(meleeClips).every(([at,len])=>at>=0&&len>0&&at+len<=soundBus.melee.duration)'));
    await btn('Thử nghiệm');
    await btn('Bật');await btn('Tắt');
    await p.locator('.pref').filter({hasText:'Bom Khói'}).getByText('Bật').tap();
    await p.selectOption('#forceEnemy','drake');assert.equal(await evaluate('NEXT.kind'),'drake');
    await p.selectOption('#forceEnemy','');
    await btn('Báo cáo');await btn('Chép');await btn('Chia sẻ');
    assert.ok(await evaluate('window.copied&&window.copied===window.shared'));
    assert.ok(await evaluate("window.copied.startsWith('Path of Infinity v'+VER)"));
    await btn('Xóa nhật ký');await btn('Hủy');await btn('Hành trình');
    await btn('Bỏ run và chơi lại');await btn('Hủy');
    await btn('Hồi đầy và hồi sinh');await closed();
    await tap('#mgear');await btn('Menu chính');
    await checkBounds('#home button');
    await btn('Thoát');assert.ok(await evaluate('window.exited'));
    await btn('Run mới');await btn('Hủy');
    const saved=await evaluate('localStorage.tt_run');
    await btn('Cài đặt');await btn('Đấu thử Ma Vũ Điểu');await closed();
    await tap('#menu');await btn('Menu chính');await btn('Về menu');
    assert.equal(await evaluate('localStorage.tt_run'),saved);
    await tap('#home .main');await tap('#mgear');await btn('Hành trình');
    await p.selectOption('#floorPick','9');
    await tap('#map .ok.cuoi');await p.reload();
    assert.equal(await evaluate('SET.volume'),.3);
    assert.equal(await evaluate('SET.speed'),3);assert.equal(await evaluate('SET.shake'),false);
    await tap('#home .main');await p.waitForFunction(()=>!busy&&!!actor());
    assert.equal(await evaluate('foes()[0].id'),'mavu');
    await p.waitForFunction(()=>IMG.mavu.naturalWidth&&IMG.mavu_the.naturalWidth);
    assert.ok(await evaluate('spr(foes()[0])===IMG.mavu_the&&spr({...foes()[0],air:false})===IMG.mavu'));
    await checkBounds('#menu,#passTurn,#aimHelp,#potion');
    await tap('#potion');await btn('Đóng');
    await evaluate('actor().hp=50;render()');
    await tap('#potion');await btn('Hủy');
    assert.equal(await evaluate('S.potions'),2);
    await tap('#potion');await btn('Uống · 1 lượt');
    await p.waitForFunction(()=>!busy&&!!actor());
    assert.equal(await evaluate('S.potions'),1);
    assert.equal(await evaluate('heroes().find(h=>h.id==="voanh").hp'),122);
    await checkBounds('#smoke');
    await tap('#smoke');await btn('Hủy');assert.ok(await evaluate('!S.smokeUsed'));
    await tap('#smoke');await btn('Ném · 1 lượt');
    await p.waitForFunction(()=>!busy&&!!actor());
    assert.ok(await evaluate('S.smokeUsed&&S.potions===1'));
    await tap('#aimHelp');await tap('#inspect button');
    await tap('#menu');await btn('Đánh lại trận này');await btn('Đánh lại');
    await p.waitForFunction(()=>!busy&&!!actor());
    assert.equal(await evaluate('S.potions'),2);
    assert.ok(await evaluate('!S.smokeUsed'));
    await tap('#menu');await btn('Thử nghiệm');await btn('Thêm 1 Ấn');await closed();
    assert.equal(await evaluate('S.marks.A.length'),1);
    await tap('#menu');await btn('Thử nghiệm');await btn('Thắng ngay');await btn('Menu chính');
    assert.equal(await evaluate('RUN'),null);
    if(width===667){
      // Đếm tiếng va chạm trong trận có hoạt ảnh, kể cả phản đòn.
      const result=await evaluate(async()=>{
        const cues=[],original=soundCue;
        soundCue=(...args)=>{cues.push(args[1]);original(...args)};
        function fight(base){
          CUR=null;FIGHT='linh';FAST=true;newGame();FAST=false;busy=true;
          const f=mk(base,'E');f.uid='u3';S.units=[...heroes(),f];
          buildHud();render();return f;
        }
        const act=(unit,kind,f)=>{
          unit.t=1;
          return battleEngine(S,false,{}).resolve(kind,[f],-1);
        };
        let f=fight(ELITES[1]);f.veil=false;await enemyTurn(f);
        const veil=f.veil;cues.length=0;
        f=fight(ELITES[0]);await act(heroes()[1],'atk',f);
        f=fight(FOES[0]);await act(heroes()[1],'ks',f);
        f=fight(FOES[0]);await act(heroes()[0],'atk',f);
        f=fight(FOES[0]);heroes()[0].cy=15;await act(heroes()[0],'tc',f);
        f=fight(FOES[3]);f.ch=f.sk.charge;await enemyTurn(f);
        const single=cues.splice(0);
        f=fight(BIRD);f.n=2;f.cdk={storm:0,blade:1};await enemyTurn(f);
        soundCue=original;
        return {veil,single,storm:cues};
      });
      assert.deepEqual(result,{veil:true,single:['slice','quake','slice','cross','fist','break','gale'],storm:['gale','gale','gale']});
    }
    assert.deepEqual(errors,[]);
    console.log('OK',width,height);
  }catch(e){
    await p.screenshot({path:'menu-error-'+width+'.png'});
    console.log(width,errors,await evaluate('document.body.innerText.slice(0,400)'));throw e;
  }finally{await p.close()}
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  try{
    const results=await Promise.allSettled([[568,320],[667,320],[915,412]].map(size=>check(browser,...size)));
    for(const r of results)if(r.status==='rejected')throw r.reason;
  }finally{await browser.close()}
})();
