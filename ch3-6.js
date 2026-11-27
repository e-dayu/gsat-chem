(() => {
'use strict';
// ── 滴定曲線的 pH：用電荷平衡直接解（強、弱都適用）──
const KW = 1e-14;
const solve = f => { let lo = 0, hi = 14; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(10 ** -m) > 0) lo = m; else hi = m; } return (lo + hi) / 2; };
// 瓶裡是酸（Ka = Infinity 為強酸），滴強鹼
const pHacid = (Ca, Va, Ka, Cb) => Vb => { const Vt = Va + Vb, A = Ca * Va / Vt, Na = Cb * Vb / Vt; return solve(H => H + Na - KW / H - A * (Ka === Infinity ? 1 : Ka / (Ka + H))); };
// 瓶裡是鹼（Kb = Infinity 為強鹼），滴強酸
const pHbase = (Cb, Vb, Kb, Ca) => Va => { const Vt = Va + Vb, B = Cb * Vb / Vt, Cl = Ca * Va / Vt, K = KW / Kb; return solve(H => H + B * (Kb === Infinity ? 1 : H / (H + K)) - KW / H - Cl); };
// 瓶裡是 Na2CO3，滴 HCl
const pHcarb = (Cb, Vb, Ca) => Va => { const Vt = Va + Vb, Ct = Cb * Vb / Vt, Cl = Ca * Va / Vt, K1 = 4.3e-7, K2 = 5.6e-11; return solve(H => { const D = H * H + K1 * H + K1 * K2; return H + 2 * Ct - KW / H - Cl - Ct * (K1 * H + 2 * K1 * K2) / D; }); };
const n2 = v => String(+v.toFixed(2));
const ball = (p, x, y, t, col, r = 10) => { const g = el('g', {transform: `translate(${x} ${y})`}, p); el('circle', {r, fill: col, stroke: '#fff', 'stroke-width': 2}, g); st(g, 0, 3.5, t, {style: 'fill:#fff;font-weight:700;font-size:9.5px'}); return g; };

// ── 題型 A：滴定管數球 ──
(() => {
  const s = $('#g1'), AC = [{n: 'HCl', a: 1}, {n: 'H2SO4', a: 2}, {n: 'CH3COOH', a: 1, weak: 1}];
  const SLOT = [[132, 198], [156, 198], [180, 198], [204, 198], [228, 198], [156, 174], [180, 174], [204, 174]];
  el('rect', {x: 172, y: 4, width: 16, height: 74, fill: '#fff', stroke: C.ink, 'stroke-width': 1.6}, s);
  const liq = el('rect', {x: 173.5, width: 13, fill: '#9cc9ea'}, s);
  el('path', {d: 'M172 78L178 92H182L188 78Z', fill: '#fff', stroke: C.ink, 'stroke-width': 1.6}, s);
  for (let i = 1; i < 7; i++) el('path', {d: `M172 ${4 + i * 10.5}h5`, stroke: C.ink, 'stroke-width': 1}, s);
  st(s, 196, 26, 'NaOH 0.1 M', {'text-anchor': 'start', style: `font-size:13.5px;font-weight:700;fill:${C.b}`});
  st(s, 196, 44, '一滴 = 2.5 mL', {'text-anchor': 'start', style: `font-size:12.5px;fill:${C.mu}`});
  st(s, 196, 60, '= 0.25 mmol OH^{−}', {'text-anchor': 'start', style: `font-size:12.5px;fill:${C.mu}`});
  const water = el('path', {d: 'M141 150L96 204Q92 214 104 214H256Q268 214 264 204L219 150Z', fill: '#eaf4fa'}, s);
  el('path', {d: 'M165 100V122L96 204Q92 214 104 214H256Q268 214 264 204L195 122V100', fill: 'none', stroke: C.ink, 'stroke-width': 2, 'stroke-linejoin': 'round'}, s);
  const lab = st(s, 10, 150, '', {'text-anchor': 'start', style: `font-size:13.5px;font-weight:700;fill:${C.r}`});
  st(s, 10, 168, '0.1 M，10 mL', {'text-anchor': 'start', style: `font-size:12.5px;fill:${C.mu}`});
  const cnt = st(s, 10, 186, '', {'text-anchor': 'start', style: `font-size:12.5px;fill:${C.mu}`});
  const gb = el('g', {}, s), drop = el('circle', {r: 5, cx: 180, cy: 96, fill: C.b, opacity: 0}, s);
  let m = 0, k = 0, busy = false, auto = false;
  const draw = gone => {
    const A = AC[m], N = 4 * A.a, left = Math.max(0, N - k), ex = Math.max(0, k - N);
    gb.innerHTML = '';
    for (let i = 0; i < left; i++) ball(gb, SLOT[i][0], SLOT[i][1], 'H^{+}', C.r);
    for (let i = 0; i < ex; i++) ball(gb, SLOT[i][0], SLOT[i][1], 'OH^{−}', C.b);
    if (gone && k <= N && !reduce) { const g = ball(gb, SLOT[left][0], SLOT[left][1], 'H_{2}O', C.mu); Motion.animate(g, {opacity: [1, 0]}, {duration: .7}); }
    water.setAttribute('fill', ex ? '#f9c6dc' : '#eaf4fa');
    set(liq, {y: 6 + k * 7, height: Math.max(0, 71 - k * 7)});
    lab.textContent = ''; const t = st(s, 0, 0, {HCl: 'HCl', H2SO4: 'H_{2}SO_{4}', CH3COOH: 'CH_{3}COOH'}[A.n]); while (t.firstChild) lab.appendChild(t.firstChild); t.remove();
    cnt.textContent = `一個給 ${A.a} 顆球`;
    $('#v1').textContent = n2(k * 2.5) + ' mL'; $('#h1').textContent = n2(left * .25) + ' mmol'; $('#o1').textContent = n2(ex * .25) + ' mmol';
    const done = k > N; $('#d1').textContent = done ? '↺ 重來' : '滴一滴'; $('#p1').disabled = done || busy;
    const ce = tex(`\\ce{${A.n}}`);
    $('#s1').innerHTML = md(k === 0 ? `瓶裡有 $0.1\\times10=1$ mmol 的 ${ce}，一個能給 ${A.a} 顆球 → 共 <b class="cr">${A.a} mmol</b> 的球。（圖上一顆代表 0.25 mmol）${A.weak ? '<br>醋酸是弱酸，球大多還黏在分子上，但<b>能給的總數</b>還是 1 mmol。' : ''}`
      : k < N ? `每滴進 0.25 mmol 的 [[OH-]]，就接走一顆球，變成水。還剩 ${left} 顆。${A.weak ? '<br>球被接走，醋酸就再掉一顆補上，所以一樣會被接完。' : ''}`
      : k === N ? `<b class="cg">當量點！</b>球剛好接完，用了 ${n2(k * 2.5)} mL。<br>檢查：$0.1\\times10\\times${A.a}=0.1\\times${n2(k * 2.5)}\\times1$ ✓${m === 1 ? '<br>同樣是 0.1 M、10 mL，硫酸要用<b>兩倍</b>的 [[NaOH]]。' : m === 2 ? '<br>和鹽酸一樣是 10 mL。<b>強酸弱酸用掉的鹼一樣多。</b>' : ''}`
      : '多了一滴，瓶裡出現多餘的 [[OH-]]，酚酞變<b style="color:#d6337f">粉紅</b> → 這就是<b>滴定終點</b>。<br>真正的一滴很小（約 0.05 mL），所以終點和當量點幾乎一樣。');
  };
  const one = () => new Promise(res => {
    busy = true; $('#p1').disabled = true;
    const fin = () => { k++; busy = false; draw(true); res(); };
    if (reduce) return fin();
    Motion.animate(0, 1, {duration: .38, ease: 'easeIn', onUpdate: t => set(drop, {cy: 96 + t * 62, opacity: t < .95 ? 1 : 0}), onComplete: fin});
  });
  $('#d1').onclick = async () => { if (busy) return; auto = false; if (k > 4 * AC[m].a) { k = 0; draw(); return; } await one(); };
  $('#p1').onclick = async () => { if (busy) return; auto = true; while (auto && k <= 4 * AC[m].a) { await one(); await wait(.28); } auto = false; };
  $$('#b1 button').forEach(b => b.onclick = () => { auto = false; m = +b.dataset.m; k = 0; onOnly($('#b1'), b); draw(); });
  draw();
})();

