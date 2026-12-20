// node tools/budget/report.cjs > budget.html
// node tools/budget/report.cjs run voanh pact 10 200 12 1 > sample.json
const fs=require('node:fs');
const path=require('node:path');
const {source,createRunner}=require('./engine.cjs');

function page(reports){
  const worker='const run=(function(Math){\n'+source()+'\n})(Object.create(Math));\n'+
    'onmessage=async e=>{try{const report=await run(e.data,(done,total)=>postMessage({done,total}));'+
    'postMessage({report})}catch(err){postMessage({error:err.message})}};';
  const data={worker,reports};
  for(const id of ['huyetluyen','voanh','lucthiem']){
    data[id]=fs.readFileSync(path.join(__dirname,'../../games/tran-thu',id==='lucthiem'?'rokusen.png':id+'.png')).toString('base64');
  }
  const html=fs.readFileSync(path.join(__dirname,'report.html'),'utf8');
  return html.replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c'));
}
async function main([action,...args]){
  if(action==='run'){
    const [hero='huyetluyen',build='pact',bonus=10,n=200,max=12,seed=1,route='normal']=args;
    if(!['drake','normal'].includes(route))throw Error('Đường đi phải là normal hoặc drake');
    const report=await createRunner()({hero,build,bonus:+bonus,n:+n,max:+max,seed:+seed,drake:route==='drake'});
    console.log(JSON.stringify(report));
  }else if(action==='html'||!action){
    console.log(page(args.map(file=>JSON.parse(fs.readFileSync(file,'utf8')))));
  }else throw Error('Dùng run hoặc html');
}
if(require.main===module)main(process.argv.slice(2)).catch(err=>{console.error(err);process.exitCode=1});
module.exports={page};
