// Dữ liệu game: lá bài, kẻ địch, bảo vật, sự kiện, nâng cấp vĩnh viễn.
// Mọi con số cân bằng đều nằm ở file này để dễ chỉnh.
'use strict';
window.DATA = (() => {

  // ---- LÁ BÀI ----
  // cost: [thường, nâng cấp]  ('X' = dùng hết năng lượng)
  // target: one | all | self    lock: số Linh hồn để mở khoá (không có = mở sẵn)
  // text(u, d): u = 0/1 (đã nâng cấp?), d(n) = sát thương sau khi tính Sức mạnh/Yếu
  const cards = {
    // Cơ bản
    strike: { name: 'Chém', type: 'atk', rarity: 'basic', cost: [1, 1], target: 'one',
      text: (u, d) => `Gây ${d([6, 9][u])} sát thương.`,
      play: (g, u, t) => g.hit(t, [6, 9][u]) },
    defend: { name: 'Thủ', type: 'skl', rarity: 'basic', cost: [1, 1], target: 'self',
      text: u => `Nhận ${[5, 8][u]} Giáp.`,
      play: (g, u) => g.block([5, 8][u]) },
    bash: { name: 'Phá Giáp', type: 'atk', rarity: 'basic', cost: [2, 2], target: 'one',
      text: (u, d) => `Gây ${d([8, 10][u])} sát thương. Gây ${[2, 3][u]} Dễ tổn thương.`,
      play: (g, u, t) => { g.hit(t, [8, 10][u]); g.status(t, 'vuln', [2, 3][u]); } },

    // Thường
    twin: { name: 'Chém Đôi', type: 'atk', rarity: 'common', cost: [1, 1], target: 'one',
      text: (u, d) => `Gây ${d([5, 7][u])} sát thương 2 lần.`,
      play: (g, u, t) => g.hit(t, [5, 7][u], 2) },
    sweep: { name: 'Quét Ngang', type: 'atk', rarity: 'common', cost: [1, 1], target: 'all',
      text: (u, d) => `Gây ${d([8, 11][u])} sát thương lên MỌI kẻ địch.`,
      play: (g, u) => g.hitAll([8, 11][u]) },
    spikes: { name: 'Khiên Gai', type: 'skl', rarity: 'common', cost: [1, 1], target: 'self',
      text: u => `Nhận ${[6, 8][u]} Giáp và ${[3, 5][u]} Gai.`,
      play: (g, u) => { g.block([6, 8][u]); g.self('thorns', [3, 5][u]); } },
    dart: { name: 'Độc Tiêu', type: 'atk', rarity: 'common', cost: [1, 1], target: 'one',
      text: (u, d) => `Gây ${d([3, 4][u])} sát thương và ${[4, 6][u]} Độc.`,
      play: (g, u, t) => { g.hit(t, [3, 4][u]); g.status(t, 'poison', [4, 6][u]); } },
    reckless: { name: 'Liều Mạng', type: 'atk', rarity: 'common', cost: [0, 0], target: 'one',
      text: (u, d) => `Gây ${d([9, 12][u])} sát thương. Mất 3 máu.`,
      play: (g, u, t) => { g.hit(t, [9, 12][u]); g.loseHP(3); } },
    focus: { name: 'Tập Trung', type: 'skl', rarity: 'common', cost: [0, 0], target: 'self',
      exhaust: [true, false],
      text: u => `Rút 2 lá.${u ? '' : ' Tiêu hao.'}`,
      play: g => g.draw(2) },
    wall: { name: 'Tường Đá', type: 'skl', rarity: 'common', cost: [2, 2], target: 'self',
      text: u => `Nhận ${[14, 19][u]} Giáp.`,
      play: (g, u) => g.block([14, 19][u]) },
    roar: { name: 'Gầm Thét', type: 'skl', rarity: 'common', cost: [1, 1], target: 'all',
      text: u => `Gây ${[2, 3][u]} Yếu lên MỌI kẻ địch.`,
      play: (g, u) => g.statusAll('weak', [2, 3][u]) },
    stab: { name: 'Đâm Lén', type: 'atk', rarity: 'common', cost: [1, 1], target: 'one',
      text: (u, d) => `Gây ${d([7, 10][u])} sát thương. Rút 1 lá.`,
      play: (g, u, t) => { g.hit(t, [7, 10][u]); g.draw(1); } },
    charge: { name: 'Tích Lực', type: 'skl', rarity: 'common', cost: [0, 0], target: 'self',
      text: u => `Lượt sau nhận thêm ${[1, 2][u]} năng lượng.`,
      play: (g, u) => g.self('nextE', [1, 2][u]) },

    // Hiếm vừa
    might: { name: 'Sức Mạnh', type: 'pow', rarity: 'uncommon', cost: [1, 1], target: 'self',
      text: u => `Nhận ${[2, 3][u]} Sức mạnh.`,
      play: (g, u) => g.self('str', [2, 3][u]) },
    plague: { name: 'Dịch Độc', type: 'skl', rarity: 'uncommon', cost: [2, 2], target: 'all',
      text: u => `Gây ${[5, 7][u]} Độc lên MỌI kẻ địch.`,
      play: (g, u) => g.statusAll('poison', [5, 7][u]) },
    flurry: { name: 'Liên Hoàn', type: 'atk', rarity: 'uncommon', cost: [1, 1], target: 'one',
      text: (u, d) => `Gây ${d([2, 3][u])} sát thương 4 lần.`,
      play: (g, u, t) => g.hit(t, [2, 3][u], 4) },
    drain: { name: 'Hút Máu', type: 'atk', rarity: 'uncommon', cost: [2, 2], target: 'one', exhaust: [true, true],
      text: (u, d) => `Gây ${d([10, 14][u])} sát thương. Hồi máu bằng lượng máu kẻ địch mất. Tiêu hao.`,
      play: (g, u, t) => g.heal(g.hit(t, [10, 14][u])) },
    expose: { name: 'Phơi Sơ Hở', type: 'skl', rarity: 'uncommon', cost: [1, 1], target: 'one',
      text: u => `Gây ${[2, 3][u]} Dễ tổn thương và ${[2, 3][u]} Yếu.`,
      play: (g, u, t) => { g.status(t, 'vuln', [2, 3][u]); g.status(t, 'weak', [2, 3][u]); } },
    shieldbash: { name: 'Va Khiên', type: 'atk', rarity: 'uncommon', cost: [1, 0], target: 'one', lock: 30,
      text: () => `Gây sát thương bằng lượng Giáp đang có.`,
      play: (g, u, t) => g.hit(t, g.p.block) },
    platearmor: { name: 'Giáp Mọc', type: 'pow', rarity: 'uncommon', cost: [1, 1], target: 'self', lock: 35,
      text: u => `Cuối mỗi lượt nhận ${[4, 6][u]} Giáp.`,
      play: (g, u) => g.self('armor', [4, 6][u]) },
    catalyst: { name: 'Nhân Độc', type: 'skl', rarity: 'uncommon', cost: [1, 0], target: 'one', lock: 30,
      exhaust: [true, true],
      text: () => `Nhân đôi Độc trên kẻ địch. Tiêu hao.`,
      play: (g, u, t) => g.status(t, 'poison', t.st.poison || 0, true) },

    // Hiếm
    heaven: { name: 'Chém Trời', type: 'atk', rarity: 'rare', cost: [3, 3], target: 'one',
      text: (u, d) => `Gây ${d([30, 40][u])} sát thương.`,
      play: (g, u, t) => g.hit(t, [30, 40][u]) },
    fortress: { name: 'Bất Khả Xâm', type: 'skl', rarity: 'rare', cost: [2, 2], target: 'self', exhaust: [true, true],
      text: u => `Nhận ${[30, 40][u]} Giáp. Tiêu hao.`,
      play: (g, u) => g.block([30, 40][u]) },
    rage: { name: 'Cuồng Nộ', type: 'pow', rarity: 'rare', cost: [2, 1], target: 'self', lock: 40,
      text: () => `Đầu mỗi lượt nhận 1 Sức mạnh.`,
      play: g => g.self('ritual', 1) },
    whirl: { name: 'Lốc Xoáy', type: 'atk', rarity: 'rare', cost: ['X', 'X'], target: 'all', lock: 50,
      text: (u, d) => `Gây ${d([5, 8][u])} sát thương lên MỌI kẻ địch, X lần (X = năng lượng còn lại).`,
      play: (g, u, t, x) => g.hitAll([5, 8][u], x) },
    virulent: { name: 'Độc Tâm', type: 'pow', rarity: 'rare', cost: [1, 1], target: 'self', lock: 40,
      text: u => `Mỗi lần bạn gây Độc, gây thêm ${[2, 3][u]} Độc.`,
      play: (g, u) => g.self('virulent', [2, 3][u]) },
  };

  const starterDeck = ['strike', 'strike', 'strike', 'strike', 'strike',
    'defend', 'defend', 'defend', 'defend', 'bash'];

  // ---- TRẠNG THÁI ----
  const statuses = {
    vuln: { icon: '🎯', name: 'Dễ tổn thương', desc: 'Nhận thêm 50% sát thương từ đòn đánh. Giảm 1 mỗi lượt.' },
    weak: { icon: '🥀', name: 'Yếu', desc: 'Đòn đánh gây ít hơn 25% sát thương. Giảm 1 mỗi lượt.' },
    poison: { icon: '☠️', name: 'Độc', desc: 'Đầu lượt mất máu bằng số Độc (bỏ qua Giáp), rồi giảm 1.' },
    str: { icon: '💪', name: 'Sức mạnh', desc: 'Mỗi đòn đánh gây thêm sát thương bằng số Sức mạnh.' },
    thorns: { icon: '🌵', name: 'Gai', desc: 'Kẻ nào đánh bạn nhận lại sát thương bằng số Gai. Mất khi bắt đầu lượt của bạn.' },
    ritual: { icon: '🔥', name: 'Cuồng nộ', desc: 'Mỗi lượt nhận thêm Sức mạnh.' },
    armor: { icon: '🪨', name: 'Giáp mọc', desc: 'Cuối mỗi lượt nhận Giáp.' },
    virulent: { icon: '🧪', name: 'Độc tâm', desc: 'Mỗi lần gây Độc, gây thêm Độc.' },
    nextE: { icon: '🔋', name: 'Tích lực', desc: 'Lượt sau nhận thêm năng lượng.' },
  };

  // ---- KẺ ĐỊCH ----
  // move: atk (sát thương), hits (số lần), block, str (tự buff), ritual,
  //       weak / vuln / poison (gây lên người chơi)
  // ai: 'cycle' = lặp theo thứ tự, 'random' = ngẫu nhiên, không lặp 2 lần liền
  const enemies = {
    slime: { name: 'Nhớt Xanh', emoji: '🟢', hp: [12, 16], ai: 'cycle', moves: [{ atk: 5 }, { atk: 3, weak: 1 }] },
    rat: { name: 'Chuột Cống', emoji: '🐀', hp: [9, 12], ai: 'random', moves: [{ atk: 4 }, { atk: 2, hits: 2 }, { block: 4, str: 1 }] },
    bat: { name: 'Dơi Đêm', emoji: '🦇', hp: [14, 18], ai: 'random', moves: [{ atk: 2, hits: 3 }, { block: 6, atk: 3 }] },
    mushroom: { name: 'Nấm Độc', emoji: '🍄', hp: [18, 22], ai: 'cycle', moves: [{ poison: 3 }, { atk: 6 }, { atk: 4 }] },
    skeleton: { name: 'Bộ Xương', emoji: '💀', hp: [30, 36], ai: 'cycle', moves: [{ atk: 9 }, { block: 8, atk: 5 }, { str: 2 }] },
    wolf: { name: 'Sói Xám', emoji: '🐺', hp: [18, 22], ai: 'random', moves: [{ atk: 7 }, { atk: 3, hits: 2 }, { atk: 4, vuln: 1 }] },
    golem: { name: 'Người Đá', emoji: '🗿', hp: [44, 50], ai: 'cycle', moves: [{ block: 12 }, { atk: 15 }, { atk: 6, vuln: 2 }] },
    snake: { name: 'Rắn Lục', emoji: '🐍', hp: [26, 30], ai: 'random', moves: [{ atk: 2, poison: 4 }, { atk: 8 }] },
    ghost: { name: 'Bóng Ma', emoji: '👻', hp: [24, 28], ai: 'cycle', moves: [{ atk: 4, weak: 2 }, { atk: 11 }] },
    // Tinh anh
    ogre: { name: 'Quỷ Đầu Trâu', emoji: '👹', hp: [68, 74], ai: 'cycle', moves: [{ atk: 14 }, { str: 3, block: 10 }, { atk: 5, hits: 3 }] },
    witch: { name: 'Phù Thuỷ', emoji: '🧙', hp: [54, 60], ai: 'cycle', moves: [{ vuln: 2, weak: 2 }, { atk: 12 }, { atk: 4, poison: 6 }] },
    knight: { name: 'Hiệp Sĩ Đen', emoji: '🤺', hp: [60, 66], ai: 'cycle', moves: [{ block: 15, atk: 6 }, { atk: 18 }, { ritual: 1, block: 6 }] },
    // Trùm
    dragon: { name: 'Rồng Lửa', emoji: '🐉', hp: [170, 170], ai: 'cycle',
      moves: [{ atk: 8, hits: 2 }, { str: 3, block: 20 }, { atk: 28 }, { atk: 6, weak: 2, vuln: 2 }, { atk: 5, hits: 5 }] },
  };
  const encounters = {
    easy: [['slime'], ['rat', 'rat'], ['bat'], ['mushroom'], ['slime', 'rat']],
    hard: [['skeleton'], ['wolf', 'wolf'], ['golem'], ['snake', 'bat'], ['ghost', 'slime'], ['snake'], ['ghost', 'rat'], ['mushroom', 'wolf']],
    elite: [['ogre'], ['witch'], ['knight']],
    boss: [['dragon']],
  };

  // ---- BẢO VẬT ----
  const relics = {
    binhmau: { icon: '🧉', name: 'Bình Máu', desc: 'Hết mỗi trận hồi 6 máu.' },
    rangnanh: { icon: '🦷', name: 'Răng Nanh', desc: 'Đầu mỗi trận nhận 1 Sức mạnh.' },
    khiencu: { icon: '🪵', name: 'Khiên Cũ', desc: 'Đầu mỗi trận nhận 10 Giáp.' },
    denlong: { icon: '🏮', name: 'Đèn Lồng', desc: 'Lượt đầu mỗi trận +1 năng lượng.' },
    kinhlup: { icon: '🔍', name: 'Kính Lúp', desc: 'Đầu mỗi trận gây 1 Dễ tổn thương lên mọi kẻ địch.' },
    donghocat: { icon: '⏳', name: 'Đồng Hồ Cát', desc: 'Lượt đầu mỗi trận rút thêm 2 lá.' },
    nhanvang: { icon: '💍', name: 'Nhẫn Vàng', desc: 'Nhận thêm 50% vàng.' },
    tuidoc: { icon: '🧪', name: 'Túi Độc', desc: 'Đầu mỗi trận gây 3 Độc lên mọi kẻ địch.', lock: 40 },
    longphuong: { icon: '🪶', name: 'Lông Phượng', desc: 'Một lần mỗi lượt chơi: khi chết, hồi sinh với 30% máu.', lock: 60 },
    phale: { icon: '💎', name: 'Pha Lê Đen', desc: '+1 năng lượng mỗi lượt, nhưng rút ít hơn 1 lá.', lock: 120 },
  };

  // ---- SỰ KIỆN ----
  // Mỗi lựa chọn trả về chuỗi kết quả, hoặc gọi g.* để mở màn hình khác.
  const events = [
    { id: 'well', icon: '⛲', title: 'Giếng Ước', text: 'Một giếng cổ lấp lánh ánh vàng dưới đáy. Người ta đồn ước gì được nấy… đôi khi.',
      options: [
        { label: 'Ném 30 vàng (50%: nhận bảo vật)', can: r => r.gold >= 30,
          act: g => { g.run.gold -= 30; if (Math.random() < 0.5) { const rl = g.giveRelic(); return rl ? `Mặt nước sáng rực! Bạn nhận ${rl.icon} ${rl.name}.` : 'Mặt nước sáng rực… nhưng bạn đã có mọi bảo vật. Nhận lại 60 vàng.'; } return 'Đồng vàng chìm nghỉm. Không có gì xảy ra.'; } },
        { label: 'Bỏ đi', act: () => 'Bạn đi tiếp.' },
      ] },
    { id: 'stranger', icon: '🧥', title: 'Kẻ Lạ Mặt', text: 'Một bóng áo choàng chìa tay: "Ta có thứ ngươi cần. Nhưng mọi thứ đều có giá."',
      options: [
        { label: 'Trả 10 máu: chọn 1 lá bài hiếm', can: r => r.hp > 10,
          act: g => { g.run.hp -= 10; g.cardReward('rare'); } },
        { label: 'Trả 25 vàng: bỏ 1 lá khỏi bộ bài', can: r => r.gold >= 25,
          act: g => { g.run.gold -= 25; g.pickCard('remove'); } },
        { label: 'Từ chối', act: () => 'Kẻ lạ mặt cười khẩy rồi biến mất.' },
      ] },
    { id: 'spring', icon: '💧', title: 'Suối Nguồn', text: 'Dòng suối trong vắt, toả hơi ấm dịu nhẹ.',
      options: [
        { label: 'Uống: hồi 25% máu tối đa', act: g => { const h = g.healRun(Math.floor(g.run.maxHp * 0.25)); return `Bạn hồi ${h} máu.`; } },
        { label: 'Tắm: nâng cấp 2 lá ngẫu nhiên', act: g => { const n = g.upgradeRandom(2); return n.length ? `Nâng cấp: ${n.join(', ')}.` : 'Không còn lá nào để nâng cấp.'; } },
      ] },
    { id: 'chest', icon: '🧰', title: 'Rương Bị Canh', text: 'Một chiếc rương nặng trịch. Có tiếng ngáy phát ra từ bóng tối gần đó…',
      options: [
        { label: 'Lén lấy (60%: +60 vàng, 40%: mất 12 máu)', act: g => { if (Math.random() < 0.6) { const v = g.addGold(60); return `Thành công! +${v} vàng.`; } g.run.hp = Math.max(1, g.run.hp - 12); return 'Bị phát hiện! Bạn mất 12 máu khi bỏ chạy.'; } },
        { label: 'Đánh thức kẻ canh (trận tinh anh)', act: g => { g.fight('elite'); } },
        { label: 'Bỏ đi', act: () => 'An toàn là trên hết.' },
      ] },
  ];

  // ---- NÂNG CẤP VĨNH VIỄN ----
  const meta = [
    { id: 'maxhp', icon: '❤️', name: 'Thể Lực', desc: '+6 máu tối đa', max: 5, cost: l => 15 + l * 15 },
    { id: 'gold', icon: '💰', name: 'Túi Tiền', desc: '+30 vàng khi bắt đầu', max: 3, cost: l => 20 + l * 20 },
    { id: 'heal', icon: '🔥', name: 'Lửa Ấm', desc: 'Nghỉ ở lửa trại hồi thêm 10% máu', max: 2, cost: l => 30 + l * 30 },
    { id: 'extrachoice', icon: '👁️', name: 'Con Mắt Thứ Ba', desc: 'Phần thưởng bài có 4 lựa chọn thay vì 3', max: 1, cost: () => 70 },
    { id: 'startrelic', icon: '🎁', name: 'Gia Bảo', desc: 'Bắt đầu mỗi lượt chơi với 1 bảo vật ngẫu nhiên', max: 1, cost: () => 100 },
  ];

  return { cards, starterDeck, statuses, enemies, encounters, relics, events, meta };
})();