// ── 題型 C、D 共用的座標 ──
const SYS = [
  {fn: pHacid(.1, 40, Infinity, .1), x: 'NaOH'},
  {fn: pHacid(.1, 40, 1.8e-5, .1), x: 'NaOH'},
  {fn: pHbase(.1, 40, 1.8e-5, .1), x: 'HCl'}];
const X = v => 38 + v / 70 * 310, Y = p => 222 - p / 14 * 206;
const cpath = fn => { const vs = []; for (let v = 0; v <= 70.001; v += .5) vs.push(v); for (let v = 39; v <= 41.001; v += .02) vs.push(v); vs.sort((a, b) => a - b); return vs.map((v, i) => (i ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(fn(v)).toFixed(1)).join(''); };
function base(s) {
  for (let p = 2; p <= 14; p += 2) { el('path', {d: `M${X(0)} ${Y(p)}H${X(70)}`, stroke: '#e6ebef', 'stroke-width': 1}, s); st(s, X(0) - 7, Y(p) + 4, String(p), {'text-anchor': 'end', style: `font-size:12px;fill:${C.mu}`}); }
  for (let v = 10; v <= 70; v += 10) { el('path', {d: `M${X(v)} ${Y(0)}v4`, stroke: C.ink, 'stroke-width': 1.2}, s); if (v % 20 === 0) st(s, X(v), Y(0) + 17, String(v), {style: `font-size:12px;fill:${C.mu}`}); }
  el('path', {d: `M${X(0)} ${Y(14.4)}V${Y(0)}H${X(71.5)}`, stroke: C.ink, 'stroke-width': 1.6, fill: 'none'}, s);
  el('path', {d: `M${X(0)} ${Y(7)}H${X(70)}`, stroke: C.mu, 'stroke-width': 1, 'stroke-dasharray': '3 4'}, s);
  st(s, X(0) + 4, 12, 'pH', {'text-anchor': 'start', style: 'font-size:13px;font-weight:700'});
  const xl = st(s, X(70), Y(0) + 33, '', {'text-anchor': 'end', style: 'font-size:12.5px'});
  const back = el('g', {}, s), cv = el('path', {fill: 'none', stroke: C.b, 'stroke-width': 3, 'stroke-linejoin': 'round'}, s), top = el('g', {}, s);
  return {xl, back, cv, top};
}

// ── 題型 C：四個區域 ──
(() => {
  const s = $('#g2'), P = base(s), I = $('#v2');
  const eq = el('path', {d: `M${X(40)} ${Y(0)}V${Y(14)}`, stroke: C.g, 'stroke-width': 1.4, 'stroke-dasharray': '5 4'}, P.back); st(P.back, X(40) + 4, Y(13.2), '當量點', {'text-anchor': 'start', style: `font-size:12px;fill:${C.g}`});
  const half = el('g', {}, P.back); el('path', {d: `M${X(20)} ${Y(0)}V${Y(14)}`, stroke: C.w, 'stroke-width': 1.2, 'stroke-dasharray': '2 4'}, half); st(half, X(20), Y(13.2), '半當量點', {style: `font-size:12px;fill:${C.w}`});
  const buf = el('rect', {x: X(4), width: X(36) - X(4), y: 0, height: 0, fill: '#fff3c4', opacity: .8, rx: 6}, P.back), bt = st(P.back, X(20), 0, '緩衝區', {style: 'font-size:12px;fill:#8a5a00'});
  const dot = el('g', {}, P.top); el('circle', {r: 9, fill: C.r, stroke: '#fff', 'stroke-width': 3, style: 'filter:drop-shadow(0 2px 3px rgba(0,0,0,.4))'}, dot);
  const tag = st(P.top, 0, 0, '', {style: HALO + 'font-size:14px;font-weight:700'});
  let m = 1; void eq;
  const info = v => {
    const x = .1 * v, r = 4 - x, e = x - 4, vt = n2(40 + v), start = v < .05, isEq = Math.abs(v - 40) < .05, isHalf = Math.abs(v - 20) < .05;
    if (m === 0) return start ? ['HCl', R`強酸<b>全部</b>把球丟出來：$[\ce{H+}]=0.1$ M → pH 1。`]
      : isEq ? ['NaCl', R`<b class="cg">當量點</b>：球剛好接完，只剩 [[NaCl]]。強酸強鹼生的鹽是中性 → <b>pH 7</b>，剛好也是中性點。`]
      : v < 40 ? ['HCl＋NaCl', R`接走了 ${n2(x)} mmol，還剩 <b class="cr">${n2(r)} mmol</b> 強酸，總體積 ${vt} mL。<br>$[\ce{H+}]=\dfrac{${n2(r)}}{${vt}}$ M` + (v > 39 ? '<br>快接完了：再滴一點點，pH 就會<b>往上衝</b>。' : '')]
      : ['NaOH＋NaCl', R`多出 <b class="cb">${n2(e)} mmol</b> 的 [[NaOH]]，總體積 ${vt} mL。<br>$[\ce{OH-}]=\dfrac{${n2(e)}}{${vt}}$ M，pH 由多出來的強鹼決定。`];
    if (m === 1) return start ? ['CH₃COOH', R`只有弱酸，用 3-3 的公式：<br>$[\ce{H+}]=\sqrt{C\times K_a}=\sqrt{0.1\times1.8\times10^{-5}}$ → pH 2.9。起點比強酸<b>高</b>。`]
      : isEq ? ['CH₃COONa', R`<b class="cg">當量點</b>：醋酸全部變成 [[CH3COO-]]（4 mmol ÷ 80 mL＝0.05 M）。它會跟水搶球 → <b class="cb">鹼性</b>。<br>$[\ce{OH-}]=\sqrt{C_s\times\dfrac{K_w}{K_a}}$ → pH 8.7`]
      : v < 40 ? ['CH₃COOH＋CH₃COO⁻', R`${n2(x)} mmol 的醋酸變成醋酸根：剩 HA <b class="cr">${n2(r)}</b>、有 [[A-]] <b class="cb">${n2(x)}</b> mmol → <b>緩衝溶液</b>。<br>$[\ce{H+}]=K_a\times\dfrac{${n2(r)}}{${n2(x)}}$` + (isHalf ? R`<br><b class="cw">半當量點</b>：剛好一半一半，$[\ce{H+}]=K_a$ → <b>pH＝p$K_a$＝4.7</b>` : '')]
      : ['NaOH＋CH₃COO⁻', R`多出 <b class="cb">${n2(e)} mmol</b> 的 [[NaOH]]。強鹼比 [[CH3COO-]] 強太多，只看強鹼：<br>$[\ce{OH-}]=\dfrac{${n2(e)}}{${vt}}$ M`];
    return start ? ['NH₃', R`只有弱鹼：$[\ce{OH-}]=\sqrt{C\times K_b}=\sqrt{0.1\times1.8\times10^{-5}}$ → pOH 2.9 → pH 11.1。`]
      : isEq ? ['NH₄Cl', R`<b class="cg">當量點</b>：氨全部變成 [[NH4+]]（0.05 M）。[[NH4+]] 會掉球 → <b class="cr">酸性</b>。<br>$[\ce{H+}]=\sqrt{C_s\times\dfrac{K_w}{K_b}}$ → pH 5.3`]
      : v < 40 ? ['NH₃＋NH₄⁺', R`${n2(x)} mmol 的氨接了球：剩 [[NH3]] <b class="cb">${n2(r)}</b>、有 [[NH4+]] <b class="cr">${n2(x)}</b> mmol → <b>緩衝溶液</b>。<br>$[\ce{OH-}]=K_b\times\dfrac{${n2(r)}}{${n2(x)}}$` + (isHalf ? R`<br><b class="cw">半當量點</b>：$[\ce{OH-}]=K_b$ → pOH＝p$K_b$＝4.7 → <b>pH 9.3</b>` : '')]
      : ['HCl＋NH₄⁺', R`多出 <b class="cr">${n2(e)} mmol</b> 的 [[HCl]]，只看強酸：<br>$[\ce{H+}]=\dfrac{${n2(e)}}{${vt}}$ M`];
  };
  const draw = () => {
    const v = +I.value, p = SYS[m].fn(v), [c, t] = info(v);
    dot.setAttribute('transform', `translate(${X(v)} ${Y(p)})`); set(tag, {x: Math.min(X(v) + 14, 318), y: Y(p) + (m === 2 ? -14 : 22)}); tag.textContent = 'pH ' + p.toFixed(1);
    $('#v2-o').textContent = v.toFixed(1) + ' mL'; $('#c2').textContent = c; $('#ph2').textContent = p.toFixed(1); $('#ph2').className = p < 6.95 ? 'cr' : p > 7.05 ? 'cb' : 'cg';
    $('#s2').innerHTML = md(t);
    $$('#j2 button').forEach(b => b.classList.toggle('on', Math.abs(+b.dataset.v - v) < .05));
  };
  const sys = () => {
    P.cv.setAttribute('d', cpath(SYS[m].fn)); P.xl.textContent = `滴入 ${SYS[m].x} 的體積 (mL)`;
    half.setAttribute('opacity', m ? 1 : 0); const a = SYS[m].fn(4), b = SYS[m].fn(36);
    set(buf, {y: Y(Math.max(a, b)) - 6, height: m ? Math.abs(Y(a) - Y(b)) + 12 : 0}); set(bt, {y: m === 2 ? Y(Math.min(a, b)) + 20 : Y(Math.max(a, b)) - 12, opacity: m ? 1 : 0});
    onOnly($('#b2'), $(`#b2 [data-m="${m}"]`)); draw();
  };
  I.oninput = draw;
  $$('#b2 button').forEach(b => b.onclick = () => { m = +b.dataset.m; sys(); });
  $$('#j2 button').forEach(b => b.onclick = () => {
    const a = +I.value, z = +b.dataset.v;
    if (reduce) { I.value = z; draw(); return; }
    Motion.animate(a, z, {duration: .9, ease: 'easeInOut', onUpdate: q => { I.value = q; draw(); }, onComplete: () => { I.value = z; draw(); }});
  });
  sys();
})();

// ── 題型 D：指示劑 ──
(() => {
  const s = $('#g3'), P = base(s);
  const IND = [{n: '甲基橙', lo: 3.2, hi: 4.4, a: '#e23b3b', b: '#f2c200', an: '紅', bn: '黃'}, {n: '甲基紅', lo: 4.2, hi: 6.3, a: '#e23b3b', b: '#f2c200', an: '紅', bn: '黃'}, {n: '酚酞', lo: 8.2, hi: 10, a: '#ffffff', b: '#e84a9a', an: '無色', bn: '粉紅'}];
  const df = el('defs', {}, s);
  IND.forEach((d, i) => { const g = el('linearGradient', {id: 'ig' + i, x1: 0, y1: 1, x2: 0, y2: 0}, df); el('stop', {offset: 0, 'stop-color': d.a}, g); el('stop', {offset: 1, 'stop-color': d.b}, g); });
  const band = el('rect', {x: X(0), width: X(70) - X(0), opacity: .55, stroke: '#b9c3cc', 'stroke-width': .8}, P.back), bl = st(P.top, X(69), 0, '', {'text-anchor': 'end', style: HALO + 'font-size:12.5px;font-weight:700'});
  el('path', {d: `M${X(40)} ${Y(0)}V${Y(14)}`, stroke: C.g, 'stroke-width': 1.4, 'stroke-dasharray': '5 4'}, P.back); st(P.back, X(40) + 4, Y(13.2), '當量點 40', {'text-anchor': 'start', style: `font-size:12px;fill:${C.g}`});
  const steep = el('path', {fill: 'none', stroke: C.g, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .45}, P.back);
  const mk = el('g', {}, P.top), ml = el('path', {stroke: C.r, 'stroke-width': 2}, mk), md2 = el('circle', {r: 7, fill: C.r, stroke: '#fff', 'stroke-width': 2.5}, mk), mt2 = st(mk, 0, 0, '', {style: HALO + `font-size:12.5px;font-weight:700;fill:${C.r}`});
  const inv = (fn, target, up) => { let lo = 0, hi = 70; for (let i = 0; i < 50; i++) { const q = (lo + hi) / 2; if ((fn(q) < target) === up) lo = q; else hi = q; } return (lo + hi) / 2; };
  const RNG = [[4, 10], [7, 11], [3, 7]];
  let m = 1, k = 1;
  const draw = () => {
    const fn = SYS[m].fn, d = IND[k], up = m < 2, end = up ? d.hi : d.lo, v = inv(fn, end, up), gap = Math.abs(v - 40), ok = gap <= .6;
    P.cv.setAttribute('d', cpath(fn)); P.xl.textContent = `滴入 ${SYS[m].x} 的體積 (mL)`;
    steep.setAttribute('d', `M${X(40)} ${Y(RNG[m][0])}V${Y(RNG[m][1])}`);
    set(band, {y: Y(d.hi), height: Y(d.lo) - Y(d.hi), fill: `url(#ig${k})`}); set(bl, {y: Y(d.hi) - 5}); bl.textContent = `${d.n} ${d.lo}～${d.hi}`;
    ml.setAttribute('d', `M${X(v)} ${Y(end)}V${Y(0)}`); set(md2, {cx: X(v), cy: Y(end)}); set(mt2, {x: Math.max(X(v) - (ok ? 34 : 0), 70), y: Y(0) - 8, 'text-anchor': 'middle'}); mt2.textContent = `在 ${v.toFixed(1)} mL 變色`;
    if (!reduce) Motion.animate(mk, {opacity: [0, 1]}, {duration: .4});
    onOnly($('#b3'), $(`#b3 [data-m="${m}"]`)); onOnly($('#i3'), $(`#i3 [data-i="${k}"]`));
    const col = up ? `${d.an} → ${d.bn}` : `${d.bn} → ${d.an}`;
    $('#s3').innerHTML = ok
      ? `<b class="cg">✓ 可以用。</b>${d.n}的變色範圍（pH ${d.lo}～${d.hi}）碰得到<b class="cg">綠色的垂直段</b>（約 pH ${RNG[m][0]}～${RNG[m][1]}）。<br>顏色 ${col}，滴到 ${v.toFixed(1)} mL 變完，和當量點只差 ${gap.toFixed(1)} mL。${gap > .2 ? '勉強可以，但還有更準的。' : ''}`
      : `<b class="cr">✗ 不適合。</b>${d.n}的變色範圍（pH ${d.lo}～${d.hi}）在垂直段<b>外面</b>。<br>才滴到 <b class="cr">${v.toFixed(1)} mL</b> 就變完色（${col}），離當量點還差 ${gap.toFixed(1)} mL，算出來的濃度會錯。`;
  };
  $$('#b3 button').forEach(b => b.onclick = () => { m = +b.dataset.m; draw(); });
  $$('#i3 button').forEach(b => b.onclick = () => { k = +b.dataset.i; draw(); });
  draw();
})();

// ── 題目用的小圖（回傳 SVG 字串）──
function cfig(o) {
  const {w = 240, h = 170, x, y, curves = [], xt = [], xm = [], yt = [], pts = [], vl = [], hl = [], xl = '', grid, L = 30, B = 34, alt = '滴定曲線'} = o, Rm = 12, T = 16;
  const FX = v => L + (v - x[0]) / (x[1] - x[0]) * (w - L - Rm), FY = v => h - B - (Math.min(y[1], Math.max(y[0], v)) - y[0]) / (y[1] - y[0]) * (h - T - B), f1 = v => v.toFixed(1);
  let s = `<svg class="mini" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">`;
  if (grid) { for (let v = x[0]; v <= x[1] + .01; v += grid[0]) s += `<path d="M${f1(FX(v))} ${FY(y[0])}V${FY(y[1])}" stroke="#d5dce2" stroke-width=".8"/>`; for (let v = y[0]; v <= y[1] + .01; v += grid[1]) s += `<path d="M${FX(x[0])} ${f1(FY(v))}H${FX(x[1])}" stroke="#d5dce2" stroke-width=".8"/>`; }
  hl.forEach(a => { s += `<path d="M${FX(x[0])} ${f1(FY(a[1]))}H${f1(FX(a[0]))}" stroke="#8a97a4" stroke-dasharray="3 3"/>`; });
  vl.forEach(a => { s += `<path d="M${f1(FX(a[0]))} ${FY(y[0])}V${f1(FY(a[1]))}" stroke="${a[2] || '#8a97a4'}" stroke-dasharray="3 3"/>` + (a[3] ? `<text x="${f1(FX(a[0]))}" y="${f1(FY(a[1])) - 4}" text-anchor="middle" fill="${a[2]}" font-weight="700">${a[3]}</text>` : ''); });
  s += `<path d="M${FX(x[0])} ${T - 8}V${FY(y[0])}H${w - 4}" fill="none" stroke="#1b2733" stroke-width="1.4"/><text x="${L + 5}" y="${T - 5}" text-anchor="start">pH</text><text x="${w - 4}" y="${h - 4}" text-anchor="end">${xl}</text>`;
  xm.forEach(v => { s += `<path d="M${f1(FX(v))} ${FY(y[0])}v3" stroke="#1b2733"/>`; });
  xt.forEach(v => { s += `<path d="M${f1(FX(v))} ${FY(y[0])}v5" stroke="#1b2733"/><text x="${f1(FX(v))}" y="${FY(y[0]) + 16}" text-anchor="middle">${v}</text>`; });
  yt.forEach(v => { s += `<path d="M${FX(x[0])} ${f1(FY(v))}h-4" stroke="#1b2733"/><text x="${FX(x[0]) - 6}" y="${f1(FY(v) + 4)}" text-anchor="end">${v}</text>`; });
  curves.forEach(c => {
    const a = c.from || x[0], b = c.to || x[1], n = 400; let d = '';
    for (let i = 0; i <= n; i++) { const v = a + (b - a) * i / n; d += (i ? 'L' : 'M') + f1(FX(v)) + ' ' + f1(FY(c.fn(v))); }
    s += `<path d="${d}" fill="none" stroke="${c.c || '#0f5f8c'}" stroke-width="${c.sw || 2.2}" stroke-linejoin="round"${c.dash ? ' stroke-dasharray="5 4"' : ''}/>`;
    if (c.t) s += `<text x="${f1(FX(c.tx))}" y="${f1(FY(c.ty))}" text-anchor="middle" fill="${c.c}" font-weight="700" font-size="13">${c.t}</text>`;
  });
  pts.forEach(p => { s += `<circle cx="${f1(FX(p[0]))}" cy="${f1(FY(p[1]))}" r="3.6" fill="#c81e2d"/>` + (p[2] ? `<text x="${f1(FX(p[0]) + (p[3] ?? 8))}" y="${f1(FY(p[1]) + (p[4] ?? 4))}" font-weight="700" font-size="12.5" style="paint-order:stroke;stroke:#fff;stroke-width:3px">${p[2]}</text>` : ''); });
  return s + '</svg>';
}
const BL = '#1f55a8', BR = '#a8552f';
const fE3 = pHacid(.1, 50, Infinity, .125), fJ = pHacid(.3, 25, Infinity, .15), fY = pHacid(10.5 / 28, 28, Infinity, .15), fE4 = pHacid(.1, 20, 1e-5, .05), fL4 = v => 2 + (6 + 2.7 * Math.exp(-v / 7)) / (1 + Math.exp((v - 50) / 2.2)), // 照講義的示意圖畫：平台在 pH 8、垂直段在 50 mL
   fQ8 = pHacid(.01, 25, 1e-5, .01);
const F3 = more => cfig({x: [0, 90], y: [0, 13], xt: [0, 20, 40, 60, 80], xm: [10, 30, 50, 70], yt: [5, 10], xl: '氫氧化鈉溶液體積 (mL)', alt: '曲線甲的垂直段在 50 mL，曲線乙的垂直段在 70 mL',
  curves: [{fn: fJ, to: 62, c: BL, t: '甲', tx: 43, ty: 9.3}, {fn: fY, to: 86, c: BR, t: '乙', tx: 78, ty: 9.3}], vl: more ? [[50, 12.4, BL, '50'], [70, 12.4, BR, '70']] : []});
const FIG = {
  e3: cfig({x: [0, 88], y: [0, 14], xt: [0, 20, 40, 60, 80], xl: '加入 NaOH (mL)', curves: [{fn: fE3, to: 72, c: BR}], vl: [[40, 13.6]], pts: [[40, 3.2], [40, 7], [40, 10.8]], alt: '滴定曲線，垂直段在 40 mL'}),
  l3: F3(false), l3b: F3(true),
  e4: cfig({x: [0, 92], y: [0, 14], xt: [0, 20, 40, 60, 80], yt: [5], xl: 'NaOH 體積 (mL)', curves: [{fn: fE4, to: 86, c: BR}], hl: [[20, 5], [40, fE4(40)]], vl: [[20, 5], [40, 13.6]], pts: [[0, fE4(0), '甲', 7, 12], [20, 5, '乙', -4, -8], [40, fE4(40), '丙', 8, 4]], alt: '甲在起點，乙在 20 mL、pH 5，丙在 40 mL 的垂直段上'}),
  l4: cfig({x: [0, 100], y: [1, 11], xt: [0, 20, 40, 60, 80, 100], yt: [1, 3, 5, 7, 9, 11], grid: [10, 1], xl: 'HCl 體積 (mL)', curves: [{fn: fL4, c: BR}], alt: '下降的滴定曲線，平台在 pH 8，垂直段在 50 mL'}),
  q8: cfig({x: [0, 45], y: [0, 14], xl: 'NaOH 體積 (mL)', curves: [{fn: fQ8, to: 42, c: BR}], pts: [[0, fQ8(0), 'A', 7, 12], [12.5, 5, 'B', -4, -8], [25, fQ8(25), 'C', 8, 4], [37.5, fQ8(37.5), 'D', -4, -8]], alt: '曲線上有 A、B、C、D 四點'}),
  two: cfig({w: 280, h: 180, x: [0, 56], y: [0, 13], xt: [0, 20, 40], yt: [4, 8, 12], xl: '滴入 HCl 的體積 (mL)', curves: [{fn: pHcarb(.1, 20, .1), to: 54, c: BL}], vl: [[20, 12.6, '#d6337f', '第一（酚酞）'], [40, 12.6, '#b45309', '第二（甲基橙）']], pts: [[20, pHcarb(.1, 20, .1)(20)], [40, pHcarb(.1, 20, .1)(40)]], alt: '鹽酸滴定碳酸鈉，有兩個垂直段'})};
$('#f4').innerHTML = FIG.two + '<p class="small" style="text-align:center">例：0.1 M [[Na2CO3]] 20 mL，用 0.1 M [[HCl]] 滴：20 mL 到第一當量點，40 mL 到第二當量點。</p>'.replace(/\[\[(.+?)\]\]/g, (_, c) => tex(`\\ce{${c}}`));
// 單元練習 9 的五個選項
const tS = pHacid(.1, 20, Infinity, .1), tD = pHacid(.01, 20, Infinity, .01);
const OPT = [
  ['(A)', tS, v => tD(v * 20 / 24)],
  ['(B)', tS, tD],
  ['(C)', v => v < 20 ? 4.3 + v / 20 * 2.5 : tS(v), tD],
  ['(D)', tD, tS],
  ['(E)', tD, v => v < 20 ? tD(v) - .25 : tS(v)]];
const fig9 = OPT.map(([n, a, b]) => `<div>${n}${cfig({w: 170, h: 120, L: 24, B: 14, x: [0, 40], y: [0, 14], yt: [7], hl: [[40, 7]], curves: [{fn: a, c: BL, to: 38}, {fn: b, c: '#8c2f39', dash: 1, to: 38}], alt: '選項 ' + n})}</div>`).join('');
const leg9 = `<p class="leg"><i style="border-color:${BL}"></i>實線：0.10 M<i style="border-color:#8c2f39;border-top-style:dashed"></i>虛線：0.010 M</p>`;

// ── 課本題目 ──
const Q = [
{id: '範例1', pg: 167, tag: '滴定計算', q: '被硫酸汙染的水溶液 1.00 L。取 <b>25.00 mL</b>，加溴瑞香草酚藍，用 <b>0.1 M [[NaOH]]</b> 滴定，顏色由黃變藍時用了 <b>20.00 mL</b>。求 [[H2SO4]] 的濃度（M）。',
 steps: [
  {h: '先寫 $a$、$b$', s: '[[H2SO4]] 一個給 <b>2</b> 顆球（$a=2$）。[[NaOH]] 一個接 <b>1</b> 顆（$b=1$）。'},
  {h: '算已知那一邊（鹼）的球數', t: R`0.1\times20.00\times1=2.0\ \text{mmol}`, s: '[[NaOH]] 接走了 2.0 mmol 的球。'},
  {h: '酸給的球數一樣多', t: R`C\times25.00\times2=2.0\ \Rightarrow\ C=0.04\ \text{M}`, s: '設硫酸濃度是 $C$。'},
  {h: '題目裡用不到的數字', s: '「1.00 L」用不到：濃度不會因為只取出 25 mL 就改變。<br>「黃變藍」只是在說<b>終點到了</b>（溴瑞香草酚藍在酸裡黃、在鹼裡藍）。'}],
 ans: '0.04 M', trap: '忘了硫酸是 2 顆球，沒乘 2，會算成 0.08 M。'},
{id: '類題1-1', pg: 167, tag: '由滴定找出是哪個酸', q: '某酸性溶液 35 mL，含此酸 <b>0.068 g</b>，用 <b>0.1 M [[NaOH]] 40 mL</b> 剛好中和。此酸最可能是？（N＝14，S＝32，Cl＝35.5，I＝127）',
 o: ['(A) [[H2S]]　(B) [[HCl]]　(C) [[HI]]　(D) [[HCN]]　(E) [[CH3COOH]]'],
 steps: [
  {h: '鹼接走幾顆球', t: R`0.1\times40\times1=4\ \text{mmol}`, s: '所以這 0.068 g（＝68 mg）的酸，總共給出 4 mmol 的球。'},
  {h: '不知道它是幾質子酸 → 兩種都算', s: '如果是<b>單</b>質子酸：酸有 4 mmol → 分子量 $=68\\div4=17$<br>如果是<b>二</b>質子酸：酸有 2 mmol → 分子量 $=68\\div2=34$'},
  {h: '對照選項的分子量', s: '[[H2S]]＝34（二質子酸）✓<br>[[HCl]]＝36.5、[[HI]]＝128、[[HCN]]＝27、[[CH3COOH]]＝60（都是單質子酸，沒有 17 的）'},
  {h: '結論', s: '只有 [[H2S]]：分子量 34，而且剛好是二質子酸，兩個條件都吻合。「35 mL」用不到。'}],
 ans: '(A)', trap: '直接當成單質子酸算出 17，找不到答案就卡住。選項裡有多質子酸時，要記得試 $a=2$。'},
{id: '範例2', pg: 168, tag: '反滴定', q: '胃藥 <b>0.1 g</b>（制酸成分只有 [[CaCO3]]）磨粉，加入 <b>0.1 M [[HCl]] 25 mL</b>，全溶後加酚酞，用 <b>0.1 M [[NaOH]]</b> 滴定，滴入 <b>18 mL</b> 到終點。（[[CaCO3]] 可視為二元鹼，式量 100）<br>(1) 寫出 [[CaCO3]] 與鹽酸的反應式。<br>(2) [[CaCO3]] 的重量百分率？<br>(3) 為什麼不直接用鹽酸滴定？',
 steps: [
  {h: '(1) 反應式', t: R`\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}`, s: '1 個 [[CaCO3]] 要 2 個 [[HCl]]，所以它能接 <b>2</b> 顆球（$b=2$）。'},
  {h: '(2) 先分清楚誰是酸、誰是鹼', s: '酸只有一個：[[HCl]]。<br>鹼有<b>兩個</b>：[[CaCO3]]（先接掉一部分）和 [[NaOH]]（把剩下的接完）。'},
  {h: '所有酸給的球 ＝ 所有鹼接的球', t: R`\begin{gathered}\underbrace{0.1\times25\times1}_{\ce{HCl}\text{ 給的：}2.5}\\[2pt]=\underbrace{n\times2}_{\ce{CaCO3}\text{ 接的}}+\underbrace{0.1\times18\times1}_{\ce{NaOH}\text{ 接的：}1.8}\end{gathered}`, s: '$n$ 是 [[CaCO3]] 的 mmol 數。'},
  {h: '解出 $n$', t: R`2n=2.5-1.8=0.7\ \Rightarrow\ n=0.35\ \text{mmol}`, s: ''},
  {h: '換成重量和百分率', t: R`\begin{gathered}0.35\times100=35\ \text{mg}=0.035\ \text{g}\\[3pt]\frac{0.035}{0.1}\times100\%=35\%\end{gathered}`, s: ''},
  {h: '(3) 為什麼要繞一圈', s: '[[CaCO3]] <b>不溶於水</b>，和酸反應又慢。直接滴的話，每滴一滴都要等它慢慢溶，指示劑什麼時候該變色看不準。<br>所以先加<b>過量</b>的酸讓它一次反應完，再把多的酸滴回來。'}],
 ans: '(1) [[CaCO3 + 2HCl -> CaCl2 + H2O + CO2]]　(2) 35%　(3) [[CaCO3]] 難溶於水、反應慢，直接滴定不易判斷終點', trap: '把 2.5 和 1.8 加起來。[[NaOH]] 和 [[CaCO3]] 是<b>同一邊</b>（都是鹼），要從酸的球數裡<b>扣掉</b> [[NaOH]] 接走的，才是 [[CaCO3]] 接的。'},
{id: '類題2-1', pg: 168, tag: '反滴定', q: '苯甲酸是<b>單質子酸</b>（分子量 122）。取若干克溶於水，滴入 <b>0.5 M [[NaOH]] 50 mL</b> 發現過量，再用 <b>0.1 M [[H2SO4]] 25 mL</b> 反滴定到當量點。苯甲酸有幾克？',
 o: ['(A) 1.22　(B) 2.44　(C) 2.75　(D) 3.66　(E) 5.20'],
 steps: [
  {h: '誰是酸、誰是鹼', s: '鹼只有一個：[[NaOH]]。<br>酸有<b>兩個</b>：苯甲酸（$a=1$）和後來補的 [[H2SO4]]（$a=2$）。'},
  {h: '鹼接的球', t: R`0.5\times50\times1=25\ \text{mmol}`, s: ''},
  {h: '硫酸給的球', t: R`0.1\times25\times2=5\ \text{mmol}`, s: '別忘了硫酸要乘 2。'},
  {h: '剩下的就是苯甲酸給的', t: R`25-5=20\ \text{mmol}`, s: '苯甲酸是單質子酸，所以苯甲酸就是 20 mmol。'},
  {h: '換成克', t: R`20\ \text{mmol}\times122=2440\ \text{mg}=2.44\ \text{g}`, s: ''}],
 ans: '(B)', trap: '硫酸沒乘 2，會算成 $25-2.5=22.5$ mmol → 2.75 g，剛好是選項 (C)。'},
{id: '範例3', pg: 174, tag: '標定＋讀滴定曲線', q: '取 <b>0.51 g KHP</b>（鄰-苯二甲酸氫鉀，式量 204，結構上有一個 –COOH 和一個 –COOK）配成溶液，需 <b>[[NaOH]] 20 mL</b> 使酚酞變紅。再取 <b>50 mL</b> 未知濃度鹽酸，用同一瓶 [[NaOH]] 滴定，曲線如下：' + FIG.e3 + '(1) [[NaOH]] 的濃度？　(2) 鹽酸的濃度？　(3) 滴入 [[NaOH]] 75 mL 時的 $[\\ce{H+}]$？',
 steps: [
  {h: '(1) KHP 能給幾顆球', s: 'KHP 只有<b>一個</b> –COOH（另一邊 –COOK 的 H 已經換成 K）→ 單質子酸，$a=1$。', t: R`\frac{0.51\ \text{g}}{204}=0.0025\ \text{mol}=2.5\ \text{mmol}`},
  {h: '(1) 球數相等，求 NaOH 濃度', t: R`2.5\times1=C_B\times20\times1\ \Rightarrow\ C_B=0.125\ \text{M}`, s: ''},
  {h: '(2) 從圖讀當量點', s: '垂直段在 <b>40 mL</b> → 滴到 40 mL 時剛好接完鹽酸的球。', t: R`C_A\times50\times1=0.125\times40\times1\ \Rightarrow\ C_A=0.1\ \text{M}`},
  {h: '(3) 75 mL 在當量點之後', s: '超過 40 mL，瓶裡是<b>多出來的 [[NaOH]]</b>。多了 $75-40=35$ mL。', t: R`\text{多出的 }\ce{OH-}=0.125\times35=4.375\ \text{mmol}`},
  {h: '(3) 除以總體積', t: R`[\ce{OH-}]=\frac{4.375}{50+75}=0.035\ \text{M}`, s: '總體積是鹽酸 50 mL 加上滴進去的 75 mL。'},
  {h: '(3) 換成 [[H+]]', t: R`[\ce{H+}]=\frac{10^{-14}}{0.035}\approx2.9\times10^{-13}\ \text{M}`, s: '題目問的是 $[\\ce{H+}]$，用 $K_w$ 換。'}],
 ans: '(1) 0.125 M　(2) 0.1 M　(3) 約 $2.9\\times10^{-13}$ M', trap: '(3) 總體積只寫 75 mL，忘了原本的 50 mL；或算出 $[\\ce{OH-}]$ 就當成答案。'},
{id: '類題3-1', pg: 174, tag: '比較兩條曲線（多選）', q: '用酚酞當指示劑，以 [[NaOH]] 滴定 <b>25 mL 硫酸</b>，得曲線甲。若先在同體積的硫酸裡加入 <b>1.0 M 鹽酸 3.0 mL</b>，再用同一瓶 [[NaOH]] 滴定，得曲線乙。哪些正確？' + FIG.l3,
 o: ['(A) 硫酸濃度為 0.30 M', '(B) 硫酸濃度為 0.15 M', '(C) 氫氧化鈉濃度為 0.20 M', '(D) 氫氧化鈉濃度為 0.15 M', '(E) 到達滴定終點時，兩溶液顏色皆由無色變成粉紅色'],
 steps: [
  {h: '兩個未知數，從哪裡下手？', s: '硫酸濃度、[[NaOH]] 濃度都不知道。但是<b>甲和乙只差在那 3.0 mL 鹽酸</b>，而鹽酸的量是知道的。先用「差」來算。'},
  {h: '讀圖：兩條的當量點', s: '甲的垂直段在 <b>50 mL</b>，乙在 <b>70 mL</b>。' + FIG.l3b + '乙多用了 $70-50=20$ mL 的 [[NaOH]]。'},
  {h: '多的 20 mL 就是用來接鹽酸的球', t: R`\underbrace{1.0\times3.0\times1}_{\text{鹽酸的球}=3.0}=C_B\times20\times1\ \Rightarrow\ C_B=0.15\ \text{M}`, s: '(C) <b class="cr">錯</b>、(D) <b class="cg">對</b>。'},
  {h: '回到曲線甲，求硫酸', t: R`C\times25\times2=0.15\times50\times1\ \Rightarrow\ C=0.15\ \text{M}`, s: '硫酸 $a=2$。(A) <b class="cr">錯</b>、(B) <b class="cg">對</b>。'},
  {h: '(E) 顏色', s: '酚酞在酸裡<b>無色</b>。瓶裡本來是酸，滴 [[NaOH]] 到終點變<b>粉紅</b>。兩杯都一樣。<b class="cg">對</b>'},
  {h: '讀圖沒把握時，用選項驗算', s: '如果 [[NaOH]] 是 0.20 M，3.0 mmol 的鹽酸只需要多 15 mL，兩條線只會差 15 mL。圖上差的是兩小格（20 mL），所以是 0.15 M。'}],
 ans: '(B)(D)(E)', trap: '這題的讀圖值（50、70）是照講義的圖讀的，圖很小。如果老師的答案不同，請回報。'},
{id: '範例4', pg: 175, tag: '讀弱酸的滴定曲線（多選）', q: '以 <b>0.05 M [[NaOH]]</b> 滴定未知濃度的 <b>[[CH3COOH]] 20 mL</b>，曲線如下。哪些正確？' + FIG.e4,
 o: ['(A) 丙點呈現中性', '(B) 可以用酚酞為指示劑', '(C) [[CH3COOH]] 的 $K_a=1.0\\times10^{-5}$', '(D) 滴定前 [[CH3COOH]] 的濃度為 0.5 M', '(E) 甲點的 pH＝3'],
 steps: [
  {h: '先認出三個點', s: '<b>甲</b>：還沒滴，只有醋酸（起點）。<br><b>丙</b>：在垂直段上，40 mL → <b>當量點</b>。<br><b>乙</b>：20 mL，剛好是 40 的一半 → <b>半當量點</b>，pH＝5。'},
  {h: '(D) 用當量點求濃度', t: R`C\times20\times1=0.05\times40\times1\ \Rightarrow\ C=0.1\ \text{M}`, s: '不是 0.5 M。<b class="cr">錯</b>'},
  {h: '(C) 半當量點：pH＝p$K_a$', t: R`\text{p}K_a=5\ \Rightarrow\ K_a=1.0\times10^{-5}`, s: '半當量點時 HA 和 [[A-]] 一樣多，$[\\ce{H+}]=K_a$。<b class="cg">對</b>'},
  {h: '(E) 起點是弱酸', t: R`\begin{gathered}[\ce{H+}]=\sqrt{C\times K_a}=\sqrt{0.1\times10^{-5}}\\[3pt]=10^{-3}\ \Rightarrow\ \text{pH}=3\end{gathered}`, s: '用剛才算出來的 $C$ 和 $K_a$。<b class="cg">對</b>'},
  {h: '(A)(B) 當量點的酸鹼性', s: '丙點瓶裡只剩 [[CH3COONa]]：弱酸＋強鹼的鹽 → <b>鹼性</b>，不是中性。(A) <b class="cr">錯</b><br>當量點偏鹼 → 用在鹼性變色的<b>酚酞</b>。(B) <b class="cg">對</b>'}],
 ans: '(B)(C)(E)', trap: '(A) 以為當量點就是中性。弱酸被強鹼滴定，當量點 pH＞7。'},
{id: '類題4-1', pg: 175, tag: '由曲線求 Kb', q: '以 <b>0.01 M 鹽酸</b>滴定 <b>[[NH3]] 水溶液 50.0 mL</b>，pH 變化如下。[[NH3]] 的 $K_b$ 接近？' + FIG.l4,
 o: ['(A) $1\\times10^{-2}$　(B) $1\\times10^{-4}$　(C) $1\\times10^{-6}$　(D) $1\\times10^{-8}$　(E) $1\\times10^{-10}$'],
 steps: [
  {h: '找當量點', s: '垂直段在 <b>50 mL</b>。'},
  {h: '找半當量點，讀 pH', s: '一半是 <b>25 mL</b>，在平平的那一段上，pH 大約是 <b>8</b>。'},
  {h: '弱鹼的半當量點：pOH＝p$K_b$', s: '半當量點時 [[NH3]] 和 [[NH4+]] 一樣多，$[\\ce{OH-}]=K_b$。<br><b>注意是 [[OH-]]</b>，所以要先把 pH 換成 pOH。', t: R`\text{pOH}=14-8=6\ \Rightarrow\ K_b=1\times10^{-6}`}],
 ans: '(C)', trap: '直接把 pH 8 當成 p$K_b$，選成 (D)。弱鹼要用 <b>pOH</b>。<br>（真正的氨 $K_b$ 是 $1.8\\times10^{-5}$，這題是照題目的圖算，圖上平台在 pH 8。）'},
{id: '單元練習1', pg: 178, tag: '觀念（選錯的）', q: '下列敘述，何者<b>錯誤</b>？',
 o: ['(A) 用指示劑觀察到的滴定終點與當量點不一定相等', '(B) 達到當量點時，溶液不一定呈中性', '(C) 強酸強鹼的滴定可選用變色範圍在 pH 8～10 的酚酞', '(D) 用 0.1 M [[NaOH]] 滴定 0.1 M 醋酸，達終點時溶液會使石蕊試紙變藍', '(E) 達到當量點時，酸的莫耳數需等於鹼的莫耳數'],
 steps: [
  {h: '(A)(B)', s: '(A) 終點是「看到變色」，當量點是「球剛好接完」，選對指示劑只是很接近。<b class="cg">對</b><br>(B) 當量點的酸鹼性看鹽，弱酸＋強鹼就是鹼性。<b class="cg">對</b>'},
  {h: '(C)(D)', s: '(C) 強酸強鹼的垂直段很長（約 pH 4～10），酚酞的 8.2～10 在裡面。<b class="cg">對</b><br>(D) 弱酸＋強鹼，終點時是 [[CH3COONa]]，鹼性 → 石蕊變藍。<b class="cg">對</b>'},
  {h: '(E)', s: '相等的是<b>球數</b>（[[H+]] 和 [[OH-]] 的莫耳數），不是酸和鹼的莫耳數。例：1 mol [[H2SO4]] 要 2 mol [[NaOH]]。<b class="cr">錯</b>'}],
 ans: '(E)'},
{id: '單元練習2', pg: 178, tag: '求幾質子酸', q: '某酸 <b>1.5 g</b>（分子量 150）溶於水，用 <b>1 M [[NaOH]]</b> 滴定，共需 <b>20 mL</b>。此酸為幾質子酸？',
 o: ['(A) 1　(B) 2　(C) 3　(D) 4　(E) 5'],
 steps: [
  {h: '酸有幾莫耳', t: R`\frac{1.5}{150}=0.01\ \text{mol}=10\ \text{mmol}`, s: ''},
  {h: '鹼接了幾顆球', t: R`1\times20\times1=20\ \text{mmol}`, s: ''},
  {h: '一個酸給幾顆', t: R`10\times a=20\ \Rightarrow\ a=2`, s: '10 mmol 的酸給出 20 mmol 的球 → 一個給 2 顆。'}],
 ans: '(B)'},
{id: '單元練習3', pg: 178, tag: '反滴定', q: '未知濃度鹽酸 <b>30 mL</b>，加入 <b>0.05 M [[NaOH]] 100 mL</b> 發現過量，再用 <b>0.1 M 硫酸</b>反滴定，用去 <b>2.5 mL</b>。鹽酸濃度？',
 o: ['(A) 0.12　(B) 0.15　(C) 0.18　(D) 0.20　(E) 0.25'],
 steps: [
  {h: '誰是酸、誰是鹼', s: '鹼：[[NaOH]]。　酸有兩個：鹽酸（$a=1$）、硫酸（$a=2$）。'},
  {h: '所有酸的球 ＝ 所有鹼的球', t: R`\begin{gathered}\underbrace{C\times30\times1}_{\text{鹽酸}}+\underbrace{0.1\times2.5\times2}_{\text{硫酸}}\\[2pt]=\underbrace{0.05\times100\times1}_{\ce{NaOH}}\end{gathered}`, s: ''},
  {h: '解', t: R`30C+0.5=5\ \Rightarrow\ C=\frac{4.5}{30}=0.15\ \text{M}`, s: ''}],
 ans: '(B)', trap: '硫酸沒乘 2。'},
{id: '單元練習4', pg: 178, tag: '當量點前的 pH', q: '以 <b>0.1 M [[NaOH]]</b> 滴定 <b>0.1 M [[HCl]] 50 mL</b>，當 <b>pH＝2.0</b> 時，用去幾 mL 的 [[NaOH]]？',
 o: ['(A) 25　(B) 28　(C) 32　(D) 41　(E) 50'],
 steps: [
  {h: '現在在哪一區', s: 'pH 2 還是酸性 → 還沒到當量點（當量點要 50 mL）。瓶裡是<b>剩下的強酸</b>。'},
  {h: '設滴了 $V$ mL，列出剩下的酸', t: R`[\ce{H+}]=\frac{0.1\times50-0.1\times V}{50+V}=10^{-2}`, s: '分子：原本的球 − 被接走的球。分母：<b>總體積</b>。'},
  {h: '解', t: R`5-0.1V=0.5+0.01V\ \Rightarrow\ 0.11V=4.5\ \Rightarrow\ V\approx41`, s: '兩邊同乘 $(50+V)$。'}],
 ans: '(D)', trap: '分母只寫 50，忘了加上滴進去的體積（會算成 45，沒有這個選項）。<br>也可以想：已經滴了 41 mL、接走八成以上的球，pH 才從 1 升到 2 —— 當量點前 pH 升得很慢。'},
{id: '單元練習5', pg: 178, tag: '制酸劑（題組）', q: '正常胃液 pH 2.3（$[\\ce{H+}]=5\\times10^{-3}$ M）。某病患胃液 pH 降到 2。需要多少 mg 的 [[Mg(OH)2]]（式量 58），才能使 <b>1 L</b> 胃液恢復到 pH 2.3？',
 o: ['(A) 116　(B) 145　(C) 232　(D) 290　(E) 320'],
 steps: [
  {h: '不是全部中和，只要「降到正常」', s: 'pH 2 → $[\\ce{H+}]=0.01$ M。目標是 $0.005$ M。'},
  {h: '要拿走幾顆球', t: R`(0.01-0.005)\times1\ \text{L}=0.005\ \text{mol}`, s: '1 L 裡要拿走 0.005 mol 的 [[H+]]。（藥片加進去，體積變化不計）'},
  {h: '[[Mg(OH)2]] 一個接 2 顆', t: R`n\times2=0.005\ \Rightarrow\ n=0.0025\ \text{mol}`, s: ''},
  {h: '換成 mg', t: R`0.0025\times58=0.145\ \text{g}=145\ \text{mg}`, s: ''}],
 ans: '(B)', trap: '把 0.01 mol 全部中和（會算成 290 mg，選項 D）。題目只要回到 pH 2.3。'},
{id: '單元練習6', pg: 178, tag: '制酸劑（題組）', q: '承上題，改用其他制酸劑，哪一種有效成分所需的<b>質量最少</b>？',
 o: ['(A) [[CaCO3]]（100）　(B) [[NaHCO3]]（84）　(C) [[Al(OH)3]]（78）　(D) [[MgCO3]]（84）　(E) [[Na2CO3]]（106）'],
 steps: [
  {h: '要接的球數都一樣', s: '都是要接走 0.005 mol。所以比的是：<b>接一顆球要花幾克</b>＝式量 ÷ 能接的球數 $b$。'},
  {h: '每個能接幾顆', s: '[[CaCO3]]、[[MgCO3]]、[[Na2CO3]]：[[CO3^2-]] 接 <b>2</b> 顆（變成 [[H2O]]＋[[CO2]]）。<br>[[NaHCO3]]：[[HCO3-]] 接 <b>1</b> 顆。<br>[[Al(OH)3]]：3 個 [[OH-]]，接 <b>3</b> 顆。'},
  {h: '算「式量 ÷ $b$」', s: '(A) $100\\div2=50$　(B) $84\\div1=84$　(C) $78\\div3=$ <b class="cg">26</b>　(D) $84\\div2=42$　(E) $106\\div2=53$'},
  {h: '最小的最省', s: '[[Al(OH)3]] 每接 1 mol 的球只要 26 g，最少。（實際需要 $0.005\\times26=0.13$ g＝130 mg）'}],
 ans: '(C)'},
{id: '單元練習7', pg: 179, tag: '強酸 vs 弱酸的滴定', q: '同體積的 0.1 M [[HCl]] 和 0.1 M [[HF]]，都用 0.1 M [[NaOH]] 滴定。兩個實驗中，下列何者<b>相同</b>？',
 o: ['(A) 一開始時的 pH 值', '(B) 達當量點時所加入 [[NaOH]] 的量', '(C) 在中性點時所加入 [[NaOH]] 的量', '(D) 達當量點時的 pH 值', '(E) 滴定曲線中的緩衝區域'],
 steps: [
  {h: '兩杯哪裡一樣、哪裡不一樣', s: '一樣：濃度、體積 → <b>酸的莫耳數一樣</b>，都是單質子 → <b>能給的球數一樣</b>。<br>不一樣：[[HCl]] 是強酸，[[HF]] 是弱酸。'},
  {h: '(B)', s: '球數一樣 → 到當量點要用的 [[NaOH]] 一樣多。<b class="cg">相同</b>'},
  {h: '(A)(D)(E)', s: '(A) 強酸起點 pH 1，弱酸比較高。不同。<br>(D) [[NaCl]] 中性（pH 7）；[[NaF]] 鹼性（pH＞7）。不同。<br>(E) 只有弱酸的曲線有緩衝區。不同。'},
  {h: '(C) 中性點', s: '[[HCl]]：當量點就是 pH 7 → 中性點＝當量點。<br>[[HF]]：當量點 pH＞7，所以 pH 7 出現在當量點<b>之前</b>，[[NaOH]] 用得比較少。不同。'}],
 ans: '(B)', trap: '以為弱酸「比較弱」，用的鹼比較少。滴定看的是能給的球的<b>總數</b>，和強弱無關。'},
{id: '單元練習8', pg: 179, tag: '由滴定數據求 Ka', q: '在 <b>25.00 mL 的 HX</b> 溶液中逐量加入 <b>0.010 M [[NaOH]]</b>，pH 變化如下：' + FIG.q8 + '<table class="ice"><tr><th></th><th>NaOH (mL)</th><th>pH</th></tr><tr><td>A</td><td>0</td><td>3.5</td></tr><tr><td>B</td><td>12.50</td><td>5.0</td></tr><tr><td>C</td><td>25.00</td><td>8.0</td></tr><tr><td>D</td><td>37.50</td><td>12.0</td></tr></table>HX 為單質子酸。若將 <b>10 mL 的 0.100 M HX</b> 與等體積的 <b>0.100 M NaX</b> 混合，$[\\ce{H+}]$ 約為多少 M？',
 o: ['(A) $1\\times10^{-4}$　(B) $1\\times10^{-5}$　(C) $1\\times10^{-7}$　(D) $1\\times10^{-8}$　(E) $1\\times10^{-9}$'],
 steps: [
  {h: '最後要算的是什麼溶液', s: 'HX（弱酸）＋ NaX（它的鹽）→ <b>緩衝溶液</b>。要用 $[\\ce{H+}]=K_a\\times\\dfrac{n_{\\ce{HX}}}{n_{\\ce{X-}}}$，所以先要知道 $K_a$。'},
  {h: '從圖找當量點', s: 'C 在陡升的那一段上 → <b>C（25.00 mL）是當量點</b>。pH 8.0＞7 也確認 HX 是弱酸。'},
  {h: '半當量點給 $K_a$', s: 'B 是 12.50 mL，剛好是 25.00 的一半 → 半當量點，pH＝p$K_a$。', t: R`\text{p}K_a=5.0\ \Rightarrow\ K_a=1\times10^{-5}`},
  {h: '代回緩衝公式', t: R`\begin{gathered}[\ce{H+}]=10^{-5}\times\frac{0.100\times10}{0.100\times10}\\[3pt]=1\times10^{-5}\ \text{M}\end{gathered}`, s: 'HX 和 NaX 都是 1 mmol，一樣多 → $[\\ce{H+}]=K_a$。'}],
 ans: '(B)', trap: '看到 A 點 pH 3.5 就拿去算，或把 C 點的 pH 8 當成答案。這題的關鍵是認出 <b>B 是半當量點</b>。'},
{id: '單元練習9', pg: 179, tag: '濃度不同的兩條曲線', q: '<b>實線</b>：20 mL 的 0.10 M [[HCl]]，滴入 0.10 M [[NaOH]]。<br><b>虛線</b>：20 mL 的 0.010 M [[HCl]]，滴入 0.010 M [[NaOH]]。<br>哪一張圖正確？' + leg9 + `<div class="figs">${fig9}</div>`,
 steps: [
  {h: '比三件事：起點、當量點位置、終點', s: '每一項都問：實線和虛線誰高、誰低，或在哪裡。'},
  {h: '當量點在哪裡', s: '實線：$0.10\\times20=0.10\\times V$ → 20 mL。<br>虛線：$0.010\\times20=0.010\\times V$ → 也是 20 mL。<br>兩條的垂直段在<b>同一個位置</b>，而且都是強酸強鹼，當量點都在 pH 7。→ (A) 的虛線偏右，刪掉。'},
  {h: '起點（還沒滴）', s: '實線：0.10 M 強酸 → pH 1。　虛線：0.010 M → pH 2。<br><b>虛線比較高</b>。→ (C)(D) 是實線高，刪掉；(E) 兩條幾乎重疊，也不對。'},
  {h: '終點（滴了很多之後）', s: '後面是多出來的 [[NaOH]]。實線的 [[NaOH]] 比較濃 → pH 比較高（接近 13）；虛線比較低（接近 12）。<br><b>虛線比較低</b>。→ 只有 (B) 符合。'},
  {h: '整理', s: '稀的溶液：酸沒那麼酸、鹼沒那麼鹼 → 整條曲線<b>往 pH 7 靠攏</b>，垂直段比較短，但位置不變。'}],
 ans: '(B)', trap: '以為濃度變成 $\\frac{1}{10}$，當量點的體積也會變。酸和鹼<b>一起</b>變稀，體積不變。'}
];
// 手機寬度放不下的式子：在 ⇒ 的地方換行
Q.forEach(q => q.steps.forEach(x => { if (x.t && !/begin\{/.test(x.t) && /\\Rightarrow/.test(x.t)) x.t = R`\begin{gathered}` + x.t.replace(/\\ \\Rightarrow\\ /g, () => R`\\[3pt]\Rightarrow\ `) + R`\end{gathered}`; }));
problems('#list', Q);
$('#jump').innerHTML = Q.map(q => `<a href="#q-${q.id}">${q.id}</a>`).join('');

mini('#try', [
 {q: '0.1 M [[H2SO4]] 10 mL，要用 0.1 M [[NaOH]] 幾 mL 才到當量點？', o: ['5 mL', '10 mL', '20 mL'], a: 2, w: '硫酸一個給 2 顆球：$0.1\\times10\\times2=0.1\\times V\\times1$。', h: ['硫酸能給的球比較多，要用的鹼應該比較多。', '硫酸是幾質子酸？$a$ 要乘進去。', '']},
 {q: '同濃度、同體積的 [[HCl]] 和 [[CH3COOH]]，滴到當量點，哪一個用的 [[NaOH]] 多？', o: ['[[HCl]] 多', '一樣多', '[[CH3COOH]] 多'], a: 1, w: '能給的球總數一樣，和強弱無關。', h: ['弱酸的球被接走後會繼續掉，最後全部會掉完。', '', '兩個都是單質子酸，莫耳數也一樣。']},
 {q: '用 [[NaOH]] 滴定醋酸，當量點的 pH？', o: ['小於 7', '等於 7', '大於 7'], a: 2, w: '當量點只剩 [[CH3COONa]]，弱酸＋強鹼的鹽是鹼性。', h: ['當量點時醋酸已經用完了，瓶裡剩什麼鹽？', '強酸＋強鹼才是 7。', '']},
 {q: '用 [[HCl]] 滴定氨水，要選哪個指示劑？', o: ['酚酞（8.2～10.0）', '甲基紅（4.2～6.3）'], a: 1, w: '當量點是 [[NH4Cl]]，偏酸（約 5.3），選在酸性變色的。', h: ['當量點是 [[NH4Cl]]，是酸性還是鹼性？酚酞會在當量點之前就變色。', '']},
 {q: '某弱酸的滴定曲線，當量點在 30 mL；15 mL 時 pH＝4。它的 $K_a$？', o: ['$10^{-4}$', '$10^{-10}$', '$4$'], a: 0, w: '15 mL 是半當量點，pH＝p$K_a$＝4。', h: ['', '弱<b>酸</b>直接用 pH，不用拿 14 去減（那是弱鹼）。', 'p$K_a=4$，$K_a$ 要寫成 $10^{-4}$。']}
]);
})();
