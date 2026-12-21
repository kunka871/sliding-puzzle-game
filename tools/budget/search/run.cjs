// Cách dùng: SBH=1 DIFF=1.15 node run.cjs <tướng> <bare|pact|...> <số run> "<nhãn>:<dMáu>,<dCông>,<dTốc>,<hút máu>,<tắt>;..." <thuốc HL 0|1> <seed>
// <tắt>: 0 giữ nguyên, 1 tắt chiêu chủ động, 2 tắt cả bộ chiêu và nội tại. Biến thể đầu là mốc so sánh.
globalThis.SBH=+(process.env.SBH||0);globalThis.DIFF=+(process.env.DIFF||0);
const {createRunner}=require('./engine.cjs');
const [hero,build,n,spec,hlpot,seed]=process.argv.slice(2);
// spec: "label:dh,dp,ds,ls;..."  first variant is the reference (better/worse relative to it)
const variants=spec.split(';').map(x=>{const [l,v]=x.split(':');const [a,b,c,d,e]=v.split(',').map(Number);return {label:l,vec:[a,b,c],points:0,bonus:d||0,nosk:e||0}});
if(process.env.MOVES)globalThis.MOVELOG={};
(async()=>{const run=createRunner();const r=await run({hero,build,n:+n,max:1,seed:+(seed||1),variants,hlpot:hlpot==='1'});
for(const row of r.rows){const b=row.better,w=row.worse,chi=b+w?((Math.abs(b-w)-1)**2/(b+w)):0;
console.log(row.label.padEnd(10),'win',String(row.win).padStart(4),'/',n,' ref-only',String(b).padStart(3),' var-only',String(w).padStart(3),' McNemar chi2',chi.toFixed(1))}
// MOVES=1: tỉ lệ nước bot chọn theo loại trận, cộng dồn mọi biến thể.
const log=globalThis.MOVELOG;if(!log)return;
for(const [kind,book] of Object.entries(log)){if(['helm','boss','dive'].includes(kind))continue;console.log('\n['+kind+']');
  for(const [hero,moves] of Object.entries(book)){const sum=Object.values(moves).reduce((a,b)=>a+b,0);
    console.log('  '+hero+' ('+sum+'): '+Object.entries(moves).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' '+(100*v/sum).toFixed(0)+'%').join(' · '))}}
if(log.dive)console.log('Cú vồ:',JSON.stringify(log.dive));
if(log.boss)console.log('\nTrùm cuối:',JSON.stringify(log.boss));
if(log.helm?.length){const h=log.helm;console.log('\nKhiên Chiến Khôi mang qua trận: TB',(h.reduce((a,b)=>a+b,0)/h.length).toFixed(0),'· cao nhất',Math.max(...h))}})();
