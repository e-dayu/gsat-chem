(() => {
'use strict';
const L10 = Math.log10, KA = 1.8e-5, PK = -L10(KA);
const sci = v => { let e = Math.floor(L10(v)), m = v / 10 ** e; if (m.toFixed(1) === '10.0') { m = 1; e++; } return `${m.toFixed(1)}\\times10^{${e}}`; };

// ── 純水 vs 緩衝溶液：各加一滴 ──
(() => {
  const s = $('#g1'), BX = [12, 192], BW = 156, BY = 34, BH = 150;
  const gr = el('linearGradient', {id: 'phg'}, el('defs', {}, s));
  [['0', '#e2504c'], ['.5', '#7fc98a'], ['1', '#5a63c9']].forEach(([o, c]) => el('stop', {offset: o, 'stop-color': c}, gr));
  const pos = (b, i) => [BX[b] + 22 + (i % 5) * 28, BY + 32 + Math.floor(i / 5) * 33];
  const GX = (b, p) => BX[b] + 8 + p * 10;
  const mk = BX.map((x, b) => {
    el('rect', {x: x + 2, y: BY + 10, width: BW - 4, height: BH - 4, rx: 8, fill: '#e9f4fa'}, s);
    el('path', {d: `M${x} ${BY}V${BY + BH}Q${x} ${BY + BH + 8} ${x + 8} ${BY + BH + 8}H${x + BW - 8}Q${x + BW} ${BY + BH + 8} ${x + BW} ${BY + BH}V${BY}`, fill: 'none', stroke: C.b, 'stroke-width': 2.5, 'stroke-linecap': 'round'}, s);
    st(s, x + BW / 2, 20, b ? '緩衝溶液 1 L' : '純水 1 L', {style: 'font-weight:700'});
    el('rect', {x: GX(b, 0), y: 212, width: 140, height: 9, rx: 4.5, fill: 'url(#phg)'}, s);
    [0, 7, 14].forEach(p => st(s, GX(b, p), 238, String(p), {style: `font-size:12.5px;fill:${C.mu}`})); st(s, GX(b, 3.5), 238, 'pH', {style: `font-size:12.5px;fill:${C.mu}`});
    return el('path', {d: 'M-7 -11h14l-7 11z', fill: C.ink, stroke: '#fff', 'stroke-width': 1.5}, s);
  });
  const gW = el('g', {}, s), gB = el('g', {}, s), gF = el('g', {}, s);
  const ORD = [0, 7, 14, 3, 11, 18, 5, 12, 9, 16, 1, 8, 15, 2, 10, 19, 4, 13, 6, 17], ORW = [6, 13, 2, 17, 9, 11, 4, 15, 0, 18];
  let n = 0, busy = false, shown = [7, PK];
  const pw = k => k > 0 ? -L10(.01 * k) : k < 0 ? 14 + L10(-.01 * k) : 7;
  const pb = k => k >= 10 ? -L10(Math.sqrt(KA * .2)) : k <= -10 ? 14 + L10(Math.sqrt(.2 * 1e-14 / KA)) : PK + L10((10 - k) / (10 + k));
  const gauge = () => { mk.forEach((m, b) => m.setAttribute('transform', `translate(${GX(b, shown[b])} 211)`)); $('#w1').textContent = shown[0].toFixed(2); $('#u1').textContent = shown[1].toFixed(2); };
  const draw = () => {
    gW.innerHTML = ''; gB.innerHTML = '';
    for (let k = 0; k < Math.abs(n); k++) { const [x, y] = pos(0, ORW[k]); el('circle', {cx: x, cy: y, r: 7, fill: n > 0 ? C.r : C.h}, gW); }
    ORD.forEach((i, k) => { const [x, y] = pos(1, i); el('circle', {cx: x, cy: y, r: 10, fill: '#fff', stroke: C.b, 'stroke-width': 2.5}, gB); if (k < 10 + n) el('circle', {cx: x + 8, cy: y - 8, r: 5.5, fill: C.r, stroke: '#fff', 'stroke-width': 1}, gB); });
    $('#q1').textContent = `${((10 + n) / 100).toFixed(2)}：${((10 - n) / 100).toFixed(2)}`;
    $('#w1').className = n ? 'cr' : ''; $('#u1').className = Math.abs(n) >= 10 ? 'cr' : 'cg';
    $('#h1').disabled = n >= 10; $('#o1').disabled = n <= -10;
    const a = Math.abs(n), w = pw(n).toFixed(2), u = pb(n).toFixed(2), mol = (a / 100).toFixed(2);
    $('#s1').innerHTML = md(!n ? '兩杯都還沒加。純水 pH 7；緩衝溶液裡 [[HA]] 和 [[A-]] 一樣多，pH＝p$K_a$＝4.74。'
      : n > 0 ? `一共加了 ${mol} mol [[HCl]]。<br><b>純水</b>：沒有人接球，[[H+]] 全留在水裡 → pH <b class="cr">${w}</b>。<br><b>緩衝</b>：${n >= 10 ? `<b class="cr">接球員 [[A-]] 用光了</b>，再加就擋不住了 → pH ${u}。` : `[[A-]] 把球接走變成 [[HA]] → pH 只變成 <b class="cg">${u}</b>。`}`
      : `一共加了 ${mol} mol [[NaOH]]。<br><b>純水</b>：[[OH-]] 全留在水裡 → pH <b class="cr">${w}</b>。<br><b>緩衝</b>：${n <= -10 ? `<b class="cr">備用球 [[HA]] 用光了</b>，再加就擋不住了 → pH ${u}。` : `[[HA]] 把球給 [[OH-]] 變成水，自己變成 [[A-]] → pH 只變成 <b class="cg">${u}</b>。`}`);
  };
  const settle = () => {
    draw(); const a = [...shown], b = [pw(n), pb(n)];
    if (reduce) { shown = b; gauge(); busy = false; return; }
    Motion.animate(0, 1, {duration: .5, ease: 'easeOut', onUpdate: t => { shown = [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; gauge(); }, onComplete: () => { shown = b; gauge(); busy = false; }});
  };
  const add = d => {
    if (busy || Math.abs(n + d) > 10) return; busy = true;
    const tw = d * n < 0 ? pos(0, ORW[Math.abs(n) - 1]) : pos(0, ORW[Math.abs(n)]);   // 純水：有相反的就中和掉一顆
    const tb = pos(1, ORD[d > 0 ? 10 + n : 9 + n]);                                   // 緩衝：A⁻ 接球，或 HA 把球給 OH⁻
    const col = d > 0 ? C.r : C.h, bs = [[tw[0], tw[1]], [tb[0] + 8, tb[1] - 8]].map(([x, y]) => ({x, y, c: el('circle', {cx: x, cy: BY - 24, r: 6.5, fill: col, stroke: '#fff', 'stroke-width': 1}, gF)}));
    const done = () => { gF.innerHTML = ''; n += d; settle(); };
    if (reduce) return done();
    Motion.animate(0, 1, {duration: .55, ease: 'easeIn', onUpdate: t => bs.forEach(b => b.c.setAttribute('cy', lerp(BY - 24, b.y, t))), onComplete: done});
  };
  $('#h1').onclick = () => add(1); $('#o1').onclick = () => add(-1);
  $('#r1').onclick = () => { if (busy) return; n = 0; busy = true; settle(); };
  draw(); gauge();
})();

// ── 先反應完、看剩什麼：莫耳數表 ──
(() => {
  const AC = R`\ce{CH3COOH + OH- -> CH3COO- + H2O}`;
  const CASES = [
    {src: '0.1 M [[CH3COOH]] 100 mL ＋ 0.1 M [[NaOH]] 50 mL（範例1 的 B）', eq: AC, cols: ['CH3COOH', 'OH-', 'CH3COO-'], a: [10, 5, 0], x: 5, less: '[[OH-]]（5）', ok: 1,
      v: '弱酸 [[CH3COOH]] 還剩 5，又多了它的共軛鹼 [[CH3COO-]] 5。<br><b class="cg">兩個都在 → 是緩衝溶液。</b>'},
    {src: '0.2 M [[CH3COONa]] 100 mL ＋ 0.1 M [[HCl]] 100 mL（範例1 的 C）', eq: R`\ce{CH3COO- + H+ -> CH3COOH}`, cols: ['CH3COO-', 'H+', 'CH3COOH'], a: [20, 10, 0], x: 10, less: '[[H+]]（10）', ok: 1,
      v: '[[CH3COO-]] 還剩 10，又多了 [[CH3COOH]] 10。<br><b class="cg">弱酸和共軛鹼都在 → 是緩衝溶液。</b>'},
    {src: '0.1 M [[CH3COOH]] 100 mL ＋ 0.1 M [[NaOH]] 100 mL', eq: AC, cols: ['CH3COOH', 'OH-', 'CH3COO-'], a: [10, 10, 0], x: 10, less: '兩個一樣多（10）', ok: 0,
      v: '弱酸<b>剛好用完</b>，只剩 [[CH3COO-]]，就是一杯醋酸鈉。<br><b class="cr">沒有備用球 → 不是緩衝溶液。</b>'},
    {src: '0.5 M [[NH4Cl]] 100 mL ＋ 0.5 M [[NaOH]] 200 mL（範例1 的 E）', eq: R`\ce{NH4+ + OH- -> NH3 + H2O}`, cols: ['NH4+', 'OH-', 'NH3'], a: [50, 100, 0], x: 50, less: '[[NH4+]]（50）', ok: 0,
      v: '[[NH4+]] 用完了，<b>強鹼 [[OH-]] 還剩 50</b>。強的有剩，pH 由它決定。<br><b class="cr">不是緩衝溶液。</b>'}];
  const go = m => {
    const c = CASES[m], end = [c.a[0] - c.x, c.a[1] - c.x, c.x];
    onOnly($('#b2'), $(`#b2 [data-m="${m}"]`));
    $('#c2').innerHTML = md(c.src); $('#e2').innerHTML = tex(c.eq, true);
    $('#t2').innerHTML = `<tr><th>毫莫耳</th>${c.cols.map(k => `<th>${tex(`\\ce{${k}}`)}</th>`).join('')}</tr>`
      + `<tr><td>一開始</td>${c.a.map(v => `<td>${v}</td>`).join('')}</tr>`
      + `<tr><td>反應</td><td class="cr">−${c.x}</td><td class="cr">−${c.x}</td><td class="cb">＋${c.x}</td></tr>`
      + `<tr class="end"><td>剩下</td>${end.map(v => `<td>${v}</td>`).join('')}</tr>`;
    const rows = $$('#t2 tr').slice(1);
    stepper('#st2', [
      {h: '算莫耳數', s: '濃度 × 體積（M × mL ＝ 毫莫耳）。生成物一開始是 0。'},
      {h: '強的一定先反應，少的用光', s: `兩個是 1：1 反應。比較少的是 ${c.less}，所以左邊兩個各<b class="cr">減 ${c.x}</b>，右邊生成物<b class="cb">加 ${c.x}</b>。`},
      {h: '相減，看剩什麼', s: `剩下：${c.cols.map((k, i) => `[[${k}]] ${end[i]}`).join('、')}。`},
      {h: '判斷', s: c.v}],
    k => {
      rows.forEach((r, i) => $$('td', r).forEach(td => td.classList.toggle('off', i > Math.min(k, 2))));
      $$('td', rows[2]).forEach((td, i) => { td.style.background = k === 3 && i ? (c.ok ? 'var(--good-bg)' : 'var(--red-bg)') : ''; });
    });
  };
  $$('#b2 button').forEach(b => b.onclick = () => go(+b.dataset.m));
  go(0);
})();

// ── 比例滑桿：HA 換成 A⁻，pH 怎麼變 ──
(() => {
  const s = $('#g3'), I = $('#r3'), Y0 = 172, H = 135, PY = p => Y0 - (p - (PK - 1)) * 68;
  el('path', {d: `M14 ${Y0}H196`, stroke: C.ink, 'stroke-width': 1.6}, s);
  const bh = el('rect', {x: 30, width: 62, fill: C.rl, stroke: C.r, 'stroke-width': 2}, s), ba = el('rect', {x: 112, width: 62, fill: C.bl, stroke: C.b, 'stroke-width': 2}, s);
  st(s, 61, Y0 + 20, 'HA（酸）', {style: `font-weight:700;fill:${C.r}`}); st(s, 143, Y0 + 20, 'A^{−}（鹽）', {style: `font-weight:700;fill:${C.b}`});
  const th = st(s, 61, 0, '', {style: HALO + 'font-weight:700'}), ta = st(s, 143, 0, '', {style: HALO + 'font-weight:700'});
  el('path', {d: `M266 ${PY(PK - 1)}V${PY(PK + 1)}`, stroke: C.mu, 'stroke-width': 3, 'stroke-linecap': 'round'}, s);
  [[-1, '3.74'], [0, '4.74＝pK_{a}'], [1, '5.74']].forEach(([d, t]) => { el('path', {d: `M260 ${PY(PK + d)}h12`, stroke: C.mu, 'stroke-width': 2}, s); st(s, 278, PY(PK + d) + 5, t, {'text-anchor': 'start', style: `font-size:13.5px;fill:${d ? C.mu : C.g};font-weight:${d ? 400 : 700}`}); });
  st(s, 266, 18, 'pH', {style: `font-size:13px;fill:${C.mu}`});
  const dot = el('circle', {cx: 266, r: 8, fill: C.w, stroke: '#fff', 'stroke-width': 2.5}, s), tp = st(s, 252, 0, '', {'text-anchor': 'end', style: HALO + `font-weight:700;fill:${C.w}`});
  const draw = () => {
    const a = +(+I.value).toFixed(2), ha = +(1 - a).toFixed(2), hp = KA * ha / a, p = -L10(hp);
    set(bh, {y: Y0 - ha * H, height: ha * H}); set(ba, {y: Y0 - a * H, height: a * H});
    set(th, {y: Y0 - ha * H - 7}); th.textContent = ha.toFixed(2) + ' mol'; set(ta, {y: Y0 - a * H - 7}); ta.textContent = a.toFixed(2) + ' mol';
    dot.setAttribute('cy', PY(p)); set(tp, {y: PY(p) + 5}); tp.textContent = 'pH ' + p.toFixed(2);
    $('#r3-o').innerHTML = md(`[[A-]] ${a.toFixed(2)}`);
    $('#f3').innerHTML = tex(R`[\ce{H+}]=1.8\times10^{-5}\times\frac{${ha.toFixed(2)}}{${a.toFixed(2)}}=${sci(hp)}`, true);
    const r = ha / a;
    $('#s3').innerHTML = md(Math.abs(a - .5) < .001 ? '<b class="cg">一樣多</b>：分數是 1，$[\\ce{H+}]=K_a$ → pH＝p$K_a$＝4.74。'
      : a > .5 ? `[[A-]]（接球員）比較多，酸是鹽的 ${r.toFixed(2)} 倍 → $[\\ce{H+}]$ 比 $K_a$ 小 → pH 比 4.74 <b class="cb">高</b>一點。${a >= .9 ? '<br>差到 9 倍，pH 也才高了 0.95。' : ''}`
      : `[[HA]]（酸）比較多，酸是鹽的 ${r.toFixed(2)} 倍 → $[\\ce{H+}]$ 比 $K_a$ 大 → pH 比 4.74 <b class="cr">低</b>一點。${a <= .1 ? '<br>差到 9 倍，pH 也才低了 0.95。' : ''}`);
  };
  I.oninput = draw; draw();
})();

// ── 課本題目 ──
const T = (hd, rows) => `<table class="ice"><tr><th>${hd[0]}</th>${hd.slice(1).map(c => `<th>[[${c}]]</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Q = [
{id: '範例1', pg: 156, tag: '是不是緩衝溶液（多選）', q: '下列哪些組溶液具有<b>緩衝溶液</b>的性質？',
 o: ['(A) 0.2 M [[CH3COOH]] 50 mL＋0.2 M [[CH3COONa]] 50 mL', '(B) 0.1 M [[CH3COOH]] 100 mL＋0.1 M [[NaOH]] 50 mL', '(C) 0.2 M [[CH3COONa]] 100 mL＋0.1 M [[HCl]] 100 mL', '(D) 0.5 M [[NH3]] 200 mL＋0.5 M [[HCl]] 50 mL', '(E) 0.5 M [[NH4Cl]] 100 mL 加水稀釋至 100 mL＋0.5 M [[NaOH]] 200 mL'],
 steps: [
  {h: '判斷標準', s: '反應完之後，<b>弱酸和它的共軛鹼</b>（或弱鹼和它的共軛酸）<b>兩個都還在</b>，才是緩衝溶液。<br>選項裡有 [[NaOH]]、[[HCl]] 的，都要先算毫莫耳（M × mL）、讓它反應完。'},
  {h: '(A)：直接就是弱酸＋它的鹽', s: '[[CH3COOH]] 10 毫莫耳、[[CH3COO-]] 10 毫莫耳，兩個不會互相反應，都在。<b class="cg">是</b>'},
  {h: '(B)：弱酸＋強鹼', t: R`\ce{CH3COOH + OH- -> CH3COO- + H2O}`, s: T(['毫莫耳', 'CH3COOH', 'OH-', 'CH3COO-'], [['一開始', 10, 5, 0], ['反應', '−5', '−5', '＋5'], ['剩下', '<b>5</b>', 0, '<b>5</b>']]) + '弱酸多、強鹼少 → 弱酸有剩，又生出共軛鹼。<b class="cg">是</b>'},
  {h: '(C)：弱酸的鹽＋強酸', t: R`\ce{CH3COO- + H+ -> CH3COOH}`, s: T(['毫莫耳', 'CH3COO-', 'H+', 'CH3COOH'], [['一開始', 20, 10, 0], ['反應', '−10', '−10', '＋10'], ['剩下', '<b>10</b>', 0, '<b>10</b>']]) + '鹽多、強酸少 → 兩個都在。<b class="cg">是</b>'},
  {h: '(D)：弱鹼＋強酸', t: R`\ce{NH3 + H+ -> NH4+}`, s: T(['毫莫耳', 'NH3', 'H+', 'NH4+'], [['一開始', 100, 25, 0], ['反應', '−25', '−25', '＋25'], ['剩下', '<b>75</b>', 0, '<b>25</b>']]) + '弱鹼 [[NH3]] 和它的共軛酸 [[NH4+]] 都在。<b class="cg">是</b>'},
  {h: '(E)：弱鹼的鹽＋強鹼', t: R`\ce{NH4+ + OH- -> NH3 + H2O}`, s: '加水稀釋<b>不會改變莫耳數</b>：[[NH4+]] 還是 0.5 × 100 ＝ 50 毫莫耳。' + T(['毫莫耳', 'NH4+', 'OH-', 'NH3'], [['一開始', 50, 100, 0], ['反應', '−50', '−50', '＋50'], ['剩下', 0, '<b class="cr">50</b>', 50]]) + '這次是<b>強鹼比較多</b>：[[NH4+]] 用光了，[[OH-]] 還剩 50。強鹼有剩 → pH 由強鹼決定。<b class="cr">不是</b>'}],
 ans: '(A)(B)(C)(D)', trap: '(E) 看到「[[NH4Cl]]＋[[NaOH]]」會生成 [[NH3]]，就以為有 [[NH3]]／[[NH4+]] 緩衝。要算誰多：<b>弱的要過量</b>才行。'},
{id: '類題1-1', pg: 156, tag: '是不是緩衝溶液（多選）', q: '下列哪些溶液加入少量強鹼後，pH 值的<b>變動幅度不會太大</b>？',
 o: ['(A) 1 M [[H2S]] 1 升＋1 M [[NaHS]] 1 升', '(B) 1 M [[HF]] 1 升＋1 M [[NaOH]] 1 升', '(C) 2 M [[HF]] 1 升＋1 M [[NaOH]] 1 升', '(D) 2 M [[NaF]] 1 升＋1 M [[HCl]] 3 升', '(E) 2 M [[H3PO4]] 1 升＋2 M [[Na2HPO4]] 1 升'],
 steps: [
  {h: '把題目翻成白話', s: '「加少量強鹼，pH 變動不大」＝<b>緩衝溶液</b>。所以和範例1 是同一題：反應完，弱酸和共軛鹼是不是都在？'},
  {h: '(A)', s: '[[H2S]] 1 mol 和 [[HS-]] 1 mol，只差一個 H，是共軛酸鹼對，不會互相反應。<b class="cg">是</b>'},
  {h: '(B)(C)：[[HF]]＋[[NaOH]]，算誰多', t: R`\ce{HF + OH- -> F- + H2O}`, s: '(B) [[HF]] 1 mol、[[OH-]] 1 mol → 一樣多，剛好用完，只剩 [[F-]] 1 mol。<b class="cr">不是</b><br>(C) [[HF]] 2 mol、[[OH-]] 1 mol → [[HF]] 剩 1 mol，生成 [[F-]] 1 mol，兩個都在。<b class="cg">是</b>'},
  {h: '(D)：[[NaF]]＋[[HCl]]', t: R`\ce{F- + H+ -> HF}`, s: '[[F-]] 有 2 × 1 ＝ 2 mol；[[H+]] 有 1 × 3 ＝ <b>3 mol</b>（注意是 3 升）。<br>[[F-]] 用光，<b>強酸還剩 1 mol</b>。強酸有剩，不是緩衝溶液。<b class="cr">不是</b>'},
  {h: '(E)：這兩個不是一對', t: R`\ce{H3PO4 + HPO4^2- -> 2H2PO4-}`, s: '[[H3PO4]] 和 [[HPO4^2-]] <b>差兩個 H</b>，不是共軛酸鹼對。而且它們會反應：一個給球、一個接球，都變成中間的 [[H2PO4-]]。<br>2 mol ＋ 2 mol 剛好反應完，只剩 [[H2PO4-]] 一種，沒有成對。<b class="cr">不是</b>'}],
 ans: '(A)(C)', trap: '(D) 沒注意體積是 3 升；(E) 看到「酸＋它的鈉鹽」就選。<br>這題講義沒有附答案，(D)(E) 是照「是不是緩衝溶液」判斷的；如果老師的答案不同，請回報。'},
{id: '範例2', pg: 157, tag: 'pH、加水、加酸加鹼', q: '弱酸 [[HA]] 的 $K_a=1.0\\times10^{-5}$。配了含 [[HA]]、[[NaA]] <b>各 1 莫耳</b>的緩衝溶液 1 升。<br>(1) pH＝？　(2) 加水到 2 升，pH＝？<br>(3) 加入 0.1 莫耳 [[NaOH]]，$[\\ce{H+}]$＝？　(4) 改成加入 0.1 莫耳 [[HCl]]，$[\\ce{H+}]$＝？',
 steps: [
  {h: '(1) 直接代公式', t: R`[\ce{H+}]=K_a\times\frac{n_{\text{酸}}}{n_{\text{鹽}}}=10^{-5}\times\frac{1}{1}=10^{-5}\ \text{M}`, s: '酸和鹽一樣多 → $[\\ce{H+}]=K_a$ → <b>pH＝5</b>。'},
  {h: '(2) 加水', s: '加水沒有反應，[[HA]] 還是 1 mol、[[A-]] 還是 1 mol，<b>比值還是 1</b>。<br>→ $[\\ce{H+}]$ 不變，<b>pH＝5</b>。'},
  {h: '(3) 加 [[NaOH]]：先改莫耳數', t: R`\ce{HA + OH- -> A- + H2O}`, s: '[[OH-]] 來搶球，[[HA]] 把球給它。' + T(['莫耳', 'HA', 'OH-', 'A-'], [['一開始', 1, 0.1, 1], ['反應', '−0.1', '−0.1', '＋0.1'], ['剩下', '<b>0.9</b>', 0, '<b>1.1</b>']])},
  {h: '(3) 再代公式', t: R`[\ce{H+}]=10^{-5}\times\frac{0.9}{1.1}\approx8.2\times10^{-6}\ \text{M}`, s: '檢查：加鹼，$[\\ce{H+}]$ 比原來的 $10^{-5}$ <b>小一點點</b>，方向對。（pH 約 5.09）'},
  {h: '(4) 加 [[HCl]]：先改莫耳數', t: R`\ce{H+ + A- -> HA}`, s: '外來的球被 [[A-]] 接走。' + T(['莫耳', 'H+', 'A-', 'HA'], [['一開始', 0.1, 1, 1], ['反應', '−0.1', '−0.1', '＋0.1'], ['剩下', 0, '<b>0.9</b>', '<b>1.1</b>']])},
  {h: '(4) 再代公式', t: R`[\ce{H+}]=10^{-5}\times\frac{1.1}{0.9}\approx1.2\times10^{-5}\ \text{M}`, s: '檢查：加酸，$[\\ce{H+}]$ 比 $10^{-5}$ <b>大一點點</b>，方向對。（pH 約 4.91）'}],
 ans: '(1) pH＝5　(2) pH＝5　(3) $8.2\\times10^{-6}$ M　(4) $1.2\\times10^{-5}$ M',
 trap: '(3)(4) 把 0.9 和 1.1 放反。記住：<b>酸在分子</b>。加鹼會吃掉酸，所以分子變小。'},
{id: '類題2-1', pg: 157, tag: 'pH、加鹼之後', q: '[[HNO2]] 的 $K_a=4\\times10^{-4}$。0.6 M [[HNO2]] 500 mL 與 0.6 M [[NaNO2]] 500 mL 混合。（$\\log2=0.3$，$\\log7=0.8$）<br>(1) 初始 pH＝？<br>(2) 再加入 0.05 莫耳 [[NaOH]] 固體（體積不變），pH＝？',
 steps: [
  {h: '算莫耳數', s: '[[HNO2]]：0.6 × 0.5 ＝ <b>0.3 mol</b>。　[[NO2-]]：0.6 × 0.5 ＝ <b>0.3 mol</b>。<br>弱酸＋它的鹽，不會互相反應，是緩衝溶液。'},
  {h: '(1) 代公式', t: R`[\ce{H+}]=4\times10^{-4}\times\frac{0.3}{0.3}=4\times10^{-4}\ \text{M}`, s: '$\\text{pH}=4-\\log4=4-2\\log2=4-0.6=$ <b>3.4</b>'},
  {h: '(2) 加 [[NaOH]]：先改莫耳數', t: R`\ce{HNO2 + OH- -> NO2- + H2O}`, s: T(['莫耳', 'HNO2', 'OH-', 'NO2-'], [['一開始', 0.3, 0.05, 0.3], ['反應', '−0.05', '−0.05', '＋0.05'], ['剩下', '<b>0.25</b>', 0, '<b>0.35</b>']])},
  {h: '(2) 代公式', t: R`[\ce{H+}]=4\times10^{-4}\times\frac{0.25}{0.35}=4\times10^{-4}\times\frac{5}{7}=\frac{20}{7}\times10^{-4}`, s: ''},
  {h: '(2) 取 log', t: R`\begin{aligned}\text{pH}&=4-\log\frac{20}{7}\\&=4-(\log2+\log10-\log7)\\&=4-(0.3+1-0.8)=3.5\end{aligned}`, s: '檢查：加鹼，pH 從 3.4 <b>升一點點</b>到 3.5，方向對。'}],
 ans: '(1) 3.4　(2) 3.5', trap: '把 20 拆成 2 × 10 才能用題目給的 $\\log2$。題目給 $\\log7$ 就是在提示你分母會出現 7。'},
{id: '範例3', pg: 158, tag: '配製計量', q: '[[CH3COOH]] 的 $K_a=2.0\\times10^{-5}$。在 1 升 0.3 M [[CH3COOH]] 中加入 [[NaOH]]，配成 <b>pH＝5</b> 的緩衝溶液。<br>(1) $[\\ce{CH3COOH}]:[\\ce{CH3COO-}]$＝？<br>(2) 需加入 [[NaOH]] 幾克？（[[NaOH]]＝40）',
 o: ['(A) 1：1　(B) 2：1　(C) 1：2　(D) 2：3　(E) 5：1'],
 steps: [
  {h: '(1) 從 pH 倒推比值', t: R`10^{-5}=2\times10^{-5}\times\frac{[\ce{CH3COOH}]}{[\ce{CH3COO-}]}`, s: 'pH＝5 → $[\\ce{H+}]=10^{-5}$，代進公式。'},
  {h: '(1) 解出來', t: R`\frac{[\ce{CH3COOH}]}{[\ce{CH3COO-}]}=\frac{10^{-5}}{2\times10^{-5}}=\frac12`, s: '酸：鹽＝<b>1：2</b> → 選 (C)。<br>想一下合不合理：p$K_a\\approx4.7$，要的 pH 5 比它高 → 鹽要比酸多。合理。'},
  {h: '(2) 總量固定，照比例分', s: '原本有 [[CH3COOH]] 0.3 × 1 ＝ 0.3 mol。加 [[NaOH]] 只是把一部分 [[CH3COOH]] <b>變成</b> [[CH3COO-]]，兩個加起來還是 0.3 mol。<br>酸：鹽＝1：2 → [[CH3COOH]] 0.1 mol、[[CH3COO-]] <b>0.2 mol</b>。'},
  {h: '(2) 變出幾莫耳鹽，就是加了幾莫耳 [[NaOH]]', t: R`\ce{CH3COOH + OH- -> CH3COO- + H2O}`, s: '1 mol [[NaOH]] 造出 1 mol [[CH3COO-]]。要 0.2 mol → [[NaOH]] 0.2 mol ＝ 0.2 × 40 ＝ <b>8 克</b>。'}],
 ans: '(1) (C) 1：2　(2) 8 克', trap: '比值寫反變成 2：1；或以為要把 0.3 mol 的酸全部中和，加了 0.3 mol [[NaOH]]（那樣酸就沒有剩，不是緩衝溶液了）。'},
{id: '類題3-1', pg: 158, tag: '選哪一對', q: '要配 pH 穩定在 <b>9</b> 附近的緩衝溶液，哪一組最好？',
 o: ['(A) [[CH3COOH]]、[[CH3COONa]]（$K_a=2.0\\times10^{-5}$）', '(B) [[NH4Cl]]、[[NH3]]（[[NH3]] 的 $K_b=2.0\\times10^{-5}$）', '(C) [[H2CO3]]、[[NaHCO3]]（$K_{a1}=4.4\\times10^{-7}$、$K_{a2}=4.7\\times10^{-11}$）', '(D) [[NaH2PO4]]、[[Na2HPO4]]（$K_{a1}=7.1\\times10^{-3}$、$K_{a2}=6.3\\times10^{-8}$、$K_{a3}=4.4\\times10^{-13}$）', '(E) [[H2S]]、[[NaHS]]（$K_{a1}=1.0\\times10^{-7}$、$K_{a2}=1.0\\times10^{-12}$）'],
 steps: [
  {h: '判斷標準', s: '緩衝能力最好是 pH＝p$K_a$ 的時候。要 pH 9 → 找「那一對裡<b>當酸的那個</b>」$K_a$ 最接近 $10^{-9}$ 的。'},
  {h: '每一對裡，誰是酸？用哪個 $K$？', s: '(A) 酸是 [[CH3COOH]]：$K_a=2\\times10^{-5}$，p$K_a\\approx4.7$。<br>(C) 酸是 [[H2CO3]]，它掉<b>第一個</b> H 變 [[HCO3-]] → 用 $K_{a1}=4.4\\times10^{-7}$，約 6.4。<br>(D) 酸是 [[H2PO4-]]，它是磷酸掉<b>第二個</b> H 的那一步 → 用 $K_{a2}=6.3\\times10^{-8}$，約 7.2。<br>(E) 酸是 [[H2S]] → 用 $K_{a1}=10^{-7}$，是 7。'},
  {h: '(B) 給的是 $K_b$，要先換', t: R`K_a(\ce{NH4+})=\frac{K_w}{K_b}=\frac{10^{-14}}{2\times10^{-5}}=5\times10^{-10}`, s: '這一對裡當酸的是 [[NH4+]]。p$K_a=10-\\log5\\approx$ <b>9.3</b>，最接近 9。'}],
 ans: '(B)', trap: '(B) 直接拿 $K_b=2\\times10^{-5}$ 當成 4.7 就刪掉了。弱鹼那一組要換成共軛酸的 $K_a$（或想成 pOH≈4.7 → pH≈9.3）。'},
{id: '單元練習1', pg: 159, tag: '同離子效應', q: '在 0.10 M [[HF]] 溶液中，加入少量 [[NaF]] 固體，何者正確？',
 o: ['(A) 解離度下降　(B) [[H+]] 濃度變大　(C) [[F-]] 濃度變小　(D) pH 值減小　(E) [[HF]] 分子數變少'],
 steps: [
  {h: '寫出平衡，看加了什麼', t: R`\ce{HF <=> H+ + F-}`, s: '[[NaF]] 溶進去會完全變成 [[Na+]] 和 [[F-]]。也就是在<b>右邊</b>加了很多 [[F-]]。'},
  {h: '平衡往哪邊？', s: '右邊的東西變多 → 平衡往<b>左</b>走：[[H+]] 和 [[F-]] 結合回 [[HF]]。（這就是同離子效應）'},
  {h: '逐項看', s: '(A) 往左 → 解離的 [[HF]] 變少 → 解離度下降。<b class="cg">對</b><br>(B) [[H+]] 被用掉 → 變<b>小</b>。<b class="cr">錯</b><br>(C) [[F-]] 是加進來的，往左只用掉一點點，整體還是變<b>多</b>。<b class="cr">錯</b><br>(D) [[H+]] 變小 → pH 變<b>大</b>。<b class="cr">錯</b><br>(E) 往左 → [[HF]] 分子變<b>多</b>。<b class="cr">錯</b>'}],
 ans: '(A)', trap: '(C)：平衡左移會用掉 [[F-]]，但用掉的遠比加進來的少。「加進去的那個東西」最後一定還是變多。'},
{id: '單元練習2', pg: 159, tag: '緩衝能力', q: '將 0.010 莫耳 [[HCl]] 完全溶入 1.0 升的下列溶液中，何者 pH 值變化<b>最小</b>？',
 o: ['(A) 0.010 M [[HCN]]', '(B) 0.010 M [[HCN]] 和 0.010 M [[NaCN]]', '(C) 0.50 M [[NaCN]]', '(D) 0.50 M [[HCN]] 和 0.50 M [[NaCN]]', '(E) [[H2O]]'],
 steps: [
  {h: '要找什麼', s: '加進來的是 0.010 mol 的 [[H+]]（球）。要 pH 幾乎不動，需要：①有<b>夠多</b>的接球員 [[CN-]]；②[[HCN]] 和 [[CN-]] 原本就都很多，比值才不會變。'},
  {h: '(A)(E)：沒有接球員', s: '(E) 純水：$[\\ce{H+}]$ 變成 0.010 M，pH 從 7 掉到 2。<br>(A) 只有弱酸 [[HCN]]，沒有 [[CN-]] 可以接球，強酸直接留在水裡，pH 也掉到 2 左右。'},
  {h: '(B)：接球員剛好用光', s: T(['莫耳', 'H+', 'CN-', 'HCN'], [['一開始', 0.010, 0.010, 0.010], ['剩下', 0, '<b class="cr">0</b>', 0.020]]) + '[[CN-]] 只有 0.010 mol，全部用掉了，緩衝失效，pH 變很多。'},
  {h: '(C) 和 (D) 比', s: '(C) 接球員很多，但原本幾乎沒有 [[HCN]]：加酸後 [[HCN]] 從「幾乎 0」變成 0.010 mol，酸／鹽的比值變了好幾倍。<br>(D) 0.50：0.50 → <b>0.51：0.49</b>，比值幾乎沒變。'}],
 ans: '(D)', trap: '(B) 也是「弱酸＋它的鹽」，但<b>量太少</b>，一下就被用完。緩衝能力要看量。'},
{id: '單元練習3', pg: 159, tag: '配製計量', q: '在 0.3 M 醋酸（$K_a=2\\times10^{-5}$）1 升中，需加入多少莫耳<b>醋酸鈉</b>，才能得到 pH＝5 的緩衝溶液？',
 o: ['(A) 0.4　(B) 0.6　(C) 0.8　(D) 0.9　(E) 1.2'],
 steps: [
  {h: '和範例3 哪裡不一樣？', s: '範例3 是加 [[NaOH]]（會把酸<b>吃掉</b>一部分）。這題是直接加<b>鹽</b>，醋酸<b>不會減少</b>，還是 0.3 mol。'},
  {h: '代公式，設加入 $n$ mol', t: R`10^{-5}=2\times10^{-5}\times\frac{0.3}{n}`, s: 'pH＝5 → $[\\ce{H+}]=10^{-5}$；酸 0.3 mol 在分子，鹽 $n$ mol 在分母。'},
  {h: '解出來', t: R`n=\frac{2\times10^{-5}\times0.3}{10^{-5}}=0.6\ \text{mol}`, s: '酸：鹽＝0.3：0.6＝1：2，和範例3 的比一樣。'}],
 ans: '(B)', trap: '照範例3 的做法把 0.3 mol 拆成 0.1 和 0.2，答 0.2。這題加的是鹽，酸沒有被用掉。'},
{id: '單元練習4', pg: 159, tag: '弱鹼＋它的鹽', q: '25 °C，0.10 M 氨水 1 升中加入 5.35 克 [[NH4Cl]]，完全溶解後 pH 約為多少？（$K_b=2\\times10^{-5}$，[[NH4Cl]]＝53.5，$\\log2=0.3$）',
 o: ['(A) 4.8　(B) 5.6　(C) 8.4　(D) 9.3　(E) 10'],
 steps: [
  {h: '算莫耳數', s: '[[NH3]]：0.10 × 1 ＝ <b>0.10 mol</b>。　[[NH4Cl]]：5.35 ÷ 53.5 ＝ <b>0.10 mol</b>。<br>弱鹼＋它的鹽 → 緩衝溶液。'},
  {h: '弱鹼這一組，算出來的是 [[OH-]]', t: R`[\ce{OH-}]=K_b\times\frac{n_{\text{鹼}}}{n_{\text{鹽}}}=2\times10^{-5}\times\frac{0.10}{0.10}=2\times10^{-5}\ \text{M}`, s: ''},
  {h: '換成 pH', t: R`\text{pOH}=5-\log2=4.7\quad\Rightarrow\quad\text{pH}=14-4.7=9.3`, s: '氨水加銨鹽，還是<b>鹼性</b>，pH 大於 7 才合理。'}],
 ans: '(D)', trap: '算到 pOH＝4.7 就去選 (A) 4.8。用 $K_b$ 算出來的是 pOH，最後要用 14 去減。'},
{id: '單元練習5', pg: 159, tag: '比較 pH', q: '下列溶液何者 <b>pH 值最高</b>？（[[HCOOH]] 的 $K_a=1.8\\times10^{-4}$）',
 o: ['(A) 0.1 M [[HCOOH]] 與 0.1 M [[HCl]]', '(B) $1.8\\times10^{-4}$ M 的 [[HCl]]', '(C) 0.1 M [[HCOOH]]', '(D) 0.1 M [[HCOOH]] 與 0.2 M [[HCOONa]]', '(E) 0.2 M [[HCOOH]] 與 0.1 M [[HCOONa]]'],
 steps: [
  {h: '翻成白話', s: 'pH 最高 ＝ $[\\ce{H+}]$ <b>最小</b>。每一個選項算出 $[\\ce{H+}]$ 來比。'},
  {h: '有強酸的：(A)(B)', s: '(A) 強酸 0.1 M 完全解離，弱酸那一點點可以忽略 → $[\\ce{H+}]\\approx0.1$ M。<br>(B) 強酸 → $[\\ce{H+}]=1.8\\times10^{-4}$ M。'},
  {h: '只有弱酸：(C)', t: R`[\ce{H+}]=\sqrt{C\times K_a}=\sqrt{0.1\times1.8\times10^{-4}}\approx4.2\times10^{-3}\ \text{M}`, s: '3-3 的弱酸公式。'},
  {h: '緩衝溶液：(D)(E)', t: R`\text{(D)}\ 1.8\times10^{-4}\times\frac{0.1}{0.2}=9\times10^{-5}\qquad\text{(E)}\ 1.8\times10^{-4}\times\frac{0.2}{0.1}=3.6\times10^{-4}`, s: '同一杯，濃度比就是莫耳數比，直接代。'},
  {h: '排大小', s: '$[\\ce{H+}]$：(A) $10^{-1}$ ＞ (C) $4.2\\times10^{-3}$ ＞ (E) $3.6\\times10^{-4}$ ＞ (B) $1.8\\times10^{-4}$ ＞ <b>(D) $9\\times10^{-5}$</b>。<br>(D) 最小 → pH 最高（約 4.05）。'}],
 ans: '(D)', trap: '不用真的算每個 pH。先看 (D)：鹽比酸多，$[\\ce{H+}]$ 比 $K_a$ 還小；其他每一個都不小於 $K_a$。'}
];
problems('#list', Q);
$('#jump').innerHTML = Q.map(q => `<a href="#q-${q.id}">${q.id}</a>`).join('');

mini('#try', [
 {q: '哪一杯是緩衝溶液？', col: 1, o: ['0.1 mol [[HCl]]＋0.1 mol [[NaCl]]', '0.2 mol [[CH3COOH]]＋0.1 mol [[NaOH]]', '0.1 mol [[CH3COOH]]＋0.1 mol [[NaOH]]'], a: 1, w: '反應完剩 [[CH3COOH]] 0.1 mol、[[CH3COO-]] 0.1 mol，兩個都在。', h: ['[[HCl]] 是強酸，[[Cl-]] 完全不接球，不算。', '', '一樣多，剛好反應完，只剩 [[CH3COO-]]。']},
 {q: '$K_a=10^{-5}$，杯子裡 [[HA]] 0.2 mol、[[A-]] 0.1 mol。$[\\ce{H+}]$＝？', o: ['$5\\times10^{-6}$', '$10^{-5}$', '$2\\times10^{-5}$'], a: 2, w: '$10^{-5}\\times\\frac{0.2}{0.1}$，酸在分子。', h: ['上下放反了。酸多，$[\\ce{H+}]$ 應該比 $K_a$ 大。', '兩個不一樣多，不會剛好等於 $K_a$。', '']},
 {q: '上一題的溶液加水，體積變成 2 倍，pH 會？', o: ['變大', '不變', '變小'], a: 1, w: '兩個的莫耳數都沒變，比值不變。', h: ['[[HA]] 和 [[A-]] 一起被稀釋，比值有變嗎？', '', '[[HA]] 和 [[A-]] 一起被稀釋，比值有變嗎？']},
 {q: '[[HA]] 1 mol＋[[A-]] 1 mol 的緩衝溶液，加入 0.2 mol [[HCl]] 後，[[HA]]：[[A-]]＝？', o: ['1.2：0.8', '0.8：1.2', '1.2：1'], a: 0, w: '[[A-]] 接走 0.2 mol 的球：鹽減 0.2、酸加 0.2。', h: ['', '加的是酸。誰去接球？接了之後變成誰？', '[[A-]] 接了球就變成 [[HA]]，所以 [[A-]] 也要減 0.2。']}
]);
})();
