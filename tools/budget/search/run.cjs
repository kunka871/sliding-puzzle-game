// Cách dùng: SBH=1 DIFF=1.15 node run.cjs <tướng> <bare|pact|...> <số run> "<nhãn>:<dMáu>,<dCông>,<dTốc>,<hút máu>,<tắt>;..." <thuốc HL 0|1> <seed>
// <tắt>: 0 giữ nguyên, 1 tắt chiêu chủ động, 2 tắt cả bộ chiêu và nội tại. Biến thể đầu là mốc so sánh.
globalThis.SBH=+(process.env.SBH||0);globalThis.DIFF=+(process.env.DIFF||0);
const {createRunner}=require('./engine.cjs');
const [hero,build,n,spec,hlpot,seed]=process.argv.slice(2);
// spec: "label:dh,dp,ds,ls;..."  first variant is the reference (better/worse relative to it)
const variants=spec.split(';').map(x=>{const [l,v]=x.split(':');const [a,b,c,d,e]=v.split(',').map(Number);return {label:l,vec:[a,b,c],points:0,bonus:d||0,nosk:e||0}});
(async()=>{const run=createRunner();const r=await run({hero,build,n:+n,max:1,seed:+(seed||1),variants,hlpot:hlpot==='1'});
for(const row of r.rows){const b=row.better,w=row.worse,chi=b+w?((Math.abs(b-w)-1)**2/(b+w)):0;
console.log(row.label.padEnd(10),'win',String(row.win).padStart(4),'/',n,' ref-only',String(b).padStart(3),' var-only',String(w).padStart(3),' McNemar chi2',chi.toFixed(1))}})();
