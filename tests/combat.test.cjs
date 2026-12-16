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

for (const kind of ['linh', 'tinhanh', 'cuoi']) {
  test('Trận đơn ' + kind, async () => {
    const { state, play, heroes, foes, alive } = loadBattle(kind);
    assert.equal(heroes().length, 3);
    assert.ok(foes().length > 0);
    if (kind === 'cuoi') assert.deepEqual(Array.from(foes(), u => u.id).sort(), ['misthound', 'thachtam']);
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
