(() => {
'use strict';
// 本頁專用：«H+» → 濃度 [H+]（在 $...$ 裡外都能用）
const cc = s => typeof s !== 'string' ? s : s.split('$').map((p, i) => p.replace(/«(.+?)»/g, (_, x) => i % 2 ? `[\\ce{${x}}]` : `$[\\ce{${x}}]$`)).join('$');
const ct = s => s && s.replace(/«(.+?)»/g, (_, x) => `[\\ce{${x}}]`);
const t3 = (hd, rows) => `<table class="ice"><tr><th></th>${hd.map(x => `<th>${tex(`\\ce{${x}}`)}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const MU = '#566473', KIND = [[C.bl, C.b], ['#fde3b8', C.w], ['#dccdf7', C.h]];   // H2S、HS-、S2- 的底色／框色
const ballAt = (p, x, y) => el('circle', {cx: x, cy: y, r: 6, fill: C.r, stroke: '#fff', 'stroke-width': 1.5}, p);

// ── 問題 1：一兆個 H2S，兩關之後各剩幾個 ──
(() => {
  const s = $('#g1'), X = [60, 180, 300];
  const pbox = el('rect', {x: 70, y: 6, width: 220, height: 46, rx: 12, fill: '#fdf1f1', stroke: C.rl, 'stroke-width': 1.5}, s);
  st(s, 180, 24, '水裡的球（H^{+}）', {style: `font-size:13px;fill:${MU}`});
  const pool = st(s, 180, 45, '', {style: `font-size:17px;font-weight:700;fill:${C.r}`});
  const col = [['H_{2}S', 2], ['HS^{−}', 1], ['S^{2−}', 0]].map(([name, nb], i) => {
    const g = el('g', {}, s), x = X[i];
    el('rect', {x: x - 50, y: 84, width: 100, height: 78, rx: 12, fill: '#f7fafc', stroke: '#b9c7d2', 'stroke-width': 1.5}, g);
    el('circle', {cx: x, cy: 114, r: 14, fill: KIND[i][0], stroke: KIND[i][1], 'stroke-width': 2}, g);
    st(g, x, 119, 'S', {style: `font-size:14px;font-weight:700;fill:${KIND[i][1]}`});
    if (nb > 0) ballAt(g, x - 12, 100); if (nb > 1) ballAt(g, x + 12, 100);
    st(g, x, 153, name, {style: 'font-weight:700'});
    return {g, n: st(s, x, 184, '', {style: 'font-size:16px;font-weight:700'})};
  });
  st(s, 180, 205, '↑ 每一種粒子各有幾個', {style: `font-size:12.5px;fill:${MU}`});
  const arrow = (x, label) => {
    const g = el('g', {}, s);
    el('path', {d: `M${x - 8} 123h14m-5 -5l5 5l-5 5`, fill: 'none', stroke: C.r, 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}, g);
    st(g, x, 75, label, {style: `font-size:12.5px;font-weight:700;fill:${C.r};${HALO}`}); return g;
  };
  const ar = [arrow(120, '每 1000 個有 1 個'), arrow(240, '每 10 億個才 1 個')];
  const fly = ballAt(s, 0, 0); fly.setAttribute('opacity', 0);
  const N = [['10000 億', '0', '0', '0 顆'], ['9990 億', '10 億', '0', '10 億顆'], ['9990 億', '10 億 − 1', '1', '10 億 + 1 顆']];
  let an, prev = 0;
  const show = (k, first) => {
    const v = N[Math.min(k, 2)];
    col.forEach((c, i) => { c.n.textContent = v[i]; c.g.setAttribute('opacity', v[i] === '0' ? .32 : 1); c.n.style.fill = v[i] === '0' ? C.mu : C.ink; });
    pool.textContent = v[3]; ar[0].setAttribute('opacity', k >= 1 ? 1 : 0); ar[1].setAttribute('opacity', k >= 2 ? 1 : 0);
    set(pbox, {'stroke-width': k === 3 ? 3.5 : 1.5, stroke: k === 3 ? C.r : C.rl});
    if (an) an.stop(); fly.setAttribute('opacity', 0);
    if (!reduce && !first && k > prev && (k === 1 || k === 2)) {   // 一顆球從丟球的人飛到上面的球池
      const x0 = X[k - 1] + 12; set(fly, {cx: x0, cy: 100, opacity: 1});
      an = Motion.animate(0, 1, {duration: .9, ease: 'easeOut', onUpdate: t => set(fly, {cx: lerp(x0, 180, t), cy: lerp(100, 40, t)}), onComplete: () => fly.setAttribute('opacity', 0)});
    }
    prev = k;
  };
  stepper('#st1', [
    {h: '放進一兆個 [[H2S]]', s: '0.01 M 的 [[H2S]]，想成 <b>10000 億個</b>（一兆個）。每個手上有 2 顆球，還沒有人丟。'},
    {h: '第一步：每 1000 個，有 1 個丟出第一顆', t: R`\ce{H2S <=> H+ + HS-}\quad K_{a1}=10^{-8}`, s: '[[H2S]] 是弱酸，只有千分之一丟球：<b>10 億個</b>。<br>水裡多了 <b class="cr">10 億顆球</b>，也多了 <b>10 億個 [[HS-]]</b>（一個人丟一顆，所以兩個一樣多）。'},
    {h: '第二步：10 億個 [[HS-]] 裡，只有 1 個再丟', t: R`\ce{HS- <=> H+ + S^2-}\quad K_{a2}=10^{-14}`, s: '10 億個 [[HS-]]，<b>只有 1 個</b>丟出第二顆，變成 [[S^2-]]。<br>水裡的球：10 億 → <b class="cr">10 億 + 1</b>。'},
    {h: '比一比：有沒有算第二步，差多少？', t: R`\begin{aligned}\text{只算第一步：}&\ 1{,}000{,}000{,}000\ \text{顆}\\\text{兩步都算：}&\ 1{,}000{,}000{,}001\ \text{顆}\end{aligned}`, s: '只差<b>十億分之一</b>。換成濃度，兩個都是 $10^{-5}$ M。<br>所以算 [[H+]] 時，<b>第二步有算和沒算一樣</b>，直接當成「只丟一顆球的酸」就好。'},
  ], show);
})();

// ── 問題 2：12 個 H2S 丟球，S 的總數不變 ──
(() => {
  const s = $('#g2'), D1 = [1, 6, 9], D2 = 6, M = [], B = [];
  const slot = k => ({x: 150 + k * 26, y: 146});
  for (let i = 0; i < 12; i++) {
    const x = 42 + (i % 6) * 55, y = 42 + Math.floor(i / 6) * 54;
    M.push({x, y, body: el('circle', {cx: x, cy: y, r: 14, 'stroke-width': 2}, s), lab: st(s, x, y + 5, 'S', {style: 'font-size:14px;font-weight:700'}), ch: st(s, x + 21, y + 17, '', {style: 'font-size:13px;font-weight:700'})});
  }
  st(s, 76, 151, '水裡的球 H^{+}', {style: `font-size:13.5px;fill:${MU}`});
  const free = st(s, 300, 151, '', {style: `font-size:16px;font-weight:700;fill:${C.r}`});
  const seg = KIND.map(k => el('rect', {y: 166, height: 24, fill: k[0], stroke: k[1], 'stroke-width': 1.5}, s));
  const num = KIND.map(k => st(s, 0, 183, '', {style: `font-size:14px;font-weight:700;fill:${k[1]}`}));
  el('path', {d: 'M30 196v6h300v-6', fill: 'none', stroke: C.g, 'stroke-width': 2}, s);
  st(s, 180, 220, '合計 12 個 S，一個都沒少', {style: `font-size:14.5px;font-weight:700;fill:${C.g}`});
  M.forEach((m, i) => [0, 1].forEach(side => { const x = m.x + (side ? 12 : -12), y = m.y - 13; B.push({e: ballAt(s, x, y), i, side, hx: x, hy: y, x, y}); }));   // 球最後畫，飛的時候才在最上層
  let state = 0, ans = [];
  const cnt = n => { const a = n >= 1 ? D1.length : 0, b = n >= 2 ? 1 : 0; return [12 - a, a - b, b]; };
  const bar = c => { let x = 30; c.forEach((v, i) => { set(seg[i], {x, width: Math.max(0, v * 25)}); seg[i].setAttribute('opacity', v > .02 ? 1 : 0); set(num[i], {x: x + v * 12.5}); num[i].style.opacity = v < .5 ? 0 : 1; x += v * 25; }); };
  const home = b => { const k = D1.indexOf(b.i); return state >= 1 && b.side === 1 && k >= 0 ? slot(k) : state >= 2 && b.side === 0 && b.i === D2 ? slot(3) : {x: b.hx, y: b.hy}; };
  const SAY = [
    '12 個 [[H2S]]。圓圈裡的 S 是硫原子，紅色小球是手上的 [[H+]]，每個人 2 顆。',
    '3 個丟了第一顆球，變成 [[HS-]]。<b>S 還在裡面，只是換了名字。</b><br>9 + 3 = <b class="cg">12</b>，沒有變。',
    '其中 1 個又丟了第二顆，變成 [[S^2-]]。<br>9 + 2 + 1 = <b class="cg">12</b>，還是沒有變。<br><span class="small">順便數電：水裡 4 顆球 ＝ [[HS-]] 2 個 × 1 ＋ [[S^2-]] 1 個 × 2。</span>'];
  const go = n => {
    const from = cnt(state); state = n; const to = cnt(n);
    ans.forEach(a => a.stop()); ans = [];
    M.forEach((m, i) => { const k = n >= 2 && i === D2 ? 2 : n >= 1 && D1.includes(i) ? 1 : 0; set(m.body, {fill: KIND[k][0], stroke: KIND[k][1]}); m.lab.style.fill = m.ch.style.fill = KIND[k][1]; m.ch.textContent = ['', '−', '2−'][k]; });
    to.forEach((v, i) => { num[i].textContent = v; $('#n' + i).textContent = v; }); $('#n3').textContent = 12;
    free.textContent = (to[1] + 2 * to[2]) + ' 顆';
    $('#d1').disabled = n !== 0; $('#d2').disabled = n !== 1; $('#s2').innerHTML = md(SAY[n]);
    B.forEach(b => {
      const t = home(b); if (t.x === b.x && t.y === b.y) return;
      const x0 = b.x, y0 = b.y; b.x = t.x; b.y = t.y;
      if (reduce) set(b.e, {cx: t.x, cy: t.y});
      else ans.push(Motion.animate(0, 1, {duration: .8, ease: 'easeInOut', onUpdate: u => set(b.e, {cx: lerp(x0, t.x, u), cy: lerp(y0, t.y, u)}), onComplete: () => set(b.e, {cx: t.x, cy: t.y})}));
    });
    if (reduce || from.every((v, i) => v === to[i])) bar(to);
    else ans.push(Motion.animate(0, 1, {duration: .7, ease: 'easeInOut', onUpdate: u => bar(from.map((v, i) => lerp(v, to[i], u))), onComplete: () => bar(to)}));
  };
  $('#d1').onclick = () => go(1); $('#d2').onclick = () => go(2); $('#d0').onclick = () => go(0); go(0);
})();

// ── 範例 4 重做 ──
const Q = [
{id: '範例4', pg: 134, tag: '多質子弱酸（多選）', q: R`某溫度下，[[H2S]] 的 $K_{a1}=10^{-8}$、$K_{a2}=10^{-14}$。關於 0.01 M [[H2S]] 溶液，哪些正確？`,
 o: [R`(A) «H+» ≒ $10^{-5}$ M`, R`(B) «S^2-» ≒ $10^{-14}$ M`, R`(C) «HS-» ≒ $10^{-7}$ M`, '(D) «H2S» + «HS-» + «S^2-» = 0.01 M', '(E) «H+» = «HS-» + «S^2-» + «OH-»'],
 steps: [
  {h: '先看兩個 Ka 差多少', s: R`$K_{a1}=10^{-8}$，$K_{a2}=10^{-14}$，差 <b>100 萬倍</b>。<br>第二步丟的球少到可以不管，所以算 «H+» 時，<b>當成只有第一步的單質子弱酸</b>。`},
  {h: '第一步：列三行表', s: t3(['H2S', 'H+', 'HS-'], [['初始', '0.01', '0', '0'], ['反應', '−x', '+x', '+x'], ['平衡', '≈ 0.01', 'x', 'x']]) + '丟了 $x$：[[H2S]] 少 $x$，[[H+]] 和 [[HS-]] 各多 $x$。<br>$x$ 比 0.01 小很多（只有千分之一），所以 $0.01-x$ 當成 0.01。'},
  {h: '代入 Ka1，求 x', t: R`\begin{gathered}K_{a1}=\frac{x\times x}{0.01}=10^{-8}\\x^2=10^{-10}\qquad x=10^{-5}\end{gathered}`, s: R`«H+» ≈ «HS-» $=10^{-5}$ M。<br>(A) <b class="cg">對</b>。(C) 寫 $10^{-7}$，<b class="cr">錯</b>。`},
  {h: '第二步：最後一個離子就是 Ka2', t: R`\begin{aligned}K_{a2}&=\frac{«H+»«S^2-»}{«HS-»}\\&=\frac{10^{-5}\times«S^2-»}{10^{-5}}=«S^2-»\end{aligned}`, s: R`上下的 $10^{-5}$ 約掉，«S^2-» $=K_{a2}=10^{-14}$ M。(B) <b class="cg">對</b><br>第二步只多丟 $10^{-14}$ 的球，和 $10^{-5}$ 比起來看不出來，所以第 1 步「不管第二步」是可以的。`},
  {h: '(D)：質量平衡，點名 S 原子', t: R`\underbrace{(0.01-x)}_{«H2S»}+\underbrace{(x-y)}_{«HS-»}+\underbrace{\ y\ }_{«S^2-»}=0.01`, s: 'S 不會不見，而且每個粒子裡剛好 1 個 S，所以三種加起來就是一開始的 0.01 M。<br>$x$、$y$ 全部消掉，是真的「＝」。(D) <b class="cg">對</b>'},
  {h: '(E)：電荷平衡，數的是電', t: R`«H+»=«HS-»+\mathbf{2}«S^2-»+«OH-»`, s: '[[S^2-]] 一個帶 <b>2 個</b>負電，要乘 2。選項沒有乘。(E) <b class="cr">錯</b>'}],
 ans: '(A)(B)(D)', trap: '(D) 數 S 原子：每個粒子都是 1 個，不用乘。<br>(E) 數電荷：[[S^2-]] 有 2 個，要乘 2。'},
].map(p => ({...p, q: cc(p.q), o: p.o && p.o.map(cc), ans: cc(p.ans), trap: cc(p.trap), steps: p.steps.map(s => ({h: s.h, t: ct(s.t), s: cc(s.s)}))}));
problems('#list', Q);

mini('#try', [
 {q: cc(R`0.1 M 的 [[H2CO3]]（$K_{a1}=4\times10^{-7}$、$K_{a2}=5\times10^{-11}$）。算 «H+» 時，為什麼可以只看第一步？`), col: 1,
  o: ['第二步不會發生', '第二步丟的球太少，加了數字也不變', '碳酸手上只有一顆球'], a: 1,
  w: cc(R`第一步丟 $\sqrt{0.1\times4\times10^{-7}}=2\times10^{-4}$，第二步只多大約 $K_{a2}=5\times10^{-11}$，差了幾百萬倍。`),
  h: ['第二步<b>有</b>發生，不然就不會有 [[CO3^2-]] 了。只是丟得非常少。', '', '[[H2CO3]] 有兩個 H，手上是兩顆球。']},
 {q: cc('同一杯 0.1 M 的 [[H2CO3]]，«CO3^2-» 大約是多少？'), o: [R`$2\times10^{-4}$`, R`$5\times10^{-11}$`, '0.1'], a: 1,
  w: cc(R`最後一個離子 ≈ $K_{a2}$：«H+» 和 «HCO3-» 一樣大，上下約掉。`), h: [cc('那是 «H+» 和 «HCO3-»（第一步的 $x$）。'), '', '0.1 是一開始的 [[H2CO3]]，幾乎都還抱著球。']},
 {q: cc('0.01 M 的 [[H2S]]，精確的 «H2S» 是 0.00999 M。那麼 «H2S» + «HS-» + «S^2-» 是多少？'), o: ['比 0.01 小一點', '剛好 0.01', '比 0.01 大一點'], a: 1,
  w: '少掉的那一點點 [[H2S]]，就是變成 [[HS-]] 和 [[S^2-]] 的那些。S 一個都沒少。', h: ['少掉的 [[H2S]] 沒有消失，它變成 [[HS-]] 和 [[S^2-]] 了，加回來剛好補齊。', '', 'S 不會憑空多出來。三種加起來不可能超過放進去的量。']},
 {q: '0.1 M 的 [[H3PO4]]，含 P 的粒子有 [[H3PO4]]、[[H2PO4-]]、[[HPO4^2-]]、[[PO4^3-]]。質量平衡怎麼寫？', col: 1,
  o: ['四種直接相加', '帶 2− 的乘 2、帶 3− 的乘 3 再加', '後兩種太少，只加前兩種'], a: 0,
  w: '每個粒子裡都剛好 1 個 P，所以四種直接加。', h: ['', '乘電荷數是<b>電荷平衡</b>的做法（在數電）。質量平衡數的是 P，每個粒子都只有 1 個。', '質量平衡是「＝」，再少也要寫進去。「太少可以不管」是計算時取近似值才用的。']},
 {q: cc(R`0.1 M 的弱酸 [[H2A]]，用第一步算出 «H+» $=10^{-4}$ M。小明說：「它有兩個 H，所以 «H+» 應該是 $2\times10^{-4}$。」對嗎？`), col: 1,
  o: ['對，兩個 H 都會丟', R`不對，第二顆幾乎沒人丟，還是 $10^{-4}$`], a: 1,
  w: cc(R`第二步多出來的球只有大約 $K_{a2}$ 那麼多，遠小於 $10^{-4}$。`), h: ['「手上有兩顆」不等於「丟了兩顆」。弱酸連第一顆都只有少數人丟。', '']},
]);
})();
