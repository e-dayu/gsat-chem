'use strict';
// 程式出錯時留下記號（tools/check.sh 會檢查）
addEventListener('error', e => { const p = document.createElement('pre'); p.id = 'jserr'; p.hidden = true; p.textContent = `${e.message} @${(e.filename || '').split('/').pop()}:${e.lineno}`; document.body.appendChild(p); });
// 化學站共用：迷你標記、SVG 小工具、分步解題卡、回報列、小測
const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
const C = {ink: '#1b2733', mu: '#8a97a4', b: '#0f5f8c', bl: '#cfe5f2', w: '#b45309', h: '#6d28d9', g: '#0e7a55', gl: '#8fd3b6', r: '#c81e2d', rl: '#f3b4ba', t: '#0e7490'};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (tag, at, p) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (p) p.appendChild(e); return e; };
const set = (e, at) => { for (const k in at) e.setAttribute(k, at[k]); };
const h = (tag, cls, html, p) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (p) p.appendChild(e); return e; };
const R = String.raw;
const tex = (s, display) => katex.renderToString(s, {displayMode: !!display, throwOnError: false, strict: false});
const dec = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
// 迷你標記：[[H2SO4]] → 化學式；$...$ → 數學式
// 長的式子（反應式）包一層，手機上太寬時可以左右滑，不會把版面撐破
const md = s => s.replace(/\[\[(.+?)\]\]|\$(.+?)\$/g, (_, c, m) => { const src = dec(c ?? m), o = c ? tex(`\\ce{${src}}`) : tex(src); return /->|<=>|<-/.test(src) || src.length > 22 ? `<span class="cx">${o}</span>` : o; });
const lerp = (a, b, t) => a + (b - a) * t;
const wait = s => new Promise(r => setTimeout(r, reduce ? 0 : s * 1000));
const HALO = 'paint-order:stroke;stroke:#fff;stroke-width:5px;';
const PAGE = document.body.dataset.page || '';   // 例：化學3-3

// 靜態 HTML 裡的標記
$$('[data-md]').forEach(e => { e.innerHTML = md(e.innerHTML); });
Motion.scroll(p => { const b = $('#bar'); if (b) b.style.transform = `scaleX(${p})`; });

// 按鈕特效：水波；data-hint 群組進畫面時發光
document.addEventListener('pointerdown', e => {
  const b = e.target.closest && e.target.closest('button'); if (!b || b.disabled) return;
  const r = b.getBoundingClientRect(), s = document.createElement('i'); s.className = 'rip';
  s.style.left = e.clientX - r.left + 'px'; s.style.top = e.clientY - r.top + 'px'; b.appendChild(s);
  setTimeout(() => s.remove(), 600);
});
const hint = g => {
  let used = false;
  Motion.inView(g, () => { if (!used) g.classList.add('hint'); return () => g.classList.remove('hint'); });
  g.addEventListener('click', () => { used = true; g.classList.remove('hint'); });
};
$$('[data-hint]').forEach(hint);
$$('[data-for]').forEach(b => b.onclick = () => { const i = $('#' + b.dataset.for); i.value = +i.value + +b.dataset.d; i.dispatchEvent(new Event('input')); });
const onOnly = (box, b) => $$('button', box).forEach(e => e.classList.toggle('on', e === b));

