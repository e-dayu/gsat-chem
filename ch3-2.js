(() => {
'use strict';
const ball = (p, r = 15) => { const g = el('g', {}, p); el('circle', {r, fill: C.r, stroke: '#fff', 'stroke-width': 3, style: 'filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))'}, g); st(g, 0, 5, 'H^{+}', {style: 'fill:#fff;font-weight:700;font-size:14px'}); return g; };
const box = (p, x, col) => { el('rect', {x: x - 62, y: 62, width: 124, height: 66, rx: 14, fill: '#fff', stroke: col, 'stroke-width': 2.5}, p); return [st(p, x, 104, '', {style: 'font-size:24px;font-weight:700'}), st(p, x, 152, '', {style: `font-size:15px;font-weight:700;fill:${col}`}), st(p, x, 172, '', {style: `font-size:13.5px;fill:${C.mu}`})]; };

// ── 題型 A：傳球 ──
(() => {
  const s = $('#g1');
  const RX = [
    {d: ['HCl', 'Cl^{−}'], a: ['H_{2}O', 'H_{3}O^{+}'], eq: R`\ce{HCl + H2O <=> Cl- + H3O+}`, n: ['[[HCl]]', '[[H2O]]', '[[Cl-]]', '[[H3O+]]'], x: '這裡的水<b class="cb">接球</b>，所以水是<b class="cb">鹼</b>。'},
    {d: ['H_{2}O', 'OH^{−}'], a: ['NH_{3}', 'NH_{4}^{+}'], eq: R`\ce{H2O + NH3 <=> OH- + NH4+}`, n: ['[[H2O]]', '[[NH3]]', '[[OH-]]', '[[NH4+]]'], x: '這裡的水<b class="cr">傳球</b>，所以水是<b class="cr">酸</b>。同一個水，角色不一樣。'},
    {d: ['HCl', 'Cl^{−}'], a: ['NH_{3}', 'NH_{4}^{+}'], eq: R`\ce{HCl(g) + NH3(g) -> NH4Cl(s)}`, n: ['[[HCl]]', '[[NH3]]', '[[Cl-]]', '[[NH4+]]'], x: '兩個氣體碰在一起，沒有水、也沒有 [[OH-]]，照樣是酸鹼反應。'}];
  const [tl, ll, nl] = box(s, 96, C.r), [tr, lr, nr] = box(s, 264, C.b), b = ball(s);
  el('path', {d: 'M150 34q30 -22 60 0', fill: 'none', stroke: C.mu, 'stroke-width': 1.6, 'stroke-dasharray': '4 4'}, s);
  let m = 0, at = 0, an;
  const txt = (t, v) => { t.innerHTML = ''; const n = st(s, 0, 0, v); while (n.firstChild) t.appendChild(n.firstChild); n.remove(); };
  const pos = t => b.setAttribute('transform', `translate(${lerp(140, 220, t)} ${50 - Math.sin(t * Math.PI) * 30})`);
  const label = () => {
    const r = RX[m];
    txt(tl, r.d[at]); txt(tr, r.a[at]);
    ll.textContent = at ? '共軛鹼' : '酸（傳球）'; lr.textContent = at ? '共軛酸' : '鹼（接球）';
    nl.textContent = at ? '少了一顆球' : '手上有球'; nr.textContent = at ? '多了一顆球' : '準備接';
    $('#p1').textContent = at ? '◀ 傳回去' : '▶ 傳球'; $('#f1').innerHTML = tex(r.eq, true);
    $('#s1').innerHTML = md(at ? `${r.n[0]} 把球傳給 ${r.n[1]}：${r.n[0]} 是<b class="cr">酸</b>，${r.n[1]} 是<b class="cb">鹼</b>。${r.x}<br>傳完之後 ${r.n[3]} 手上有球，<b>倒著走時</b>換它當酸、${r.n[2]} 當鹼。` : `球現在在 ${r.n[0]} 手上。按「傳球」看它傳給誰。`);
  };
  const go = to => { if (an) an.stop(); const from = at; at = to; if (reduce || from === to) { pos(to); label(); return; } an = Motion.animate(from, to, {duration: .8, ease: 'easeInOut', onUpdate: pos, onComplete: label}); };
  $('#p1').onclick = () => go(at ? 0 : 1);
  $$('#b1 button').forEach(x => x.onclick = () => { m = +x.dataset.m; onOnly($('#b1'), x); if (an) an.stop(); at = 0; pos(0); label(); });
  pos(0); label();
})();

// ── 題型 B：加減一顆球 ──
(() => {
  const FAM = [['H3PO4', 'H2PO4-', 'HPO4^2-', 'PO4^3-'], ['H2CO3', 'HCO3-', 'CO3^2-'], ['H2SO4', 'HSO4-', 'SO4^2-'], ['H3O+', 'H2O', 'OH-'], ['NH4+', 'NH3', 'NH2-'], ['H2S', 'HS-', 'S^2-']];
  let m = 0, k = 1;
  const ce = v => tex(`\\ce{${v}}`);
  const draw = dir => {
    const F = FAM[m], cur = F[k];
    $('#c2').innerHTML = F.map((v, i) => `<li class="${i === k ? 'on' : ''}">${ce(v)}</li>`).join('');
    $('#f2').innerHTML = ce(cur); $('#m2').disabled = k === F.length - 1; $('#a2').disabled = k === 0;
    $('#s2').innerHTML = (k > 0 ? `${ce(cur)} 的<b class="cr">共軛酸</b>是 ${ce(F[k - 1])}（加一顆）。` : `${ce(cur)} 是這一家 H 最多的，只當<b class="cr">酸</b>。`) + '<br>' + (k < F.length - 1 ? `${ce(cur)} 的<b class="cb">共軛鹼</b>是 ${ce(F[k + 1])}（拿掉一顆）。` : `${ce(cur)} 在高中範圍裡只當<b class="cb">鹼</b>。`) + (k > 0 && k < F.length - 1 ? '<br><b class="cg">兩邊都有路 → 它是兩性物質。</b>' : '');
    if (dir && !reduce) Motion.animate($('#f2'), {opacity: [0, 1], x: [dir * 26, 0]}, {duration: .35});
  };
  $('#m2').onclick = () => { k++; draw(1); }; $('#a2').onclick = () => { k--; draw(-1); };
  $$('#b2 button').forEach(x => x.onclick = () => { m = +x.dataset.m; k = 1; onOnly($('#b2'), x); draw(); });
  draw();
})();

// ── 題型 D：兩個鹼搶一顆球 ──
(() => {
  const s = $('#g3'), AC = ['HCl', 'HF', 'CH3COOH', 'H2CO3', 'HCN', 'H2O'], BA = ['Cl-', 'F-', 'CH3COO-', 'HCO3-', 'CN-', 'OH-'];
  const SV = ['Cl^{−}', 'F^{−}', 'CH_{3}COO^{−}', 'HCO_{3}^{−}', 'CN^{−}', 'OH^{−}'];
  const ce = v => tex(`\\ce{${v}}`);
  const mk = (x, col) => { el('rect', {x: x - 66, y: 56, width: 132, height: 54, rx: 14, fill: '#fff', stroke: col, 'stroke-width': 2.5}, s); const t = st(s, x, 91, '', {style: 'font-size:20px;font-weight:700'}); st(s, x, 132, '搶球力（鹼性）', {style: `font-size:13px;fill:${C.mu}`}); el('rect', {x: x - 60, y: 140, width: 120, height: 14, rx: 7, fill: '#e3e9ee'}, s); const bar = el('rect', {x: x - 60, y: 140, width: 0, height: 14, rx: 7, fill: col}, s); const w = st(s, x, 176, '', {style: 'font-size:14px;font-weight:700'}); return {t, bar, w}; };
  const L = mk(92, C.t), Rr = mk(268, C.h), b = ball(s); st(s, 180, 90, '搶', {style: `font-size:17px;fill:${C.mu}`});
  let i = 0, j = 3, an;
  const txt = (t, v) => { t.innerHTML = ''; const n = st(s, 0, 0, v); while (n.firstChild) t.appendChild(n.firstChild); n.remove(); };
  const pos = t => b.setAttribute('transform', `translate(${lerp(92, 268, t)} ${40 - Math.sin(t * Math.PI) * 16})`);
  const draw = () => {
    if (an) an.stop();
    $$('#ca button').forEach((x, n) => x.classList.toggle('on', n === i)); $$('#cb button').forEach((x, n) => x.classList.toggle('on', n === j));
    txt(L.t, SV[i]); txt(Rr.t, SV[j]); L.bar.setAttribute('width', 20 * (i + 1)); Rr.bar.setAttribute('width', 20 * (j + 1));
    if (i === j) { pos(0); L.w.textContent = Rr.w.textContent = ''; $('#f3').innerHTML = ''; $('#s3').innerHTML = `${ce(AC[i])} 和 ${ce(BA[j])} 本來就是同一對共軛酸鹼，球傳過去還是一樣的東西。<b>換一個試試。</b>`; return; }
    const right = j > i;
    L.w.textContent = right ? '搶輸' : '搶贏 ✓'; Rr.w.textContent = right ? '搶贏 ✓' : '搶輸'; L.w.style.fill = right ? C.mu : C.g; Rr.w.style.fill = right ? C.g : C.mu;
    $('#f3').innerHTML = tex(`\\ce{${AC[i]} + ${BA[j]} ${right ? '<=>>' : '<<=>'} ${AC[j]} + ${BA[i]}}`, true);
    $('#s3').innerHTML = right
      ? `${ce(BA[j])} 的鹼性比 ${ce(BA[i])} 強，<b class="cg">把球搶走</b> → 反應<b>偏右</b>，${tex('K>1')}。<br>檢查：左邊的酸 ${ce(AC[i])} 比右邊的酸 ${ce(AC[j])} 強 ✓（強 → 弱）`
      : `${ce(BA[j])} 的鹼性比 ${ce(BA[i])} 弱，<b class="cr">搶不走</b>，球留在原地 → 反應<b>偏左</b>，${tex('K<1')}。<br>檢查：右邊的酸 ${ce(AC[j])} 比左邊的酸 ${ce(AC[i])} 強，所以是右邊往左邊走。`;
    if (reduce) { pos(right ? 1 : 0); return; }
    an = Motion.animate(0, 1, {duration: 1, ease: 'easeInOut', onUpdate: t => pos(right ? t : Math.sin(t * Math.PI) * .32)});
  };
  AC.forEach((v, n) => { const x = h('button', '', ce(v), $('#ca')); x.onclick = () => { i = n; draw(); }; });
  BA.forEach((v, n) => { const x = h('button', '', ce(v), $('#cb')); x.onclick = () => { j = n; draw(); }; });
  draw();
})();

// ── 課本題目 ──
const Q = [
{id: '範例2', pg: 116, tag: '共軛酸鹼對（多選）', q: '下列哪些互為<b>共軛酸鹼對</b>？',
 o: ['(A) [[H2O]]，[[H3O+]]', '(B) [[H2CO3]]，[[CO3^2-]]', '(C) [[NH3]]，[[NH4+]]', '(D) [[H2PO4-]]，[[HPO3^2-]]', '(E) [[H+]]，[[H2O]]'],
 steps: [
  {h: '檢查方法', s: '兩個東西要<b>只差一個 H</b>，而且<b>電荷差 1</b>，其他原子完全一樣。'},
  {h: '(A)(C)', s: '(A) [[H2O]] 加一個 [[H+]] → [[H3O+]]。差一個 H、電荷 0 和 $+1$。<b class="cg">是</b><br>(C) [[NH3]] 加一個 [[H+]] → [[NH4+]]。<b class="cg">是</b>'},
  {h: '(B)(D)', s: '(B) [[H2CO3]] 和 [[CO3^2-]] 差<b>兩個</b> H。<b class="cr">不是</b>（中間隔了 [[HCO3-]]）<br>(D) 一個是 $\\ce{PO4}$、一個是 $\\ce{PO3}$，O 的數目不同，不是同一家。<b class="cr">不是</b>'},
  {h: '(E) 最容易被騙', s: '[[H2O]] 接一個 [[H+]] 會變成 [[H3O+]]，所以和 [[H2O]] 配對的是 [[H3O+]]，<b>不是 [[H+]] 本身</b>。[[H+]] 是那顆「球」，不是其中一方。<b class="cr">不是</b>'}],
 ans: '(A)(C)', trap: '(E)：[[H+]] 和 [[H2O]] 會反應，但「會反應」不等於「共軛酸鹼對」。共軛對是<b>同一個東西有球、沒球的兩個樣子</b>。'},
{id: '類題2-1', pg: 116, tag: '寫共軛酸、共軛鹼', q: '1. 寫出共軛<b>鹼</b>：(1) [[HCN]]　(2) [[H2SO4]]　(3) [[HCO3-]]<br>2. 寫出共軛<b>酸</b>：(1) [[ClO4-]]　(2) [[H2PO4-]]　(3) [[S^2-]]',
 steps: [
  {h: '共軛鹼：拿掉一個 H，電荷減 1', s: '(1) [[HCN]] → [[CN-]]<br>(2) [[H2SO4]] → [[HSO4-]]（只拿<b>一個</b>，不是 [[SO4^2-]]）<br>(3) [[HCO3-]] → [[CO3^2-]]（原本 $-1$，再減 1 → $-2$）'},
  {h: '共軛酸：加上一個 H，電荷加 1', s: '(1) [[ClO4-]] → [[HClO4]]<br>(2) [[H2PO4-]] → [[H3PO4]]（$-1+1=0$）<br>(3) [[S^2-]] → [[HS-]]（只加<b>一個</b>，$-2+1=-1$，不是 [[H2S]]）'}],
 ans: '1. [[CN-]]、[[HSO4-]]、[[CO3^2-]]　2. [[HClO4]]、[[H3PO4]]、[[HS-]]', trap: '多質子的那幾個一次加減兩個 H。永遠只動<b>一個</b>。'},
{id: '類題2-2', pg: 116, tag: '兩性物質', q: '(甲) [[H2O]]　(乙) [[CO3^2-]]　(丙) [[HPO4^2-]]　(丁) [[HPO3^2-]]　(戊) [[H2PO2-]]<br>哪些是<b>兩性物質</b>？',
 steps: [
  {h: '兩個條件都要過', s: '①能再掉一個 H（當酸）　②能再接一個 H（當鹼）。'},
  {h: '(甲)(乙)(丙)', s: '(甲) [[H2O]]：掉 → [[OH-]]，接 → [[H3O+]]。<b class="cg">兩性</b><br>(乙) [[CO3^2-]]：<b>沒有 H</b> 可以掉。只能當鹼。<br>(丙) [[HPO4^2-]]：掉 → [[PO4^3-]]，接 → [[H2PO4-]]。<b class="cg">兩性</b>'},
  {h: '(丁)(戊)：H 接在誰身上？', s: '(丁) [[HPO3^2-]] 來自 [[H3PO3]]，它是<b>二</b>質子酸，已經掉了 2 個，剩下那個 H 接在 P 上<b>掉不下來</b>。只能當鹼。<br>(戊) [[H2PO2-]] 來自 [[H3PO2]]，它是<b>單</b>質子酸，已經掉了 1 個，剩下 2 個 H 都接在 P 上。只能當鹼。'}],
 ans: '(甲)(丙)', trap: '看到化學式裡還有 H 就以為能當酸。(丁)(戊) 的 H 是掉不下來的那種。'},
{id: '範例3', pg: 118, tag: '由反應方向排強弱', q: '下列三個反應皆利於<b>向右</b>進行：<br>① [[CH3COOH + HCO3- -> H2CO3 + CH3COO-]]<br>② [[H2CO3 + HS- -> H2S + HCO3-]]<br>③ [[HSO4- + CH3COO- -> CH3COOH + SO4^2-]]<br>(1) 排出布-洛<b>酸</b>的強度順序。(2) 排出布-洛<b>鹼</b>的強度順序。',
 steps: [
  {h: '每個反應圈出兩個酸', s: '酸是 H 比較多的那個。<br>① [[CH3COOH]]（左）、[[H2CO3]]（右）<br>② [[H2CO3]]（左）、[[H2S]]（右）<br>③ [[HSO4-]]（左）、[[CH3COOH]]（右）'},
  {h: '向右進行 → 左邊的酸比較強', s: '① [[CH3COOH]] &gt; [[H2CO3]]<br>② [[H2CO3]] &gt; [[H2S]]<br>③ [[HSO4-]] &gt; [[CH3COOH]]'},
  {h: '接起來', t: R`\ce{HSO4-}>\ce{CH3COOH}>\ce{H2CO3}>\ce{H2S}`, s: '③ 接 ① 接 ②，剛好連成一串。'},
  {h: '鹼：寫成共軛鹼，順序倒過來', t: R`\ce{HS-}>\ce{HCO3-}>\ce{CH3COO-}>\ce{SO4^2-}`, s: '最弱的酸 [[H2S]]，它的共軛鹼 [[HS-]] 最強。'}],
 ans: '(1) [[HSO4-]] &gt; [[CH3COOH]] &gt; [[H2CO3]] &gt; [[H2S]]　(2) [[HS-]] &gt; [[HCO3-]] &gt; [[CH3COO-]] &gt; [[SO4^2-]]', trap: '排鹼的時候忘了把順序倒過來。'},
{id: '單元練習1', pg: 120, tag: '氧化物的酸鹼性', q: '下列氧化物，何者溶於水成為<b>鹼性</b>溶液？',
 o: ['(A) [[NO2]]　(B) [[MgO]]　(C) [[N2O5]]　(D) [[SO2]]　(E) [[SiO2]]'],
 steps: [
  {h: '先分金屬、非金屬', s: '<b>金屬</b>氧化物＋水 → 金屬氫氧化物 → <b class="cb">鹼性</b>。<br><b>非金屬</b>氧化物＋水 → 含氧酸 → <b class="cr">酸性</b>。'},
  {h: '逐一看', s: '(B) Mg 是金屬：[[MgO + H2O -> Mg(OH)2]] → 鹼性。<br>(A)(C) → 硝酸；(D) → 亞硫酸 [[H2SO3]]，都是酸性。<br>(E) [[SiO2]] 是沙子，不溶於水。'}],
 ans: '(B)'},
{id: '單元練習2', pg: 120, tag: '共軛鹼強弱', q: '酸性強弱：[[HNO3]] &gt; [[HF]] &gt; [[CH3COOH]] &gt; [[H2S]] &gt; [[H2O]]<br>下列何者<b>鹼性最強</b>？',
 o: ['(A) [[OH-]]　(B) [[F-]]　(C) [[CH3COO-]]　(D) [[NO3-]]　(E) [[HS-]]'],
 steps: [
  {h: '選項都是題目那些酸的共軛鹼', s: '[[NO3-]]←[[HNO3]]、[[F-]]←[[HF]]、[[CH3COO-]]←[[CH3COOH]]、[[HS-]]←[[H2S]]、[[OH-]]←[[H2O]]'},
  {h: '酸愈弱，共軛鹼愈強', s: '最弱的酸是 [[H2O]] → 它的共軛鹼 [[OH-]] 最強。'}],
 ans: '(A)'},
{id: '單元練習3', pg: 120, tag: '由反應方向排強弱', q: '下列兩個反應均趨向<b>左</b>方：<br>① [[SO4^2- + CH3COOH <=> HSO4- + CH3COO-]]<br>② [[CH3COO- + H2S <=> CH3COOH + HS-]]<br>同濃度的 (甲) [[CH3COOH]]、(乙) [[HSO4-]]、(丙) [[H2S]]，$[\\ce{H+}]$ 大小順序？',
 o: ['(A) 甲&gt;乙&gt;丙　(B) 丙&gt;甲&gt;乙　(C) 乙&gt;甲&gt;丙　(D) 乙&gt;丙&gt;甲　(E) 甲&gt;丙&gt;乙'],
 steps: [
  {h: '題目在問什麼', s: '同濃度時，酸愈強，掉出來的 [[H+]] 愈多。所以其實是問<b>酸的強弱</b>。'},
  {h: '圈出每個反應的兩個酸', s: '① [[CH3COOH]]（左）、[[HSO4-]]（右）<br>② [[H2S]]（左）、[[CH3COOH]]（右）'},
  {h: '注意：這題是向「左」', s: '向左進行 → <b>右邊</b>的酸強。<br>① [[HSO4-]] &gt; [[CH3COOH]]<br>② [[CH3COOH]] &gt; [[H2S]]'},
  {h: '接起來', s: '[[HSO4-]] &gt; [[CH3COOH]] &gt; [[H2S]]，也就是 乙 &gt; 甲 &gt; 丙。'}],
 ans: '(C)', trap: '沒注意題目寫「趨向左方」，照向右去判斷，順序會整個相反。'},
{id: '單元練習4', pg: 120, tag: '由實驗判斷強弱', q: '(1) 醋酸鈉溶液滴入磷酸，聞到醋酸味。<br>(2) 碳酸鈉加入醋酸，持續冒 [[CO2]]。<br>三種酸的強弱順序？',
 o: ['(A) [[H3PO4]]&gt;[[H2CO3]]&gt;[[CH3COOH]]', '(B) [[H3PO4]]&gt;[[CH3COOH]]&gt;[[H2CO3]]', '(C) [[H2CO3]]&gt;[[H3PO4]]&gt;[[CH3COOH]]', '(D) [[H2CO3]]&gt;[[CH3COOH]]&gt;[[H3PO4]]', '(E) [[CH3COOH]]&gt;[[H3PO4]]&gt;[[H2CO3]]'],
 steps: [
  {h: '把實驗翻譯成反應式', s: '(1) 醋酸鈉裡有 [[CH3COO-]]，遇到磷酸變成醋酸：<br>[[H3PO4 + CH3COO- -> CH3COOH + H2PO4-]]<br>(2) 碳酸鈉裡有 [[CO3^2-]]，遇到醋酸變成碳酸，碳酸再分解出 [[CO2]]：<br>[[2CH3COOH + CO3^2- -> H2CO3 + 2CH3COO-]]'},
  {h: '反應真的發生了 ＝ 向右', s: '向右 → 左邊的酸強。<br>(1) [[H3PO4]] &gt; [[CH3COOH]]<br>(2) [[CH3COOH]] &gt; [[H2CO3]]'},
  {h: '口訣', s: '<b>強酸可以把弱酸「趕」出來</b>：磷酸趕出醋酸，醋酸趕出碳酸。'}],
 ans: '(B)'},
{id: '單元練習5', pg: 120, tag: '標酸鹼（多選）', q: '依布-洛定義，下列<b>畫線</b>的物質哪些是<b>鹼</b>？（畫線的用【】表示）',
 o: ['(A) [[HClO4 + H2SO4 <=>]] 【[[H3SO4+]]】 [[+ ClO4-]]', '(B) 【[[NH3]]】 [[+ OH- <=> H2O + NH2-]]', '(C) [[CH3COOH +]] 【[[H2O]]】 [[<=> H3O+ + CH3COO-]]', '(D) [[H2O +]] 【[[NH3]]】 [[<=> NH4+ + OH-]]', '(E) [[H2SO4 +]] 【[[CH3COO-]]】 [[<=> CH3COOH + HSO4-]]'],
 steps: [
  {h: '方法：找它的「另一半」，比 H 多還是少', s: '在箭頭另一邊找到和它只差一個 H 的東西。<b>H 比較少的那個是鹼。</b>'},
  {h: '(A)(B)', s: '(A) [[H3SO4+]] 的另一半是 [[H2SO4]]。[[H3SO4+]] 的 H 比較<b>多</b> → 它是酸。<b class="cr">不選</b><br>(B) [[NH3]] 的另一半是 [[NH2-]]。[[NH3]] 的 H 比較<b>多</b> → 在這個反應裡它是酸（把球傳給 [[OH-]]）。<b class="cr">不選</b>'},
  {h: '(C)(D)(E)', s: '(C) [[H2O]] → [[H3O+]]，水的 H 比較少 → 鹼。<b class="cg">選</b><br>(D) [[NH3]] → [[NH4+]]，[[NH3]] 的 H 比較少 → 鹼。<b class="cg">選</b><br>(E) [[CH3COO-]] → [[CH3COOH]]，H 比較少 → 鹼。<b class="cg">選</b>'}],
 ans: '(C)(D)(E)', trap: '(B) 看到 [[NH3]] 就直接當鹼。在 (B) 裡它遇到更強的鹼 [[OH-]]，只好當酸。<b>酸鹼是看這個反應裡的角色。</b>'},
{id: '單元練習6', pg: 121, tag: '能當酸嗎（多選）', q: '下列哪些可以作為布-洛<b>酸</b>？',
 o: ['(A) [[H2O]]　(B) [[H2PO3-]]　(C) [[NO3-]]　(D) [[NH4+]]　(E) [[CO3^2-]]'],
 steps: [
  {h: '能當酸 ＝ 還有掉得下來的 H', s: '(C) [[NO3-]]、(E) [[CO3^2-]] 根本沒有 H。<b class="cr">不行</b>'},
  {h: '(A)(D)', s: '(A) [[H2O]] → [[OH-]]。<b class="cg">可以</b><br>(D) [[NH4+]] → [[NH3]]。<b class="cg">可以</b>'},
  {h: '(B) 要回想 3-1', s: '[[H2PO3-]] 來自 [[H3PO3]]（二質子酸：2 個 H 在 O 上、1 個在 P 上）。<br>它只掉了 1 個，<b>還有 1 個接在 O 上的 H</b> 可以掉 → [[HPO3^2-]]。<b class="cg">可以</b>'}],
 ans: '(A)(B)(D)', trap: '把 [[H2PO3-]]（還能掉一個）和 [[HPO3^2-]]（不能再掉）搞混。'},
{id: '單元練習7', pg: 121, tag: '酸鹼學說比較（多選）', q: '下列有關酸鹼學說的敘述，哪些正確？',
 o: ['(A) 酸鹼反應中接受質子的物質即為布-洛鹼', '(B) 可使潮溼石蕊試紙呈紅色的酸，不一定是布-洛酸', '(C) 依布-洛理論，酸鹼中和必生成水', '(D) 布-洛酸鹼必為阿瑞尼斯酸鹼', '(E) 阿瑞尼斯的酸鹼只限於水溶液中'],
 steps: [
  {h: '兩個學說的範圍', s: '阿瑞尼斯：<b>只在水裡</b>，酸放出 [[H+]]、鹼放出 [[OH-]]。<br>布-洛：<b>不限水裡</b>，酸傳球、鹼接球。<br>布-洛的範圍比較大。'},
  {h: '(A)(E)', s: '(A) 就是定義。<b class="cg">對</b><br>(E) 就是阿瑞尼斯的條件。<b class="cg">對</b>'},
  {h: '(C)(D)', s: '(C) [[HCl(g) + NH3(g) -> NH4Cl(s)]] 是布-洛酸鹼反應，沒有水生成。<b class="cr">錯</b><br>(D) 說反了。[[NH3]]、[[Cl-]]、[[CO3^2-]] 是布-洛鹼，但它們自己沒有 [[OH-]]。範圍大的不一定屬於範圍小的。<b class="cr">錯</b>'},
  {h: '(B)', s: '能讓潮溼石蕊變紅，表示它在水裡放出了 [[H+]]，也就是把球傳給水 → 它一定是布-洛酸。所以「不一定」是<b class="cr">錯</b>的。'}],
 ans: '(A)(E)', trap: '(B) 這個選項比較有爭議，講義沒有附答案。如果老師的答案有選 (B)，請回報。'},
{id: '單元練習8', pg: 121, tag: '氣體的酸鹼反應（多選）', q: '關於 [[HCl(g) + NH3(g) -> NH4Cl(s)]]，哪些正確？',
 o: ['(A) 此反應為阿瑞尼斯酸鹼反應', '(B) 此反應為布-洛酸鹼反應', '(C) [[HCl]] 為布-洛酸', '(D) [[NH3]] 無法釋出 [[OH-]]，故非布-洛鹼', '(E) 酸鹼反應未必會生成水'],
 steps: [
  {h: '看球', s: '[[HCl]] 把 [[H+]] 傳給 [[NH3]]，變成 [[Cl-]] 和 [[NH4+]]，兩個離子結合成 [[NH4Cl]] 固體。'},
  {h: '逐一看', s: '(A) 沒有水，阿瑞尼斯不適用。<b class="cr">錯</b><br>(B) 有傳球。<b class="cg">對</b>　(C) [[HCl]] 傳球。<b class="cg">對</b><br>(D) 布-洛鹼看的是「接球」，不是有沒有 [[OH-]]。[[NH3]] 接了球，是鹼。<b class="cr">錯</b><br>(E) 這個反應就沒有水。<b class="cg">對</b>'}],
 ans: '(B)(C)(E)'},
{id: '單元練習9', pg: 121, tag: '能接球嗎（多選）', q: '下列哪些能跟<b>質子</b>結合？',
 o: ['(A) [[NH4+]]　(B) [[NH3]]　(C) [[H2O]]　(D) [[Ca^2+]]　(E) [[S^2-]]'],
 steps: [
  {h: '翻譯題目', s: '質子就是 [[H+]]。「能跟質子結合」＝能接球＝<b>能當鹼</b>。'},
  {h: '[[H+]] 帶正電', s: '正電和正電互相排斥，所以帶正電的 (A) [[NH4+]]、(D) [[Ca^2+]] 接不了。<b class="cr">不行</b>'},
  {h: '其他三個', s: '(B) [[NH3]] → [[NH4+]]　(C) [[H2O]] → [[H3O+]]　(E) [[S^2-]] → [[HS-]]。<b class="cg">都可以</b>'}],
 ans: '(B)(C)(E)'},
{id: '單元練習10', pg: 121, tag: '兩性物質（多選）', q: '下列哪些既可當布-洛酸，也可當布-洛鹼？',
 o: ['(A) [[HCN]]　(B) [[HCO3-]]　(C) [[HNO2]]　(D) [[H3PO4]]　(E) [[H2PO3-]]'],
 steps: [
  {h: '快速判斷法', s: '<b>多質子酸掉了一部分 H 的陰離子</b>，通常就是兩性：還有 H 可以掉，也可以把 H 接回去。'},
  {h: '(B)(E)', s: '(B) [[HCO3-]]：掉 → [[CO3^2-]]，接 → [[H2CO3]]。<b class="cg">兩性</b><br>(E) [[H2PO3-]]：還有一個 H 在 O 上，掉 → [[HPO3^2-]]；接 → [[H3PO3]]。<b class="cg">兩性</b>'},
  {h: '(A)(C)(D)', s: '它們都是<b>完整的酸分子</b>，還沒掉過 H。高中範圍把它們只當酸。<b class="cr">不選</b>'}],
 ans: '(B)(E)'},
{id: '單元練習11', pg: 121, tag: '強弱綜合（多選）', q: '酸的強度：[[HClO4]] &gt; [[HCl]] &gt; [[H3PO4]] &gt; [[HF]] &gt; [[CH3COOH]] &gt; [[H2CO3]] &gt; [[HCN]] &gt; [[H2O]] &gt; [[NH3]]<br>哪些正確？',
 o: ['(A) 鹼性：[[NH2-]] &gt; [[OH-]] &gt; [[Cl-]]', '(B) [[NH2- +]] 【[[H2O]]】 [[-> NH3 + OH-]]，畫線者為酸', '(C) [[CH3COOH + ClO4- <=> CH3COO- + HClO4]] 趨勢向右', '(D) 對 [[H+]] 的結合力：[[CN-]] &gt; [[HCO3-]] &gt; [[F-]]', '(E) [[HCO3-]] 可為布-洛酸，亦可為布-洛鹼'],
 steps: [
  {h: '(A)(D)：共軛鹼的順序倒過來', s: '(A) 它們的共軛酸是 [[NH3]]、[[H2O]]、[[HCl]]。酸性 [[HCl]] &gt; [[H2O]] &gt; [[NH3]] → 鹼性倒過來 [[NH2-]] &gt; [[OH-]] &gt; [[Cl-]]。<b class="cg">對</b><br>(D)「對 [[H+]] 的結合力」就是鹼性。共軛酸 [[HF]] &gt; [[H2CO3]] &gt; [[HCN]] → 鹼性 [[CN-]] &gt; [[HCO3-]] &gt; [[F-]]。<b class="cg">對</b>'},
  {h: '(B)', s: '[[H2O]] 變成 [[OH-]]，少了一個 H → 它傳球，是酸。<b class="cg">對</b>'},
  {h: '(C)：比左右兩個酸', s: '左邊的酸 [[CH3COOH]]，右邊的酸 [[HClO4]]。[[HClO4]] 強得多 → 反應從右往左走。<b class="cr">錯</b>'},
  {h: '(E)', s: '[[HCO3-]] 是兩性物質。<b class="cg">對</b>'}],
 ans: '(A)(B)(D)(E)'},
{id: '單元練習12', pg: 121, tag: '由反應方向排強弱（多選）', q: '下列反應均利於<b>向右</b>：<br>(甲) [[HCO3- + OH- <=> H2O + CO3^2-]]<br>(乙) [[CH3COOH + HS- <=> H2S + CH3COO-]]<br>(丙) [[H2S + CO3^2- <=> HCO3- + HS-]]<br>(丁) [[HSO4- + CH3COO- <=> CH3COOH + SO4^2-]]<br>哪些正確？（講義把醋酸寫成 [[HC2H3O2]]，是同一個東西）',
 o: ['(A) 酸性：[[HSO4-]] &lt; [[CH3COOH]] &lt; [[H2S]] &lt; [[HCO3-]] &lt; [[H2O]]', '(B) 鹼性以 [[SO4^2-]] 最強', '(C) 可預測 [[OH- + HSO4- <=> SO4^2- + H2O]] 利於向右', '(D) [[H2S]] 與 [[HS-]] 為共軛酸鹼對', '(E) [[HCO3-]] 可解離出 [[H+]]，可作為布-洛酸'],
 steps: [
  {h: '向右 → 左邊的酸強', s: '(甲) [[HCO3-]] &gt; [[H2O]]<br>(乙) [[CH3COOH]] &gt; [[H2S]]<br>(丙) [[H2S]] &gt; [[HCO3-]]<br>(丁) [[HSO4-]] &gt; [[CH3COOH]]'},
  {h: '接起來', t: R`\ce{HSO4-}>\ce{CH3COOH}>\ce{H2S}>\ce{HCO3-}>\ce{H2O}`, s: '丁 → 乙 → 丙 → 甲。'},
  {h: '(A)(B)', s: '(A) 不等號方向全部寫反了。<b class="cr">錯</b><br>(B) 最<b>強</b>的酸是 [[HSO4-]]，它的共軛鹼 [[SO4^2-]] 是最<b>弱</b>的鹼。最強的鹼是 [[OH-]]。<b class="cr">錯</b>'},
  {h: '(C)', s: '左邊的酸 [[HSO4-]]（最強），右邊的酸 [[H2O]]（最弱）。強 → 弱，向右。<b class="cg">對</b>'},
  {h: '(D)(E)', s: '(D) 只差一個 H。<b class="cg">對</b><br>(E) 反應 (甲) 裡 [[HCO3-]] 就是把球傳給 [[OH-]]。<b class="cg">對</b>'}],
 ans: '(C)(D)(E)'}
];
problems('#list', Q);
$('#jump').innerHTML = Q.map(q => `<a href="#q-${q.id}">${q.id}</a>`).join('');

mini('#try', [
 {q: '[[HSO4-]] 的共軛鹼是？', o: ['[[H2SO4]]', '[[SO4^2-]]', '[[SO3^2-]]'], a: 1, w: '拿掉一個 H，電荷 $-1$ 變 $-2$。', h: ['[[H2SO4]] 多了一個 H，那是共軛<b>酸</b>。', '', 'O 的數目不能變。']},
 {q: '[[NH3 + H2O <=> NH4+ + OH-]]，向右進行時誰是酸？', o: ['[[NH3]]', '[[H2O]]'], a: 1, w: '水變成 [[OH-]]，少了一個 H → 水傳球，是酸。', h: ['[[NH3]] 變成 [[NH4+]]，H 變多了 → 它是接球的。', '']},
 {q: '已知酸性 [[HF]] &gt; [[HCN]]。哪一個鹼性比較強？', o: ['[[F-]]', '[[CN-]]'], a: 1, w: '酸愈弱，共軛鹼愈強。', h: ['[[HF]] 比較強，表示 [[F-]] 比較不想把球接回來。', '']},
 {q: '[[HF + CN- <=> HCN + F-]] 偏向哪一邊？', o: ['偏右', '偏左'], a: 0, w: '左邊的酸 [[HF]] 比右邊的 [[HCN]] 強，強 → 弱，向右。', h: ['', '比左右兩個酸：[[HF]] 和 [[HCN]] 哪個強？反應往弱的那邊走。']},
 {q: '下列哪一個<b>不是</b>兩性物質？', o: ['[[HS-]]', '[[H2PO4-]]', '[[HPO3^2-]]'], a: 2, w: '[[H3PO3]] 是二質子酸，[[HPO3^2-]] 剩下的 H 接在 P 上，掉不下來。', h: ['[[HS-]] 可以掉成 [[S^2-]]，也可以接成 [[H2S]]。', '[[H2PO4-]] 可以掉成 [[HPO4^2-]]，也可以接成 [[H3PO4]]。', '']}
]);
})();
