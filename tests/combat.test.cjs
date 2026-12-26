const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '../games/tran-thu/index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, 'Không tìm thấy script game');
new vm.Script(script);
const draw = script.indexOf('// ===== Vẽ sân đấu');
const bots = script.indexOf('async function botPlay');
const end = script.indexOf('async function runSim');
assert.ok(draw > 0 && bots > draw && end > bots, 'Cập nhật điểm tách logic game');

function loadBattle(kind) {
  const context = vm.createContext({
    document: { body: { classList: { remove() {} } } },
    SET: { god: false, speed: 1 }, CUR: null, RUN: null, kind
  });
  return vm.runInContext(`
    let seed = 12345;
    Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    ${script.slice(0, draw)}
    ${script.slice(bots, end)}
    FAST = true;
    FIGHT = kind;
    newGame();
    ({ state: S, play: () => botPlay(POL.smart), heroes, foes, alive })
  `, context);
}

for (const kind of ['linh', 'tinhanh', 'drake', 'cuoi']) {
  test('Trận đơn ' + kind, async () => {
    const { state, play, heroes, foes, alive } = loadBattle(kind);
    assert.equal(heroes().length, 3);
    assert.ok(foes().length > 0);
    if (kind === 'cuoi') assert.deepEqual(Array.from(foes(), u => u.id).sort(), ['mavu']);
    for (const team of [heroes(), foes()]) {
      assert.equal(new Set(team.map(u => u.slot)).size, team.length);
    }
    const outcome = await play();
    assert.ok(['win', 'lose'].includes(outcome), 'Trận không kết thúc trong giới hạn của bot');
    assert.ok(state.turn > 0);
    assert.equal(foes().some(alive), outcome === 'lose');
    assert.equal(heroes().some(alive), outcome === 'win');
    for (const unit of state.units) {
      assert.ok(Number.isFinite(unit.hp) && unit.hp >= 0 && unit.hp <= unit.max);
      assert.equal(unit.dead, unit.hp === 0);
    }
  });
}

test('Ngân sách gốc trước các hệ số và 4 tổ hợp trận thường', () => {
  const ctx = vm.createContext({});
  const stats = vm.runInContext(`
    let seed = 9876;
    Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    ${script.slice(0, draw)}
    FIGHT='linh';
    ({ cost:DMG_COST, scale:SCALE, heroes:TEAM, mobs:FOES, elites:ELITES, groups:Array.from({length:100},()=>lineup()) })
  `, ctx);
  assert.equal(stats.cost,7);
  assert.equal(stats.scale,10);
  // Kiểm trên sổ điểm gốc. Công trong trận đã tính thưởng tộc và làm tròn.
  const units=[...stats.heroes,...stats.mobs,...stats.elites];
  for (const [i,u] of units.entries()) {
    const [hp,power,speed]=u.allocation;
    // 21/12: Quỷ Nha, Lữ Khách, Thạch Tâm đổi Tốc theo luật chẵn lẻ, phần điểm chênh bù vào Máu.
    assert.equal(hp+power+speed,[100,100,100,100,100,100,100,112.5,90][i],u.id);
    assert.equal(speed,u.spd*5);
    assert.equal(u.hp,Math.round(hp*(u.tribe==='Yêu'?1.2:1)*stats.scale));
    assert.equal(u.dmg,Math.floor(power*(u.tribe==='Nhân'||u.tribe==='Quỷ'?1:1.2)/stats.cost)*stats.scale);
  }
  const sets = new Set();
  for (const group of stats.groups) {
    assert.equal(group.length,3);
    assert.equal(new Set(group.map(u=>u.id)).size,3);
    assert.equal(new Set(group.map(u=>u.slot)).size,3);
    sets.add(group.map(u=>u.id).sort().join('/'));
  }
  assert.equal(sets.size,4);
});
