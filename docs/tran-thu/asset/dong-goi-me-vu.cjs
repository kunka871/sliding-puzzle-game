// Xuất bản mẫu ngoại tuyến ra stdout. Không sửa tài nguyên hoặc dữ liệu game.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../../../games/tran-thu');
const mime = { '.woff2': 'font/woff2', '.png': 'image/png', '.webp': 'image/webp' };

function dataUrl(file) {
  const type = mime[path.extname(file)];
  if (!type) throw Error(file);
  return 'data:' + type + ';base64,' + fs.readFileSync(path.join(root, file)).toString('base64');
}

const css = fs.readFileSync(path.join(root, 'fonts/fonts.css'), 'utf8')
  .replace(/url\(([^)]+)\)/g, (_, file) => 'url(' + dataUrl('fonts/' + file) + ')');
const page = fs.readFileSync(path.join(__dirname, 'ME-VU.html'), 'utf8')
  .replace(/<link rel="stylesheet".+?>/, '<style>' + css + '</style>')
  .replace("const gfx='../../../games/tran-thu/';", "const gfx='';")
  .replace(/'([a-z]+\.(png|webp))'/g, (_, file) => "'" + dataUrl(file) + "'");

if (page.includes('../../../games/')) throw Error('Mẫu vẫn còn đường dẫn đến tài nguyên ngoài.');
process.stdout.write(page);
