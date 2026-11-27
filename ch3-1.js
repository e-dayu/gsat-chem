(() => {
'use strict';
// ── 氯的含氧酸階梯 ──
(() => {
  const s = $('#g1'), D = [null, ['次氯酸', 1], ['亞氯酸', 3], ['氯酸', 5], ['過氯酸', 7]];
  const sx = n => 54 + (n - 1) * 84, sy = n => 190 - (n - 1) * 40;
  for (let n = 1; n <= 4; n++) {
    el('rect', {x: sx(n) - 40, y: sy(n), width: 82, height: 250 - sy(n), fill: n === 3 ? C.bl : '#eef2f5', stroke: '#c3d0da'}, s);
    st(s, sx(n), sy(n) + 20, D[n][0], {style: `font-weight:700;fill:${n === 3 ? C.b : C.ink}`});
    st(s, sx(n), sy(n) + 40, 'Cl：+' + D[n][1], {style: `font-size:13.5px;fill:${C.mu}`});
  }
  st(s, sx(3), 240, '↑ 基準', {style: `font-size:13px;fill:${C.b}`});
  el('path', {d: 'M12 150V40M12 40l-5 9M12 40l5 9', stroke: C.mu, 'stroke-width': 1.6, fill: 'none'}, s);
  st(s, 16, 30, '氧化數高', {'text-anchor': 'start', style: `font-size:13px;fill:${C.mu}`});
  const ball = el('g', {}, s); el('circle', {r: 15, fill: C.r, stroke: '#fff', 'stroke-width': 3, style: 'filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))'}, ball);
  st(ball, 0, 5, 'Cl', {style: 'fill:#fff;font-weight:700;font-size:14px'});
  let cur = 3, an;
  const at = n => ball.setAttribute('transform', `translate(${sx(n)} ${sy(n) - 17})`);
  const go = n => {
    const a = cur; cur = n; if (an) an.stop();
    if (reduce || a === n) at(n); else an = Motion.animate(0, 1, {duration: .6, ease: 'easeInOut', onUpdate: t => ball.setAttribute('transform', `translate(${lerp(sx(a), sx(n), t)} ${lerp(sy(a), sy(n), t) - 17 - Math.sin(t * Math.PI) * 34})`)});
    onOnly($('#b1'), $(`#b1 [data-n="${n}"]`));
    $('#f1').innerHTML = tex(R`(+1)+x+${n === 1 ? '' : n}(-2)=0\ \Rightarrow\ x=+${D[n][1]}`, true);
    $('#s1').innerHTML = md([, '比氯酸少<b>兩個</b> O，氧化數 $+1$，再低一級 → <b class="cr">次</b>氯酸。', '比氯酸少<b>一個</b> O，氧化數 $+3$，低一級 → <b class="cr">亞</b>氯酸。', '氧化數 $+5$。這是最常見的，直接叫<b class="cb">氯酸</b>，其他三個都跟它比。', '比氯酸多<b>一個</b> O，氧化數 $+7$，更高 → <b class="cr">過</b>氯酸。'][n]);
  };
  $$('#b1 button').forEach(b => b.onclick = () => go(+b.dataset.n));
  go(3);
})();

// ── 磷的含氧酸：接在 O 上的 H 才會掉 ──
(() => {
  const s = $('#g2'), cx = 180, cy = 118, NAME = ['異次磷酸', '異亞磷酸', '磷酸'], WORD = ['單', '二', '三'];
  const ARM = [[-1, 0], [1, 0], [0, 1]], CFG = [[0, 1, 0], [0, 1, 1], [1, 1, 1]]; // 左、右、下：1 = –O–H，0 = 直接接 H
  let m = 1, hs = [], ans = [];
  const atom = (g, x, y, t, col, fill = '#fff') => { const a = el('g', {transform: `translate(${x} ${y})`}, g); el('circle', {r: 16, fill, stroke: col, 'stroke-width': 2.5}, a); st(a, 0, 6, t, {style: `font-weight:700;font-size:17px;fill:${fill === '#fff' ? col : '#fff'}`}); return a; };
  const g = el('g', {}, s);
  const draw = () => {
    ans.forEach(a => a.stop()); ans = []; g.innerHTML = ''; hs = [];
    el('path', {d: `M${cx - 4} ${cy - 16}V${cy - 54}M${cx + 4} ${cy - 16}V${cy - 54}`, stroke: C.ink, 'stroke-width': 2}, g);
    atom(g, cx, cy - 70, 'O', C.r);
    ARM.forEach(([dx, dy], i) => {
      const L = dy ? 52 : 62, on = CFG[m][i];
      if (on) {
        el('path', {d: `M${cx + dx * 16} ${cy + dy * 16}L${cx + dx * (L - 16)} ${cy + dy * (L - 16)}`, stroke: C.ink, 'stroke-width': 2}, g);
        const bond = el('path', {d: `M${cx + dx * (L + 16)} ${cy + dy * (L + 16)}L${cx + dx * (2 * L - 18)} ${cy + dy * (2 * L - 18)}`, stroke: C.ink, 'stroke-width': 2}, g);
        atom(g, cx + dx * L, cy + dy * L, 'O', C.r);
        hs.push({on, dx, dy, bond, x: cx + dx * (2 * L - 2), y: cy + dy * (2 * L - 2), a: atom(g, cx + dx * (2 * L - 2), cy + dy * (2 * L - 2), 'H', C.g, C.g)});
      } else {
        el('path', {d: `M${cx + dx * 16} ${cy + dy * 16}L${cx + dx * (L - 16)} ${cy + dy * (L - 16)}`, stroke: C.ink, 'stroke-width': 2}, g);
        hs.push({on, dx, dy, x: cx + dx * L, y: cy + dy * L, a: atom(g, cx + dx * L, cy + dy * L, 'H', C.mu)});
      }
    });
    atom(g, cx, cy, 'P', C.w);
    onOnly($('#b2'), $(`#b2 [data-m="${m}"]`)); $('#p2').disabled = false;
    $('#s2').innerHTML = md(`${NAME[m]}：化學式寫 3 個 H，其中 <b class="cg">綠色的 ${CFG[m].reduce((a, b) => a + b)} 個接在 O 上</b>，灰色的直接接在 P 上。`);
  };
  $$('#b2 button').forEach(b => b.onclick = () => { m = +b.dataset.m; draw(); });
  $('#p2').onclick = () => {
    $('#p2').disabled = true; const n = CFG[m].reduce((a, b) => a + b);
    hs.forEach(o => {
      if (o.on) {
        const fin = () => { o.a.setAttribute('transform', `translate(${o.x + o.dx * 22} ${o.y + o.dy * 14 - (o.dy ? 0 : 20)})`); o.bond.setAttribute('opacity', 0); o.a.querySelector('text').textContent = 'H⁺'; set(o.a.querySelector('circle'), {fill: C.r, stroke: C.r}); };
        if (reduce) fin(); else ans.push(Motion.animate(0, 1, {duration: .9, ease: 'easeOut', onUpdate: t => { o.a.setAttribute('transform', `translate(${o.x + o.dx * 22 * t} ${o.y + o.dy * 14 * t - (o.dy ? 0 : 20 * t)})`); o.bond.setAttribute('opacity', 1 - t); }, onComplete: fin}));
      } else if (!reduce) ans.push(Motion.animate(0, 1, {duration: .7, onUpdate: t => o.a.setAttribute('transform', `translate(${o.x + Math.sin(t * 25) * 3 * (1 - t)} ${o.y})`)}));
    });
    $('#s2').innerHTML = md(`<b class="cr">掉出 ${n} 個 [[H+]]</b> → ${NAME[m]}是<b>${WORD[m]}質子酸</b>。${n < 3 ? '接在 P 上的 H 搖一搖，還是掉不下來。' : '3 個 H 全部接在 O 上，全部掉得下來。'}`);
  };
  draw();
})();

// ── 課本題目 ──
const Q = [
{id: '範例1', pg: 111, tag: '命名＋分類（多選）', q: '下列酸鹼的<b>命名</b>與<b>分類</b>，哪些正確？',
 o: ['(A) [[HCN(aq)]]：氫氰酸，單質子酸', '(B) [[Sn(OH)2]]：氫氧化錫，二元鹼', '(C) [[HClO]]：次氯酸，單質子酸', '(D) [[H2S(aq)]]：硫氫酸，二質子酸', '(E) [[H3PO2]]：磷酸，三質子酸'],
 steps: [
  {h: '每個選項要檢查兩件事', s: '①名字對不對　②幾質子（幾元）對不對。<b>兩個都對才能選。</b>'},
  {h: '(A)(C)：照三個問題走', s: '(A) [[HCN]] 沒有 O、是水溶液 → <b>氫</b>氰酸；只有 1 個 H → 單質子酸。<b class="cg">對</b><br>(C) [[HClO]] 比氯酸 [[HClO3]] 少兩個 O → <b>次</b>氯酸；1 個 H 接在 O 上 → 單質子酸。<b class="cg">對</b>'},
  {h: '(B)：數 OH 看金屬價數', s: '[[Sn(OH)2]] 有 2 個 [[OH-]] → Sn 是 $+2$。錫有 $+2$、$+4$ 兩種，$+2$ 是低的 → 要叫氫氧化<b class="cr">亞</b>錫。二元鹼是對的，但<b>名字錯</b>。<b class="cr">錯</b>'},
  {h: '(D)(E)', s: '(D) [[H2S(aq)]] 沒有 O → <b>氫硫酸</b>（「氫」在前面），不是硫氫酸。<b class="cr">錯</b><br>(E) [[H3PO2]] 是<b>異次磷酸</b>，而且只有 1 個 H 接在 O 上 → 單質子酸。名字、分類都錯。<b class="cr">錯</b>'}],
 ans: '(A)(C)', trap: '(B) 只看到「二元鹼」對就選了。名字也要檢查。'},
{id: '類題1-1', pg: 111, tag: '化學式→名字', q: '寫出中文名稱：(1) [[HCN(g)]]　(2) [[H3PO3]]　(3) [[Fe(OH)2]]　(4) [[HClO4]]',
 steps: [
  {h: '(1) 注意括號裡是 (g)', s: '沒有 O，而且是<b>氣體</b> → 「某化氫」→ <b>氰化氫</b>。（如果是 (aq) 才叫氫氰酸）'},
  {h: '(2) 和磷酸比', s: '磷酸是 [[H3PO4]]。[[H3PO3]] 少一個 O → 亞；磷的這幾個要加「異」字 → <b>異亞磷酸</b>。'},
  {h: '(3) 數 OH', s: '2 個 [[OH-]] → Fe 是 $+2$，是鐵比較低的價數 → <b>氫氧化亞鐵</b>（或氫氧化鐵(II)）。'},
  {h: '(4) 和氯酸比', s: '氯酸是 [[HClO3]]。[[HClO4]] 多一個 O → <b>過氯酸</b>。'}],
 ans: '(1) 氰化氫　(2) 異亞磷酸　(3) 氫氧化亞鐵　(4) 過氯酸'},
{id: '類題1-2', pg: 111, tag: '幾質子酸', q: '何者為<b>二質子酸</b>？',
 o: ['(A) [[H3PO2]]　(B) [[CH3COOH]]　(C) [[H3PO4]]　(D) [[HClO2]]　(E) [[H3PO3]]'],
 steps: [
  {h: '不要數 H，看 H 接在誰身上', s: '只有接在 O 上的 H 才算。'},
  {h: '逐一看', s: '(A) [[H3PO2]]：1 個 H 在 O 上 → 單。<br>(B) [[CH3COOH]]：只有 –COOH 那 1 個 → 單。<br>(C) [[H3PO4]]：3 個都在 O 上 → 三。<br>(D) [[HClO2]]：1 個 → 單。<br>(E) [[H3PO3]]：2 個在 O 上 → <b class="cg">二</b>。'}],
 ans: '(E)', trap: '看到 [[H3PO3]] 有 3 個 H 就以為是三質子酸。'},
{id: '單元練習1', pg: 112, tag: '酸鹼性判斷', q: '下列物質的水溶液，何者<b>不具</b>鹼性？',
 o: ['(A) [[NaOH]]　(B) [[C2H5OH]]　(C) [[NH3]]　(D) [[Ca(OH)2]]　(E) [[Na2O]]'],
 steps: [
  {h: '鹼性 ＝ 水裡有比較多的 [[OH-]]', s: '問自己：它進到水裡，會不會產生 [[OH-]]？'},
  {h: '逐一看', s: '(A)(D) 金屬＋OH，是離子化合物，溶於水直接放出 [[OH-]] → 鹼性。<br>(C) [[NH3 + H2O <=> NH4+ + OH-]] → 鹼性。<br>(E) 金屬氧化物遇水：[[Na2O + H2O -> 2NaOH]] → 鹼性。<br>(B) [[C2H5OH]] 是<b>酒精</b>。它的 –OH 和碳用共價鍵接著，<b>不會</b>掉出 [[OH-]] → 中性。'}],
 ans: '(B)', trap: '看到化學式有 OH 就當成鹼。要「金屬＋OH」才是鹼；接在碳上的 OH 是醇。'},
{id: '單元練習2', pg: 112, tag: '命名', q: '下列命名，何者正確？',
 o: ['(A) [[HClO2]]：次氯酸', '(B) [[H2MnO4]]：錳酸', '(C) [[Fe(OH)3]]：氫氧化鐵(II)', '(D) [[H2SO4]]：氫硫酸', '(E) [[H3PO2]]：異亞磷酸'],
 steps: [
  {h: '逐一和「某酸」比', s: '(A) 氯酸 [[HClO3]]，少一個 O 是<b>亞</b>氯酸（次氯酸是 [[HClO]]）。<b class="cr">錯</b><br>(B) [[H2MnO4]] 就是錳酸（過錳酸是 [[HMnO4]]）。<b class="cg">對</b><br>(C) 3 個 OH → Fe 是 $+3$ → 氫氧化鐵(<b>III</b>)。<b class="cr">錯</b><br>(D) 有 O → <b>硫酸</b>；氫硫酸是 [[H2S]]。<b class="cr">錯</b><br>(E) 比磷酸少兩個 O → 異<b>次</b>磷酸。<b class="cr">錯</b>'}],
 ans: '(B)'},
{id: '單元練習3', pg: 112, tag: '幾質子酸', q: '下列酸中有幾個是<b>單質子酸</b>？<br>[[HNO3]]、[[H3PO3]]、[[CH3COOH]]、[[H2SO3]]、[[H2C2O4]]、[[HClO3]]',
 o: ['(A) 1　(B) 2　(C) 3　(D) 4　(E) 5'],
 steps: [
  {h: '一個一個標', s: '[[HNO3]]：<b class="cg">單</b>　[[H3PO3]]：二（特例）<br>[[CH3COOH]]：<b class="cg">單</b>（只有 –COOH 的 H）<br>[[H2SO3]]：二　[[H2C2O4]]：二（草酸）<br>[[HClO3]]：<b class="cg">單</b>'},
  {h: '數一數', s: '單質子酸有 [[HNO3]]、[[CH3COOH]]、[[HClO3]]，共 3 個。'}],
 ans: '(C)', trap: '把 [[CH3COOH]] 當成四質子酸，或把 [[H3PO3]] 當成三質子酸。'},
{id: '單元練習4', pg: 112, tag: '命名（多選）', q: '下列命名，哪些正確？',
 o: ['(A) [[HCN(aq)]]：氰氫酸', '(B) [[HI(aq)]]：碘酸', '(C) [[HBrO3(aq)]]：亞溴酸', '(D) [[HMnO4(aq)]]：過錳酸', '(E) [[Cu(OH)2(s)]]：氫氧化銅'],
 steps: [
  {h: '沒有 O 的：(A)(B)', s: '沒有 O 的水溶液叫「<b>氫</b>某酸」，氫字在<b>最前面</b>。<br>(A) 應該是<b>氫氰酸</b>。<b class="cr">錯</b><br>(B) 應該是<b>氫碘酸</b>；碘酸是有 O 的 [[HIO3]]。<b class="cr">錯</b>'},
  {h: '有 O 的：(C)(D)', s: '(C) 溴和氯同一族，照氯酸 [[HClO3]] 類推：[[HBrO3]] 是<b>溴酸</b>。<b class="cr">錯</b><br>(D) 錳酸 [[H2MnO4]]（Mn：$+6$），[[HMnO4]]（Mn：$+7$）更高 → 過錳酸。<b class="cg">對</b>'},
  {h: '鹼：(E)', s: '2 個 OH → Cu 是 $+2$。銅有 $+1$、$+2$，$+2$ 是高的 → 氫氧化銅。<b class="cg">對</b>'}],
 ans: '(D)(E)'},
{id: '單元練習5', pg: 112, tag: '名字→幾質子酸（多選）', q: '下列哪些為<b>二質子酸</b>？',
 o: ['(A) 異次磷酸　(B) 亞硫酸　(C) 氫氯酸　(D) 磷酸　(E) 氫硫酸'],
 steps: [
  {h: '先把名字寫回化學式', s: '(A) [[H3PO2]]　(B) [[H2SO3]]　(C) [[HCl]]　(D) [[H3PO4]]　(E) [[H2S]]'},
  {h: '再判斷', s: '(A) 單（特例）　(B) <b class="cg">二</b>　(C) 單　(D) 三　(E) <b class="cg">二</b>'}],
 ans: '(B)(E)'},
{id: '單元練習6', pg: 112, tag: '化學式→名字', q: '寫出中文名稱：(1) [[HCl(aq)]]　(2) [[Sn(OH)4]]　(3) [[Ca(OH)2]]　(4) [[HClO3]]',
 steps: [
  {h: '(1)(4) 酸', s: '(1) 沒有 O 的水溶液 → <b>氫氯酸</b>（俗名鹽酸）。<br>(4) 有 O，而且是最常見的那個 → <b>氯酸</b>。'},
  {h: '(2)(3) 鹼', s: '(2) 4 個 OH → Sn 是 $+4$，是高的 → <b>氫氧化錫</b>（或氫氧化錫(IV)）。<br>(3) Ca 只有 $+2$ 一種 → <b>氫氧化鈣</b>。'}],
 ans: '(1) 氫氯酸　(2) 氫氧化錫　(3) 氫氧化鈣　(4) 氯酸'},
{id: '單元練習7', pg: 112, tag: '名字→化學式', q: '寫出化學式：(1) 異次磷酸　(2) 乙二酸（草酸）　(3) 氫氧化鐵　(4) 氫硫酸　(5) 亞硝酸',
 steps: [
  {h: '從「某酸」出發，加減 O', s: '(1) 磷酸 [[H3PO4]] → 次：少兩個 O → [[H3PO2]]<br>(5) 硝酸 [[HNO3]] → 亞：少一個 O → [[HNO2]]'},
  {h: '有「氫」字開頭的沒有 O', s: '(4) 氫硫酸 → [[H2S]]（寫 [[H2S(aq)]] 更好）'},
  {h: '其他', s: '(2) 草酸是兩個 –COOH 接在一起 → [[H2C2O4]]<br>(3) 沒有「亞」→ 鐵是高價 $+3$ → [[Fe(OH)3]]'}],
 ans: '(1) [[H3PO2]]　(2) [[H2C2O4]]　(3) [[Fe(OH)3]]　(4) [[H2S]]　(5) [[HNO2]]'}
];
problems('#list', Q);
$('#jump').innerHTML = Q.map(q => `<a href="#q-${q.id}">${q.id}</a>`).join('');

mini('#try', [
 {q: '[[HBr(aq)]] 叫什麼？', o: ['溴化氫', '氫溴酸', '溴酸'], a: 1, w: '沒有 O、是水溶液 → 氫某酸。', h: ['溴化氫是氣體 (g) 的名字。題目是 (aq)。', '', '溴酸有 O，是 [[HBrO3]]。']},
 {q: '[[H2SO3]] 叫什麼？', o: ['硫酸', '亞硫酸', '氫硫酸'], a: 1, w: '比硫酸 [[H2SO4]] 少一個 O → 亞硫酸。', h: ['硫酸是 [[H2SO4]]，這個少一個 O。', '', '有「氫」字開頭的沒有 O，氫硫酸是 [[H2S]]。']},
 {q: '[[Pb(OH)2]] 叫什麼？（鉛有 +2、+4）', o: ['氫氧化鉛', '氫氧化亞鉛'], a: 1, w: '2 個 OH → Pb 是 +2，是低的 → 加「亞」。', h: ['數數看 OH 有幾個，Pb 是幾價？是高的還是低的？', '']},
 {q: '[[H3PO2]] 是幾質子酸？', o: ['單質子酸', '二質子酸', '三質子酸'], a: 0, w: '只有 1 個 H 接在 O 上。', h: ['', '二質子酸的是 [[H3PO3]]。', '不能數 H 的個數，要看有幾個 H 接在 O 上。']}
]);
})();
