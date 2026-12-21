const test=require('node:test');
const assert=require('node:assert/strict');
const {createRunner}=require('../tools/budget/engine.cjs');
const {page}=require('../tools/budget/report.cjs');

test('So cùng bản đồ, cùng trạng thái đầu run và không đổi RNG của Node',async()=>{
  const random=Math.random,run=createRunner(),progress=[];
  const cfg={hero:'huyetluyen',n:5,max:2};
  const result=await run(cfg,(done,total)=>progress.push([done,total]));
  assert.equal(Math.random,random);
  assert.deepEqual(progress.at(-1),[20,20]);
  assert.deepEqual(result.rows.map(r=>[r.hp,r.ls]),[[400,35],[400,25],[410,25],[420,25]]);
  assert.ok(result.rows[0].heal>0);
  assert.ok(result.rows[0].shield>0);
  const other=await run({...cfg,hero:'lucthiem',bonus:20});
  assert.equal(other.rows[0].ls,20);
  assert.equal(other.rows[1].win,result.rows[1].win);
  assert.equal(other.rows[1].heal,0);
  assert.equal(other.rows[1].shield,0);
  assert.deepEqual(await run(cfg),result);
});

test('Điểm Máu chịu thưởng tộc, Huyết Cổ và giới hạn hồi thực',async()=>{
  const run=createRunner();
  const cfg={hero:'voanh',build:'gu',max:5,n:4,drake:true};
  const {rows}=await run(cfg);
  assert.deepEqual(rows.map(r=>r.hp),[120,120,130,140,150,150,160]);
  assert.equal(rows[0].ls,60);
  assert.equal(rows[1].ls,50);
  const bare=await run({...cfg,build:'bare'});
  assert.equal(bare.rows.at(-1).hp,240);
  assert.equal(bare.rows[1].heal,0);
  for(const r of [...rows,...bare.rows])assert.equal(r.shield,0);
});

test('Ghép kết quả theo seed, kể cả khi tách một lô thành hai',async()=>{
  const run=createRunner(),cfg={n:6,max:1,seed:33};
  const {rows}=await run(cfg);
  const first=await run({...cfg,n:3}),second=await run({...cfg,n:3,seed:36});
  for(const [i,x] of rows.entries()){
    for(const k of ['win','reach','alive','floors','heal','shield','better','worse']){
      assert.equal(x[k],first.rows[i][k]+second.rows[i][k]);
    }
    assert.equal(rows[0].win-x.win,x.better-x.worse);
    assert.ok(x.better+x.worse<=cfg.n);
    assert.ok(x.alive<=x.win&&x.alive<=x.reach&&x.reach<=cfg.n);
    assert.ok(x.floors<=10*cfg.n);
  }
});

test('Từ chối cấu hình sai và tạo báo cáo độc lập',async()=>{
  const run=createRunner();
  for(const cfg of [{build:'unknown'},{hero:'none'},{n:0},{bonus:-5},{max:1.5},{drake:'false'}]){
    await assert.rejects(run(cfg),/Sai/);
  }
  const html=page([]);
  assert.match(html,/new Worker/);
  assert.ok(!html.includes('/*DATA*/'));
  assert.equal(html.match(/<\/script>/g).length,2);
});
