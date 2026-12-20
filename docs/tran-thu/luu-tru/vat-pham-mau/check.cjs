// node docs/tran-thu/vat-pham/check.cjs [thư mục assets của APK hoặc file HTML độc lập]
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=process.argv[2]||path.resolve(__dirname,'../../../..');
const url='https://game.test';
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  try{
    const p=await browser.newPage({hasTouch:true});
    p.setDefaultTimeout(5000);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.route(url+'/**',r=>r.fulfill({path:root.endsWith('.html')?root:path.join(root,new URL(r.request().url()).pathname)}));
    await p.goto(url+(process.argv[2]?'/index.html':'/docs/tran-thu/luu-tru/vat-pham-mau/index.html'));
    await p.evaluate(()=>document.fonts.ready);
    const byAction=k=>p.locator('[data-do="'+k+'"]');
    async function tap(...steps){for(const step of steps)await byAction(step).tap()}
    for(const [width,height] of [[480,320],[568,320],[826,402],[1024,768],[1920,540]]){
      await p.setViewportSize({width,height});
      const missed=await p.evaluate(()=>{
        const missed=[];
        for(let i=0;i<7;i++){
          item=i;render();
          for(const el of document.querySelectorAll('button:enabled')){
            const r=el.getBoundingClientRect();
            if(r.left<0||r.top<0||r.bottom>innerHeight||r.right>innerWidth||
                !el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))missed.push(el.dataset.do);
          }
        }
        reset();return missed;
      });
      assert.deepEqual(missed,[],'Vùng chạm '+width+' × '+height);
    }
    await p.setViewportSize({width:826,height:402});
    await tap('hero:0','bag:1');
    assert.equal(await byAction('equip').count(),0);
    await tap('bag:0','equip');
    assert.equal(await p.evaluate(()=>party[0].hp),28);
    await tap('bag:5','equip','replace:2','close');
    assert.deepEqual(await p.evaluate(()=>party[0].gear),[1,3,0]);
    await tap('equip','replace:2','link:2:1');
    assert.deepEqual(await p.evaluate(()=>[party[0].hp,party[0].link,bag[0]]),[28,1,2]);
    await tap('bag:6','stash','mode:1','slot:0:2','relink','link:-2:2');
    assert.equal(await p.evaluate(()=>party[0].link),2);
    await tap('transfer','give:1','equip','link:-1:0');
    assert.deepEqual(await p.evaluate(()=>[party[1].link,party[0].gear]),[0,[1,3]]);
    await tap('slot:1:1','remove','bag:3','equip','wake');
    assert.equal(await p.locator('.name .i7').count(),1);
    await tap('bag:6','pill','close','pill','drink');
    assert.deepEqual(await p.evaluate(()=>[bag[6],drops[6],party[1].points]),[0,0,[15,35,50]]);
    await tap('mode:2','slot:1:1','bag:0');
    assert.equal(await p.locator('.actions button:visible').count(),0);
    await p.setViewportSize({width:402,height:826});
    assert.equal(await p.locator('#stage').isVisible(),false);
    await p.setViewportSize({width:826,height:402});
    await p.locator('#reset').tap();await tap('reset');
    assert.equal(await p.evaluate(()=>drops[6]),1);
    assert.deepEqual(errors,[]);
    console.log('OK · Kích thước, vùng chạm, thay, hủy, liên kết, chuyển, tháo, hai nhẫn, đan, khóa, đặt lại');
  }finally{await browser.close()}
})();