// ── 回報：把「看不懂」的地方記下來，複製後貼到 LINE；回報列可收起成右下角的掛耳 ──
const Rep = (() => {
  const KEY = 'chem-flag:' + PAGE;
  let st = {}; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* 無痕模式 */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* 無痕模式 */ } };
  const bar = h('div', '', '<span></span><button class="btn" id="rep-copy">複製</button><button class="btn ghost" id="rep-hide" aria-label="收起回報列">收起 ▾</button>', document.body);
  bar.id = 'rep'; bar.hidden = true;
  // 收起後只留右下角一個掛耳，按一下再打開
  const tab = h('button', '', '', document.body); tab.id = 'rep-tab'; tab.type = 'button'; tab.hidden = true;
  const MK = 'chem-rep-min'; let min = false; try { min = localStorage.getItem(MK) === '1'; } catch (e) { /* 無痕模式 */ }
  const setMin = v => { min = v; try { localStorage.setItem(MK, v ? '1' : '0'); } catch (e) { /* 無痕模式 */ } draw(); };
  const text = () => {
    const ks = Object.keys(st), own = $('#own') ? $('#own').value.trim() : '';
    return `【${PAGE} 看不懂回報】\n${ks.length ? ks.map((k, i) => `${i + 1}. ${k}`).join('\n') : '（沒有標記）'}${own ? '\n補充：' + own : ''}`;
  };
  const draw = () => {
    const n = Object.keys(st).length; bar.hidden = !n || min; tab.hidden = !n || !min; document.body.classList.toggle('has-rep', !!n && !min);
    $('span', bar).innerHTML = `標了 <b>${n}</b> 處不懂<br>按複製，貼到 LINE 傳回來`;
    tab.innerHTML = `？不懂 <b>${n}</b> ▴`; tab.setAttribute('aria-label', `打開回報列，已標 ${n} 處不懂`);
  };
  const copy = async msg => {
    const t = text(); let ok = false;
    try { await navigator.clipboard.writeText(t); ok = true; } catch (e) {
      const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } a.remove();
    }
    const m = ok ? '已複製！打開 LINE 貼上就能傳。' : '這個瀏覽器不能自動複製，請截圖傳 LINE。';
    if (msg) msg.textContent = m; else $('span', bar).innerHTML = `<b style="font-size:16px;color:var(--good)">${m}</b>`;
    if (!msg) setTimeout(draw, 2600);
  };
  const line = () => { location.href = 'https://line.me/R/share?text=' + encodeURIComponent(text()); };
  $('#rep-copy').onclick = () => copy(); $('#rep-hide').onclick = () => setMin(true); tab.onclick = () => setMin(false);
  // 在某個元素下面加一顆「不懂」按鈕
  const flag = (parent, key, label = '？這步不懂') => {
    const b = h('button', 'flag' + (st[key] ? ' on' : ''), st[key] ? '✓ 已標記不懂' : label, parent);
    b.type = 'button'; b.setAttribute('aria-pressed', !!st[key]);
    b.onclick = () => { if (st[key]) delete st[key]; else st[key] = 1; save(); b.classList.toggle('on', !!st[key]); b.textContent = st[key] ? '✓ 已標記不懂' : label; b.setAttribute('aria-pressed', !!st[key]); draw(); };
    return b;
  };
  draw();
  return {flag, copy, line, text};
})();
// 觀念段落也可以標：<div data-flag="觀念：共軛酸鹼對">
$$('[data-flag]').forEach(e => Rep.flag(e, e.dataset.flag, '？這段不懂'));
// 頁尾的補充說明欄
if ($('#own')) {
  const K2 = 'chem-own:' + PAGE; try { $('#own').value = localStorage.getItem(K2) || ''; } catch (e) { /* 無痕模式 */ }
  $('#own').oninput = () => { try { localStorage.setItem(K2, $('#own').value); } catch (e) { /* 無痕模式 */ } };
  $('#copy').onclick = () => Rep.copy($('#msg')); if ($('#toline')) $('#toline').onclick = Rep.line;
}

// ── 分步解題卡 ──
// items: [{id:'範例1', pg:118, tag:'弱酸 pH', q:'題目重點', o:['(A)…'], steps:[{h, t, s}], ans, trap}]
function problems(sel, items) {
  const box = $(sel);
  items.forEach(it => {
    const name = `${it.id}${it.pg ? `（p.${it.pg}）` : ''}`;
    const c = h('div', 'card prob', '', box); c.id = 'q-' + it.id.replace(/\s+/g, '');
    h('div', 'ph', `<span class="pid">${it.id}</span><span class="small">${it.pg ? `講義 p.${it.pg}` : ''}${it.tag ? `　${it.tag}` : ''}</span>`, c);
    h('div', 'pq', md(it.q) + (it.o ? `<ul class="opts">${it.o.map(o => `<li>${md(o)}</li>`).join('')}</ul>` : ''), c);
    const ol = h('ol', 'sol', '', c);
    const lis = it.steps.map((s, k) => {
      const li = h('li', '', `<b>第 ${k + 1} 步　${md(s.h)}</b>${s.t ? `<div class="fm">${tex(s.t, true)}</div>` : ''}<div class="say2">${md(s.s || '')}</div>`, ol);
      Rep.flag(li, `${name}第${k + 1}步「${s.h.replace(/\[\[|\]\]|\$/g, '')}」`); li.hidden = true; return li;
    });
    const end = h('div', '', `<div class="ansbox">答：${md(it.ans)}</div>${it.trap ? `<div class="trap"><b>✗ 容易錯</b><br>${md(it.trap)}</div>` : ''}`, c); end.hidden = true;
    const bt = h('div', 'btns', '<button class="btn">看第 1 步</button><button class="btn ghost">全部展開</button>', c), [nx, all] = $$('button', bt);
    let k = 0;
    const show = n => {
      for (; k < n; k++) { const li = lis[k]; li.hidden = false; if (!reduce) Motion.animate(li, {opacity: [0, 1], y: [14, 0]}, {duration: .35}); }
      if (k >= lis.length) { end.hidden = false; bt.hidden = true; } else nx.textContent = `看第 ${k + 1} 步 ↓`;
    };
    nx.onclick = () => show(k + 1); all.onclick = () => show(lis.length);
    Rep.flag(c, `${name}整題`, '？整題看不懂');
  });
}

