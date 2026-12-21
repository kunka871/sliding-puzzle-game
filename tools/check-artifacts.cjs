const fs=require('fs');
// Thử nhặt, kích hoạt và tải lại với đúng các nút của giao diện ngang.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const path=require('node:path');
const root=process.argv[2]||path.join(__dirname,'../games/tran-thu');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  try{
    const p=await browser.newPage({hasTouch:true,viewport:{width:826,height:402}});
    p.setDefaultTimeout(8000);p.setDefaultNavigationTimeout(30000);
    const errors=[];
    p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
    await p.route('https://game.test/**',r=>{const file=path.join(root,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(file)?r.fulfill({path:file}):r.fulfill({status:404,body:''})});
    const ev=code=>p.evaluate(code),tap=sel=>p.locator(sel).first().tap();
    const act=op=>tap('[data-do="'+op+'"]');
    const snapshot=async name=>{if(process.env.SHOT_DIR)await p.screenshot({path:path.join(process.env.SHOT_DIR,name+'.jpg')})};
    await p.goto('https://game.test/index.html');
    await ev(`leaveHome();newRun();RUN.map[0][0].k='nghi';enterNode(0);closeM();
      for(const i of [SAND,LAMP,ORDER,LETTER])inventory(RUN).bag[i]=1;
      RUN.carry={marks:[],team:{voanh:{cdk:{ks:3},debt:50}}};loadout()`);
    await act('hero:1');
    await act('bag:14');assert.equal(await p.locator('[data-do="equip"]').count(),0);
    await snapshot('inventory');
    for(const id of [11,12,13]){await act('bag:'+id);await act('equip')}
    assert.deepEqual(await ev('RUN.inventory.party[1].gear'),[11,12,13]);
    await tap('#gearPanel #exit');
    await ev(`RUN.map[1].forEach(n=>n.k='linh');renderMap()`);
    await tap('#map .ok');
    await p.waitForSelector('#skipDuel');
    await tap('[data-fighter="u1"]');await tap('#cancelGame');
    assert.equal(await ev('RUN.inventory.bag[LETTER]'),1);
    for(const [width,height] of [[826,402],[1920,540],[568,320],[480,320]]){
      await p.setViewportSize({width,height});await ev('resize()');
      await snapshot('letter'+width);
      assert.ok(await p.locator('#skipDuel').isVisible());
    }
    await tap('[data-fighter="u1"]');await tap('#confirmGame');
    await tap('#beginDuel');
    assert.equal(await ev('S.units.length'),2);assert.equal(await ev('RUN.inventory.bag[LETTER]'),0);
    const ids=await ev('S.units.map(x=>x.id)');
    await p.reload();await tap('#home .main');await p.waitForSelector('#relics');
    assert.deepEqual(await ev('S.units.map(x=>x.id)'),ids);
    assert.equal(await ev('RUN.inventory.bag[LETTER]'),0);
    await tap('#relics');await snapshot('duel');
    await tap('[data-sand="ks"]');await tap('#confirmGame');
    assert.deepEqual(await ev('[actor().cdk.ks,actor().cdk.sand,actor().sandDebt.ks,S.turn]'),[0,3,2,0]);
    await ev('foes()[0].sh=0;foes()[0].hp=10;SET.speed=3;render()');
    await tap('#acts button[onclick*="atk"]');await tap('#h_'+await ev('foes()[0].uid')+' .bar');await tap('#h_'+await ev('foes()[0].uid')+' .bar');
    await snapshot('beforeWin');await p.waitForFunction(()=>!S.duel);
    assert.equal(await ev('heroes().length'),3);
    await ev(`closeM();leaveHome();newRun();inventory(RUN).party[1].gear=[SAND,LAMP,ORDER];
      RUN.carry={marks:[],team:{voanh:{cdk:{ks:3},debt:50}}};SET.smoke=true;enterNode(0)`);
    await p.waitForSelector('#relics');
    for(const [width,height] of [[480,320],[826,402],[1920,540]]){
      await p.setViewportSize({width,height});await ev('resize();render()');
      await snapshot('combat'+width);await tap('#relics');await snapshot('panel'+width);
      await p.locator('#mbox button').last().tap();
    }
    await tap('#relics');await tap('[data-order="u0"]');await tap('#burnNow');
    assert.deepEqual(await ev('[actor().id,heroes()[1].debt,heroes()[1].max,heroes()[1].cdk.order]'),['huyetluyen',0,162,2]);
    assert.deepEqual(errors,[]);
    console.log('OK · 4 vật phẩm, đổi lượt, xóa nợ, hủy và tải lại quyết đấu, 4 kích thước');
  }finally{await browser.close()}
})();
