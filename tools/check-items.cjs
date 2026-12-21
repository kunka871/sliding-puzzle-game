const fs=require('fs');
// Kiểm tra bằng thao tác chạm và dữ liệu run lưu trong trình duyệt.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=process.argv[2]||path.join(__dirname,'../games/tran-thu');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  try{
    const p=await b.newPage({hasTouch:true,viewport:{width:826,height:402}});
    p.setDefaultTimeout(6000);p.setDefaultNavigationTimeout(30000);
    const errors=[];
    p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
    await p.route('https://game.test/**',r=>{const file=path.join(root,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(file)?r.fulfill({path:file}):r.fulfill({status:404,body:''})});
    await p.goto('https://game.test/index.html');
    const tap=sel=>p.locator(sel).first().tap();
    const act=async(...steps)=>{for(const cmd of steps)await tap('[data-do="'+cmd+'"]')};
    const ev=code=>p.evaluate(code);
    // Bốc thật, đóng game khi chưa chọn, rồi đổi ý trước khi cất.
    await ev('leaveHome();newRun();enterNode(0);winNow()');
    await p.waitForSelector('.loot');
    const pair=await ev('RUN.inventory.offer');
    assert.equal(new Set(pair).size,2);
    assert.ok(await p.locator('#keepLoot').isDisabled());
    await tap('.loot');await p.reload();await tap('#home .main');
    assert.deepEqual(await ev('RUN.inventory.offer'),pair);
    assert.ok(await p.locator('#useLoot').isDisabled());
    for(const id of pair)await tap('[data-loot="'+id+'"]');
    await tap('#keepLoot');
    assert.deepEqual(await ev('RUN.inventory.bag.filter(Boolean)'),[1]);
    assert.equal(await ev('RUN.inventory.bag['+pair[1]+']'),1);
    await p.reload();await tap('#home .main');
    assert.deepEqual(await ev('RUN.inventory.lastOffer'),pair);
    assert.ok(!await p.locator('.loot').first().isVisible());
    // Hai mô tả dài trên màn ngang nhỏ, có cả thông báo dưỡng thương.
    await ev('newRun();enterNode(0);inventory(RUN).offer=[HALO,LAMP];winNow()');
    await p.waitForSelector('.loot');
    await ev("showLoot('Huyết Luyện 31/40 · Vô Ảnh 9/18','<p class=dose>Dưỡng thương · Lục Thiểm 3 → 18/25 máu</p>',17)");
    await tap('.loot');
    for(const [width,height] of [[480,320],[568,320],[826,402],[1024,768],[1920,540]]){
      await p.setViewportSize({width,height});
      assert.ok(await ev("document.getElementById('mbox').scrollWidth<=document.getElementById('mbox').clientWidth+1"));
      assert.deepEqual(await p.locator('.spoils button').evaluateAll(nodes=>nodes.filter(el=>{
        const r=el.getBoundingClientRect();
        return r.top<0||r.bottom>innerHeight||!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
      }).map(el=>el.id||el.outerHTML.slice(0,50))),[],width+'×'+height);
      if(process.env.LOOT_SCREEN&&width===826)await p.screenshot({path:process.env.LOOT_SCREEN});
    }
    await tap('#keepLoot');
    await p.setViewportSize({width:826,height:402});
    await ev('newRun();enterNode(0);inventory(RUN).offer=[GU,MIRROR];winNow()');
    await tap('[data-loot="0"]');
    await tap('#useLoot');
    await p.waitForSelector('[data-do="equip"]');
    if(process.env.ITEM_SHOTS)await p.screenshot({path:'/tmp/testgear.jpg'});
    await act('equip');
    assert.equal(await ev('RUN.hp.huyetluyen'),280);
    await tap('#gearPanel #exit');
    await p.reload();await tap('#home .main');
    assert.equal(await ev('outfitted(HL).hp'),280);
    await ev('RUN.map[1][avail()[0]].k="nghi";inventory(RUN).bag=[1,1,1,2,1,2,1];RUN.inventory.pillFound=true;enterNode(avail()[0])');
    await p.getByText('Sắp xếp hành trang',{exact:true}).tap();
    await act('bag:1','equip','bag:3','equip','bag:5','equip','replace:0','close');
    assert.deepEqual(await ev('RUN.inventory.party[0].gear'),[0,1,3]);
    await act('equip','replace:0','link:0:1');
    assert.deepEqual(await ev('[RUN.hp.huyetluyen,RUN.inventory.party[0].link,RUN.inventory.bag[0]]'),[280,1,2]);
    await act('slot:0:0','relink','link:-2:2','transfer','give:1','equip','link:-1:0');
    assert.deepEqual(await ev('RUN.inventory.party[1].link'),0);
    await act('bag:3','equip','bag:6','pill','close','pill','drink');
    assert.deepEqual(await ev('[RUN.inventory.bag[6],RUN.inventory.party[1].points]'),[0,[15,35,50]]);
    for(const [width,height] of [[480,320],[568,320],[826,402],[1024,768],[1920,540]]){
      await p.setViewportSize({width,height});await act('bag:4');
      assert.deepEqual(await p.locator('#gearPanel button:visible:enabled').evaluateAll(nodes=>nodes.filter(el=>{
        const r=el.getBoundingClientRect();
        return r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1||!el.contains(el.getRootNode().elementFromPoint(r.x+r.width/2,r.y+r.height/2));
      }).map(el=>el.dataset.do||el.id)),[],width+'×'+height);
    }
    await tap('#gearPanel #exit');
    await ev('for(const k of [HALO,HELM,BOOK])RUN.inventory.bag[k]=1;loadout()');
    for(const [id,owner] of [[7,2],[9,0],[10,0]]){
      await act('bag:'+id);
      assert.equal(await p.locator('[data-do="hero:'+owner+'"]').getAttribute('aria-pressed'),'true');
      await act('hero:1');assert.equal(await p.locator('[data-do="equip"]').count(),0);
      await act('hero:'+owner,'equip');
      if(id===10)await act('replace:0');
      assert.ok(await ev('RUN.inventory.party['+owner+'].gear.includes('+id+')'));
      assert.equal(await p.locator('[data-do="transfer"]').count(),0);
    }
    await tap('#gearPanel #exit');
    await ev('RUN.map[2].forEach(n=>n.k="linh");renderMap()');
    await tap('#map .ok');await p.waitForFunction(()=>!!S);
    assert.deepEqual(await ev('heroes().map(h=>h.gear)'),[[10,3,9],[5,3],[7]]);
    assert.equal(await ev('heroes()[0].spd===heroes()[1].spd'),true);
    await p.reload();await tap('#home .main');
    assert.deepEqual(await ev('heroes().map(h=>h.gear)'),[[10,3,9],[5,3],[7]]);
    assert.deepEqual(errors,[]);
    console.log('OK · Nhặt, cất, thay, chuyển, hủy, đan, lưu run, tải lại và 5 kích thước');
  }finally{await b.close()}
})();
