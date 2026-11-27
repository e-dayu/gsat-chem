(() => {
'use strict';
// 本頁專用：«H+» → 濃度 [H+]（在 $...$ 裡外都能用）
const cc = s => typeof s !== 'string' ? s : s.split('$').map((p, i) => p.replace(/«(.+?)»/g, (_, x) => i % 2 ? `[\\ce{${x}}]` : `$[\\ce{${x}}]$`)).join('$');
const ct = s => s && s.replace(/«(.+?)»/g, (_, x) => `[\\ce{${x}}]`);
const sci = v => { let n = Math.floor(Math.log10(v)), m = v / 10 ** n; if (+m.toFixed(1) >= 10) { m /= 10; n++; } return `${m.toFixed(1)}\\times10^{${n}}`; };

// ── 題型 A：溫度 → Kw → 中性的 pH ──
(() => {
  const s = $('#g1'), I = $('#t1'), PK = [14.96, 14.00, 13.26, 12.70, 12.25];
  const pkw = t => { const i = Math.min(3, Math.floor(t / 25)); return lerp(PK[i], PK[i + 1], (t - i * 25) / 25); };
  const X = p => 30 + (p - 6) * 150;
  const ra = el('rect', {x: 30, y: 46, height: 38, fill: C.rl}, s), rb = el('rect', {y: 46, height: 38, fill: C.bl}, s);
  const ta = st(s, 0, 71, '酸性', {style: `font-weight:700;fill:${C.r}`}), tb = st(s, 0, 71, '鹼性', {style: `font-weight:700;fill:${C.b}`});
  el('rect', {x: 30, y: 46, width: 300, height: 38, fill: 'none', stroke: '#9aa5b0'}, s);
  for (const p of [6, 6.5, 7, 7.5, 8]) { el('path', {d: `M${X(p)} 84v6`, stroke: C.ink, 'stroke-width': 1.4}, s); st(s, X(p), 106, String(p), {style: 'font-size:14px'}); }
  st(s, 345, 106, 'pH', {style: `font-size:13px;fill:${C.mu}`});
  el('circle', {cx: X(7), cy: 65, r: 7, fill: C.ink, stroke: '#fff', 'stroke-width': 2}, s);
  el('path', {d: `M${X(7)} 112v10`, stroke: C.ink, 'stroke-width': 1.4, 'stroke-dasharray': '2 2'}, s);
  st(s, X(7), 138, '● pH 7 的溶液', {style: 'font-size:14px;font-weight:700'});
  const nl = el('path', {stroke: C.g, 'stroke-width': 4, 'stroke-linecap': 'round'}, s), nt = st(s, 0, 28, '', {style: `font-weight:700;fill:${C.g};${HALO}`});
  const draw = () => {
    const t = +I.value, pk = pkw(t), n = pk / 2, x = X(n);
    set(ra, {width: x - 30}); set(rb, {x, width: 330 - x}); set(ta, {x: (30 + x) / 2}); set(tb, {x: (x + 330) / 2});
    nl.setAttribute('d', `M${x} 36V92`); set(nt, {x}); nt.textContent = `中性 ${n.toFixed(2)}`;
    $('#t1-o').textContent = t + ' °C'; $('#kw1').innerHTML = tex(sci(10 ** -pk)); $('#n1').textContent = n.toFixed(2);
    const v = $('#v1'); v.textContent = t < 25 ? '酸性' : t > 25 ? '鹼性' : '中性'; v.className = t < 25 ? 'cr' : t > 25 ? 'cb' : 'cg';
    $('#s1').innerHTML = md(t === 25 ? R`25 °C：$K_w=10^{-14}$，中性剛好在 pH 7。<b>只有這個溫度</b>可以說「pH 7 是中性」。` : t > 25 ? R`比 25 °C 熱：水丟出更多球，$[\ce{H+}]$ 和 $[\ce{OH-}]$ <b>一起變多</b>，中性線往<b>左</b>跑。pH 7 落在中性線的右邊 → <b class="cb">鹼性</b>。` : R`比 25 °C 冷：水丟的球變少，$[\ce{H+}]$ 和 $[\ce{OH-}]$ <b>一起變少</b>，中性線往<b>右</b>跑。pH 7 落在中性線的左邊 → <b class="cr">酸性</b>。`);
  };
  I.addEventListener('input', draw); draw();
})();

// ── 題型 B：強酸 vs 弱酸 ──
(() => {
  const s = $('#g2'); let ans = [], mol = [];
  const beaker = (x, title, sub) => {
    el('path', {d: `M${x} 34V178a8 8 0 0 0 8 8H${x + 150}a8 8 0 0 0 8 -8V34`, fill: '#f2f8fc', stroke: '#9fb4c3', 'stroke-width': 2}, s);
    st(s, x + 79, 20, title, {style: 'font-weight:700'}); return st(s, x + 79, 176, sub, {style: `font-size:14px;fill:${C.mu}`});
  };
  const cap = [beaker(12, '強酸  HCl', ''), beaker(190, '弱酸  CH_{3}COOH', '')];
  [0, 1].forEach(side => { for (let i = 0; i < 10; i++) {
    const x = (side ? 190 : 12) + 21 + (i % 5) * 29, y = 78 + Math.floor(i / 5) * 54;
    const body = el('circle', {cx: x, cy: y, r: 11, fill: C.bl, stroke: C.b, 'stroke-width': 2}, s), sg = st(s, x, y + 5, '', {style: `font-size:15px;font-weight:700;fill:${C.b}`});
    const ball = el('circle', {cx: x + 10, cy: y - 10, r: 6, fill: C.r, stroke: '#fff', 'stroke-width': 1.5}, s);
    mol.push({side, i, x, y, body, sg, ball, go: side === 0 || i === 7});
  } });
  const reset = () => {
    ans.forEach(a => a.stop()); ans = [];
    mol.forEach(m => { set(m.ball, {cx: m.x + 10, cy: m.y - 10}); m.sg.textContent = ''; m.body.setAttribute('fill', C.bl); });
    cap[0].textContent = cap[1].textContent = '丟球：0／10'; $('#p2').disabled = false;
    $('#s2').innerHTML = '藍色大球是酸，紅色小球是它手上的 H⁺。';
  };
  $('#p2').onclick = () => {
    $('#p2').disabled = true;
    mol.filter(m => m.go).forEach((m, k) => {
      const fin = () => { set(m.ball, {cx: m.x + 13, cy: m.y - 30}); m.sg.textContent = '−'; m.body.setAttribute('fill', '#fff'); };
      if (reduce) fin(); else ans.push(Motion.animate(0, 1, {duration: .7, delay: m.side ? .9 : k * .09, ease: 'easeOut', onUpdate: t => set(m.ball, {cx: m.x + 10 + 3 * t, cy: m.y - 10 - 20 * t}), onComplete: fin}));
    });
    cap[0].textContent = '丟球：10／10'; cap[1].textContent = '丟球：1／10';
    $('#s2').innerHTML = md(R`<b class="cr">強酸</b>：10 個全丟，解離度 100%，$[\ce{H+}]$ 就等於酸的濃度。<br><b class="cb">弱酸</b>：只有 1 個丟（真正的醋酸更少，大約 100 個才 1 個），所以 $[\ce{H+}]$ <b>遠小於</b>酸的濃度，要用 $K_a$ 算。`);
  };
  $('#r2').onclick = reset; reset();
})();

// ── 題型 C：三行表一步一步 ──
const ice = (a, b, c) => `<table class="ice"><tr><th></th><th>${tex(R`\ce{HA}`)}</th><th>${tex(R`\ce{H+}`)}</th><th>${tex(R`\ce{A-}`)}</th></tr><tr><td>初始</td><td>${a[0]}</td><td>${a[1]}</td><td>${a[2]}</td></tr><tr><td>反應</td><td>${b[0]}</td><td>${b[1]}</td><td>${b[2]}</td></tr><tr><td>平衡</td><td>${c[0]}</td><td>${c[1]}</td><td>${c[2]}</td></tr></table>`;
const xx = tex('x'), q = '<span class="small">？</span>';
stepper('#st3', [
  {h: '寫出解離式', t: R`\ce{HA <=> H+ + A-}`, s: '弱酸只有少數丟球，而且丟出去的球還會被接回來，所以用 ⇌。'},
  {h: '初始：還沒丟球', s: ice(['0.1', '0', '0'], [q, q, q], [q, q, q]) + '一開始只有 HA，濃度 0.1 M。'},
  {h: '反應：假設丟了 x', s: ice(['0.1', '0', '0'], [`−${xx}`, `+${xx}`, `+${xx}`], [q, q, q]) + `不知道丟了多少，就設 ${xx}。HA 少 ${xx}，同時多出 ${xx} 個 ${tex(R`\ce{H+}`)} 和 ${xx} 個 ${tex(R`\ce{A-}`)}（一個丟一顆）。`},
  {h: '平衡：上面兩行加起來', s: ice(['0.1', '0', '0'], [`−${xx}`, `+${xx}`, `+${xx}`], [`<b>0.1−${xx}</b>`, `<b>${xx}</b>`, `<b>${xx}</b>`]) + '最後一行就是平衡時每種粒子的濃度。'},
  {h: '把最後一行代進 Ka', t: R`\begin{gathered}K_a=\frac{[\ce{H+}][\ce{A-}]}{[\ce{HA}]}=\frac{x\cdot x}{0.1-x}\\\frac{x^2}{0.1-x}=10^{-5}\end{gathered}`, s: '$K_a$ 的式子：<b>丟出來的兩個相乘，除以還抱著球的</b>。'},
  {h: '偷吃步：x 很小，0.1 − x ≈ 0.1', t: R`\begin{gathered}\frac{x^2}{0.1}=10^{-5}\ \Rightarrow\ x^2=10^{-6}\\x=10^{-3}\end{gathered}`, s: '弱酸只丟一點點，$x$ 和 0.1 比起來小到可以不管。這樣就不用解二次方程式。'},
  {h: '回答三個問題', t: R`\begin{gathered}[\ce{H+}]=10^{-3}\ \text{M}\qquad \text{pH}=3\\\alpha=\frac{10^{-3}}{0.1}=1\%\end{gathered}`, s: '解離度 1%：100 個裡只有 1 個丟球。比 5% 小，所以上一步「當作 0.1」沒問題。'},
  {h: '整理成公式', t: R`\begin{gathered}x=[\ce{H+}]=\sqrt{C_0K_a}\\\alpha=\frac{x}{C_0}=\sqrt{\frac{K_a}{C_0}}\end{gathered}`, s: '把 0.1 換成 $C_0$ 就是講義的公式。<b>公式只是這張表的結果</b>，忘了就重列一次表。'}
]);

// ── 題型 D：稀釋 ──
(() => {
  const s = $('#g4'), I = $('#d4'), Ka = 1e-5;
  const calc = v => { const c = 10 ** -v, x = (-Ka + Math.sqrt(Ka * Ka + 4 * c * Ka)) / 2; return {c, x, a: x / c * 100}; };
  const z = calc(0);
  st(s, 20, 22, '解離度 α（丟球的比例）', {'text-anchor': 'start', style: `font-size:14.5px;font-weight:700;fill:${C.g}`});
  el('rect', {x: 20, y: 30, width: 320, height: 28, rx: 5, fill: '#eef2f5'}, s); const ba = el('rect', {x: 20, y: 30, height: 28, rx: 5, fill: C.g}, s);
  st(s, 20, 92, '[H^{+}]（每公升有幾顆球）', {'text-anchor': 'start', style: `font-size:14.5px;font-weight:700;fill:${C.r}`});
  el('rect', {x: 20, y: 100, width: 320, height: 28, rx: 5, fill: '#eef2f5'}, s); const bh = el('rect', {x: 20, y: 100, height: 28, rx: 5, fill: C.r}, s);
  st(s, 20, 146, '濃 ←', {'text-anchor': 'start', style: `font-size:13px;fill:${C.mu}`}); st(s, 340, 146, '→ 稀', {'text-anchor': 'end', style: `font-size:13px;fill:${C.mu}`});
  const f1 = v => v >= 9.95 ? String(Math.round(v)) : v.toFixed(1);
  const draw = () => {
    const v = +I.value, r = calc(v), dil = 10 ** v;
    set(ba, {width: Math.max(3, 320 * r.a / 10)}); set(bh, {width: Math.max(3, 320 * r.x / z.x)});
    $('#d4-o').textContent = v ? `稀釋 ${dil >= 10 ? Math.round(dil) : dil.toFixed(1)} 倍` : '原液';
    $('#c4').textContent = +r.c.toPrecision(2) + ' M'; $('#a4').textContent = r.a.toFixed(r.a < 1 ? 2 : 1) + '%'; $('#h4').innerHTML = tex(sci(r.x)); $('#ph4').textContent = (-Math.log10(r.x)).toFixed(2);
    $('#s4').innerHTML = md(v ? `稀釋 <b>${dil >= 10 ? Math.round(dil) : dil.toFixed(1)}</b> 倍：解離度變成 <b class="cg">${f1(r.a / z.a)} 倍</b>，可是 $[\\ce{H+}]$ 只剩原來的 <b class="cr">1/${f1(z.x / r.x)}</b>，pH 往上升。${v >= 2 ? '<br>注意：稀釋 100 倍，$[\\ce{H+}]$ 大約只變 1/10，pH 只加 1。' : ''}` : R`這是 1 M、$K_a=10^{-5}$ 的弱酸。人最擠：丟球的比例最低，但每公升的球最多。<b>往右拉加水。</b>`);
  };
  I.addEventListener('input', draw); draw();
})();

// 類題2-2 的正確圖形（依公式實算）
const alphaSvg = (() => {
  const X = c => 40 + c * 300, Y = a => 150 - a * 13, al = (c, K) => (-K + Math.sqrt(K * K + 4 * c * K)) / 2 / c * 100;
  const path = K => Array.from({length: 36}, (_, i) => 0.1 + i * 0.02).map((c, i) => `${i ? 'L' : 'M'}${X(c).toFixed(1)} ${Y(al(c, K)).toFixed(1)}`).join('');
  let g = `<svg class="mini-fig" viewBox="0 0 330 185" role="img" aria-label="兩條都下降的曲線，乙在上、甲在下"><path d="M40 12V150H322" fill="none" stroke="${C.ink}" stroke-width="1.6"/>`;
  for (const a of [2, 4, 6, 8, 10]) g += `<path d="M36 ${Y(a)}h4" stroke="${C.ink}"/><text x="31" y="${Y(a) + 5}" text-anchor="end" style="font-size:12px">${a}</text>`;
  for (const c of [0.2, 0.4, 0.6, 0.8]) g += `<path d="M${X(c)} 150v4" stroke="${C.ink}"/><text x="${X(c)}" y="167" text-anchor="middle" style="font-size:12px">${c}</text>`;
  g += `<path d="${path(6.7e-4)}" fill="none" stroke="${C.r}" stroke-width="2.5" stroke-dasharray="6 4"/><path d="${path(6.6e-5)}" fill="none" stroke="${C.b}" stroke-width="2.5"/>`;
  g += `<text x="150" y="${Y(al(0.3, 6.7e-4)) - 8}" style="font-size:13px;font-weight:700;fill:${C.r}">乙（HF，Ka 大）</text><text x="215" y="${Y(al(0.55, 6.6e-5)) - 7}" style="font-size:13px;font-weight:700;fill:${C.b}">甲（苯甲酸）</text>`;
  return g + `<text x="322" y="182" text-anchor="end" style="font-size:12px;fill:${C.mu}">濃度 (M)</text><text x="44" y="12" style="font-size:12px;fill:${C.mu}">解離百分比 (%)</text></svg>`;
})();
const t3 = (hd, rows) => `<table class="ice"><tr><th></th>${hd.map(x => `<th>${tex(`\\ce{${x}}`)}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

// ── 課本題目 ──
const Q = [
{id: 'EZ核心試①', pg: 124, tag: '溫度與酸鹼性', q: R`50 °C 時，pH = 7 的水溶液是 ____ 性？（酸、中、鹼）<br><span class="small">講義 p.123 的表：50 °C 時 $K_w=5.5\times10^{-14}$</span>`,
 steps: [
  {h: '溫度比 25 °C 高 → Kw 變大', s: R`50 °C 比 25 °C 熱，水丟出的球變多，$K_w&gt;10^{-14}$。`},
  {h: '找這個溫度的「中性」', s: R`中性時 «H+» $=\sqrt{K_w}$，比 $10^{-7}$ <b>大</b> → 中性的 pH 比 7 <b>小</b>（實際約 6.6）。`},
  {h: '拿 pH 7 和中性比', s: 'pH 7 比中性的 6.6 <b>大</b> → [[H+]] 比中性時少 → <b>鹼性</b>。'}],
 ans: '鹼性', trap: '看到 pH = 7 就填「中」。只有 25 °C 時 pH 7 才是中性。'},
{id: '範例1', pg: 125, tag: '溫度對 Kw 的影響（多選）', q: R`25 °C 時 $K_w=1\times10^{-14}$；45 °C 時 $K_w=4\times10^{-14}$。哪些正確？（$\log2=0.3$）`,
 o: ['(A) 45 °C 時，水的 pH = 6.7', '(B) 45 °C 時，pH = 7 的溶液呈酸性', '(C) 45 °C、pH = 1 的溶液，與 25 °C、pH = 1 的溶液，有相同的 «H+»', '(D) 45 °C、pH = 1 的溶液，與 25 °C、pH = 1 的溶液，有相同的 «OH-»', R`(E) 20 °C 時，$K_w&lt;1\times10^{-14}$`],
 steps: [
  {h: '先算 45 °C 的中性 pH → (A)', t: R`\begin{gathered}«H+»=\sqrt{4\times10^{-14}}=2\times10^{-7}\\\text{pH}=7-\log2=6.7\end{gathered}`, s: '純水是中性，«H+» $=$ «OH-» $=\\sqrt{K_w}$。(A) <b class="cg">對</b>'},
  {h: '(B)：和 6.7 比，不是和 7 比', s: '45 °C 的中性是 6.7。pH 7 比 6.7 大 → <b>鹼性</b>，不是酸性。(B) <b class="cr">錯</b>'},
  {h: '(C)：pH 是用 [H⁺] 定義的', t: R`\text{pH}=1\iff«H+»=10^{-1}\ \text{M}`, s: '這是<b>定義</b>，跟溫度沒有關係。兩杯的 «H+» 都是 0.1 M。(C) <b class="cg">對</b>'},
  {h: '(D)：[OH⁻] 要用各自的 Kw 算', t: R`\begin{aligned}45\,^\circ\text{C：}&\frac{4\times10^{-14}}{0.1}=4\times10^{-13}\\25\,^\circ\text{C：}&\frac{10^{-14}}{0.1}=10^{-13}\end{aligned}`, s: '«OH-» $=K_w\\div$ «H+»。$K_w$ 不同，所以 «OH-» 不同。(D) <b class="cr">錯</b>'},
  {h: '(E)：溫度低 → Kw 小', s: '水解離是吸熱。20 °C 比 25 °C 冷，丟的球更少，$K_w$ 比 $10^{-14}$ 小。(E) <b class="cg">對</b>'}],
 ans: '(A)(C)(E)', trap: '(C) 最容易漏掉：以為溫度不同，«H+» 就不同。<b>pH 一樣，«H+» 就一樣</b>；會不一樣的是 «OH-»。'},
{id: '類題1-1', pg: 125, tag: '溫度對 Kw 的影響（多選）', q: R`<b>純水</b>在某溫度時 pH = 7.2。（25 °C 時 $K_w=1.0\times10^{-14}$）哪些正確？`,
 o: ['(A) 此時水呈酸性', '(B) 此時 pOH 值為 6.8', '(C) 此時的溫度小於 25 °C', R`(D) 此時 $K_w&lt;10^{-14}$`, '(E) 此時 pH + pOH = 14'],
 steps: [
  {h: '關鍵字：純水', s: '純水<b>一定是中性</b>，«H+» $=$ «OH-»。所以 (A) <b class="cr">錯</b>；而且 pOH $=$ pH $=7.2$，不是 6.8，(B) <b class="cr">錯</b>。'},
  {h: '算這個溫度的 pKw', t: R`\begin{aligned}\text{p}K_w&=\text{pH}+\text{pOH}\\&=7.2+7.2=14.4\end{aligned}`, s: R`不是 14，(E) <b class="cr">錯</b>。$K_w=10^{-14.4}$，比 $10^{-14}$ 小，(D) <b class="cg">對</b>。`},
  {h: 'Kw 變小 → 溫度比較低', s: '溫度愈低，水丟的球愈少，$K_w$ 愈小。所以溫度低於 25 °C，(C) <b class="cg">對</b>。'}],
 ans: '(C)(D)', trap: '(B)(E) 都是偷偷用了「pH + pOH = 14」。那只有 25 °C 才成立。'},
{id: 'EZ核心試②', pg: 127, tag: '稀釋（填上升／不變／下降）', q: R`定溫下，對 [[CH3COOH(aq)]] 加水稀釋，則：初濃度 $C_0$ ___，$K_a$ ___，«H+» ___，pH 值 ___，解離度 $\alpha$ ___。`,
 steps: [
  {h: '加水 → 濃度變小；溫度沒變 → Ka 不變', s: '$C_0$ <b>下降</b>。$K_a$ 只跟「哪一種酸」和「溫度」有關 → <b>不變</b>。'},
  {h: '[H⁺] 和 pH', t: R`«H+»=\sqrt{C_0K_a}`, s: '$C_0$ 變小 → «H+» <b>下降</b> → 酸性變弱 → pH <b>上升</b>。'},
  {h: '解離度', t: R`\alpha=\sqrt{\frac{K_a}{C_0}}`, s: '$C_0$ 在分母，變小 → $\\alpha$ <b>上升</b>。'}],
 ans: '下降、不變、下降、上升、上升', trap: '以為解離度上升，«H+» 也會上升。解離度是比例，«H+» 是每公升的量，兩個方向相反。'},
{id: '範例2', pg: 128, tag: 'Ka 的計算', q: R`某溫度下，醋酸的 $K_a=1\times10^{-6}$。<br>(1) 1 L、1 M 的醋酸溶液，pH 與解離百分比各是多少？<br>(2) 把它加水稀釋成 100 L，pH 與解離百分比各是多少？`,
 steps: [
  {h: '(1) 列三行表', s: t3(['CH3COOH', 'H+', 'CH3COO-'], [['初始', '1', '0', '0'], ['反應', '−x', '+x', '+x'], ['平衡', '1−x ≈ 1', 'x', 'x']])},
  {h: '(1) 代入 Ka，求 x', t: R`\begin{gathered}\frac{x^2}{1}=10^{-6}\ \Rightarrow\ x=«H+»=10^{-3}\\\text{pH}=-\log10^{-3}=3\end{gathered}`, s: R`解離百分比 $=\dfrac{x}{C_0}=\dfrac{10^{-3}}{1}=0.1\%$`},
  {h: '(2) 先算稀釋後的濃度', t: R`C_0=\frac{1\ \text{mol}}{100\ \text{L}}=0.01\ \text{M}`, s: '醋酸的量沒變（1 mol），體積變成 100 倍，濃度變 $\\frac{1}{100}$。'},
  {h: '(2) 再用一次公式', t: R`\begin{gathered}«H+»=\sqrt{0.01\times10^{-6}}=10^{-4}\\\text{pH}=4\end{gathered}`, s: R`解離百分比 $=\dfrac{10^{-4}}{0.01}=1\%$`},
  {h: '比一比', s: '稀釋 100 倍：解離百分比 0.1% → 1%（<b>變大 10 倍</b>），pH 3 → 4（<b>只加 1</b>）。這就是題型 D。'}],
 ans: '(1) pH = 3，解離百分比 0.1%　(2) pH = 4，解離百分比 1%', trap: R`答案要寫「pH $=-\log10^{-3}=3$」。只寫 $\log10^{-3}=3$ 少了負號（$\log10^{-3}$ 其實是 $-3$）。`},
{id: '類題2-1', pg: 129, tag: '弱酸 pH（要先求濃度）', q: R`25 °C，某單質子有機弱酸（[[C4H8O2]]，88.0 g/mol）$K_a=4\times10^{-6}$。取 2.20 g 配成 100 mL 溶液，pH 是多少？`,
 o: ['(A) 3　(B) 4　(C) 5　(D) 6　(E) 7'],
 steps: [
  {h: '公式要的是濃度，先把克換成 M', t: R`\begin{gathered}\frac{2.20}{88.0}=0.025\ \text{mol}\\C_0=\frac{0.025\ \text{mol}}{0.1\ \text{L}}=0.25\ \text{M}\end{gathered}`, s: '100 mL $=$ 0.1 L。'},
  {h: '代公式', t: R`\begin{aligned}«H+»&=\sqrt{C_0K_a}\\&=\sqrt{0.25\times4\times10^{-6}}\\&=\sqrt{10^{-6}}=10^{-3}\end{aligned}`, s: R`$0.25\times4=1$，題目的數字是湊好的。`},
  {h: '換成 pH', s: 'pH $=3$。'}],
 ans: '(A)', trap: '算出 0.025 mol 就直接代進公式，忘了除以體積 0.1 L。'},
{id: '類題2-2', pg: 129, tag: '解離度—濃度圖', q: R`哪一張圖可以描述苯甲酸（甲，$K_a=6.6\times10^{-5}$）與氫氟酸（乙，$K_a=6.7\times10^{-4}$）的<b>解離百分比</b>和<b>濃度</b>的關係？<br><span class="small">五張圖的橫軸都是濃度、縱軸都是解離百分比（對照講義）：</span>`,
 o: ['(A) 兩條都往右<b>下降</b>，甲在上', '(B) 兩條都往右<b>下降</b>，乙在上', '(C) 兩條都往右<b>上升</b>，甲在上', '(D) 兩條都往右<b>上升</b>，乙在上', '(E) 兩條都是<b>水平線</b>，甲在上'],
 steps: [
  {h: '先看形狀：濃度愈大，解離度愈？', t: R`\alpha=\sqrt{\frac{K_a}{C_0}}`, s: '$C_0$ 在分母：濃度愈大，解離度愈<b>小</b> → 曲線要往右<b>下降</b>。刪掉 (C)(D)(E)。'},
  {h: '再看誰在上面：同濃度時比 Ka', s: R`同一個濃度，$K_a$ 大的解離度大。乙（$6.7\times10^{-4}$）比甲（$6.6\times10^{-5}$）大 10 倍 → <b>乙在上面</b>。選 (B)。`},
  {h: '代一個數字檢查（0.1 M 時）', t: R`\begin{aligned}\text{乙}&\approx\sqrt{\frac{6.7\times10^{-4}}{0.1}}\approx8\%\\\text{甲}&\approx\sqrt{\frac{6.6\times10^{-5}}{0.1}}\approx2.6\%\end{aligned}`, s: '和 (B) 圖左邊的高度吻合。照公式畫出來是這樣：' + alphaSvg}],
 ans: '(B)', trap: '只看「往下降」就選 (A)。還要看 $K_a$ 大的那條在上面。'},
{id: '範例3', pg: 131, tag: 'Kb 的計算（多選）', q: R`25 °C，氨水 [[NH3 + H2O <=> NH4+ + OH-]]，$K_b=1.8\times10^{-5}$。取 0.1 M 氨水，哪些正確？（$\sqrt{1.8}=1.3$，$\log1.3=0.1$）`,
 o: [R`(A) «OH-» $=1.3\times10^{-2}$`, '(B) pH = 10.2', '(C) 氨水的解離度為 1.3%', '(D) «H+» + «NH4+» = «OH-»', '(E) 若考慮水的解離，則 «NH3» &gt; «NH4+» &gt; «OH-»'],
 steps: [
  {h: '(A)：弱鹼公式，算出的是 [OH⁻]', t: R`\begin{aligned}«OH-»&=\sqrt{C_0K_b}\\&=\sqrt{0.1\times1.8\times10^{-5}}\\&=\sqrt{1.8\times10^{-6}}=1.3\times10^{-3}\end{aligned}`, s: R`是 $10^{-3}$ 不是 $10^{-2}$。(A) <b class="cr">錯</b>`},
  {h: '(B)：先 pOH，再 pH', t: R`\begin{gathered}\text{pOH}=3-\log1.3=2.9\\\text{pH}=14-2.9=11.1\end{gathered}`, s: '(B) <b class="cr">錯</b>'},
  {h: '(C)：解離度 ＝ 解離掉的 ÷ 一開始的', t: R`\begin{aligned}\alpha&=\frac{1.3\times10^{-3}}{0.1}\\&=1.3\times10^{-2}=1.3\%\end{aligned}`, s: '(C) <b class="cg">對</b>'},
  {h: '(D)：電荷平衡', s: '溶液裡的正離子：[[H+]]、[[NH4+]]。負離子：[[OH-]]。正電總數 ＝ 負電總數 → «H+» + «NH4+» = «OH-»。(D) <b class="cg">對</b>'},
  {h: '(E)：誰比較多？', s: '[[NH3]] 大部分沒反應，最多。<br>[[NH4+]] 只有氨給的 $x$。<br>[[OH-]] 除了氨給的 $x$，<b>水自己還多給一點點</b>。<br>所以是 «NH3» &gt; <b>«OH-» &gt; «NH4+»</b>。選項把後兩個寫反了。(E) <b class="cr">錯</b><br><span class="small">（用 (D) 的式子也看得出來：«OH-» 等於 «NH4+» 再加上 «H+»，一定比較大。）</span>'}],
 ans: '(C)(D)', trap: '(E) 的三個粒子都對，只是順序錯。這種選項要一個一個對順序。'},
{id: '類題3-1', pg: 131, tag: '由 pH 求 Kb', q: '嗎啡是弱鹼，在水中的解離類似氨水。25 °C 時，0.010 M 嗎啡溶液的 pH = 10，求嗎啡的 $K_b$。',
 steps: [
  {h: '鹼：先把 pH 換成 [OH⁻]', t: R`\begin{gathered}\text{pOH}=14-10=4\\{}«OH-»=10^{-4}\end{gathered}`, s: '這就是三行表裡的 $x$。'},
  {h: '三行表（x 已經知道）', s: t3(['B', 'BH+', 'OH-'], [['初始', '0.010', '0', '0'], ['反應', '−10⁻⁴', '+10⁻⁴', '+10⁻⁴'], ['平衡', '≈ 0.010', '10⁻⁴', '10⁻⁴']]) + 'B 代表嗎啡。$10^{-4}$ 只有 0.010 的 1%，可以不管。'},
  {h: '代入 Kb', t: R`K_b=\frac{x^2}{C_0}=\frac{(10^{-4})^2}{10^{-2}}=10^{-6}`}],
 ans: R`$K_b=1\times10^{-6}$`, trap: R`直接拿 «H+» $=10^{-10}$ 去算。鹼丟出來的是 [[OH-]]，要用 «OH-»。`},
{id: '範例4', pg: 134, tag: '多質子弱酸（多選）', q: R`某溫度下，[[H2S]] 的 $K_{a1}=10^{-8}$、$K_{a2}=10^{-14}$。關於 0.01 M [[H2S]] 溶液，哪些正確？`,
 o: [R`(A) «H+» ≒ $10^{-5}$ M`, R`(B) «S^2-» ≒ $10^{-14}$ M`, R`(C) «HS-» ≒ $10^{-7}$ M <span class="small">（講義上這個數字被筆劃蓋住，看起來是 $10^{-7}$）</span>`, '(D) «H2S» + «HS-» + «S^2-» = 0.01 M', '(E) «H+» = «HS-» + «S^2-» + «OH-»'],
 steps: [
  {h: '只看第一步，當成單質子弱酸', t: R`\begin{gathered}«H+»\approx«HS-»=\sqrt{C_0K_{a1}}\\=\sqrt{0.01\times10^{-8}}=10^{-5}\end{gathered}`, s: R`(A) <b class="cg">對</b>。«HS-» 也是 $10^{-5}$，不是 $10^{-7}$，(C) <b class="cr">錯</b>。<br><a href="ch3-3a.html?openExternalBrowser=1#q1">→ 為什麼可以只看第一步？看補充說明</a>`},
  {h: '最後一個離子 ≈ Ka2', t: R`K_{a2}=\frac{«H+»«S^2-»}{«HS-»}\approx«S^2-»=10^{-14}`, s: '«H+» 和 «HS-» 一樣大，上下約掉。(B) <b class="cg">對</b>'},
  {h: '(D)：質量平衡', s: '一開始放了 0.01 M 的 [[H2S]]。S 不會不見，只是變成三種樣子：[[H2S]]、[[HS-]]、[[S^2-]]，加起來還是 0.01 M。(D) <b class="cg">對</b><br><a href="ch3-3a.html?openExternalBrowser=1#q2">→ 為什麼可以直接加？看補充說明</a>'},
  {h: '(E)：電荷平衡，要數「電」', t: R`«H+»=«HS-»+\mathbf{2}«S^2-»+«OH-»`, s: '[[S^2-]] 一個帶<b>兩個</b>負電，要乘 2。選項少了 2。(E) <b class="cr">錯</b>'}],
 ans: '(A)(B)(D)', trap: '(D) 和 (E) 很像，但 (D) 在數「硫原子」不用乘 2，(E) 在數「電荷」要乘 2。'},
{id: '類題4-1', pg: 134, tag: '多質子弱酸・倒過來求 Ka（多選）', q: R`某溫度下，0.1 M [[H2S]] 溶液的 pH = 4，且 «S^2-» $=10^{-14}$ M。哪些正確？`,
 o: [R`(A) $K_{a1}$ 約為 $10^{-9}$`, R`(B) $K_{a1}$ 約為 $10^{-4}$`, R`(C) $K_{a2}$ 約為 $10^{-14}$`, R`(D) «HS-» 大約為 $10^{-4}$ M`, '(E) «H+» &gt; «HS-»'],
 steps: [
  {h: 'pH → [H⁺]，也就知道 [HS⁻]', t: R`«H+»=10^{-4}\approx«HS-»`, s: '第一步丟一顆球，就多一個 [[HS-]]，所以兩個幾乎一樣多。(D) <b class="cg">對</b>'},
  {h: '求 Ka1（題型 E：x 已知）', t: R`\begin{aligned}K_{a1}&=\frac{«H+»«HS-»}{«H2S»}\\&=\frac{10^{-4}\times10^{-4}}{0.1}=10^{-7}\end{aligned}`, s: R`不是 $10^{-9}$ 也不是 $10^{-4}$。(A)(B) <b class="cr">錯</b>`},
  {h: '求 Ka2', t: R`\begin{aligned}K_{a2}&=\frac{«H+»«S^2-»}{«HS-»}\\&=\frac{10^{-4}\times10^{-14}}{10^{-4}}=10^{-14}\end{aligned}`, s: '也可以直接用「«S^2-» ≈ $K_{a2}$」。(C) <b class="cg">對</b>'},
  {h: '(E)：差一點點也是「大於」', t: R`«H+»=«HS-»+2«S^2-»+«OH-»`, s: '由電荷平衡：«H+» 等於 «HS-» <b>再加上</b>一點點東西，所以 «H+» &gt; «HS-»。(E) <b class="cg">對</b><br><span class="small">（[[HS-]] 有極少數又丟了第二顆球：[[H+]] 多一點，[[HS-]] 少一點。）</span>'}],
 ans: '(C)(D)(E)', trap: R`(D) 說「大約 $10^{-4}$」和 (E) 說「«H+» 比較大」不衝突：兩個都約 $10^{-4}$，只是 «H+» 多一點點。`},
{id: '單元練習1', pg: 135, tag: 'Kw 的觀念', q: '關於水的離子積 $K_w$ 和溶液酸鹼性，何者正確？<span class="small">（題目寫「哪些」，但這是單選題）</span>',
 o: ['(A) 溫度升高時，$K_w$ 不改變', '(B) 在任何水溶液中 $K_w=$ «H+»«OH-» 恆成立', '(C) 定溫時，在食鹽水中，$K_w$ 會隨食鹽濃度而改變', '(D) 鹽酸溶液中 «H+» = «OH-»', '(E) 定溫下，在純水中加入氫氧化鈉時，$K_w$ 會變大'],
 steps: [
  {h: '一句話：Kw 只跟溫度有關', s: '$K_w$ 是平衡常數。只有<b>溫度</b>會改變它；加鹽、加酸、加鹼都不會。'},
  {h: '逐一看', s: '(A) 溫度升高，$K_w$ 會<b>變大</b>。<b class="cr">錯</b><br>(B) 只要是水溶液，裡面的水都維持這個平衡。<b class="cg">對</b><br>(C) 溫度沒變，$K_w$ 不變。<b class="cr">錯</b><br>(D) 鹽酸是酸性，«H+» &gt; «OH-»。<b class="cr">錯</b><br>(E) 加 [[NaOH]]，«OH-» 變大、«H+» 變小，但<b>乘積不變</b>。<b class="cr">錯</b>'}],
 ans: '(B)'},
{id: '單元練習2', pg: 135, tag: '由 [H⁺] 求 Ka', q: R`25 °C，0.10 M 的單質子弱酸 HA 和 $1.0\times10^{-3}$ M 的鹽酸，測得 «H+» 相同。HA 的 $K_a$ 是多少？`,
 o: [R`(A) $10^{-3}$　(B) $10^{-4}$　(C) $10^{-5}$　(D) $10^{-6}$　(E) $10^{-7}$`],
 steps: [
  {h: '鹽酸是強酸：[H⁺] 就是濃度', t: R`«H+»=1.0\times10^{-3}\ \text{M}`, s: '強酸把球全丟了。所以弱酸 HA 的 «H+» 也是 $10^{-3}$，這就是三行表的 $x$。'},
  {h: '代入 Ka', t: R`\begin{aligned}K_a&=\frac{x^2}{C_0}=\frac{(10^{-3})^2}{0.10}\\&=\frac{10^{-6}}{10^{-1}}=10^{-5}\end{aligned}`, s: '0.10 M 的 HA 只丟了 0.001 M（1%）。'}],
 ans: '(C)', trap: R`以為「«H+» 一樣」代表「兩個酸一樣強」。弱酸要 0.10 M 才丟得出強酸 0.001 M 的球。`},
{id: '單元練習3', pg: 135, tag: '由 pH 求 Kb', q: R`常溫下，某一元弱鹼的 0.10 M 水溶液 pH = 11.3，求 $K_b$。（$\log5=0.7$）`,
 o: [R`(A) $5.0\times10^{-12}$　(B) $5.0\times10^{-11}$　(C) $4.0\times10^{-6}$　(D) $2.0\times10^{-3}$　(E) $4.0\times10^{-5}$`],
 steps: [
  {h: '鹼要用 [OH⁻]：先算 pOH', t: R`\begin{gathered}\text{pOH}=14-11.3=2.7=3-0.3\\{}«OH-»=2\times10^{-3}\end{gathered}`, s: R`$10^{-2.7}=10^{0.3}\times10^{-3}=2\times10^{-3}$。<br><span class="small">（用題目給的 $\log5$ 也行：«H+» $=10^{-11.3}=5\times10^{-12}$，«OH-» $=\dfrac{10^{-14}}{5\times10^{-12}}=2\times10^{-3}$。）</span>`},
  {h: '代入 Kb', t: R`\begin{aligned}K_b&=\frac{x^2}{C_0}=\frac{(2\times10^{-3})^2}{0.10}\\&=\frac{4\times10^{-6}}{10^{-1}}=4\times10^{-5}\end{aligned}`}],
 ans: '(E)', trap: R`(A) 是 «H+»、(D) 是 «OH-»、(C) 是忘了除以 0.10 的 $x^2$。算到一半的數字都被放進選項了。`},
{id: '單元練習4', pg: 135, tag: '弱酸稀釋後的 pH', q: R`取 pH = 3 的 [[CH3COOH]] 水溶液 10 mL，加水至 1000 mL，pH 變為多少？（$K_a=1.8\times10^{-5}$）`,
 o: ['(A) 3　(B) 4　(C) 5　(D) 6　(E) 7'],
 steps: [
  {h: '稀釋了幾倍？', s: '10 mL → 1000 mL，<b>100 倍</b>。醋酸的濃度 $C_0$ 變成 $\\frac{1}{100}$。'},
  {h: '弱酸：[H⁺] 跟著根號走', t: R`\begin{gathered}«H+»=\sqrt{C_0K_a}\\C_0\ \text{變}\ \tfrac1{100}\ \Rightarrow\ «H+»\ \text{變}\ \sqrt{\tfrac1{100}}=\tfrac1{10}\end{gathered}`, s: '邊稀釋，醋酸邊多丟一點球來補，所以 «H+» 沒有掉到 $\\frac{1}{100}$。'},
  {h: '算 pH', t: R`«H+»\text{：}10^{-3}\to10^{-4}\ \Rightarrow\ \text{pH}=4`, s: R`題目給 $K_a$ 是在告訴你「它是弱酸」，這個數字不用代進去。<br><span class="small">（仔細算：原液約 0.056 M，稀釋後約 $5.6\times10^{-4}$ M，pH ≈ 4.0。）</span>`}],
 ans: '(B)', trap: '選 (C) 5：那是<b>強酸</b>稀釋 100 倍的答案。'},
{id: '單元練習5', pg: 135, tag: '由解離度比強弱', q: R`同溫下比較三種酸的強度：<table class="ice"><tr><th>酸</th><th>HX</th><th>HX</th><th>HX</th><th>HY</th><th>HZ</th></tr><tr><td>濃度 (M)</td><td>0.001</td><td>0.1</td><td>0.9</td><td>1</td><td>1</td></tr><tr><td>解離 α (%)</td><td>3</td><td>0.3</td><td>0.1</td><td>0.3</td><td>10</td></tr></table>`,
 o: ['(A) HZ&gt;HY&gt;HX　(B) HX&gt;HY&gt;HZ　(C) HY&gt;HZ&gt;HX', '(D) HX&gt;HZ&gt;HY　(E) HY&gt;HX&gt;HZ'],
 steps: [
  {h: '濃度不一樣，不能直接比解離度', s: 'HY、HZ 都是 1 M，可以直接比：HZ（10%）&gt; HY（0.3%）。<br>但 HX 沒有 1 M 的數據 → 全部換成 $K_a$。'},
  {h: 'Ka ＝ C₀ × α²', t: R`\begin{aligned}\text{HX}&:0.1\times(0.003)^2=9\times10^{-7}\\\text{HY}&:1\times(0.003)^2=9\times10^{-6}\\\text{HZ}&:1\times(0.1)^2=10^{-2}\end{aligned}`, s: R`由 $\alpha=\sqrt{K_a/C_0}$ 倒過來。記得 % 要換成小數：0.3% $=0.003$。<br><span class="small">（HX 用哪一欄算都是 $9\times10^{-7}$，因為 $K_a$ 不隨濃度變。）</span>`},
  {h: '比大小', s: R`$10^{-2}&gt;9\times10^{-6}&gt;9\times10^{-7}$ → HZ &gt; HY &gt; HX。`}],
 ans: '(A)', trap: '看到 HX 有 3% 就以為 HX 比 HY（0.3%）強。那個 3% 是在很稀（0.001 M）的時候量的。'},
{id: '單元練習6', pg: 135, tag: '三種資訊比強弱', q: R`室溫下，濃度都是 0.2 M 的甲、乙、丙三種單質子弱酸：甲的 $K_a=1.8\times10^{-4}$；乙的解離百分比 0.8%；丙的 pH = 2.7。酸性強弱？（$\log2=0.3$）`,
 o: ['(A) 甲&gt;乙&gt;丙　(B) 丙&gt;甲&gt;乙　(C) 甲&gt;丙&gt;乙', '(D) 乙&gt;丙&gt;甲　(E) 丙&gt;乙&gt;甲'],
 steps: [
  {h: '三個給的東西不一樣，統一成 Ka', s: '甲已經是 $K_a$。乙、丙用題型 E 的表換算。'},
  {h: '乙：解離度 → x → Ka', t: R`\begin{gathered}x=0.2\times0.008=1.6\times10^{-3}\\K_a=\frac{(1.6\times10^{-3})^2}{0.2}=1.28\times10^{-5}\end{gathered}`},
  {h: '丙：pH → x → Ka', t: R`\begin{gathered}x=10^{-2.7}=2\times10^{-3}\\K_a=\frac{(2\times10^{-3})^2}{0.2}=2\times10^{-5}\end{gathered}`},
  {h: '比大小', t: R`\underbrace{1.8\times10^{-4}}_{\text{甲}}>\underbrace{2\times10^{-5}}_{\text{丙}}>\underbrace{1.3\times10^{-5}}_{\text{乙}}`, s: R`<span class="small">濃度都是 0.2 M，所以比 «H+» 也可以：甲 $\sqrt{0.2\times1.8\times10^{-4}}=6\times10^{-3}$、丙 $2\times10^{-3}$、乙 $1.6\times10^{-3}$，順序一樣。</span>`}],
 ans: '(C)'}
].map(p => ({...p, q: cc(p.q), o: p.o && p.o.map(cc), ans: cc(p.ans), trap: cc(p.trap), steps: p.steps.map(s => ({h: s.h, t: ct(s.t), s: cc(s.s)}))}));
problems('#list', Q);
$('#jump').innerHTML = Q.map(p => `<a href="#q-${p.id}">${p.id}</a>`).join('');

mini('#try', [
 {q: '60 °C 的<b>純水</b> pH 大約是 6.5。它是？', o: ['酸性', '中性', '鹼性'], a: 1, w: '純水的 [[H+]] 和 [[OH-]] 永遠一樣多，一定中性。', h: ['pH 小於 7 不一定是酸性，要和「這個溫度的中性」比。純水本身就是中性。', '', '純水裡 [[H+]] 和 [[OH-]] 一樣多。']},
 {q: cc(R`0.01 M 的弱酸 HA，$K_a=10^{-6}$。«H+» 是多少？`), o: [R`$10^{-2}$`, R`$10^{-4}$`, R`$10^{-8}$`], a: 1, w: R`$\sqrt{0.01\times10^{-6}}=\sqrt{10^{-8}}=10^{-4}$。`, h: ['那是強酸的算法（全部丟球）。弱酸只有少數丟。', '', '記得開根號：$\\sqrt{C_0K_a}$。']},
 {q: '弱酸加水稀釋，下面哪一個會<b>變大</b>？', o: [cc('«H+»'), '解離度 $\\alpha$', '$K_a$'], a: 1, w: '水變多，丟球的比例變高。', h: ['水多了，每公升的球變少。', '', '$K_a$ 只跟溫度有關，加水不變。']},
 {q: cc('0.1 M 的弱鹼，pH = 11。$K_b$ 是多少？'), o: [R`$10^{-5}$`, R`$10^{-3}$`, R`$10^{-21}$`], a: 0, w: cc(R`pOH $=3$，«OH-» $=10^{-3}$，$K_b=\dfrac{(10^{-3})^2}{0.1}=10^{-5}$。`), h: ['', cc('那是 «OH-»，還要代進 $K_b=x^2/C_0$。'), cc('鹼要用 «OH-» $=10^{-3}$ 算，不是 «H+» $=10^{-11}$。')]},
 {q: cc(R`0.1 M 的 [[H2A]]（$K_{a1}=10^{-5}$、$K_{a2}=10^{-10}$），«A^2-» 大約是多少？`), o: [R`$10^{-3}$`, R`$10^{-5}$`, R`$10^{-10}$`], a: 2, w: cc('最後一個離子 ≈ $K_{a2}$，和濃度無關。'), h: [cc('那是 «H+» 和 «HA-»：$\\sqrt{0.1\\times10^{-5}}$。'), '那是 $K_{a1}$。最後一個離子要看 $K_{a2}$。', '']}
]);
})();