// 一次看一步（觀念用）：items = [{h, t, s}]，onStep(k) 讓圖跟著走
function stepper(sel, items, onStep) {
  const box = $(sel); let k = 0;
  box.innerHTML = '<p class="no-of"></p><div class="fm"></div><div class="say"></div><div class="btns"><button class="btn ghost">← 上一步</button><button class="btn">下一步 →</button></div>';
  const [p, n] = $$('button', box), fm = $('.fm', box), sy = $('.say', box);
  const show = first => {
    const it = items[k]; $('.no-of', box).innerHTML = `<span class="small">${k + 1}／${items.length}</span>　<b class="cb">${md(it.h)}</b>`;
    fm.hidden = !it.t; if (it.t) fm.innerHTML = tex(it.t, true);
    sy.innerHTML = md(it.s || ''); p.disabled = !k; n.disabled = k === items.length - 1;
    if (!reduce && !first) Motion.animate([fm, sy], {opacity: [0, 1], x: [18, 0]}, {type: 'spring', bounce: .2, duration: .6});
    if (onStep) onStep(k, first);
  };
  p.onclick = () => { k--; show(); }; n.onclick = () => { k++; show(); };
  show(true);
}

// 小試：items = [{q, o:[], a, w:對的說明, h:錯的提示(可陣列)}]
function mini(sel, items) {
  items.forEach((q, n) => {
    const d = h('div', 'q', `<div><b>${n + 1}.</b> ${md(q.q)}</div><div class="seg${q.col ? ' col' : ''}">${q.o.map(v => `<button>${md(v)}</button>`).join('')}</div><div class="ans" aria-live="polite"></div>`, $(sel));
    const bs = $$('button', d), an = $('.ans', d);
    bs.forEach((b, i) => b.onclick = () => { const ok = i === q.a; bs.forEach(e => { e.className = ''; }); b.className = ok ? 'hit' : 'miss'; an.className = 'ans ' + (ok ? 'ok' : 'no'); an.innerHTML = md(ok ? '對！' + q.w : '再想想：' + (Array.isArray(q.h) ? q.h[i] : q.h)); if (!reduce) Motion.animate(an, {opacity: [0, 1], y: [-6, 0]}, {duration: .3}); });
    Rep.flag(d, `小試第${n + 1}題`, '？這題不懂');
  });
}

// SVG 文字（含上下標）：'H_{3}O^{+}'
function st(p, x, y, s, at = {}) {
  const t = el('text', {x, y, 'text-anchor': 'middle', ...at}, p); let back = 0;
  for (const m of s.matchAll(/_\{([^}]*)\}|\^\{([^}]*)\}|([^_^]+)/g)) {
    const sub = m[1] !== undefined, sup = m[2] !== undefined, a = {};
    const dy = (sub ? 4 : sup ? -6 : 0) + back; back = sub ? -4 : sup ? 6 : 0;
    if (dy) a.dy = dy; if (sub || sup) a['font-size'] = '.72em';
    el('tspan', a, t).textContent = m[1] ?? m[2] ?? m[3];
  }
  return t;
}
