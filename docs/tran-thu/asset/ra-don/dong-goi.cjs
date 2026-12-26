// node dong-goi.cjs <output.html> [games/tran-thu | git:ref]
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const [out,root=path.resolve(__dirname,'../../../../games/tran-thu')]=process.argv.slice(2);
if(!out)throw Error('Cần đường dẫn HTML đầu ra.');
const here=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const read=f=>root.startsWith('git:')?cp.execFileSync('git',['show',root.slice(4)+':games/tran-thu/'+f],{cwd:__dirname,maxBuffer:8*1024*1024}):fs.readFileSync(path.join(root,f));
function uri(f){
 const mime={woff2:'font/woff2',webp:'image/webp',png:'image/png',jpg:'image/jpeg',svg:'image/svg+xml'}[f.split('.').pop()];
 return 'data:'+mime+';base64,'+read(f).toString('base64')
}
require('./ra-don.js');
const all=[...Object.values(PoIMotion.units).map(u=>u.file),'huyetluyen_the.png','mavu-air.webp','pillar.svg','bg1.jpg'];
const imgs=Object.fromEntries(all.map(file=>[file,uri(file)]));
const fonts=read('fonts/fonts.css').toString().replace(/url\(([^)]+)\)/g,(_,s)=>'url('+uri('fonts/'+s)+')');
const html=here('index.html').replace(/@import [^;]+;/,()=>fonts)
 .replace('<script src="ra-don.js"></script>',()=>'<script>window.SPRITES='+JSON.stringify(imgs)+';\n'+here('ra-don.js')+'</script>')
 .replace('<script src="vo-dai.js"></script>',()=>'<script>'+here('vo-dai.js')+'</script>');
fs.writeFileSync(out,html);
console.log(out,html.length);
