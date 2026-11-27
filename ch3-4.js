(() => {
'use strict';
const anim = (dur, cb, ease = 'easeInOut') => new Promise(r => { if (reduce) { cb(1); r(); } else Motion.animate(0, 1, {duration: dur, ease, onUpdate: cb, onComplete: () => { cb(1); r(); }}); });
// 可以重寫內容的 SVG 文字
const slot = (p, x, y, at = {}) => { const g = el('g', {}, p); let cur = ''; return {g, set(s, a2 = {}) { if (s === cur && !Object.keys(a2).length) return; cur = s; g.innerHTML = ''; if (s) st(g, x, y, s, {...at, ...a2}); }}; };
const sci = v => { const [m, e] = v.toExponential(1).split('e'); return `${m}\\times10^{${+e}}`; };

// ── 題型 A：分類小工具 ──
(() => {
  const D = [
    ['NaHCO3', 1, '[[HCO3-]] 的 H 接在 O 上，還掉得下來（碳酸只換掉一個 H）→ <b>酸式鹽</b>。'],
    ['Na2HPO3', 4, '剩下的 H 接在 <b>P</b> 上，掉不下來（[[H3PO3]] 是二質子酸，兩個都換完了）→ <b>正鹽</b>。'],
    ['NaH2PO2', 4, '兩個 H 都接在 <b>P</b> 上（[[H3PO2]] 是單質子酸，唯一的一個已經換掉）→ <b>正鹽</b>。'],
    ['NH4Cl', 4, 'H 是 [[NH4+]] 陽離子的一部分，接在 N 上，不是「還沒換掉的酸的 H」→ <b>正鹽</b>。'],
    ['NaH2PO4', 1, '磷酸三個 H 只換掉一個，還有兩個掉得下來 → <b>酸式鹽</b>。'],
    ['Ca(OH)Cl', 2, '[[Ca(OH)2]] 的兩個 OH 只換掉一個，還留一個 OH → <b>鹼式鹽</b>。'],
    ['KAl(SO4)2', 3, '有 [[K+]] 和 [[Al^3+]] 兩種陽離子（明礬）→ <b>複鹽</b>。'],
    ['[Ag(NH3)2]Cl', 0, '有中括號，裡面是錯離子 [[[Ag(NH3)2]+]] → <b>錯鹽</b>。']];
  const lis = $$('#w1 li'), box = $('#c0'); let run = 0;
  D.forEach((d, i) => { const b = h('button', '', tex(`\\ce{${d[0]}}`), box); b.onclick = () => go(i, b); });
  const go = async (i, b) => {
    const my = ++run, d = D[i]; onOnly(box, b); $('#f0').innerHTML = tex(`\\ce{${d[0]}}`, true); $('#s0').innerHTML = '';
    lis.forEach(l => l.classList.remove('on', 'hit'));
    for (let k = 0; k <= d[1]; k++) { if (my !== run) return; lis.forEach((l, j) => l.classList.toggle('on', j === k)); if (k < d[1]) await wait(.45); }
    lis[d[1]].classList.add('hit'); $('#s0').innerHTML = md(d[2]);
  };
  go(0, box.firstChild);
})();

// ── 題型 B-1：離子放進水裡 ──
(() => {
  const s = $('#g1'), IX = 92, WX = 268, Y = 80;
  const SC = [
    {a: 'F^{-}', a2: 'HF', w2: 'OH^{-}', dir: 1, la: '弱酸 HF 留下來的', la2: '變回 HF', lw2: '多出 OH⁻ → 鹼性', col: C.b, eq: R`\ce{F- + H2O <=> HF + OH-}`,
     pre: '[[HF]] 是<b>弱酸</b>，所以 [[F-]] 很想把球接回來。', post: '[[F-]] 把水的球（[[H+]]）<b class="cb">搶走</b>，水只剩 [[OH-]] → 溶液<b class="cb">鹼性</b>。<br>不過只有一小部分 [[F-]] 搶得到，所以是<b>弱</b>鹼性。'},
    {a: 'Cl^{-}', dir: 0, la: '強酸 HCl 留下來的', la2: '還是 Cl⁻', lw2: '水沒變 → 中性', col: C.mu, eq: R`\ce{Cl- + H2O ->}\ \text{不反應}`,
     pre: '[[HCl]] 是<b>強酸</b>，很想把球丟掉，所以 [[Cl-]] 完全不想接球。', post: '[[Cl-]] <b>搶不走</b>水的球。水沒有變 → 這個離子是<b>中性</b>的，不水解。'},
    {a: 'NH_{4}^{+}', a2: 'NH_{3}', w2: 'H_{3}O^{+}', dir: -1, la: '弱鹼 NH₃ 接了球變成的', la2: '變回 NH₃', lw2: '多出 H₃O⁺ → 酸性', col: C.r, eq: R`\ce{NH4+ + H2O <=> NH3 + H3O+}`,
     pre: '[[NH3]] 是<b>弱鹼</b>，接球接得不牢，所以 [[NH4+]] 手上的球會掉。', post: '[[NH4+]] 把球<b class="cr">丟給水</b>，水變成 [[H3O+]] → 溶液<b class="cr">酸性</b>。<br>一樣只有一小部分會丟，所以是<b>弱</b>酸性。'}];
  const boxA = el('rect', {x: IX - 60, y: Y - 32, width: 120, height: 64, rx: 14, fill: '#fff', stroke: C.ink, 'stroke-width': 2}, s);
  const boxW = el('rect', {x: WX - 60, y: Y - 32, width: 120, height: 64, rx: 14, fill: '#eef6fb', stroke: C.b, 'stroke-width': 2}, s);
  const big = {style: 'font-size:24px;font-weight:700'}, sm = {style: `font-size:14px;fill:${C.mu}`};
  const tA = slot(s, IX, Y + 9, big), tW = slot(s, WX, Y + 9, big), lA = slot(s, IX, Y + 58, sm), lW = slot(s, WX, Y + 58, sm);
  const note = slot(s, 180, Y - 44, {style: `font-size:15px;font-weight:700;fill:${C.r}`});
  const ball = el('g', {opacity: 0}, s); el('circle', {r: 15, fill: C.r, stroke: '#fff', 'stroke-width': 3, style: 'filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))'}, ball); st(ball, 0, 5, 'H^{+}', {style: 'fill:#fff;font-weight:700;font-size:13px'});
  let m = 0, run = 0;
  const reset = () => {
    run++; const c = SC[m]; onOnly($('#b1'), $(`#b1 [data-m="${m}"]`));
    tA.set(c.a); tW.set('H_{2}O'); lA.set(c.la); lW.set('水'); note.set(''); ball.setAttribute('opacity', 0);
    set(boxA, {stroke: C.ink, fill: '#fff', transform: ''}); set(boxW, {stroke: C.b, fill: '#eef6fb'});
    $('#f1').innerHTML = ''; $('#s1').innerHTML = md(c.pre); $('#p1').disabled = false; $('#p1').textContent = '▶ 放進水裡';
  };
  const at = (x, y) => ball.setAttribute('transform', `translate(${x} ${y})`);
  $('#p1').onclick = async () => {
    reset(); const my = run, c = SC[m]; $('#p1').disabled = true; ball.setAttribute('opacity', 1);
    const x0 = c.dir < 0 ? IX + 62 : WX - 62, x1 = c.dir < 0 ? WX - 62 : IX + 62;
    if (c.dir) {
      await anim(1.1, t => { if (my === run) at(lerp(x0, x1, t), Y - Math.sin(t * Math.PI) * 42); });
      if (my !== run) return;
      ball.setAttribute('opacity', 0); tA.set(c.a2); tW.set(c.w2); lA.set(c.la2); lW.set(c.lw2, {style: `font-size:14.5px;font-weight:700;fill:${c.col}`});
      set(boxW, {stroke: c.col, fill: c.dir > 0 ? C.bl : C.rl});
    } else {
      await anim(1.3, t => { if (my !== run) return; const k = Math.sin(t * Math.PI); at(lerp(x0, x0 - 34, k), Y - k * 14); boxA.setAttribute('transform', `translate(${Math.sin(t * 22) * 3 * k} 0)`); }, 'linear');
      if (my !== run) return;
      ball.setAttribute('opacity', 0); note.set('✗ 搶不走'); lA.set(c.la2); lW.set(c.lw2);
    }
    $('#f1').innerHTML = tex(c.eq, true); $('#s1').innerHTML = md(c.post); $('#p1').disabled = false; $('#p1').textContent = '↺ 再看一次';
  };
  $$('#b1 button').forEach(b => b.onclick = () => { m = +b.dataset.m; reset(); });
  reset();
})();

// ── 題型 B-2：鹽的酸鹼性判斷器 ──
(() => {
  const s = $('#g2');
  const CAT = [
    {m: 'Na+', k: 'Na', i: 'Na^{+}', q: 1, src: 'NaOH', strong: 1},
    {m: 'K+', k: 'K', i: 'K^{+}', q: 1, src: 'KOH', strong: 1},
    {m: 'Ba^2+', k: 'Ba', i: 'Ba^{2+}', q: 2, src: 'Ba(OH)_{2}', strong: 1},
    {m: 'NH4+', k: 'NH_{4}', i: 'NH_{4}^{+}', q: 1, p: 1, src: 'NH_{3}', strong: 0},
    {m: 'Al^3+', k: 'Al', i: 'Al^{3+}', q: 3, src: 'Al(OH)_{3}', strong: 0},
    {m: 'Cu^2+', k: 'Cu', i: 'Cu^{2+}', q: 2, src: 'Cu(OH)_{2}', strong: 0}];
  const ANI = [
    {m: 'Cl-', k: 'Cl', i: 'Cl^{-}', q: 1, src: 'HCl', strong: 1},
    {m: 'NO3-', k: 'NO_{3}', i: 'NO_{3}^{-}', q: 1, p: 1, src: 'HNO_{3}', strong: 1},
    {m: 'SO4^2-', k: 'SO_{4}', i: 'SO_{4}^{2-}', q: 2, p: 1, src: 'H_{2}SO_{4}', strong: 1},
    {m: 'CH3COO-', k: 'CH_{3}COO', i: 'CH_{3}COO^{-}', q: 1, p: 1, ac: 1, src: 'CH_{3}COOH', strong: 0, kb: R`5.6\times10^{-10}`, v: 0},
    {m: 'F-', k: 'F', i: 'F^{-}', q: 1, src: 'HF', strong: 0, kb: R`1.4\times10^{-11}`, v: -1},
    {m: 'CN-', k: 'CN', i: 'CN^{-}', q: 1, p: 1, src: 'HCN', strong: 0, kb: R`2.0\times10^{-5}`, v: 1},
    {m: 'CO3^2-', k: 'CO_{3}', i: 'CO_{3}^{2-}', q: 2, p: 1, src: 'H_{2}CO_{3}', strong: 0, kb: R`1.8\times10^{-4}`, v: 1}];
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const part = (o, n) => n === 1 ? o.k : o.p ? `(${o.k})_{${n}}` : `${o.k}_{${n}}`;
  const formula = (c, a) => { const g = gcd(c.q, a.q), nc = a.q / g, na = c.q / g; return a.ac ? part(a, na) + part(c, nc) : part(c, nc) + part(a, na); };
  const LX = 90, RX = 270, big = {style: 'font-size:21px;font-weight:700'}, sm = {style: `font-size:13.5px;fill:${C.mu}`};
  const salt = slot(s, 180, 26, {style: 'font-size:23px;font-weight:700'});
  const gc = el('g', {}, s), ga = el('g', {}, s), tc = slot(gc, 0, 0, big), ta = slot(ga, 0, 0, big);
  const info = el('g', {opacity: 0}, s);
  st(info, LX, 98, '＋OH^{−}　↓ 它的鹼是', sm); st(info, RX, 98, '＋H^{+}　↓ 它的酸是', sm);
  const pc = slot(info, LX, 123, {style: 'font-size:18px;font-weight:700'}), pa = slot(info, RX, 123, {style: 'font-size:18px;font-weight:700'});
  const tag = x => { const r = el('rect', {x: x - 34, y: 132, width: 68, height: 23, rx: 11.5}, info); return {r, t: slot(info, x, 149, {style: 'font-size:14px;font-weight:700;fill:#fff'})}; };
  const gcT = tag(LX), gaT = tag(RX), ec = slot(info, LX, 173, sm), ea = slot(info, RX, 173, sm);
  [[30, C.rl, '酸性', C.r], [130, '#e6e9ec', '中性', C.ink], [230, C.bl, '鹼性', C.b]].forEach(([x, f, t, c]) => { el('rect', {x, y: 196, width: 100, height: 26, fill: f, stroke: '#fff'}, s); st(s, x + 50, 214, t, {style: `font-size:15px;font-weight:700;fill:${c}`}); });
  const ptr = el('path', {d: 'M-10 -14h20l-10 13z', fill: C.ink, opacity: 0}, s);
  let ci = 3, ai = 0, run = 0, px = 180;
  ptr.setAttribute('transform', 'translate(180 196)'); set(gc, {opacity: 0}); set(ga, {opacity: 0});
  const go = async () => {
    const my = ++run, c = CAT[ci], a = ANI[ai];
    onOnly($('#cc'), $('#cc').children[ci]); onOnly($('#ca'), $('#ca').children[ai]);
    salt.set(formula(c, a)); tc.set(c.i, {style: big.style + `;fill:${C.w}`}); ta.set(a.i, {style: big.style + `;fill:${C.h}`});
    info.setAttribute('opacity', 0); $('#s2').innerHTML = '把鹽拆開…';
    pc.set(c.src); pa.set(a.src);
    for (const [T, o, w] of [[gcT, c, '鹼'], [gaT, a, '酸']]) { T.r.setAttribute('fill', o.strong ? C.g : C.w); T.t.set((o.strong ? '強' : '弱') + w); }
    ec.set(c.strong ? '不水解' : '水解 → 多出 H^{+}', c.strong ? {} : {style: `font-size:13.5px;font-weight:700;fill:${C.r}`});
    ea.set(a.strong ? '不水解' : '水解 → 多出 OH^{−}', a.strong ? {} : {style: `font-size:13.5px;font-weight:700;fill:${C.b}`});
    await anim(.7, t => { if (my !== run) return; gc.setAttribute('transform', `translate(${lerp(180, LX, t)} ${lerp(30, 72, t)})`); ga.setAttribute('transform', `translate(${lerp(180, RX, t)} ${lerp(30, 72, t)})`); set(gc, {opacity: t}); set(ga, {opacity: t}); });
    if (my !== run) return;
    await anim(.45, t => { if (my === run) info.setAttribute('opacity', t); });
    if (my !== run) return;
    let v, say;
    if (c.strong && a.strong) { v = 0; say = '強鹼＋強酸生的鹽：兩個離子<b>都不水解</b> → <b>中性</b>。'; }
    else if (c.strong) { v = 1; say = `陰離子是<b>弱酸</b>留下來的，會搶水的球，多出 [[OH-]] → <b class="cb">鹼性</b>。<br>誰強聽誰的：<b>鹼強</b> → 鹼性。`; }
    else if (a.strong) { v = -1; say = `陽離子是<b>弱鹼</b>留下來的，會水解，多出 [[H+]] → <b class="cr">酸性</b>。<br>誰強聽誰的：<b>酸強</b> → 酸性。`; }
    else if (c.k === 'NH_{4}') { v = a.v; say = `兩邊都弱，要比 K：[[NH4+]] 的 $K_a=5.6\\times10^{-10}$，[[${a.m}]] 的 $K_b=${a.kb}$。<br>${v < 0 ? '$K_a$ 大 → <b class="cr">酸性</b>。' : v > 0 ? '$K_b$ 大 → <b class="cb">鹼性</b>。' : '剛好一樣大 → <b>中性</b>（只有這個特例）。'}`; }
    else { v = null; say = '兩邊都弱，要有 $K_a$、$K_b$ 才能比。這個組合高中不考（有些在水裡還會沉澱），換一個試試。'; }
    $('#s2').innerHTML = md(say);
    if (v === null) { ptr.setAttribute('opacity', 0); return; }
    const x0 = px, x1 = 180 + v * 100; px = x1; ptr.setAttribute('opacity', 1);
    await anim(.5, t => { if (my === run) ptr.setAttribute('transform', `translate(${lerp(x0, x1, t)} 196)`); });
  };
  CAT.forEach((c, i) => { h('button', '', tex(`\\ce{${c.m}}`), $('#cc')).onclick = () => { ci = i; go(); }; });
  ANI.forEach((a, i) => { h('button', '', tex(`\\ce{${a.m}}`), $('#ca')).onclick = () => { ai = i; go(); }; });
  go();
})();

// ── 題型 C：酸式鹽，丟球 vs 搶球 ──
(() => {
  const s = $('#g3'), Kw = 1e-14;
  const ION = [
    {m: 'HSO4-', ka: 1.0e-2, ka1: 0, up: 'H2SO4'}, {m: 'HC2O4-', ka: 5.3e-5, ka1: 5.4e-2, up: 'H2C2O4'}, {m: 'H2PO4-', ka: 6.2e-8, ka1: 7.5e-3, up: 'H3PO4'},
    {m: 'HPO4^2-', ka: 4.8e-13, ka1: 6.2e-8, up: 'H2PO4-'}, {m: 'HCO3-', ka: 5.6e-11, ka1: 4.3e-7, up: 'H2CO3'}, {m: 'HS-', ka: 1.2e-14, ka1: 1.0e-7, up: 'H2S'}];
  const len = k => k ? Math.max(6, (Math.log10(k) + 15) / 14 * 150) : 0;
  const stx = v => { const [m, e] = v.toExponential(1).split('e'); return `${m}×10^{${+e}}`.replace('-', '−'); };
  st(s, 92, 20, '再丟球（當酸）', {style: `font-weight:700;fill:${C.r}`}); st(s, 268, 20, '搶球（當鹼）', {style: `font-weight:700;fill:${C.b}`});
  const bl = el('rect', {y: 32, height: 30, fill: C.rl, stroke: C.r, 'stroke-width': 1.5}, s), br = el('rect', {x: 180, y: 32, height: 30, fill: C.bl, stroke: C.b, 'stroke-width': 1.5}, s);
  el('path', {d: 'M180 26V70', stroke: C.ink, 'stroke-width': 2}, s);
  const tl = slot(s, 92, 86, {style: 'font-size:15px'}), tr = slot(s, 268, 86, {style: 'font-size:15px'});
  el('path', {d: 'M30 122H330', stroke: '#9aa5b0', 'stroke-width': 4, 'stroke-linecap': 'round'}, s); el('path', {d: 'M180 112v20', stroke: C.ink, 'stroke-width': 2, 'stroke-dasharray': '3 3'}, s);
  const ball = el('g', {}, s); el('circle', {r: 15, fill: C.r, stroke: '#fff', 'stroke-width': 3, style: 'filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))'}, ball); st(ball, 0, 5, 'H^{+}', {style: 'fill:#fff;font-weight:700;font-size:13px'});
  const win = slot(s, 180, 162, {style: 'font-size:16px;font-weight:700'});
  let cur = {l: 0, r: 0, x: 180}, run = 0;
  const draw = o => { set(bl, {x: 180 - o.l, width: o.l}); set(br, {width: o.r}); ball.setAttribute('transform', `translate(${o.x} 122)`); };
  const go = async m => {
    const my = ++run, d = ION[m], kb = d.ka1 ? Kw / d.ka1 : 0, acid = d.ka > kb, a = {...cur}, b = {l: len(d.ka), r: len(kb), x: acid ? 105 : 255};
    onOnly($('#b3'), $(`#b3 [data-m="${m}"]`));
    tl.set(`K_{a} = ${stx(d.ka)}`); tr.set(kb ? `K_{b} = ${stx(kb)}` : 'K_{b} ≈ 0'); win.set('');
    $('#f3').innerHTML = tex(kb ? `K_b=\\frac{10^{-14}}{${sci(d.ka1)}}=${sci(kb)}` : R`\ce{H2SO4}\ \text{是強酸}\Rightarrow K_b\approx0`, true);
    $('#s3').innerHTML = md((kb ? `搶到球會變成 [[${d.up}]]，所以 $K_b$ 用 [[${d.up}]] 的 $K_a=${sci(d.ka1)}$ 去除。<br>` : '搶到球會變成 [[H2SO4]]，可是強酸根本留不住球，所以 [[HSO4-]] 完全不搶。<br>') + (acid ? `丟球的 $K_a$ 比較大 → 多出來的是 [[H+]] → [[${d.m}]] 是<b class="cr">酸性</b>。` : `搶球的 $K_b$ 比較大 → 多出來的是 [[OH-]] → [[${d.m}]] 是<b class="cb">鹼性</b>。`));
    await anim(.7, t => { if (my !== run) return; cur = {l: lerp(a.l, b.l, t), r: lerp(a.r, b.r, t), x: lerp(a.x, b.x, t)}; draw(cur); });
    if (my !== run) return;
    win.set(acid ? '← 丟球贏：酸性' : '搶球贏：鹼性 →', {x: acid ? 105 : 255, style: `font-size:16px;font-weight:700;fill:${acid ? C.r : C.b}`});
  };
  $$('#b3 button').forEach(b => b.onclick = () => go(+b.dataset.m));
  draw(cur); go(4);
})();

// ── 題型 D：水解 pH 計算 ──
stepper('#st4', [
  {h: '誰會水解？', t: R`\ce{CH3COONa -> Na+ + CH3COO-}`, s: '[[Na+]] 是強鹼留下來的，不水解。<br>[[CH3COO-]] 是<b>弱酸</b>留下來的，會搶水的球 → 溶液會是<b class="cb">鹼性</b>。先知道答案應該 &gt; 7。'},
  {h: '寫出水解的式子', t: R`\ce{CH3COO- + H2O <=> CH3COOH + OH-}`, s: '搶到球變回 [[CH3COOH]]，水剩下 [[OH-]]。'},
  {h: '把 $K_a$ 換成 $K_b$', t: R`K_b=\frac{K_w}{K_a}=\frac{10^{-14}}{10^{-5}}=10^{-9}`, s: '題目給的是 [[CH3COOH]] 的 $K_a$。現在反應的是它的共軛鹼 [[CH3COO-]]，要用 $K_b$。'},
  {h: '列式（和弱鹼一樣）', t: R`K_b=\frac{[\ce{CH3COOH}][\ce{OH-}]}{[\ce{CH3COO-}]}=\frac{x\cdot x}{0.1-x}\approx\frac{x^2}{0.1}`, s: '設搶到球的有 $x$ M。$K_b$ 很小，$x$ 比 0.1 小很多，所以 $0.1-x\\approx0.1$。'},
  {h: '解出 $[\\ce{OH-}]$', t: R`x=\sqrt{0.1\times10^{-9}}=\sqrt{10^{-10}}=10^{-5}\ \text{M}`, s: '這個 $x$ 是 $[\\ce{OH-}]$，<b>不是</b> $[\\ce{H+}]$。'},
  {h: '換成 pH', t: R`\text{pOH}=5\ \Rightarrow\ \text{pH}=14-5=9`, s: '<b>答：pH = 9。</b>大於 7，和第 1 步的預測一樣。'}]);

// ── 課本題目 ──
const Q = [
{id: '範例1', pg: 142, tag: '命名＋分類（填表）', q: '完成下表：寫出名稱或化學式，並判斷是哪一類鹽。<br>① [[CH3COONH4]]　② 草酸氫鈉（乙二酸氫鈉）　③ [[NaH2PO4]]　④ [[NaH2PO2]]　⑤ 氯化氫氧鈣　⑥ [[KCr(SO4)2]]',
 steps: [
  {h: '① [[CH3COONH4]]', s: '從後面往前唸：[[NH4+]] 銨、[[CH3COO-]] 醋酸根 → <b>醋酸銨</b>（乙酸銨）。<br>H 都接在 C 或 N 上，沒有掉得下來的 H，也沒有 OH → <b>正鹽</b>。'},
  {h: '② 草酸氫鈉 → 寫化學式', s: '草酸是 [[H2C2O4]]（二質子酸）。「氫鈉」＝留一個 H、一個換成 Na → [[NaHC2O4]]。<br>還有一個掉得下來的 H → <b>酸式鹽</b>。'},
  {h: '③④ 兩個長得很像的', s: '③ [[NaH2PO4]]：磷酸 [[H3PO4]] 是<b>三</b>質子酸，只換掉 1 個，還有 2 個 → 磷酸<b>二氫</b>鈉，<b>酸式鹽</b>。<br>④ [[NaH2PO2]]：異次磷酸 [[H3PO2]] 是<b>單</b>質子酸，唯一的 1 個已經換掉；剩下 2 個 H 接在 P 上掉不下來 → 異次磷酸鈉，<b>正鹽</b>。'},
  {h: '⑤ 氯化氫氧鈣 → 寫化學式', s: '從名字倒著寫：鈣 [[Ca^2+]]、氫氧 [[OH-]]、氯 [[Cl-]]。電荷 $+2-1-1=0$ → [[Ca(OH)Cl]]。<br>還留一個 OH → <b>鹼式鹽</b>。'},
  {h: '⑥ [[KCr(SO4)2]]', s: '有 [[K+]]、[[Cr^3+]] <b>兩種陽離子</b> → <b>複鹽</b>。<br>從後面往前唸：硫酸根 → 鉻 → 鉀 → <b>硫酸鉻鉀</b>。<br>（檢查電荷：$+1+3=+4$，兩個 [[SO4^2-]] 是 $-4$，對。）'}],
 ans: '① 醋酸銨、正鹽　② [[NaHC2O4]]、酸式鹽　③ 磷酸二氫鈉、酸式鹽　④ 異次磷酸鈉、正鹽　⑤ [[Ca(OH)Cl]]、鹼式鹽　⑥ 硫酸鉻鉀、複鹽',
 trap: '④ 看到 [[NaH2PO2]] 有 H 就寫酸式鹽、名字寫成「異次磷酸二氫鈉」。這兩個 H 掉不下來，名字裡不用寫出來。'},
{id: '類題1-1', pg: 142, tag: '化學式→名字', q: '寫出名稱：(1) [[MgSO4]]　(2) [[NaHSO3]]　(3) [[CuI]]　(4) [[Bi(OH)2NO3]]　(5) [[NaH2PO3]]　(6) [[Na2HPO4]]',
 steps: [
  {h: '(1)(3) 正鹽：陰離子＋「化」或「酸」＋金屬', s: '(1) 硫酸根＋鎂 → <b>硫酸鎂</b>。<br>(3) [[I-]] 是 $-1$，所以 Cu 是 $+1$。銅有 $+1$、$+2$，$+1$ 是低的 → 碘化<b>亞</b>銅。'},
  {h: '(2)(5)(6) 有 H 的：把「氫」唸出來', s: '(2) [[HSO3-]]：亞硫酸根帶一個 H → <b>亞硫酸氫鈉</b>。<br>(5) [[H3PO3]] 是二質子酸，換掉 1 個、還剩 1 個掉得下來的 H → <b>異亞磷酸氫鈉</b>（另一個 H 在 P 上，不唸）。<br>(6) 磷酸根 → 一個氫 → 兩個鈉 → <b>磷酸氫二鈉</b>。'},
  {h: '(4) 有 OH 的：把「氫氧」唸出來', s: '硝酸根 → 兩個氫氧 → 鉍 → <b>硝酸二氫氧鉍</b>。'}],
 ans: '(1) 硫酸鎂　(2) 亞硫酸氫鈉　(3) 碘化亞銅　(4) 硝酸二氫氧鉍　(5) 異亞磷酸氫鈉　(6) 磷酸氫二鈉'},
{id: '類題1-2', pg: 142, tag: '分類', q: '依正鹽、酸式鹽、鹼式鹽、複鹽、錯鹽分類：<br>(1) [[NaHCO3]]　(2) [[Fe(NH4)2(SO4)2]]　(3) [[Bi(OH)2NO3]]　(4) [[NH4CN]]　(5) [[Na2HPO3]]　(6) [[[Ag(NH3)2]Cl]]',
 steps: [
  {h: '照順序問四個問題', s: '有 [ ] 嗎？→ 還有掉得下來的 H 嗎？→ 有 OH 嗎？→ 有兩種陽離子嗎？→ 都沒有就是正鹽。'},
  {h: '一眼看得出來的', s: '(6) 有中括號 → <b>錯鹽</b>。<br>(1) [[HCO3-]] 還有一個掉得下來的 H → <b>酸式鹽</b>。<br>(3) 還有 OH → <b>鹼式鹽</b>。<br>(2) 有 [[Fe^2+]] 和 [[NH4+]] 兩種陽離子 → <b>複鹽</b>。'},
  {h: '兩個陷阱：(4)(5)', s: '(4) [[NH4CN]]：H 是 [[NH4+]] 的一部分，接在 N 上，不是酸沒換完的 H → <b>正鹽</b>。<br>(5) [[Na2HPO3]]：[[H3PO3]] 是<b>二</b>質子酸，兩個都換成 Na 了；剩下的 H 接在 P 上 → <b>正鹽</b>。'}],
 ans: '(1) 酸式鹽　(2) 複鹽　(3) 鹼式鹽　(4) 正鹽　(5) 正鹽　(6) 錯鹽',
 trap: '(4)(5) 看到化學式裡有 H 就寫酸式鹽。'},
{id: 'EZ核心試', pg: 143, tag: 'Ka ↔ Kb', q: '25 °C 時，[[CH3COOH]] 的 $K_a=1.0\\times10^{-5}$，求 [[CH3COO-]] 的 $K_b$。',
 steps: [
  {h: '它們是一對共軛酸鹼嗎？', s: '[[CH3COOH]] 和 [[CH3COO-]] 只差一個 [[H+]] → 是。所以可以用 $K_a\\times K_b=K_w$。'},
  {h: '代進去', t: R`K_b=\frac{K_w}{K_a}=\frac{1.0\times10^{-14}}{1.0\times10^{-5}}=1.0\times10^{-9}`, s: '25 °C 的 $K_w=1.0\\times10^{-14}$。'}],
 ans: '$K_b=1.0\\times10^{-9}$'},
{id: '範例2', pg: 147, tag: '鹽的酸鹼性', q: '濃度都是 0.1 M 的下列水溶液，何者呈<b>酸性</b>？',
 o: ['(A) [[NaBr]]　(B) [[CH3COONa]]　(C) [[NH4Cl]]　(D) [[NaHS]]　(E) [[Na2CO3]]'],
 steps: [
  {h: '每個鹽都拆成兩個離子，找來源', s: '陽離子全部是 [[Na+]]（強鹼 [[NaOH]]，不水解），只有 (C) 是 [[NH4+]]（弱鹼）。所以重點看<b>陰離子</b>。'},
  {h: '(A)(B)(E)：正鹽', s: '(A) [[Br-]] ← [[HBr]] 強酸。強酸＋強鹼 → <b>中性</b>。<br>(B) [[CH3COO-]] ← 醋酸，弱酸。弱酸＋強鹼 → <b class="cb">鹼性</b>。<br>(E) [[CO3^2-]] ← 碳酸，弱酸。弱酸＋強鹼 → <b class="cb">鹼性</b>。'},
  {h: '(C)：正鹽', s: '[[NH4+]] ← 氨，弱鹼；[[Cl-]] ← [[HCl]] 強酸。強酸＋弱鹼 → <b class="cr">酸性</b>。'},
  {h: '(D)：酸式鹽', s: '[[HS-]] 是要背的三個鹼性酸式根之一（[[HCO3-]]、[[HS-]]、[[HPO4^2-]]）：搶球的 $K_b=K_w\\div K_{a1}=10^{-7}$，比再丟球的 $K_{a2}=1.2\\times10^{-14}$ 大很多 → <b class="cb">鹼性</b>。'}],
 ans: '(C)', trap: '(D) 看到 [[NaHS]] 是酸式鹽就選它。酸式鹽不一定是酸性。'},
{id: '類題2-1', pg: 147, tag: '分類＋酸鹼性（多選）', q: '下列哪些是<b>正鹽</b>，而且水溶液呈<b>酸性</b>？',
 o: ['(A) [[Ba(NO3)2]]　(B) [[NaH2PO4]]　(C) [[KHCO3]]　(D) [[NH4NO3]]　(E) [[AlCl3]]'],
 steps: [
  {h: '兩個條件都要符合', s: '①是正鹽　②酸性。先用①刪掉一些。'},
  {h: '條件①：是不是正鹽', s: '(B) [[H2PO4-]]、(C) [[HCO3-]] 都還有掉得下來的 H → 酸式鹽，<b class="cr">刪掉</b>。<br>（(B) 的水溶液其實是酸性，但它不是正鹽。）<br>(A)(D)(E) 是正鹽。'},
  {h: '條件②：剩下三個的酸鹼性', s: '(A) [[Ba^2+]] ← [[Ba(OH)2]] 強鹼；[[NO3-]] ← [[HNO3]] 強酸 → 中性。<b class="cr">不選</b><br>(D) [[NH4+]] ← 氨，弱鹼；[[NO3-]] ← 強酸 → <b class="cr">酸性</b>。<b class="cg">選</b><br>(E) [[Al^3+]] ← [[Al(OH)3]] 弱鹼；[[Cl-]] ← 強酸 → <b class="cr">酸性</b>。<b class="cg">選</b>'}],
 ans: '(D)(E)', trap: '(B) 只看到「酸性」就選。題目還要求是正鹽。'},
{id: '單元練習1', pg: 148, tag: '分類', q: '下列何者為<b>正鹽</b>？',
 o: ['(A) [[KHSO4]]　(B) [[(NH4)2CO3]]　(C) [[Na2HPO4]]　(D) [[Cu(OH)CH3COO]]　(E) [[NaKCO3]]'],
 steps: [
  {h: '照順序問', s: '(A) [[HSO4-]] 還有 H → 酸式鹽。<br>(C) [[HPO4^2-]]：磷酸三個 H 只換掉兩個，還有一個 → 酸式鹽。<br>(D) 還有 OH → 鹼式鹽。<br>(E) 有 [[Na+]]、[[K+]] 兩種陽離子 → 複鹽。'},
  {h: '(B)', s: '[[(NH4)2CO3]]：碳酸的兩個 H 都換成 [[NH4+]] 了。[[NH4+]] 裡的 H 接在 N 上不算 → <b class="cg">正鹽</b>。'}],
 ans: '(B)', trap: '把 (C) [[Na2HPO4]] 和正鹽 [[Na2HPO3]] 看錯。差一個 O：磷酸（三質子）和異亞磷酸（二質子）。'},
{id: '單元練習2', pg: 148, tag: '分類', q: '下列何組<b>依次</b>為正鹽、複鹽、錯鹽？',
 o: ['(A) [[NaHCO3]]、[[KAl(SO4)2]]、[[[Cr(NH3)4Cl2]Cl]]', '(B) [[ZnSO4]]、[[KCr(SO4)2]]、$\\ce{K4[Fe(CN)6]}$', '(C) [[NH4Cl]]、[[NaHSO4]]、[[Mg(HCO3)2]]', '(D) [[NaKCO3]]、[[[Pt(NH3)4]Cl2]]、[[Na2CO3]]', '(E) [[NaHSO4]]、[[NH4Cl]]、[[[Ag(NH3)2]Cl]]'],
 steps: [
  {h: '先看最好認的：第三個要有 [ ]', s: '錯鹽一定有中括號。(C) 的 [[Mg(HCO3)2]]、(D) 的 [[Na2CO3]] 沒有 → <b class="cr">刪掉 (C)(D)</b>。'},
  {h: '再看第一個要是正鹽', s: '(A) [[NaHCO3]]、(E) [[NaHSO4]] 都還有 H，是酸式鹽 → <b class="cr">刪掉 (A)(E)</b>。'},
  {h: '檢查剩下的 (B)', s: '[[ZnSO4]]：沒有 H、OH，一種陽離子 → 正鹽 ✓<br>[[KCr(SO4)2]]：[[K+]]、[[Cr^3+]] 兩種陽離子 → 複鹽 ✓<br>$\\ce{K4[Fe(CN)6]}$：有中括號 → 錯鹽 ✓'}],
 ans: '(B)'},
{id: '單元練習3', pg: 148, tag: '粒子濃度比較', q: '0.1 M [[NaF]] 水溶液中，何種粒子的濃度<b>最大</b>？',
 o: ['(A) [[Na+]]　(B) [[F-]]　(C) [[HF]]　(D) [[OH-]]　(E) [[H+]]'],
 steps: [
  {h: '先讓鹽完全分開', t: R`\ce{NaF -> Na+ + F-}`, s: '鹽是強電解質，全部分開。一開始 [[Na+]]、[[F-]] 都是 0.1 M。'},
  {h: '誰會水解？', t: R`\ce{F- + H2O <=> HF + OH-}`, s: '[[Na+]] 不水解 → <b>一直是 0.1 M</b>。<br>[[F-]] 是弱酸 [[HF]] 留下來的，有<b>一小部分</b>搶到球變成 [[HF]] → 比 0.1 M <b>少一點點</b>。'},
  {h: '排大小', s: '[[HF]]、[[OH-]] 是水解才出現的，只有一點點（約 $10^{-6}$ M）；溶液是鹼性，[[H+]] 更少。<br>[[Na+]] &gt; [[F-]] &gt; [[OH-]] &gt; [[HF]] &gt; [[H+]]'}],
 ans: '(A)', trap: '以為 [[Na+]] 和 [[F-]] 一樣多就不知道選哪個。會水解的那個離子會少一點。'},
{id: '單元練習4', pg: 148, tag: '分類＋酸鹼性', q: '下列何者是<b>酸式鹽</b>，而且水溶液呈<b>酸性</b>？',
 o: ['(A) [[CaCl2]]　(B) [[NaHS]]　(C) [[KH2PO2]]　(D) [[K2HPO3]]　(E) [[NaHSO4]]'],
 steps: [
  {h: '條件①：是不是酸式鹽', s: '(A) 沒有 H → 正鹽。<br>(C) [[H3PO2]] 單質子酸，換完了 → <b>正鹽</b>。<br>(D) [[H3PO3]] 二質子酸，兩個都換完了 → <b>正鹽</b>。<br>(B) [[HS-]]、(E) [[HSO4-]] 還有掉得下來的 H → 酸式鹽。'},
  {h: '條件②：(B)(E) 的酸鹼性', s: '(B) [[HS-]]：要背的三個鹼性之一 → <b class="cb">鹼性</b>。<b class="cr">不選</b><br>(E) [[HSO4-]]：[[H2SO4]] 是強酸，所以 [[HSO4-]] 完全不搶球，只會再丟球（$K_a\\approx10^{-2}$）→ <b class="cr">酸性</b>。<b class="cg">選</b>'}],
 ans: '(E)', trap: '(C)(D) 是這一章最愛考的陷阱：化學式有 H，卻是正鹽。'},
{id: '單元練習5', pg: 148, tag: '同濃度比 pH', q: '已知 [[NH4+]] 的 $K_a=5.7\\times10^{-10}$，[[CH3COO-]] 的 $K_b=5.7\\times10^{-10}$，[[HSO4-]] 的 $K_a=1.3\\times10^{-2}$。<br>濃度都是 0.1 M：甲 [[CH3COONa]]、乙 [[NH4Cl]]、丙 [[CH3COONH4]]、丁 [[NH4HSO4]]。pH 由大到小？',
 o: ['(A) 丙＞甲＞乙＞丁　(B) 丙＞甲＞丁＞乙　(C) 甲＞丙＞丁＞乙', '(D) 甲＞丙＞乙＞丁　(E) 乙＞甲＞丙＞丁'],
 steps: [
  {h: '先分三堆', s: '甲：[[Na+]] 不水解，[[CH3COO-]] 水解 → <b class="cb">鹼性</b>。<br>乙：[[NH4+]] 水解，[[Cl-]] 不水解 → <b class="cr">酸性</b>。<br>丙：兩個都水解，$K_a=K_b$，一樣大 → <b>中性</b>。<br>丁：[[NH4+]]（酸性）＋ [[HSO4-]]（酸性）→ <b class="cr">酸性</b>。'},
  {h: '到這裡已經知道', s: '甲（鹼）＞ 丙（中）＞ 乙、丁（酸）。只剩 (D) 和 (C) 要分：<b>乙和丁誰比較酸？</b>'},
  {h: '酸性堆裡比 $K_a$', s: '乙只有 [[NH4+]] 在丟球，$K_a=5.7\\times10^{-10}$，很小。<br>丁除了 [[NH4+]]，還有 [[HSO4-]] 在丟球，$K_a=1.3\\times10^{-2}$，<b>大了幾千萬倍</b>。<br>→ 丁的 [[H+]] 多很多 → 丁的 pH 最小。'},
  {h: '用數字檢查（可以不算）', t: R`\begin{aligned}\text{甲：}&[\ce{OH-}]=\sqrt{0.1\times5.7\times10^{-10}}\\&\approx7.5\times10^{-6}\Rightarrow \text{pH}\approx8.9\\\text{乙：}&[\ce{H+}]\approx7.5\times10^{-6}\Rightarrow \text{pH}\approx5.1\\\text{丙：}&\text{pH}=7\\\text{丁：}&[\ce{H+}]\approx3\times10^{-2}\Rightarrow \text{pH}\approx1.5\end{aligned}`, s: '甲 8.9 ＞ 丙 7 ＞ 乙 5.1 ＞ 丁 1.5。'}],
 ans: '(D)', trap: '以為「兩個都水解」的丙一定最酸或最鹼。$K_a=K_b$ 時剛好抵消，是中性。'}
];
// 選項不要從中間斷行
Q.forEach(q => { if (q.o) q.o = q.o.map(s => !s.includes('　') ? s : s.split('　').map(x => `<span class="nb">${x}</span>`).join('　')); });
problems('#list', Q);
$('#jump').innerHTML = Q.map(q => `<a href="#q-${q.id}">${q.id}</a>`).join('');

mini('#try', [
 {q: '[[NH4NO3]] 的水溶液是？', o: ['酸性', '中性', '鹼性'], a: 0, w: '[[NH4+]] 來自弱鹼、[[NO3-]] 來自強酸 → 酸強 → 酸性。', h: ['', '拆開看：[[NH4+]] 是弱鹼留下來的，會水解。', '誰強聽誰的：[[HNO3]] 是強酸，氨是弱鹼。']},
 {q: '[[K2CO3]] 的水溶液是？', o: ['酸性', '中性', '鹼性'], a: 2, w: '[[K+]] 來自強鹼、[[CO3^2-]] 來自弱酸 → 鹼強 → 鹼性。', h: ['誰強聽誰的：[[KOH]] 是強鹼，碳酸是弱酸。', '[[CO3^2-]] 是弱酸留下來的，會搶水的球。', '']},
 {q: '[[Na2HPO3]] 是哪一種鹽？', o: ['正鹽', '酸式鹽'], a: 0, w: '[[H3PO3]] 是二質子酸，兩個都換完了；剩下的 H 在 P 上。', h: ['', '這個 H 接在 P 上，掉不下來。[[H3PO3]] 是幾質子酸？']},
 {q: '[[NaHSO3]]（酸式鹽）的水溶液是？', o: ['酸性', '鹼性'], a: 0, w: '鹼性的酸式根只有 [[HCO3-]]、[[HS-]]、[[HPO4^2-]] 三個，其他是酸性。', h: ['', '要背的三個鹼性：[[HCO3-]]、[[HS-]]、[[HPO4^2-]]。[[HSO3-]] 在裡面嗎？']},
 {q: '濃度相同，哪一個 pH 最大？（酸性 [[CH3COOH]] &gt; [[HCN]]）', o: ['[[NaCl]]', '[[NH4Cl]]', '[[CH3COONa]]', '[[NaCN]]'], col: 1, a: 3, w: '[[HCN]] 比醋酸弱 → [[CN-]] 搶球比 [[CH3COO-]] 兇 → [[OH-]] 最多。', h: ['[[NaCl]] 是中性。有沒有鹼性的？', '[[NH4Cl]] 是酸性，pH 最小。', '它是鹼性沒錯，可是還有一個更鹼的：酸愈弱，共軛鹼愈強。', '']}
]);
})();
