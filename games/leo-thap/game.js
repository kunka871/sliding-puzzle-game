// Leo Tháp: roguelite đánh bài theo lượt. Chỉ cần ra quyết định, không cần phản xạ.
'use strict';
(() => {
const D = window.DATA;
const FLOORS = 15, BASE_HP = 70, BASE_GOLD = 60, BASE_ENERGY = 3, HAND = 5;

// ---------- tiện ích ----------
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let SPEED = 1;
const sleep = ms => new Promise(r => setTimeout(r, ms * SPEED));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let uidSeq = Date.now() % 100000;
const uid = () => ++uidSeq;

// ---------- lưu trữ ----------
const store = {
  get(k, def) { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch (e) { return def; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
  del(k) { localStorage.removeItem(k); },
};
let META = store.get('lt_meta', null) || { souls: 0, lv: {}, unlocked: [], runs: 0, wins: 0, best: 0 };
let RUN = store.get('lt_run', null);
const saveMeta = () => store.set('lt_meta', META);
const save = () => { if (RUN) store.set('lt_run', RUN); };
const lv = id => META.lv[id] || 0;
const isUnlocked = (kind, id, def) => !def.lock || META.unlocked.includes(kind + ':' + id);

let SCREEN = RUN ? 'home' : 'home';
let BUSY = false;          // khoá thao tác khi kẻ địch đang hành động
let FX = [];               // hiệu ứng chờ vẽ sau render (số bay, rung)
let OVERLAY = null;        // xem bộ bài, v.v.

// ---------- âm thanh ----------
let ac = null;
function beep(f1, f2, dur, type = 'sine', vol = 0.08) {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + 0.02);
  } catch (e) { /* không có âm thanh cũng không sao */ }
}
const sfx = {
  card: () => beep(500, 800, 0.06, 'triangle'),
  hit: () => beep(200, 80, 0.12, 'square', 0.06),
  block: () => beep(300, 300, 0.08, 'sine', 0.05),
  hurt: () => { beep(150, 50, 0.25, 'sawtooth', 0.08); if (navigator.vibrate) navigator.vibrate(40); },
  win: () => { beep(523, 523, 0.1); setTimeout(() => beep(784, 784, 0.18), 100); },
  coin: () => beep(1200, 1600, 0.08, 'sine', 0.05),
};

// ---------- tạo lượt chơi ----------
const newCard = (id, u = 0) => ({ uid: uid(), id, u });
const cardPool = () => Object.keys(D.cards).filter(id => D.cards[id].rarity !== 'basic' && isUnlocked('card', id, D.cards[id]));
const relicPool = () => Object.keys(D.relics).filter(id => isUnlocked('relic', id, D.relics[id]) && !(RUN && RUN.relics.includes(id)));
const has = id => RUN && RUN.relics.includes(id);

function startRun() {
  RUN = {
    hp: BASE_HP + 6 * lv('maxhp'), maxHp: BASE_HP + 6 * lv('maxhp'),
    gold: BASE_GOLD + 30 * lv('gold'), floor: 0,
    deck: D.starterDeck.map(id => newCard(id)), relics: [],
    phase: 'map', choices: [], combat: null, reward: null, shop: null, event: null, pick: null,
    kills: 0, elites: 0, phoenix: false,
  };
  if (lv('startrelic')) { const p = relicPool(); if (p.length) RUN.relics.push(pick(p)); }
  META.runs++; saveMeta();
  SCREEN = 'run';
  nextFloor();
}

function nextFloor() {
  RUN.floor++;
  RUN.reward = RUN.shop = RUN.event = RUN.pick = null;
  RUN.choices = genChoices(RUN.floor);
  RUN.phase = 'map';
  save(); render();
}

const NODE = {
  fight: { icon: '⚔️', name: 'Đánh quái', desc: 'Thắng nhận vàng + chọn bài' },
  elite: { icon: '👹', name: 'Tinh anh', desc: 'Rất mạnh. Thắng nhận bảo vật' },
  rest: { icon: '🔥', name: 'Lửa trại', desc: 'Hồi máu hoặc nâng cấp bài' },
  shop: { icon: '🛒', name: 'Cửa hàng', desc: 'Mua bài, bảo vật, bỏ bài' },
  event: { icon: '❓', name: 'Bí ẩn', desc: 'Không biết trước điều gì' },
  treasure: { icon: '💎', name: 'Kho báu', desc: 'Một bảo vật miễn phí' },
  boss: { icon: '🐉', name: 'TRÙM', desc: 'Trận cuối cùng' },
};

function genChoices(f) {
  if (f === FLOORS) return ['boss'];
  if (f === 8) return ['treasure'];
  if (f === FLOORS - 1) return ['rest', 'shop'];
  if (f === 1) return ['fight'];
  const w = { fight: 45, elite: f >= 5 ? 16 : 0, rest: f >= 3 ? 14 : 0, event: 16, shop: f >= 3 ? 10 : 0 };
  const n = Math.random() < 0.5 ? 2 : 3, out = [];
  while (out.length < n) {
    const keys = Object.keys(w).filter(k => w[k] > 0 && !out.includes(k));
    if (!keys.length) break;
    let r = Math.random() * keys.reduce((s, k) => s + w[k], 0);
    for (const k of keys) { r -= w[k]; if (r <= 0) { out.push(k); break; } }
  }
  if (!out.includes('fight') && !out.includes('elite') && Math.random() < 0.6) out[0] = 'fight';
  return out;
}

function chooseNode(type) {
  if (type === 'fight') startCombat(RUN.floor <= 4 ? 'easy' : 'hard');
  else if (type === 'elite') startCombat('elite');
  else if (type === 'boss') startCombat('boss');
  else if (type === 'rest') { RUN.phase = 'rest'; save(); render(); }
  else if (type === 'shop') openShop();
  else if (type === 'event') { RUN.event = { id: pick(D.events).id, result: null }; RUN.phase = 'event'; save(); render(); }
  else if (type === 'treasure') {
    const rl = giveRelic();
    RUN.event = { treasure: true, result: rl ? `${rl.icon} <b>${rl.name}</b><br><small>${rl.desc}</small>` : 'Rương trống… nhưng có 80 vàng!' };
    if (!rl) RUN.gold += 80;
    RUN.phase = 'event'; save(); render();
  }
}

function giveRelic() {
  const p = relicPool(); if (!p.length) return null;
  const id = pick(p); RUN.relics.push(id);
  if (id === 'nhanvang') { /* có hiệu lực từ lần nhận vàng sau */ }
  return D.relics[id];
}
function addGold(n) { const v = Math.round(n * (has('nhanvang') ? 1.5 : 1)); RUN.gold += v; return v; }
function healRun(n) { const before = RUN.hp; RUN.hp = Math.min(RUN.maxHp, RUN.hp + n); return RUN.hp - before; }

// ---------- trận đánh ----------
function makeEnemy(id) {
  const def = D.enemies[id], scale = 1 + (RUN.floor - 1) * 0.03;
  const hp = Math.round(rnd(def.hp[0], def.hp[1]) * scale);
  return { uid: uid(), id, hp, maxHp: hp, block: 0, st: {}, turn: 0, intent: 0, last: -1 };
}

function startCombat(kind) {
  const group = pick(D.encounters[kind]);
  const C = RUN.combat = {
    kind, enemies: group.map(makeEnemy),
    draw: shuffle(RUN.deck.map(c => ({ ...c }))), hand: [], discard: [], exhaust: [],
    p: { hp: RUN.hp, maxHp: RUN.maxHp, block: 0, st: {} },
    energy: 0, turn: 0, sel: null,
  };
  if (has('rangnanh')) C.p.st.str = 1;
  if (has('khiencu')) C.p.block = 10;
  for (const e of C.enemies) {
    if (has('kinhlup')) e.st.vuln = 1;
    if (has('tuidoc')) e.st.poison = 3;
    pickIntent(e);
  }
  RUN.phase = 'combat';
  startPlayerTurn(true);
}

function pickIntent(e) {
  const def = D.enemies[e.id];
  if (def.ai === 'cycle') e.intent = e.turn % def.moves.length;
  else {
    let i; do { i = Math.floor(Math.random() * def.moves.length); } while (def.moves.length > 1 && i === e.last);
    e.intent = i;
  }
  e.last = e.intent; e.turn++;
}

function calcDmg(src, tgt, base) {
  let d = base + (src.st.str || 0);
  if (src.st.weak) d *= 0.75;
  if (tgt && tgt.st.vuln) d *= 1.5;
  return Math.max(0, Math.floor(d));
}
// trả về lượng máu thực mất
function applyDmg(tgt, d, key) {
  const absorbed = Math.min(tgt.block, d);
  tgt.block -= absorbed;
  const lost = Math.min(tgt.hp, d - absorbed);
  tgt.hp -= lost;
  FX.push({ key, text: lost ? '-' + lost : (absorbed ? '🛡' : '0'), cls: lost ? 'dmg' : 'blk', shake: true });
  return lost;
}

function drawCards(n) {
  const C = RUN.combat;
  for (let i = 0; i < n; i++) {
    if (!C.draw.length) { if (!C.discard.length) break; C.draw = shuffle(C.discard); C.discard = []; }
    if (C.hand.length >= 10) break;
    C.hand.push(C.draw.pop());
  }
}

function startPlayerTurn(first) {
  const C = RUN.combat, p = C.p;
  C.turn++;
  if (!first) p.block = 0;
  delete p.st.thorns;
  if (p.st.poison) {
    const d = Math.min(p.hp, p.st.poison); p.hp -= d;
    FX.push({ key: 'p', text: '☠ -' + d, cls: 'psn', shake: true });
    p.st.poison--; if (!p.st.poison) delete p.st.poison;
    if (p.hp <= 0 && !tryRevive()) return lose();
  }
  if (p.st.ritual) p.st.str = (p.st.str || 0) + p.st.ritual;
  C.energy = BASE_ENERGY + (has('phale') ? 1 : 0) + (first && has('denlong') ? 1 : 0) + (p.st.nextE || 0);
  delete p.st.nextE;
  drawCards(HAND - (has('phale') ? 1 : 0) + (first && has('donghocat') ? 2 : 0));
  C.sel = null;
  save(); render();
}

const alive = () => RUN.combat.enemies.filter(e => e.hp > 0);

// "g": API mà lá bài dùng để tác động lên trận đấu
function cardApi() {
  const C = RUN.combat, p = C.p;
  const g = {
    p,
    hit(t, base, times = 1) {
      let lost = 0;
      for (let k = 0; k < times; k++) {
        if (!t || t.hp <= 0) break;
        lost += applyDmg(t, calcDmg(p, t, base), t.uid);
        if (t.hp <= 0) { RUN.kills++; FX.push({ key: t.uid, die: true }); }
      }
      sfx.hit();
      return lost;
    },
    hitAll(base, times = 1) { for (let k = 0; k < times; k++) for (const e of alive()) g.hit(e, base); },
    block(n) { p.block += n; FX.push({ key: 'p', text: '+' + n + ' 🛡', cls: 'blk' }); sfx.block(); },
    status(t, key, n, raw) {
      if (!t || t.hp <= 0 || n <= 0) return;
      if (key === 'poison' && !raw && p.st.virulent) n += p.st.virulent;
      t.st[key] = (t.st[key] || 0) + n;
    },
    statusAll(key, n) { for (const e of alive()) g.status(e, key, n); },
    self(key, n) { p.st[key] = (p.st[key] || 0) + n; },
    draw(n) { drawCards(n); },
    heal(n) { const b = p.hp; p.hp = Math.min(p.maxHp, p.hp + n); if (p.hp > b) FX.push({ key: 'p', text: '+' + (p.hp - b) + ' ❤', cls: 'heal' }); },
    loseHP(n) { p.hp = Math.max(0, p.hp - n); FX.push({ key: 'p', text: '-' + n, cls: 'dmg', shake: true }); },
  };
  return g;
}

function cardCost(c) { return D.cards[c.id].cost[c.u]; }
function canPlay(c) { const k = cardCost(c); return k === 'X' || k <= RUN.combat.energy; }

function tapCard(i) {
  const C = RUN.combat, c = C.hand[i]; if (!c) return;
  if (!canPlay(c)) { toast('Không đủ năng lượng'); return; }
  const def = D.cards[c.id];
  if (C.sel === c.uid) {
    // chạm lần 2: đánh luôn (nếu cần chọn mục tiêu mà có nhiều kẻ địch thì bắt chọn)
    if (def.target === 'one' && alive().length > 1) { toast('Chạm vào kẻ địch để chọn mục tiêu'); return; }
    playCard(i, alive()[0]);
  } else { C.sel = c.uid; render(); }
}
function tapEnemy(euid) {
  const C = RUN.combat; if (!C.sel) return;
  const i = C.hand.findIndex(c => c.uid === C.sel), c = C.hand[i];
  if (!c) return;
  const e = alive().find(x => x.uid === euid); if (!e) return;
  playCard(i, e);
}

function playCard(i, target) {
  const C = RUN.combat, c = C.hand[i], def = D.cards[c.id];
  if (!canPlay(c)) return;
  let x = 0;
  const cost = cardCost(c);
  if (cost === 'X') { x = C.energy; C.energy = 0; } else C.energy -= cost;
  C.hand.splice(i, 1); C.sel = null;
  sfx.card();
  def.play(cardApi(), c.u, def.target === 'one' ? target : null, x);
  if (def.type === 'pow') { /* sức mạnh dùng xong là biến mất khỏi trận */ }
  else if (def.exhaust && def.exhaust[c.u]) C.exhaust.push(c);
  else C.discard.push(c);
  if (C.p.hp <= 0 && !tryRevive()) return lose();
  C.enemies = C.enemies.filter(e => e.hp > 0 || FX.some(f => f.key === e.uid && f.die));
  if (!alive().length) return winCombat();
  save(); render();
}

async function endTurn() {
  if (BUSY) return;
  const C = RUN.combat, p = C.p;
  BUSY = true; C.sel = null;
  if (p.st.armor) { p.block += p.st.armor; FX.push({ key: 'p', text: '+' + p.st.armor + ' 🛡', cls: 'blk' }); }
  C.discard.push(...C.hand); C.hand = [];
  for (const k of ['vuln', 'weak']) if (p.st[k]) { p.st[k]--; if (!p.st[k]) delete p.st[k]; }
  C.enemies = alive();
  render();
  await sleep(250);

  for (const e of alive()) {
    if (RUN.phase !== 'combat') break;
    const def = D.enemies[e.id];
    e.block = 0;
    if (e.st.poison) {
      const d = Math.min(e.hp, e.st.poison); e.hp -= d; e.st.poison--; if (!e.st.poison) delete e.st.poison;
      FX.push({ key: e.uid, text: '☠ -' + d, cls: 'psn', shake: true });
      if (e.hp <= 0) { RUN.kills++; FX.push({ key: e.uid, die: true }); render(); await sleep(350); continue; }
      render(); await sleep(300);
    }
    const m = def.moves[e.intent];
    FX.push({ key: e.uid, act: true });
    if (m.block) { e.block += m.block; FX.push({ key: e.uid, text: '+' + m.block + ' 🛡', cls: 'blk' }); }
    if (m.str) e.st.str = (e.st.str || 0) + m.str;
    if (m.ritual) e.st.ritual = (e.st.ritual || 0) + m.ritual;
    if (m.atk) {
      for (let h = 0; h < (m.hits || 1); h++) {
        const lost = applyDmg(p, calcDmg(e, p, m.atk), 'p');
        if (lost) sfx.hurt(); else sfx.block();
        if (p.st.thorns && e.hp > 0) {
          applyDmg(e, p.st.thorns, e.uid);
          if (e.hp <= 0) { RUN.kills++; FX.push({ key: e.uid, die: true }); }
        }
        if (p.hp <= 0 && !tryRevive()) { BUSY = false; return lose(); }
        if (m.hits > 1) { render(); await sleep(160); }
        if (e.hp <= 0) break;
      }
    }
    if (m.weak) p.st.weak = (p.st.weak || 0) + m.weak;
    if (m.vuln) p.st.vuln = (p.st.vuln || 0) + m.vuln;
    if (m.poison) p.st.poison = (p.st.poison || 0) + m.poison;
    for (const k of ['vuln', 'weak']) if (e.st[k]) { e.st[k]--; if (!e.st[k]) delete e.st[k]; }
    if (e.st.ritual) e.st.str = (e.st.str || 0) + e.st.ritual;
    render(); await sleep(450);
  }
  BUSY = false;
  C.enemies = alive();
  if (!C.enemies.length) return winCombat();
  for (const e of C.enemies) pickIntent(e);
  startPlayerTurn(false);
}

function tryRevive() {
  if (!has('longphuong') || RUN.phoenix) return false;
  const p = RUN.combat ? RUN.combat.p : RUN;
  RUN.phoenix = true; p.hp = Math.floor(p.maxHp * 0.3);
  toast('🪶 Lông Phượng bùng cháy, bạn hồi sinh!');
  return true;
}

function winCombat() {
  const C = RUN.combat;
  RUN.hp = C.p.hp;
  if (has('binhmau')) RUN.hp = Math.min(RUN.maxHp, RUN.hp + 6);
  sfx.win();
  if (C.kind === 'boss') return endRun(true);
  if (C.kind === 'elite') RUN.elites++;
  const gold = addGold(C.kind === 'elite' ? rnd(28, 38) : rnd(12, 20));
  RUN.reward = { gold, relic: C.kind === 'elite' ? (giveRelic() ? RUN.relics[RUN.relics.length - 1] : null) : null,
    cards: genCardChoices(C.kind === 'elite' ? 'elite' : 'normal') };
  RUN.combat = null; RUN.phase = 'reward';
  save(); render();
}

function genCardChoices(kind) {
  const n = 3 + lv('extrachoice'), pool = cardPool(), out = [];
  const w = kind === 'rare' ? { rare: 1 } : kind === 'elite' ? { common: 45, uncommon: 40, rare: 15 } : { common: 60, uncommon: 30, rare: 10 };
  let guard = 0;
  while (out.length < n && guard++ < 200) {
    let r = Math.random() * Object.values(w).reduce((a, b) => a + b, 0), rar;
    for (const k in w) { r -= w[k]; if (r <= 0) { rar = k; break; } }
    const opts = pool.filter(id => D.cards[id].rarity === rar && !out.includes(id));
    if (opts.length) out.push(pick(opts));
  }
  return out;
}

function lose() { BUSY = false; endRun(false); }

function endRun(win) {
  const floorsDone = win ? FLOORS : RUN.floor - 1;
  const souls = floorsDone * 3 + RUN.elites * 8 + (win ? 40 : 0);
  META.souls += souls;
  META.best = Math.max(META.best, win ? FLOORS : RUN.floor);
  if (win) META.wins++;
  saveMeta();
  const summary = { win, floor: RUN.floor, kills: RUN.kills, elites: RUN.elites, souls, deck: RUN.deck.length };
  RUN = null; store.del('lt_run');
  SCREEN = 'end'; END = summary;
  render();
}
let END = null;

// ---------- lửa trại / cửa hàng / chọn bài ----------
function rest(kind) {
  if (kind === 'heal') {
    const h = healRun(Math.floor(RUN.maxHp * (0.3 + 0.1 * lv('heal'))));
    toast(`Hồi ${h} máu`); nextFloor();
  } else pickCard('upgrade');
}

function pickCard(purpose, back) {
  RUN.pick = { purpose, back: back || null, prevPhase: RUN.phase };
  RUN.phase = 'pick'; save(); render();
}
function donePick(cardUid) {
  const pk = RUN.pick, c = RUN.deck.find(x => x.uid === cardUid);
  if (c) {
    if (pk.purpose === 'upgrade') { c.u = 1; toast('Đã nâng cấp ' + D.cards[c.id].name + '+'); }
    if (pk.purpose === 'remove') { RUN.deck = RUN.deck.filter(x => x !== c); toast('Đã bỏ ' + D.cards[c.id].name); }
  }
  RUN.pick = null;
  if (pk.back === 'shop') { RUN.phase = 'shop'; save(); render(); }
  else nextFloor();
}

function openShop() {
  const price = { common: [45, 55], uncommon: [70, 85], rare: [120, 140] };
  const cards = genCardChoices('normal').slice(0, 3).map(id => ({ id, price: rnd(...price[D.cards[id].rarity]), sold: false }));
  const rp = relicPool();
  RUN.shop = { cards, relic: rp.length ? { id: pick(rp), price: rnd(130, 160), sold: false } : null, removePrice: 70, removed: false };
  RUN.phase = 'shop'; save(); render();
}
function buy(kind, i) {
  const S = RUN.shop;
  if (kind === 'card') {
    const it = S.cards[i]; if (it.sold || RUN.gold < it.price) return toast('Không đủ vàng');
    RUN.gold -= it.price; it.sold = true; RUN.deck.push(newCard(it.id)); sfx.coin();
  } else if (kind === 'relic') {
    const it = S.relic; if (!it || it.sold || RUN.gold < it.price) return toast('Không đủ vàng');
    RUN.gold -= it.price; it.sold = true; RUN.relics.push(it.id); sfx.coin();
  } else if (kind === 'remove') {
    if (S.removed || RUN.gold < S.removePrice) return toast('Không đủ vàng');
    RUN.gold -= S.removePrice; S.removed = true; return pickCard('remove', 'shop');
  }
  save(); render();
}

// ---------- sự kiện ----------
function eventApi() {
  return {
    run: RUN, giveRelic: () => { const r = giveRelic(); if (!r) RUN.gold += 60; return r; },
    addGold, healRun,
    upgradeRandom(n) {
      const c = shuffle(RUN.deck.filter(x => !x.u)).slice(0, n);
      c.forEach(x => x.u = 1); return c.map(x => D.cards[x.id].name + '+');
    },
    cardReward(kind) { RUN.reward = { gold: 0, relic: null, cards: genCardChoices(kind) }; RUN.phase = 'reward'; },
    pickCard: p => { RUN.pick = { purpose: p, back: null }; RUN.phase = 'pick'; },
    fight: kind => startCombat(kind),
  };
}
function eventChoose(i) {
  const ev = D.events.find(e => e.id === RUN.event.id), opt = ev.options[i];
  if (opt.can && !opt.can(RUN)) return toast('Không đủ điều kiện');
  const res = opt.act(eventApi());
  if (typeof res === 'string') RUN.event.result = res;
  save(); render();
}

// ---------- nâng cấp vĩnh viễn ----------
function metaItems() {
  const items = D.meta.map(m => ({ key: 'lv:' + m.id, icon: m.icon, name: m.name, desc: m.desc,
    level: lv(m.id), max: m.max, cost: m.cost(lv(m.id)), kind: 'Chỉ số' }));
  for (const id in D.cards) if (D.cards[id].lock) {
    const c = D.cards[id];
    items.push({ key: 'card:' + id, icon: '🃏', name: 'Lá: ' + c.name, desc: c.text(0, n => n), level: META.unlocked.includes('card:' + id) ? 1 : 0, max: 1, cost: c.lock, kind: 'Mở khoá' });
  }
  for (const id in D.relics) if (D.relics[id].lock) {
    const r = D.relics[id];
    items.push({ key: 'relic:' + id, icon: r.icon, name: 'Bảo vật: ' + r.name, desc: r.desc, level: META.unlocked.includes('relic:' + id) ? 1 : 0, max: 1, cost: r.lock, kind: 'Mở khoá' });
  }
  return items;
}
function buyMeta(key) {
  const it = metaItems().find(x => x.key === key);
  if (!it || it.level >= it.max) return;
  if (META.souls < it.cost) return toast('Chưa đủ Linh hồn');
  META.souls -= it.cost;
  if (key.startsWith('lv:')) { const id = key.slice(3); META.lv[id] = lv(id) + 1; }
  else META.unlocked.push(key);
  saveMeta(); sfx.coin(); toast('Đã mở: ' + it.name); render();
}

// ---------- GIAO DIỆN ----------
const app = document.getElementById('app');
let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.innerHTML = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}

const TYPE = { atk: 'Tấn công', skl: 'Kỹ năng', pow: 'Sức mạnh' };
function cardHtml(c, opts = {}) {
  const def = D.cards[c.id], cost = def.cost[c.u];
  const p = RUN && RUN.combat && opts.inCombat ? RUN.combat.p : null;
  const d = n => { if (!p) return n; const v = calcDmg(p, null, n); return v === n ? n : `<b class="${v > n ? 'up' : 'down'}">${v}</b>`; };
  return `<div class="card t-${def.type} r-${def.rarity} ${opts.cls || ''}" ${opts.attrs || ''}>
    <div class="cost">${cost}</div>
    <div class="cname">${esc(def.name)}${c.u ? '+' : ''}</div>
    <div class="ctype">${TYPE[def.type]}</div>
    <div class="ctext">${def.text(c.u, d)}</div>
  </div>`;
}
function stChips(st, own) {
  return Object.entries(st).filter(([, v]) => v).map(([k, v]) =>
    `<span class="chip" data-a="status" data-k="${k}">${D.statuses[k].icon}${v}</span>`).join('');
}
function hpBar(hp, max, block) {
  return `<div class="hpbar"><i style="width:${Math.max(0, hp / max * 100)}%"></i><span>${hp}/${max}</span>${block ? `<b class="blkb">🛡${block}</b>` : ''}</div>`;
}
function intentHtml(e) {
  const m = D.enemies[e.id].moves[e.intent], p = RUN.combat.p, parts = [];
  if (m.atk) { const d = calcDmg(e, p, m.atk); parts.push(`<span class="i-atk">⚔️${d}${m.hits > 1 ? '×' + m.hits : ''}</span>`); }
  if (m.block) parts.push(`<span class="i-blk">🛡️</span>`);
  if (m.str || m.ritual) parts.push(`<span>💪</span>`);
  if (m.weak || m.vuln) parts.push(`<span>🌀</span>`);
  if (m.poison) parts.push(`<span>☠️</span>`);
  return parts.join('');
}
function intentText(e) {
  const m = D.enemies[e.id].moves[e.intent], p = RUN.combat.p, s = [];
  if (m.atk) s.push(`đánh ${calcDmg(e, p, m.atk)}${m.hits > 1 ? ' × ' + m.hits + ' lần' : ''}`);
  if (m.block) s.push(`thủ ${m.block}`);
  if (m.str) s.push(`+${m.str} Sức mạnh`);
  if (m.ritual) s.push(`vào Cuồng nộ`);
  if (m.weak) s.push(`gây ${m.weak} Yếu`);
  if (m.vuln) s.push(`gây ${m.vuln} Dễ tổn thương`);
  if (m.poison) s.push(`gây ${m.poison} Độc`);
  return D.enemies[e.id].name + ' định: ' + s.join(', ');
}

function topBar() {
  const hp = RUN.combat ? RUN.combat.p.hp : RUN.hp;
  return `<div class="top">
    <button class="mini" data-a="home">🏠</button><span>❤️ ${hp}/${RUN.maxHp}</span><span>💰 ${RUN.gold}</span><span>🗼 ${RUN.floor}/${FLOORS}</span>
    <button class="mini" data-a="deck">🃏 ${RUN.deck.length}</button>
  </div>
  <div class="relics">${RUN.relics.map(id => `<span data-a="relic" data-id="${id}">${D.relics[id].icon}</span>`).join('') || '<small>Chưa có bảo vật</small>'}</div>`;
}

const views = {
  home() {
    return `<div class="screen center home">
      <div class="logo">🗼</div>
      <h1>LEO THÁP</h1>
      <p class="sub">Đánh bài theo lượt · ${FLOORS} tầng · Mỗi lần một khác</p>
      ${RUN ? `<button class="btn big" data-a="continue">▶ Tiếp tục (tầng ${RUN.floor})</button>
               <button class="btn ghost" data-a="newrun">Bỏ, chơi lượt mới</button>`
            : `<button class="btn big" data-a="newrun">▶ Bắt đầu</button>`}
      <button class="btn alt" data-a="meta">✨ Nâng cấp vĩnh viễn <span class="souls">👻 ${META.souls}</span></button>
      <div class="stats">Đã chơi ${META.runs} lượt · Cao nhất tầng ${META.best} · Thắng ${META.wins}</div>
      <button class="link" data-a="help">Cách chơi</button>
    </div>`;
  },
  meta() {
    const items = metaItems();
    return `<div class="screen">
      <div class="hdr"><button class="mini" data-a="home">← Về</button><h2>Nâng cấp vĩnh viễn</h2><span class="souls">👻 ${META.souls}</span></div>
      <p class="note">Linh hồn nhận được sau mỗi lượt chơi, kể cả khi thua. Mở khoá sẽ thêm lá bài/bảo vật mới vào các phần thưởng ngẫu nhiên.</p>
      <div class="list">${items.map(it => {
        const done = it.level >= it.max;
        return `<div class="item ${done ? 'done' : ''}">
          <div class="ico">${it.icon}</div>
          <div class="info"><b>${esc(it.name)}</b> <small class="tag">${it.kind}${it.max > 1 ? ` ${it.level}/${it.max}` : ''}</small><br><small>${it.desc}</small></div>
          ${done ? '<span class="ok">✓</span>' : `<button class="btn small ${META.souls >= it.cost ? '' : 'dis'}" data-a="buymeta" data-k="${it.key}">👻 ${it.cost}</button>`}
        </div>`; }).join('')}</div>
    </div>`;
  },
  map() {
    return `<div class="screen">${topBar()}
      <h2 class="center">Tầng ${RUN.floor}</h2>
      <p class="note center">${RUN.choices.length > 1 ? 'Chọn lối đi' : 'Chỉ có một lối'}</p>
      <div class="nodes">${RUN.choices.map(t => `<button class="node n-${t}" data-a="node" data-t="${t}">
        <span class="nico">${NODE[t].icon}</span><span><b>${NODE[t].name}</b><br><small>${NODE[t].desc}</small></span></button>`).join('')}</div>
      <div class="tower">${Array.from({ length: FLOORS }, (_, i) => `<i class="${i + 1 < RUN.floor ? 'done' : i + 1 === RUN.floor ? 'now' : ''}${i + 1 === 8 ? ' t8' : ''}${i + 1 === FLOORS ? ' boss' : ''}"></i>`).join('')}</div>
    </div>`;
  },
  combat() {
    const C = RUN.combat, p = C.p, sel = C.hand.find(c => c.uid === C.sel);
    const selDef = sel && D.cards[sel.id];
    const needTarget = selDef && selDef.target === 'one' && alive().length > 1;
    let hint = '';
    if (sel) hint = needTarget ? '👆 Chạm kẻ địch để đánh' : '👆 Chạm lá bài lần nữa để dùng';
    return `<div class="screen combat">${topBar()}
      <div class="enemies">${C.enemies.map(e => {
        const def = D.enemies[e.id];
        return `<div class="ent enemy ${needTarget && e.hp > 0 ? 'targetable' : ''} ${e.hp <= 0 ? 'dead' : ''}" data-a="enemy" data-uid="${e.uid}" data-ent="${e.uid}">
          <div class="intent" data-a="intent" data-uid="${e.uid}">${e.hp > 0 ? intentHtml(e) : ''}</div>
          <div class="emoji">${def.emoji}</div>
          <div class="ename">${def.name}</div>
          ${hpBar(e.hp, e.maxHp, e.block)}
          <div class="chips">${stChips(e.st)}</div>
        </div>`; }).join('')}</div>
      <div class="hint">${hint}</div>
      <div class="ent player" data-ent="p">
        <div class="energy">⚡<b>${C.energy}</b></div>
        <div class="pmid">${hpBar(p.hp, p.maxHp, p.block)}<div class="chips">${stChips(p.st)}</div></div>
        <div class="piles"><span>📚${C.draw.length}</span><span>🗑️${C.discard.length}</span></div>
      </div>
      <div class="hand">${C.hand.map((c, i) => cardHtml(c, { inCombat: true,
        cls: (c.uid === C.sel ? 'sel ' : '') + (canPlay(c) ? '' : 'dim'), attrs: `data-a="card" data-i="${i}"` })).join('')}</div>
      <button class="btn endturn ${BUSY ? 'dis' : ''}" data-a="endturn">${BUSY ? 'Lượt địch…' : 'Hết lượt ▶'}</button>
    </div>`;
  },
  reward() {
    const R = RUN.reward;
    return `<div class="screen">${topBar()}
      <h2 class="center">${R.gold ? '🏆 Chiến thắng!' : '🎴 Chọn một lá'}</h2>
      ${R.gold ? `<p class="center">💰 +${R.gold} vàng</p>` : ''}
      ${R.relic ? `<p class="center relicgot">${D.relics[R.relic].icon} <b>${D.relics[R.relic].name}</b><br><small>${D.relics[R.relic].desc}</small></p>` : ''}
      <p class="note center">Chọn 1 lá thêm vào bộ bài (hoặc bỏ qua để bộ bài gọn)</p>
      <div class="choices">${R.cards.map(id => cardHtml({ id, u: 0 }, { attrs: `data-a="takecard" data-id="${id}"` })).join('')}</div>
      <button class="btn ghost" data-a="skipcard">Bỏ qua</button>
    </div>`;
  },
  rest() {
    const h = Math.floor(RUN.maxHp * (0.3 + 0.1 * lv('heal')));
    return `<div class="screen">${topBar()}
      <div class="center"><div class="logo">🔥</div><h2>Lửa trại</h2><p class="note">Chọn một việc</p></div>
      <div class="nodes">
        <button class="node" data-a="rest" data-k="heal"><span class="nico">😴</span><span><b>Nghỉ ngơi</b><br><small>Hồi ${h} máu</small></span></button>
        <button class="node" data-a="rest" data-k="upgrade"><span class="nico">⚒️</span><span><b>Rèn luyện</b><br><small>Nâng cấp 1 lá bài</small></span></button>
      </div></div>`;
  },
  pick() {
    const pk = RUN.pick, list = RUN.deck.filter(c => pk.purpose !== 'upgrade' || !c.u);
    return `<div class="screen">${topBar()}
      <h2 class="center">${pk.purpose === 'upgrade' ? '⚒️ Chọn lá để nâng cấp' : '✂️ Chọn lá để bỏ'}</h2>
      ${pk.purpose === 'upgrade' ? '<p class="note center">Lá đã nâng cấp sẽ mạnh hơn</p>' : ''}
      <div class="grid">${list.map(c => pk.purpose === 'upgrade'
        ? `<div class="pair" data-a="dopick" data-uid="${c.uid}">${cardHtml(c)}<span>→</span>${cardHtml({ ...c, u: 1 })}</div>`
        : cardHtml(c, { attrs: `data-a="dopick" data-uid="${c.uid}"` })).join('')}</div>
      ${!list.length ? '<p class="center">Không còn lá nào phù hợp.</p>' : ''}
      <button class="btn ghost" data-a="dopick" data-uid="0">Thôi</button>
    </div>`;
  },
  shop() {
    const S = RUN.shop;
    return `<div class="screen">${topBar()}
      <h2 class="center">🛒 Cửa hàng</h2>
      <div class="choices">${S.cards.map((it, i) => `<div class="shopitem ${it.sold ? 'sold' : ''}">
        ${cardHtml({ id: it.id, u: 0 }, { attrs: it.sold ? '' : `data-a="buy" data-k="card" data-i="${i}"` })}
        <div class="price ${RUN.gold >= it.price ? '' : 'poor'}">${it.sold ? 'Đã mua' : '💰 ' + it.price}</div></div>`).join('')}</div>
      <div class="nodes">
        ${S.relic ? `<button class="node ${S.relic.sold ? 'sold' : ''}" data-a="buy" data-k="relic"><span class="nico">${D.relics[S.relic.id].icon}</span>
          <span><b>${D.relics[S.relic.id].name}</b> ${S.relic.sold ? '(đã mua)' : '💰 ' + S.relic.price}<br><small>${D.relics[S.relic.id].desc}</small></span></button>` : ''}
        <button class="node ${S.removed ? 'sold' : ''}" data-a="buy" data-k="remove"><span class="nico">✂️</span>
          <span><b>Bỏ 1 lá bài</b> ${S.removed ? '(đã dùng)' : '💰 ' + S.removePrice}<br><small>Bộ bài gọn = rút được lá mạnh thường hơn</small></span></button>
      </div>
      <button class="btn" data-a="leave">Rời đi ▶</button>
    </div>`;
  },
  event() {
    const E = RUN.event;
    if (E.treasure) return `<div class="screen">${topBar()}<div class="center"><div class="logo">💎</div><h2>Kho báu</h2>
      <p class="relicgot">${E.result}</p><button class="btn" data-a="leave">Đi tiếp ▶</button></div></div>`;
    const ev = D.events.find(e => e.id === E.id);
    return `<div class="screen">${topBar()}<div class="center"><div class="logo">${ev.icon}</div><h2>${ev.title}</h2>
      <p class="story">${ev.text}</p></div>
      ${E.result ? `<p class="center result">${E.result}</p><button class="btn" data-a="leave">Đi tiếp ▶</button>`
        : `<div class="nodes">${ev.options.map((o, i) => `<button class="node ${o.can && !o.can(RUN) ? 'sold' : ''}" data-a="evopt" data-i="${i}"><span>${o.label}</span></button>`).join('')}</div>`}
    </div>`;
  },
  end() {
    const e = END;
    return `<div class="screen center">
      <div class="logo">${e.win ? '👑' : '💀'}</div>
      <h1>${e.win ? 'CHINH PHỤC!' : 'Gục ngã'}</h1>
      <p class="sub">${e.win ? 'Bạn đã hạ Rồng Lửa trên đỉnh tháp!' : `Dừng bước ở tầng ${e.floor}`}</p>
      <div class="summary">
        <div><b>${e.kills}</b><small>Hạ gục</small></div>
        <div><b>${e.elites}</b><small>Tinh anh</small></div>
        <div><b>${e.deck}</b><small>Lá bài</small></div>
      </div>
      <p class="soulsgot">+${e.souls} 👻 Linh hồn</p>
      <button class="btn big" data-a="meta">✨ Nâng cấp</button>
      <button class="btn" data-a="newrun">▶ Chơi lượt mới</button>
      <button class="link" data-a="home">Về màn hình chính</button>
    </div>`;
  },
};

function overlayHtml() {
  if (!OVERLAY) return '';
  if (OVERLAY === 'deck') {
    const sorted = [...RUN.deck].sort((a, b) => a.id.localeCompare(b.id));
    return `<div class="overlay" data-a="closeov"><div class="sheet"><h2>Bộ bài (${RUN.deck.length} lá)</h2>
      <div class="grid">${sorted.map(c => cardHtml(c)).join('')}</div><button class="btn" data-a="closeov">Đóng</button></div></div>`;
  }
  if (OVERLAY === 'help') {
    return `<div class="overlay" data-a="closeov"><div class="sheet help"><h2>Cách chơi</h2>
      <p>🗼 Leo ${FLOORS} tầng. Mỗi tầng chọn một lối đi. Tầng cuối có Trùm.</p>
      <p>⚡ Mỗi lượt có ${BASE_ENERGY} năng lượng và rút ${HAND} lá. Chạm lá bài để chọn, chạm lần nữa (hoặc chạm kẻ địch) để dùng.</p>
      <p>⚔️ Biểu tượng trên đầu kẻ địch cho biết <b>lượt tới</b> nó định làm gì. Đọc kỹ để quyết định nên đánh hay thủ.</p>
      <p>🛡 Giáp chặn sát thương, mất khi bắt đầu lượt mới.</p>
      <p>👻 Thua vẫn nhận Linh hồn để nâng cấp vĩnh viễn và mở khoá lá bài mới.</p>
      <p>💡 Chạm vào biểu tượng trạng thái hoặc bảo vật để xem giải thích.</p>
      <button class="btn" data-a="closeov">Đã hiểu</button></div></div>`;
  }
  return '';
}

function render() {
  const v = SCREEN === 'run' ? views[RUN.phase] : views[SCREEN];
  app.innerHTML = v() + overlayHtml();
  // hiệu ứng
  const fx = FX; FX = [];
  for (const f of fx) {
    const el = app.querySelector(`[data-ent="${f.key}"]`); if (!el) continue;
    if (f.text) {
      const s = document.createElement('span'); s.className = 'float ' + (f.cls || ''); s.textContent = f.text;
      s.style.left = (35 + Math.random() * 30) + '%'; el.appendChild(s); setTimeout(() => s.remove(), 900);
    }
    if (f.shake) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
    if (f.act) el.classList.add('acting');
    if (f.die) el.classList.add('dying');
  }
}

// ---------- điều khiển ----------
app.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const a = el.dataset.a, ds = el.dataset;
  if (a === 'closeov') { if (e.target.closest('.sheet') && !e.target.closest('button')) return; OVERLAY = null; return render(); }
  if (a === 'status') { e.stopPropagation(); const s = D.statuses[ds.k]; return toast(`${s.icon} <b>${s.name}</b>: ${s.desc}`); }
  if (a === 'relic') { const r = D.relics[ds.id]; return toast(`${r.icon} <b>${r.name}</b>: ${r.desc}`); }
  if (a === 'intent') { e.stopPropagation(); const en = RUN.combat.enemies.find(x => x.uid == ds.uid); if (en && en.hp > 0) toast(intentText(en)); return; }
  if (a === 'deck') { OVERLAY = 'deck'; return render(); }
  if (a === 'help') { OVERLAY = 'help'; return render(); }
  if (a === 'home') { if (BUSY) return; SCREEN = 'home'; save(); return render(); }
  if (a === 'meta') { SCREEN = 'meta'; return render(); }
  if (a === 'buymeta') return buyMeta(ds.k);
  if (a === 'continue') { SCREEN = 'run'; return render(); }
  if (a === 'newrun') {
    if (RUN && SCREEN === 'home' && !el.classList.contains('confirm')) {
      el.classList.add('confirm'); el.textContent = 'Chạm lần nữa để bỏ lượt đang dở'; return;
    }
    RUN = null; return startRun();
  }
  if (!RUN || BUSY) return;
  switch (a) {
    case 'node': return chooseNode(ds.t);
    case 'card': return tapCard(+ds.i);
    case 'enemy': return tapEnemy(+ds.uid);
    case 'endturn': return endTurn();
    case 'takecard': RUN.deck.push(newCard(ds.id)); toast('Đã thêm ' + D.cards[ds.id].name); return nextFloor();
    case 'skipcard': return nextFloor();
    case 'rest': return rest(ds.k);
    case 'dopick': return donePick(+ds.uid);
    case 'buy': return buy(ds.k, +ds.i);
    case 'evopt': return eventChoose(+ds.i);
    case 'leave': return nextFloor();
  }
});

// cho phép test tự động chạy nhanh
window.__lt = { setSpeed: s => SPEED = s, state: () => ({ SCREEN, RUN, META, BUSY }) };

render();
})();
