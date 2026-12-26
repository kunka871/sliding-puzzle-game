// Usage: node kiem-tra.cjs /tmp/Vo-Dai.html [path/to/v1.4.0/games/tran-thu]
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const [html,game]=process.argv.slice(2);
async function main(){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
 try{
  const page=await browser.newPage({viewport:{width:1280,height:720},hasTouch:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.evaluate(()=>window.capture=true);
  await page.setContent(fs.readFileSync(html,'utf8'));
  await page.waitForFunction(()=>typeof ready!=='undefined'&&ready);
  const count=await page.evaluate(()=>{
   const check=(x,msg)=>{if(!x)throw Error(msg)};
   let frames=0;
   for(const wide of [false,true])for(const sc of stages){
    const times=[-50,0,sc.marks[0]*.56,...sc.marks,sc.end-1,sc.end+50];
    for(const t of times){
     renderAt(sc.idx,t,wide);
     check(c.getTransform().isIdentity&&c.globalAlpha===1&&c.globalCompositeOperation==='source-over',sc.label);
     frames++
    }
   }
   // Exercise individual slices omitted from the continuous showcase.
   for(const v of Object.values(clips)){
    check(v.marks[0]===v.impact&&v.marks.at(-1)<v.end,v.key);
    const A=sprite(v.id,200,500,192),B=sprite('lukhach',850,500,148);
    const ctx=document.createElement('canvas').getContext('2d');
    Object.freeze(A);Object.freeze(B);ctx.scale(2,2);ctx.globalAlpha=.5;
    for(const t of [0,v.impact,v.end-1]){
     draw(ctx,v.key,A,[B],t);
     check(ctx.globalAlpha===.5&&ctx.getTransform().a===2,v.key)
    }
    check(!draw(ctx,v.key,A,[B],v.end),'end '+v.key)
   }
   return [groups.length,stages.length,Object.keys(clips).length,frames]
  });
  assert.deepEqual(count.slice(0,3),[14,79,64]);
  console.log('units, stages, clips, frames',...count);
  for(const [width,height] of [[1280,720],[568,320],[390,844]]){
   await page.setViewportSize({width,height});
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   await page.selectOption('#who','4');
   await page.click('#next');await page.click('#loop');await page.click('#wide');await page.click('#rate');
   assert.equal(await page.evaluate(()=>stages[current].id),'quyanh');
   await page.locator('#seek').press('Home');
   await page.locator('#seek').press('ArrowRight');
   assert.equal(await page.evaluate(()=>!playing&&clock===ms0+1),true)
  }
  if(game)await inBattle(page);
  assert.deepEqual(errors,[]);
  console.log('OK')
 }finally{await browser.close()}
}
async function inBattle(p){
 // Only the in-memory response is instrumented. Never write to the game.
 const base=path.resolve(game);
 await p.setViewportSize({width:1280,height:720});
 await p.route('**/*',async r=>{
  const url=new URL(r.request().url());
  if(url.origin!=='https://arena.invalid')return r.abort();
  const file=path.resolve(base,'.'+decodeURIComponent(url.pathname));
  if(!file.startsWith(base+path.sep)||!fs.existsSync(file))return r.fulfill({status:404});
  if(file!==path.join(base,'index.html'))return r.fulfill({path:file});
  let body=fs.readFileSync(file,'utf8');
  function patch(a,b){
   if(!body.includes(a))throw Error('Expected #58 at 2fd1755, missing '+a);
   body=body.replace(a,()=>b)
  }
  patch('boot();requestAnimationFrame(frame);','boot();');
  patch('function battleEngine(S,FAST,trial=null){','function battleEngine(S,FAST,trial=null){window.sampleHit=hit;');
  const legacy='if(!FAST&&!o.storm&&!o.nofx){if(bolt)await boltFx(o.from||src,tgt,!!o.from,o);else if(!o.diving)await lunge(src,tgt,aoe)}';
  patch(legacy,`if(window.withMotion&&!FAST){
    const clip=mot.hit(src,tgt,move,aoe,o,MOVES);
    if(clip){
     window.lastClip=clip.key;
     testTime+=clip.impact;
     frame1(testTime);
     await W(clip.impact)
    }else ${legacy}
   }else ${legacy}`);
  patch('    drawThreads(t);','    drawThreads(t); mot.before(cx,now);');
  patch('      drawLiving(spr(u),','      if(!mot.body(cx,u,now))drawLiving(spr(u),');
  patch('function drawPhantom(p,t,now){','function drawPhantom(p,t,now){if(mot.body(cx,p,now))return;');
  patch('    for(let i=FX.length-1;', '    mot.after(cx,now);for(let i=FX.length-1;');
  await r.fulfill({body,contentType:'text/html; charset=utf-8'})
 });
 await p.goto('https://arena.invalid/index.html');
 for(const f of ['ra-don.js','nhip.js'])await p.addScriptTag({path:path.resolve(__dirname,f)});
 await p.evaluate(async()=>{
  await Promise.all(Object.values(IMG).map(x=>x.decode()));
  window.testTime=0;
  window.mot=PoIMotion.battle58({geo,spr,now:()=>testTime,scene:()=>S,skip:()=>FAST});
  leaveHome();FIGHT='linh';FAST=true;newGame();FAST=false;
  busy=true;
  const check=(v,m)=>{if(!v)throw Error(m)};
  const enemies=[...FOES,...ELITES,DRAKE,DEVOURER,BIRD];
  const idList=[...ROSTER,...enemies].map(v=>v.id).sort();
  check(idList.join()===Object.keys(PoIMotion.units).sort().join(),'roster mismatch');
  const player=heroes()[0];
  const foe=b=>mk({...b,slot:1},'E');
  const state=S;
  const fire=(code,u,ts)=>{
   const clip=mot.play(code,u,ts);
   check(clip,code);
   frame1(testTime);
   testTime+=clip.impact;
   frame1(testTime);
   testTime+=clip.end;
   frame1(testTime);
   check(!mot.body(cx,u,testTime),code+' leaked')
  };
  for(const b of enemies){
   const e=foe(b);S.units=[...heroes(),e];
   const key=PoIMotion.hitKey(e,MOVES.normal,false,{},MOVES);
   check(key===b.id+'.atk',key);
   fire(key,e,[player]);
   for(const behind of [true,false]){
    const g=S.phantom=phantomOf(e,player,behind);
    fire(key,g,[e]);delete S.phantom
   }
  }
  const x=foe(FOES[2]),y=foe(FOES[1]);y.pos=[.8,.6];
  const bd=spawnHero(BD);S.units=[player,bd,heroes()[2],x,y];
  fire('bachda.thdm',bd,[x,y]);fire('bachda.heal',bd,[player]);
  fire('quyanh.shift',player,[bd]);
  fire('lucthiem.lk',heroes()[2],[x,y]);
  fire('huyetluyen.tc',player,[x]);
  const key=(id,k,o)=>PoIMotion.hitKey({id},MOVES[k],!!o.allEnemies,o,MOVES);
  check(key('voanh','ks',{cut:0})==='voanh.ks1','ks1');
  check(key('voanh','ks',{cut:1})==='voanh.ks2','ks2');
  check(key('lucthiem','lk',{storm:new Map()})===null,'storm duplicate');
  check(key('mavu','storm',{allEnemies:true})==='mavu.pulse','storm');
  check(key('mavu','normal',{diving:true})===null,'dive duplicate');
  mot.play('bachda.atk',bd,[x]);
  S={...state};mot.before(cx,testTime);
  check(!mot.body(cx,bd,testTime),'scene leaked');
  FAST=true;check(!mot.play('bachda.atk',bd,[x]),'FAST');
  FAST=false;SET.speed=3;
  for(const [b,move,o,code] of [[HL,MOVES.normal,{},'huyetluyen.atk'],
      [VA,MOVES.ks,{cut:0,index:0,finish:{extra:0}},'voanh.ks1'],
      [LT,MOVES.normal,{orb:true},'lucthiem.atk'],[BD,MOVES.normal,{},'bachda.atk']]){
   const tryHit=async enabled=>{
    window.withMotion=enabled;window.lastClip=null;
    const src=spawnHero(b),tgt=foe(FOES[2]);
    S={...state,units:[src,tgt]};FX.length=0;buildHud();
    battleEngine(S,false);const d=await sampleHit(src,tgt,move,false,{...o});
    if(enabled)check(lastClip===code,code+' did not start');
    return [d,src.hp,src.sh,tgt.hp,tgt.sh,tgt.dead,S.turn].join()
   };
   check(await tryHit(false)===await tryHit(true),code+' changed combat')
  }
 });
 console.log('frame1, geo, spr, phantoms, hit keys and four before/after hits OK')
}
main().catch(e=>{console.error(String(e.stack).slice(0,1300));process.exitCode=1});
