/* =========================================================
   大明史卷 · 交互层
   - 主页面：五幕 / 帝系长卷 / 大事记 / 关键词
   - 逐层探索：原生 dialog + hash 路由 + 面包屑 + 视图过渡
   - 全站搜索：原生 dialog + 键盘导航
   ========================================================= */
(function () {
  'use strict';

  const D = window.MING_DATA;
  if (!D) {
    console.error('[大明史卷] 未找到数据，请确认 assets/data.js 已正确加载。');
    return;
  }

  const docEl = document.documentElement;
  docEl.classList.add('js');

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const BASE_TITLE = '大明史卷 · 1368—1644';
  const CN_NUM = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

  const CAT_COLORS = {
    '政治': '#d2513c',
    '军事': '#d69a4e',
    '对外': '#69a69c',
    '制度': '#c9a356',
    '文化': '#a48fd6',
    '社会': '#b9805c'
  };
  const CAT_ORDER = ['政治', '军事', '对外', '制度', '文化', '社会'];
  const TYPE_META = {
    act: { kind: '史幕', short: '幕' },
    emp: { kind: '皇帝', short: '帝' },
    evt: { kind: '事件', short: '事' },
    cpt: { kind: '辞典', short: '词' }
  };
  const TYPE_NAMES = { act: 'act', emp: 'emp', evt: 'evt', cpt: 'cpt' };

  const ACTS = new Map(D.acts.map(a => [a.id, a]));
  const EMPERORS = new Map(D.emperors.map(e => [e.id, e]));
  const EVENTS = new Map(D.events.map(e => [e.id, e]));
  const CONCEPTS = new Map(D.concepts.map(c => [c.id, c]));
  const LOOKUP = { act: ACTS, emp: EMPERORS, evt: EVENTS, cpt: CONCEPTS };

  /* ---------- Utilities ---------- */
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }
  function getList(map, ids) {
    return (ids || []).map(id => map.get(id)).filter(Boolean);
  }
  function firstChar(str) {
    return Array.from(String(str || ''))[0] || '明';
  }
  function cnNumber(n) {
    return CN_NUM[n] || String(n);
  }
  function pad2(n) {
    return String(n).padStart(2, '0');
  }
  function iconArrow(size = 18) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
  }

  function entityTitle(entry) {
    const map = LOOKUP[entry.type];
    const item = map && map.get(entry.id);
    if (!item) return '';
    if (entry.type === 'emp') return item.name;
    if (entry.type === 'evt') return item.title;
    if (entry.type === 'cpt') return item.term;
    return item.name;
  }

  function conceptsForAct(act) {
    const ids = new Set();
    getList(EMPERORS, act.emperors).forEach(emp => (emp.concepts || []).forEach(id => ids.add(id)));
    getList(EVENTS, act.events).forEach(evt => (evt.concepts || []).forEach(id => ids.add(id)));
    return D.concepts.filter(c => ids.has(c.id));
  }

  function eventsForConcept(concept) {
    const related = concept.related || [];
    const order = new Map(related.map((id, i) => [id, i]));
    return D.events
      .filter(evt => order.has(evt.id) || (evt.concepts || []).includes(concept.id))
      .sort((a, b) => (order.get(a.id) ?? 999) - (order.get(b.id) ?? 999));
  }

  function emperorsForConcept(concept, evts) {
    const ids = new Set();
    D.emperors.forEach(emp => {
      if ((emp.concepts || []).includes(concept.id)) ids.add(emp.id);
    });
    evts.forEach(evt => (evt.emperors || []).forEach(id => ids.add(id)));
    return Array.from(ids)
      .map(id => EMPERORS.get(id))
      .filter(Boolean)
      .sort((a, b) => Number(a.no) - Number(b.no));
  }

  function relatedConcepts(concept, evts) {
    const evIds = new Set(evts.map(evt => evt.id));
    if (!evIds.size) return [];
    return D.concepts
      .filter(other => {
        if (other.id === concept.id) return false;
        return eventsForConcept(other).some(evt => evIds.has(evt.id));
      })
      .slice(0, 6);
  }

  /* =========================================================
     MAIN SECTIONS
     ========================================================= */
  const eraTrack = $('#eraTrack');
  const actsList = $('#actsList');
  const rollScroller = $('#rollScroller');
  const rollTrack = $('#rollTrack');
  const rollPrev = $('#rollPrev');
  const rollNext = $('#rollNext');
  const rollProgress = $('#rollProgress');
  const eventFilters = $('#eventFilters');
  const eventCount = $('#eventCount');
  const eventsGrid = $('#eventsGrid');
  const eventsMore = $('#eventsMore');
  const conceptCloud = $('#conceptCloud');
  const liveRegion = $('#liveRegion');

  function renderEraTrack() {
    if (!eraTrack) return;
    const item = emp => `<span class="era-item"><b>${esc(emp.era)}</b><i>${esc(emp.eraYears)}</i></span>`;
    const first = D.emperors.map(item).join('');
    const second = D.emperors.map(emp => item(emp).replace('<span class="era-item">', '<span class="era-item" aria-hidden="true">')).join('');
    eraTrack.innerHTML = first + second;
  }

  function renderActs() {
    if (!actsList) return;
    actsList.innerHTML = D.acts.map(act => `
      <button class="act-card reveal" type="button" data-open="act:${act.id}" style="--accent:${esc(act.accent)}">
        <span class="act-no" aria-hidden="true">${esc(act.no)}</span>
        <span class="act-body">
          <span class="act-meta">第${cnNumber(Number(act.no))}幕 · ${esc(act.years)}</span>
          <span class="act-name">${esc(act.name)}</span>
          <span class="act-tag">${esc(act.tagline)}</span>
          <span class="act-sum">${esc(act.summary)}</span>
        </span>
        <span class="act-glyph" aria-hidden="true">${esc(act.glyph)}</span>
        <span class="act-arrow" aria-hidden="true">${iconArrow()}</span>
      </button>
    `).join('');
  }

  function renderEmperors() {
    if (!rollTrack) return;
    rollTrack.innerHTML = D.emperors.map(emp => `
      <button class="emp-card" type="button" data-open="emp:${emp.id}" aria-label="第${Number(emp.no)}位皇帝 ${esc(emp.name)}，${esc(emp.era)}，点击展开">
        <span class="emp-watermark" aria-hidden="true">${esc(firstChar(emp.era))}</span>
        <span class="emp-top">
          <span class="emp-no">第 ${Number(emp.no)} 位</span>
          <span class="emp-era">${esc(emp.era)}</span>
        </span>
        <span class="emp-name">${esc(emp.name)}</span>
        <span class="emp-temple">明${esc(emp.temple)}</span>
        <span class="emp-divider" aria-hidden="true"></span>
        <span class="emp-epithet">${esc(emp.epithet)}</span>
        <span class="emp-foot">
          <span>${esc(emp.reignYears)}</span>
          <span class="emp-open">展开 ${iconArrow(14)}</span>
        </span>
      </button>
    `).join('');
  }

  /* ---------- Events ---------- */
  const eventState = { cat: '全部', expanded: false };
  const featuredEvents = D.events.filter(evt => evt.featured);
  const featuredCount = featuredEvents.length;

  function renderEventFilters() {
    if (!eventFilters) return;
    const cats = ['全部', ...CAT_ORDER.filter(cat => D.events.some(evt => evt.cat === cat))];
    eventFilters.innerHTML = cats.map(cat => {
      const count = cat === '全部' ? D.events.length : D.events.filter(evt => evt.cat === cat).length;
      const active = eventState.cat === cat;
      const color = cat === '全部' ? '' : ` style="--cat-color:${CAT_COLORS[cat]}"`;
      return `
        <button class="filter-btn ${active ? 'is-active' : ''}" type="button" data-cat="${esc(cat)}" aria-pressed="${active}"${color}>
          ${cat === '全部' ? '' : '<i aria-hidden="true"></i>'}${esc(cat)}<small>${count}</small>
        </button>`;
    }).join('');
  }

  function eventPeopleText(evt) {
    const names = [];
    getList(EMPERORS, evt.emperors).forEach(emp => names.push(emp.name));
    (evt.figures || []).slice(0, 2).forEach(fig => {
      if (fig && fig.name) names.push(fig.name);
    });
    return Array.from(new Set(names)).slice(0, 3).join(' · ');
  }

  function eventCardsHtml(evts, animate) {
    return evts.map((evt, i) => {
      const color = CAT_COLORS[evt.cat] || '#c9a356';
      const people = eventPeopleText(evt);
      return `
        <button class="event-card ${evt.featured ? 'is-featured' : ''} ${animate ? 'is-entering' : ''}" type="button"
          data-open="evt:${evt.id}" style="--cat-color:${color};--card-delay:${Math.min(i, 12) * 28}ms">
          <span class="ev-top">
            <span class="ev-cat">${esc(evt.cat)}</span>
            <span class="ev-year">${esc(evt.years)}</span>
          </span>
          <span class="ev-title">${esc(evt.title)}${evt.featured ? '<span class="ev-feature-flag">关键转折</span>' : ''}</span>
          <span class="ev-line">${esc(evt.oneLine)}</span>
          <span class="ev-foot">
            <span class="ev-people">${esc(people)}</span>
            <span class="ev-arrow" aria-hidden="true">${iconArrow(15)}</span>
          </span>
        </button>`;
    }).join('');
  }

  function renderEvents(options = {}) {
    if (!eventsGrid) return;
    const { animate = false } = options;
    let evts;
    let countText;
    if (eventState.cat !== '全部') {
      evts = D.events.filter(evt => evt.cat === eventState.cat);
      countText = `共 ${evts.length} 件 · 类别：${eventState.cat}`;
    } else {
      evts = eventState.expanded ? D.events : featuredEvents;
      countText = eventState.expanded
        ? `共 ${D.events.length} 件 · 点击卡片进入档案`
        : `精选 ${featuredCount} 件 · 共 ${D.events.length} 件`;
    }

    eventsGrid.innerHTML = evts.length
      ? eventCardsHtml(evts, animate)
      : '<p class="events-empty">这一类暂时没有事件，换一个类别看看。</p>';

    if (eventCount) eventCount.textContent = countText;

    if (eventsMore) {
      const canExpand = eventState.cat === '全部' && !eventState.expanded;
      eventsMore.hidden = !canExpand;
      eventsMore.setAttribute('aria-expanded', String(eventState.expanded));
      const label = eventsMore.querySelector('span');
      if (label) label.textContent = `展开全部 ${D.events.length} 件大事`;
    }
  }

  /* ---------- Concepts ---------- */
  function renderConceptCloud() {
    if (!conceptCloud) return;
    const sizes = ['size-lg', 'size-md', 'size-sm', 'size-md', 'size-lg', 'size-sm', 'size-md', 'size-lg', 'size-sm', 'size-md', 'size-sm', 'size-lg', 'size-md', 'size-sm'];
    conceptCloud.innerHTML = D.concepts.map((concept, i) => {
      const total = eventsForConcept(concept).length;
      const size = sizes[i % sizes.length];
      return `
        <button class="concept-chip ${size}" type="button" data-open="cpt:${concept.id}">
          <span class="cc-cat">${esc(concept.category)}</span>
          <span class="cc-term">${esc(concept.term)}${total ? `<small>${total} 件事</small>` : ''}</span>
          <span class="cc-arrow" aria-hidden="true">↗</span>
        </button>`;
    }).join('');
  }

  /* =========================================================
     EXPLORER
     ========================================================= */
  const explorer = $('#explorer');
  const exStage = $('#exStage');
  const exScroll = $('#exScroll');
  const exBack = $('#exBack');
  const exClose = $('#exClose');
  const exCrumbs = $('#exCrumbs');
  const exDepth = $('#exDepth');

  let explorerStack = [];
  let lastExplorerTop = null;

  function buildHash(stack) {
    if (!stack || !stack.length) return '';
    return '#/' + stack.map(entry => `${TYPE_NAMES[entry.type]}/${encodeURIComponent(entry.id)}`).join('/');
  }

  function parseHash() {
    if (!location.hash || !location.hash.startsWith('#/')) return [];
    const parts = location.hash.slice(2).split('/').filter(Boolean);
    const stack = [];
    for (let i = 0; i + 1 < parts.length; i += 2) {
      const type = parts[i];
      const id = decodeURIComponent(parts[i + 1]);
      const map = LOOKUP[type];
      if (!map || !map.has(id)) break;
      const last = stack[stack.length - 1];
      if (!last || last.type !== type || last.id !== id) stack.push({ type, id });
    }
    return stack;
  }

  function stackWithTarget(stack, target) {
    const existing = stack.findIndex(entry => entry.type === target.type && entry.id === target.id);
    if (existing >= 0) return stack.slice(0, existing + 1);
    return stack.concat([target]);
  }

  function commitStack(next) {
    if (!next || !next.length) {
      closeExplorer();
      return;
    }
    const hash = buildHash(next);
    if (location.hash === hash) {
      applyStack(next);
    } else {
      location.hash = hash;
    }
  }

  function closeTipsPopover() {
    const pop = $('#tips-pop');
    if (pop && pop.matches(':popover-open')) {
      try { pop.hidePopover(); } catch (err) { /* noop */ }
    }
  }

  function closeExplorer() {
    const cleanUrl = location.pathname + location.search;
    if (location.hash) history.replaceState(null, '', cleanUrl);
    closeExplorerUI();
  }

  function closeExplorerUI() {
    explorerStack = [];
    lastExplorerTop = null;
    if (explorer && explorer.open) explorer.close();
    document.title = BASE_TITLE;
    setLive('已关闭史卷');
  }

  function setLive(text) {
    if (liveRegion) liveRegion.textContent = text;
  }

  function renderCrumbs(stack) {
    if (!exCrumbs) return;
    exCrumbs.innerHTML = stack.map((entry, i) => {
      const current = i === stack.length - 1;
      const label = entityTitle(entry);
      const sep = i ? '<span class="crumb-sep" aria-hidden="true">/</span>' : '';
      return `${sep}<button class="crumb ${current ? 'is-current' : ''}" type="button" data-crumb="${i}" ${current ? 'aria-current="page"' : ''}>${esc(label)}</button>`;
    }).join('');
  }

  function layerSeal(topLeft, topRight, center, bottom, centerClass = '') {
    return `
      <div class="layer-seal" aria-hidden="true">
        <div class="layer-seal-top"><span>${esc(topLeft)}</span><span>${esc(topRight)}</span></div>
        <div class="layer-seal-char ${centerClass}">${esc(center)}</div>
        <div class="layer-seal-bottom">${esc(bottom)}</div>
      </div>`;
  }

  function layerSection(index, title, content) {
    return `
      <section class="layer-section">
        <h3 class="layer-section-title"><span class="s-index">${pad2(index)}</span>${esc(title)}</h3>
        ${content}
      </section>`;
  }

  function linkCard(type, item) {
    let meta = '';
    let title = '';
    let desc = '';
    if (type === 'emp') {
      meta = `帝系 · 第 ${Number(item.no)} 位`;
      title = item.name;
      desc = `${item.era} · ${item.epithet}`;
    } else if (type === 'evt') {
      meta = `${item.cat} · ${item.years}`;
      title = item.title;
      desc = item.oneLine;
    } else if (type === 'act') {
      meta = `第${cnNumber(Number(item.no))}幕 · ${item.years}`;
      title = item.name;
      desc = item.tagline;
    } else {
      meta = item.category;
      title = item.term;
      desc = item.summary;
    }
    return `
      <button class="link-card" type="button" data-open="${type}:${item.id}">
        <span class="lc-meta"><i aria-hidden="true"></i>${esc(meta)}</span>
        <span class="lc-title">${esc(title)}</span>
        <span class="lc-desc">${esc(desc)}</span>
        <span class="lc-go" aria-hidden="true">↗</span>
      </button>`;
  }

  function linkGrid(type, items) {
    return items.length
      ? `<div class="link-grid">${items.map(item => linkCard(type, item)).join('')}</div>`
      : '<p class="muted-note">这一层暂时没有更多关联内容。</p>';
  }

  function chip(type, item) {
    let small = '';
    let title = '';
    if (type === 'emp') {
      small = item.era;
      title = item.name;
    } else if (type === 'evt') {
      small = item.years;
      title = item.title;
    } else if (type === 'act') {
      small = item.years;
      title = item.name;
    } else {
      small = item.category;
      title = item.term;
    }
    return `
      <button class="id-chip" type="button" data-open="${type}:${item.id}">
        <span>${esc(title)}</span><small>${esc(small)}</small>
        <span class="chip-arrow" aria-hidden="true">→</span>
      </button>`;
  }

  function chipRow(type, items) {
    return `<div class="chip-row">${items.map(item => chip(type, item)).join('')}</div>`;
  }

  function renderActLayer(act) {
    const emps = getList(EMPERORS, act.emperors);
    const evts = getList(EVENTS, act.events);
    const cpts = conceptsForAct(act);
    let n = 0;
    const seq = (title, content) => layerSection(++n, title, content);

    return `
      <article class="layer layer-act">
        <div class="layer-hero">
          <div class="layer-head">
            <p class="layer-kicker">第${cnNumber(Number(act.no))}幕 · ${esc(act.years)}</p>
            <h2 class="layer-title">${esc(act.name)}<span class="layer-title-sub">${esc(act.years)}</span></h2>
            <p class="layer-sub">${esc(act.tagline)}</p>
            <p class="layer-lead">${esc(act.summary)}</p>
            <div class="meta-row">
              <span class="meta-pill"><b>${emps.length}</b> 位皇帝</span>
              <span class="meta-pill"><b>${evts.length}</b> 件大事</span>
              ${cpts.length ? `<span class="meta-pill"><b>${cpts.length}</b> 个关键词</span>` : ''}
            </div>
          </div>
          ${layerSeal(`第 ${act.no} 幕`, act.years, act.glyph, act.name)}
        </div>
        ${seq('这一幕的核心命题', `<blockquote class="pull-quote"><p>${esc(act.question)}</p></blockquote><div class="prose prose-after"><p>${esc(act.insight)}</p></div>`)}
        ${seq('本幕帝王', linkGrid('emp', emps))}
        ${seq('本幕大事', linkGrid('evt', evts))}
        ${cpts.length ? seq('关键词', chipRow('cpt', cpts)) : ''}
      </article>`;
  }

  function renderEmperorLayer(emp) {
    const act = ACTS.get(emp.act);
    const evts = getList(EVENTS, emp.events);
    const cpts = getList(CONCEPTS, emp.concepts);
    const timeline = (emp.timeline || []).map(item => `
      <li>
        <span class="t-year">${esc(item.year)}</span>
        <span class="t-text">${esc(item.text)}${item.eventId && EVENTS.has(item.eventId) ? `<button class="t-link" type="button" data-open="evt:${item.eventId}">展开事件 →</button>` : ''}</span>
      </li>`).join('');
    let n = 0;
    const seq = (title, content) => layerSection(++n, title, content);

    return `
      <article class="layer layer-emp">
        <div class="layer-hero">
          <div class="layer-head">
            <p class="layer-kicker">帝系 · 第 ${Number(emp.no)} 位${act ? ' · ' + esc(act.name) : ''}</p>
            <h2 class="layer-title">${esc(emp.name)}<span class="layer-title-sub">明${esc(emp.temple)} · 年号 ${esc(emp.era)}</span></h2>
            <p class="layer-sub">${esc(emp.epithet)}</p>
            <p class="layer-lead">${esc(emp.summary)}</p>
            <div class="meta-row">${(emp.traits || []).map(trait => `<span class="meta-pill">${esc(trait)}</span>`).join('')}</div>
          </div>
          ${layerSeal(emp.era, emp.eraYears, emp.seal, emp.mausoleum)}
        </div>
        ${seq('人物档案', `
          <dl class="fact-grid">
            <div class="fact"><dt>庙号</dt><dd>明${esc(emp.temple)}</dd></div>
            <div class="fact"><dt>年号</dt><dd>${esc(emp.era)}（${esc(emp.eraYears)}）</dd></div>
            <div class="fact"><dt>在位</dt><dd>${esc(emp.reignYears)}</dd></div>
            <div class="fact"><dt>生卒</dt><dd>${esc(emp.life)}</dd></div>
            <div class="fact"><dt>陵寝</dt><dd>${esc(emp.mausoleum)}</dd></div>
            <div class="fact"><dt>时代定位</dt><dd>${act ? esc(act.name) + ' · ' + esc(act.tagline) : '—'}</dd></div>
          </dl>`)}
        ${seq('生平年表', timeline ? `<ol class="timeline">${timeline}</ol>` : '<p class="muted-note">暂无年表。</p>')}
        ${seq('相关大事', linkGrid('evt', evts))}
        ${cpts.length ? seq('关键词', chipRow('cpt', cpts)) : ''}
        ${act ? `<div class="layer-cta">${chip('act', act)}</div>` : ''}
      </article>`;
  }

  function renderEventLayer(evt) {
    const act = ACTS.get(evt.act);
    const emps = getList(EMPERORS, evt.emperors);
    const cpts = getList(CONCEPTS, evt.concepts);
    const related = getList(EVENTS, evt.related).filter(item => item.id !== evt.id);
    let n = 0;
    const seq = (title, content) => layerSection(++n, title, content);

    const sections = (evt.sections || []).map(section =>
      seq(section.title, `<div class="prose"><p>${esc(section.body)}</p></div>`)
    ).join('');

    return `
      <article class="layer layer-evt">
        <div class="layer-hero">
          <div class="layer-head">
            <p class="layer-kicker">大事记 · ${esc(evt.cat)} · ${esc(evt.years)}</p>
            <h2 class="layer-title">${esc(evt.title)}</h2>
            <p class="layer-sub">${act ? esc(act.name) : esc(evt.cat)}${evt.featured ? ' · 关键转折' : ''}</p>
            <p class="layer-lead">${esc(evt.oneLine)}</p>
            <div class="meta-row">
              <span class="meta-pill">${esc(evt.cat)}</span>
              ${act ? `<span class="meta-pill">第${cnNumber(Number(act.no))}幕 · ${esc(act.name)}</span>` : ''}
            </div>
          </div>
          ${layerSeal(evt.cat, act ? act.name : '大事记', evt.years, evt.title, String(evt.years).length > 4 ? 'is-long' : (String(evt.years).length > 3 ? 'is-mid' : ''))}
        </div>
        ${sections}
        ${seq('关键人物', (evt.figures || []).length
          ? `<div class="person-grid">${evt.figures.map(fig => `<span class="person-tag"><span>${esc(fig.name)}</span><small>${esc(fig.role)}</small></span>`).join('')}</div>`
          : '<p class="muted-note">暂无人物信息。</p>')}
        ${emps.length ? seq('关联帝王', chipRow('emp', emps)) : ''}
        ${cpts.length ? seq('关键词', chipRow('cpt', cpts)) : ''}
        ${related.length ? seq('相关事件', linkGrid('evt', related)) : ''}
        ${act ? `<div class="layer-cta">${chip('act', act)}</div>` : ''}
      </article>`;
  }

  function renderConceptLayer(concept) {
    const evts = eventsForConcept(concept);
    const emps = emperorsForConcept(concept, evts);
    const relConcepts = relatedConcepts(concept, evts);
    let n = 0;
    const seq = (title, content) => layerSection(++n, title, content);

    const points = (concept.points || []).length
      ? `<ol class="point-list">${concept.points.map((point, i) => `<li><span class="p-index">${pad2(i + 1)}</span><span>${esc(point)}</span></li>`).join('')}</ol>`
      : '<p class="muted-note">暂无要点。</p>';

    return `
      <article class="layer layer-cpt">
        <div class="layer-hero">
          <div class="layer-head">
            <p class="layer-kicker">关键词辞典 · ${esc(concept.category)}</p>
            <h2 class="layer-title">${esc(concept.term)}</h2>
            <p class="layer-lead">${esc(concept.summary)}</p>
            <div class="meta-row">
              <span class="meta-pill">${esc(concept.category)}</span>
              <span class="meta-pill"><b>${evts.length}</b> 件相关大事</span>
              <span class="meta-pill"><b>${emps.length}</b> 位关联帝王</span>
            </div>
          </div>
          ${layerSeal('关键词辞典', concept.category, firstChar(concept.term), concept.term)}
        </div>
        ${seq('词条释义', `<div class="prose"><p>${esc(concept.body)}</p></div>`)}
        ${seq('要点', points)}
        ${evts.length ? seq('相关大事', linkGrid('evt', evts)) : ''}
        ${emps.length ? seq('关联帝王', chipRow('emp', emps)) : ''}
        ${relConcepts.length ? seq('相关词条', chipRow('cpt', relConcepts)) : ''}
      </article>`;
  }

  function renderLayer(entry) {
    if (entry.type === 'act') {
      const act = ACTS.get(entry.id);
      return act ? renderActLayer(act) : '';
    }
    if (entry.type === 'emp') {
      const emp = EMPERORS.get(entry.id);
      return emp ? renderEmperorLayer(emp) : '';
    }
    if (entry.type === 'evt') {
      const evt = EVENTS.get(entry.id);
      return evt ? renderEventLayer(evt) : '';
    }
    if (entry.type === 'cpt') {
      const concept = CONCEPTS.get(entry.id);
      return concept ? renderConceptLayer(concept) : '';
    }
    return '';
  }

  function canUseViewTransition() {
    return typeof document.startViewTransition === 'function'
      && !reduceMotion.matches
      && document.visibilityState === 'visible';
  }

  function applyStack(next) {
    if (!next || !next.length) {
      closeExplorerUI();
      return;
    }
    const top = next[next.length - 1];
    const wasOpen = explorer.open;
    const prevTop = lastExplorerTop;
    const changed = !prevTop || prevTop.type !== top.type || prevTop.id !== top.id;

    const update = () => {
      explorerStack = next.map(entry => ({ ...entry }));
      if (!explorer.open) {
        closeTipsPopover();
        explorer.showModal();
      }
      renderCrumbs(explorerStack);
      if (exBack) exBack.disabled = explorerStack.length <= 1;
      if (exDepth) exDepth.textContent = `第 ${explorerStack.length} 层`;
      const html = renderLayer(top);
      if (exStage) exStage.innerHTML = html;
      if (exScroll) exScroll.scrollTop = 0;
      document.title = `${entityTitle(top)} · 大明史卷`;
      lastExplorerTop = { ...top };
      if (exStage) exStage.focus({ preventScroll: true });
      setLive(`第 ${explorerStack.length} 层：${entityTitle(top)}`);
    };

    if (wasOpen && changed && canUseViewTransition()) {
      try {
        const transition = document.startViewTransition(update);
        if (transition && transition.finished && typeof transition.finished.catch === 'function') {
          transition.finished.catch(() => {});
        }
      } catch (err) {
        update();
      }
    } else {
      update();
    }
  }

  function syncFromLocation() {
    const next = parseHash();
    if (!next.length) {
      if (explorer.open) closeExplorerUI();
      return;
    }
    applyStack(next);
  }

  /* =========================================================
     SEARCH PALETTE
     ========================================================= */
  const palette = $('#palette');
  const paletteInput = $('#paletteInput');
  const paletteResults = $('#paletteResults');
  const SUGGESTED = [
    ['act', 'act-2'],
    ['emp', 'zhu-yuanzhang'],
    ['evt', 'tumu'],
    ['evt', 'zhang-juzheng'],
    ['cpt', 'yitiaobian'],
    ['evt', 'jiashen'],
    ['cpt', 'neige'],
    ['emp', 'zhu-di']
  ];
  let searchIndex = [];
  let paletteItems = [];
  let activeIndex = -1;

  function addSearchItem(type, item, title, subtitle, extra, badge) {
    const haystack = [title, subtitle, ...(extra || [])].join(' ').toLowerCase();
    searchIndex.push({
      type,
      id: item.id,
      title,
      subtitle,
      kind: TYPE_META[type].kind,
      badge,
      haystack,
      titleLower: title.toLowerCase(),
      subtitleLower: subtitle.toLowerCase(),
      order: searchIndex.length
    });
  }

  function buildSearchIndex() {
    D.acts.forEach(act => addSearchItem(
      'act', act, act.name,
      `第${cnNumber(Number(act.no))}幕 · ${act.years} · ${act.tagline}`,
      [act.no, act.years, act.start, act.end, act.tagline, act.summary, act.question, act.insight],
      act.glyph
    ));
    D.emperors.forEach(emp => addSearchItem(
      'emp', emp, emp.name,
      `明${emp.temple} · ${emp.era} ${emp.eraYears} · ${emp.epithet}`,
      [emp.no, emp.temple, emp.era, emp.eraYears, emp.reignYears, emp.life, emp.epithet, emp.summary, (emp.traits || []).join(' '), emp.mausoleum],
      firstChar(emp.seal)
    ));
    D.events.forEach(evt => addSearchItem(
      'evt', evt, evt.title,
      `${evt.cat} · ${evt.years} · ${evt.oneLine}`,
      [evt.years, evt.start, evt.end, evt.cat, evt.oneLine, ...(evt.sections || []).map(section => `${section.title}${section.body}`), ...(evt.figures || []).map(fig => `${fig.name}${fig.role}`)],
      firstChar(evt.cat)
    ));
    D.concepts.forEach(concept => addSearchItem(
      'cpt', concept, concept.term,
      `${concept.category} · ${concept.summary}`,
      [concept.category, concept.summary, concept.body, ...(concept.points || [])],
      firstChar(concept.term)
    ));
  }

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function highlight(text, terms) {
    let html = esc(text);
    if (!terms || !terms.length) return html;
    try {
      const pattern = terms.map(escapeRegExp).filter(Boolean).join('|');
      if (!pattern) return html;
      return html.replace(new RegExp(`(${pattern})`, 'gi'), '<mark>$1</mark>');
    } catch (err) {
      return html;
    }
  }

  function searchEntries(terms) {
    if (!terms.length) return [];
    return searchIndex
      .map(item => {
        let score = 0;
        for (const term of terms) {
          let part = 0;
          if (item.titleLower === term) part += 120;
          else if (item.titleLower.startsWith(term)) part += 80;
          else if (item.titleLower.includes(term)) part += 55;
          if (item.subtitleLower.includes(term)) part += 16;
          if (item.haystack.includes(term)) part += 5;
          if (!part) return null;
          score += part;
        }
        return { item, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score || a.item.order - b.item.order)
      .slice(0, 14)
      .map(result => result.item);
  }

  function setPaletteActive(index, shouldScroll = true) {
    if (!paletteItems.length) {
      activeIndex = -1;
      return;
    }
    const total = paletteItems.length;
    activeIndex = ((index % total) + total) % total;
    $$('.pal-result', paletteResults).forEach((el, i) => {
      const on = i === activeIndex;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    const activeEl = paletteResults.querySelector(`#pal-opt-${activeIndex}`);
    if (activeEl) {
      paletteInput.setAttribute('aria-activedescendant', `pal-opt-${activeIndex}`);
      if (shouldScroll) activeEl.scrollIntoView({ block: 'nearest' });
    }
  }

  function renderPaletteResults() {
    if (!paletteResults || !paletteInput) return;
    const query = paletteInput.value.trim();
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    let items;
    if (query) {
      items = searchEntries(terms);
    } else {
      items = SUGGESTED
        .map(([type, id]) => searchIndex.find(item => item.type === type && item.id === id))
        .filter(Boolean);
    }
    paletteItems = items;
    activeIndex = -1;

    if (!items.length) {
      paletteResults.innerHTML = `<div class="pal-empty">没有找到“${esc(query)}”。<br>试试「靖难」「张居正」「一条鞭法」或「卫所」。</div>`;
      paletteInput.removeAttribute('aria-activedescendant');
      return;
    }

    paletteResults.innerHTML = items.map((item, i) => `
      <button class="pal-result" type="button" role="option" id="pal-opt-${i}" data-index="${i}" aria-selected="false">
        <span class="pal-badge" aria-hidden="true">${esc(item.badge)}</span>
        <span class="pal-main">
          <span class="pal-title">${highlight(item.title, query ? terms : [])}</span>
          <span class="pal-sub">${highlight(item.subtitle, query ? terms : [])}</span>
        </span>
        <span class="pal-kind">${item.kind}</span>
      </button>`).join('');

    setPaletteActive(0, false);
  }

  function openPalette() {
    if (!palette || !paletteInput) return;
    closeTipsPopover();
    if (!palette.open) {
      paletteInput.value = '';
      renderPaletteResults();
      palette.showModal();
    }
    requestAnimationFrame(() => paletteInput.focus());
  }

  function choosePaletteItem(index) {
    const item = paletteItems[index];
    if (!item || !palette) return;
    if (palette.open) palette.close();
    commitStack([{ type: item.type, id: item.id }]);
  }

  /* =========================================================
     ROLL: drag, buttons, progress
     ========================================================= */
  function setupRoll() {
    if (!rollScroller || !rollTrack) return;
    let drag = null;
    let suppressClick = false;

    const update = () => {
      const max = rollScroller.scrollWidth - rollScroller.clientWidth;
      const ratio = max > 0 ? Math.min(1, Math.max(0, rollScroller.scrollLeft / max)) : 0;
      const visible = rollScroller.scrollWidth > 0 ? Math.min(1, rollScroller.clientWidth / rollScroller.scrollWidth) : 1;
      if (rollProgress) {
        const track = rollProgress.parentElement;
        const trackWidth = track ? track.clientWidth : 0;
        const thumbWidth = trackWidth * visible;
        rollProgress.style.width = `${visible * 100}%`;
        rollProgress.style.transform = `translateX(${ratio * Math.max(0, trackWidth - thumbWidth)}px)`;
      }
      if (rollPrev) rollPrev.disabled = rollScroller.scrollLeft <= 4;
      if (rollNext) rollNext.disabled = rollScroller.scrollLeft >= max - 4;
    };

    rollScroller.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    if (rollPrev) rollPrev.addEventListener('click', () => rollScroller.scrollBy({ left: -Math.min(640, rollScroller.clientWidth * 0.82), behavior: 'smooth' }));
    if (rollNext) rollNext.addEventListener('click', () => rollScroller.scrollBy({ left: Math.min(640, rollScroller.clientWidth * 0.82), behavior: 'smooth' }));

    rollScroller.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        rollScroller.scrollBy({ left: 300, behavior: 'smooth' });
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        rollScroller.scrollBy({ left: -300, behavior: 'smooth' });
      }
    });

    rollScroller.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      drag = { startX: event.clientX, startLeft: rollScroller.scrollLeft, moved: false };
      suppressClick = false;
      try { rollScroller.setPointerCapture(event.pointerId); } catch (err) { /* noop */ }
    });
    rollScroller.addEventListener('pointermove', event => {
      if (!drag) return;
      const dx = event.clientX - drag.startX;
      if (Math.abs(dx) > 5) {
        drag.moved = true;
        rollScroller.classList.add('is-dragging');
      }
      if (drag.moved) {
        event.preventDefault();
        rollScroller.scrollLeft = drag.startLeft - dx;
      }
    });
    const endDrag = event => {
      if (!drag) return;
      if (drag.moved) suppressClick = true;
      drag = null;
      rollScroller.classList.remove('is-dragging');
      try {
        if (event && rollScroller.hasPointerCapture(event.pointerId)) rollScroller.releasePointerCapture(event.pointerId);
      } catch (err) { /* noop */ }
    };
    rollScroller.addEventListener('pointerup', endDrag);
    rollScroller.addEventListener('pointercancel', endDrag);
    rollScroller.addEventListener('lostpointercapture', () => {
      drag = null;
      rollScroller.classList.remove('is-dragging');
    });
    rollScroller.addEventListener('click', event => {
      if (!suppressClick) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }, true);

    update();
    requestAnimationFrame(update);
  }

  /* =========================================================
     SCROLL UI + REVEAL
     ========================================================= */
  function initScrollUI() {
    const header = $('#siteHeader');
    const bar = $('.scroll-progress');
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar) bar.style.transform = `scaleX(${progress})`;
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 18);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  function initReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window) || reduceMotion.matches) {
      els.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    els.forEach(el => observer.observe(el));
  }

  function scrollToTarget(id) {
    const behavior = reduceMotion.matches ? 'auto' : 'smooth';
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const header = $('#siteHeader');
    const offset = header ? header.offsetHeight : 0;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior });
  }

  /* =========================================================
     EVENTS / BINDINGS
     ========================================================= */
  function bindGlobalClicks() {
    document.addEventListener('click', event => {
      const openEl = event.target.closest('[data-open]');
      if (openEl) {
        if (openEl.tagName === 'A' && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
        event.preventDefault();
        const parts = String(openEl.dataset.open || '').split(':');
        const type = parts[0];
        const id = parts.slice(1).join(':');
        const map = LOOKUP[type];
        if (!map || !map.has(id)) return;
        closeTipsPopover();
        const target = { type, id };
        if (openEl.closest('#exStage')) {
          commitStack(stackWithTarget(explorerStack, target));
        } else {
          commitStack([target]);
        }
        return;
      }

      const scrollEl = event.target.closest('[data-scroll]');
      if (scrollEl) {
        event.preventDefault();
        scrollToTarget(scrollEl.dataset.scroll);
      }
    });

    $$('[data-palette]').forEach(btn => btn.addEventListener('click', openPalette));

    document.addEventListener('keydown', event => {
      if (event.isComposing) return;
      const key = event.key.toLowerCase();
      const isAccel = (event.ctrlKey || event.metaKey) && !event.altKey && key === 'k';
      const isSlash = key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey;
      if (!isAccel && !isSlash) return;
      const target = event.target;
      if (target instanceof HTMLElement
        && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      event.preventDefault();
      openPalette();
    });
  }

  function bindEventSection() {
    if (eventFilters) {
      eventFilters.addEventListener('click', event => {
        const btn = event.target.closest('.filter-btn');
        if (!btn) return;
        const cat = btn.dataset.cat || '全部';
        if (cat === eventState.cat) return;
        eventState.cat = cat;
        renderEventFilters();
        renderEvents({ animate: true });
      });
    }
    if (eventsMore) {
      eventsMore.addEventListener('click', () => {
        eventState.expanded = true;
        renderEvents({ animate: true });
        setLive(`已展开全部 ${D.events.length} 件大事`);
      });
    }
  }

  function bindDialogs() {
    if (!explorer || !palette) return;

    if (exBack) exBack.addEventListener('click', () => {
      if (explorerStack.length <= 1) return;
      commitStack(explorerStack.slice(0, -1));
    });
    if (exClose) exClose.addEventListener('click', closeExplorer);
    if (exCrumbs) exCrumbs.addEventListener('click', event => {
      const btn = event.target.closest('[data-crumb]');
      if (!btn) return;
      const index = Number(btn.dataset.crumb);
      if (!Number.isFinite(index) || index >= explorerStack.length - 1) return;
      commitStack(explorerStack.slice(0, index + 1));
    });
    explorer.addEventListener('cancel', event => {
      event.preventDefault();
      closeExplorer();
    });
    explorer.addEventListener('click', event => {
      if (event.target === explorer) closeExplorer();
    });

    if (paletteInput) {
      paletteInput.setAttribute('role', 'combobox');
      paletteInput.setAttribute('aria-controls', 'paletteResults');
      paletteInput.setAttribute('aria-expanded', 'true');
      paletteInput.setAttribute('aria-autocomplete', 'list');
      paletteInput.addEventListener('input', renderPaletteResults);
      paletteInput.addEventListener('keydown', event => {
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          setPaletteActive(activeIndex < 0 ? 0 : activeIndex + 1);
        } else if (event.key === 'ArrowUp') {
          event.preventDefault();
          setPaletteActive(activeIndex < 0 ? paletteItems.length - 1 : activeIndex - 1);
        } else if (event.key === 'Enter') {
          if (activeIndex >= 0) {
            event.preventDefault();
            choosePaletteItem(activeIndex);
          }
        } else if (event.key === 'Escape') {
          /* type=search clears itself on Escape and swallows the dialog cancel;
             close the palette in one press instead. */
          event.preventDefault();
          if (palette.open) palette.close();
        }
      });
    }
    if (paletteResults) {
      paletteResults.addEventListener('click', event => {
        const btn = event.target.closest('.pal-result');
        if (!btn) return;
        choosePaletteItem(Number(btn.dataset.index));
      });
      paletteResults.addEventListener('pointermove', event => {
        const btn = event.target.closest('.pal-result');
        if (!btn) return;
        const index = Number(btn.dataset.index);
        if (Number.isFinite(index) && index !== activeIndex) setPaletteActive(index, false);
      });
    }
    palette.addEventListener('cancel', event => {
      event.preventDefault();
      palette.close();
    });
    palette.addEventListener('click', event => {
      if (event.target === palette) palette.close();
    });
    palette.addEventListener('close', () => {
      paletteItems = [];
      activeIndex = -1;
    });

    window.addEventListener('hashchange', syncFromLocation);
  }

  /* =========================================================
     INIT
     ========================================================= */
  function initHeroVideo() {
    const video = $('.hero-video-bg');
    if (!video) return;

    const sync = () => {
      if (reduceMotion.matches) {
        video.pause();
        if (video.readyState >= 1 && video.currentTime !== 0) {
          try { video.currentTime = 0; } catch (error) { /* media not seekable yet */ }
        }
        return;
      }
      if (video.paused) {
        const started = video.play();
        if (started && typeof started.catch === 'function') started.catch(() => {});
      }
    };

    sync();
    if (typeof reduceMotion.addEventListener === 'function') reduceMotion.addEventListener('change', sync);
    else if (typeof reduceMotion.addListener === 'function') reduceMotion.addListener(sync);
  }

  function init() {
    renderEraTrack();
    renderActs();
    renderEmperors();
    renderEventFilters();
    renderEvents();
    renderConceptCloud();
    buildSearchIndex();
    initScrollUI();
    initReveal();
    setupRoll();
    initHeroVideo();
    bindGlobalClicks();
    bindEventSection();
    bindDialogs();
    syncFromLocation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
