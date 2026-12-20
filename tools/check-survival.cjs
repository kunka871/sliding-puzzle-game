// So sánh khả năng giữ đủ ba tướng qua cùng bốn trận, không ước tính tỉ lệ thắng của người chơi.
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../games/tran-thu/index.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const ctx=vm.createContext({
  document:{body:{classList:{remove(){}}}},
  RUN:null,CUR:null,SET:{god:false,speed:1}
});
const simulate=vm.runInContext(`
  ${src.slice(0,src.indexOf('// ===== Vẽ sân đấu'))}
  ${src.slice(src.indexOf('async function botPlay'),src.indexOf('async function runSim'))}
  FAST=true;
  let seed=12345;
  Math.random=()=>(seed=seed*16807%2147483647)/2147483647;
  const paths=Array.from({length:300},()=>['linh','linh','tinhanh','linh'].map(kind=>{
    CUR={kind};
    return buildEncounter().map(({id,slot,aim})=>({id,slot,aim}));
  }));
  async function compare(hp,book,bracer,focusWind){
    let intact=0;
    for(const encounters of paths){
      RUN={dead:[],hp:{},potions:2};
      const gear=[HELM];
      if(book)gear.push(BOOK);
      if(bracer)gear.push(LION);
      Object.assign(inventory(RUN).party[0],{gear,points:[hp,70-hp,30]});
      for(const [floor,roster] of encounters.entries()){
        CUR={kind:floor===2?'tinhanh':'linh',floor,roster};
        newGame();
        const outcome=await botPlay(h=>{
          if(h.id!=='huyetluyen'&&h.hp<=h.max*.4&&S.potions)return ['potion',[h]];
          const [k,targets]=POL.smart(h);
          if(k==='atk'&&h.combo)return ['qp',targets];
          const wind=focusWind&&k==='sm'&&foes().find(f=>alive(f)&&f.id==='phonglinh');
          return [k,wind?[wind]:targets];
        });
        if(!outcome)throw Error('Vượt giới hạn lượt');
        if(outcome!=='win'||heroes().some(h=>h.dead))break;
        RUN.potions=S.potions;
        RUN.carry=carryTeam();
        for(const h of heroes())RUN.hp[h.id]=h.hp;
        if(floor===3)intact++;
      }
    }
    return {hp,book,bracer,focusWind,intact,total:paths.length};
  }
  compare
`,ctx);
(async()=>{
  const rows=[];
  for(const [hp,book,bracer] of [[40,false,false],[40,true,false],[12,false,false],[12,true,false],[12,true,true]])for(const focusWind of [false,true])
    rows.push(await simulate(hp,book,bracer,focusWind));
  console.table(rows);
})();
