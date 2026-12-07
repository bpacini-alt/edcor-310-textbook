/* Reader design prototypes (December 2026). Loaded only on /chapter1-prototype.html,
   after reader.js has built the page. Adds: an opening-layout switcher, the hook
   spotlight, an outline that follows the reader, a one-row phone header, and a
   right-side progress drawer. Everything is saved on this browser only. */
(() => {
  'use strict';
  const root = document.documentElement;
  const chapter = document.querySelector('.etb.reader');
  const header = document.querySelector('.topbar');
  const outline = document.querySelector('#outline');
  if (!chapter || !header || !outline) return;

  const chapterNumber = document.querySelector('script[src*="reader.js"]')?.dataset.chapter || '1';
  const prefsKey = 'etb:reader-prototype:prefs:v3';
  const readingKey = `etb:reading:learning:${chapterNumber}:v1`;
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* stays in this page */ } };
  const el = (tag, attrs = {}, text = '') => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text) node.textContent = text;
    return node;
  };

  /* ── Choices: opening layout, spotlight, image drift ─────────────── */
  const params = new URLSearchParams(location.search);
  const prefs = Object.assign({opening: 'c', spot: 'black', drift: 'on', collapsed: false}, read(prefsKey, {}));
  for (const key of ['opening', 'spot', 'drift']) if (params.get(key)) prefs[key] = params.get(key);
  if (!['off', 'black'].includes(prefs.spot)) prefs.spot = 'black';
  function applyPrefs() {
    root.dataset.proto = prefs.opening;
    root.dataset.spot = prefs.spot;
    root.dataset.drift = prefs.drift;
    write(prefsKey, prefs);
    paint();
  }

  const switcher = el('aside', {class: 'proto-switch', 'aria-label': 'Prototype options'});
  switcher.innerHTML = `
<div class="proto-switch-head"><b>Prototype</b><button type="button" data-collapse>Hide</button></div>
<fieldset><legend>Chapter opening</legend><div class="choices">
<label><input type="radio" name="opening" value="a">A</label>
<label><input type="radio" name="opening" value="b">B</label>
<label><input type="radio" name="opening" value="c">C</label></div></fieldset>
<fieldset><legend>Hook on black</legend><div class="choices">
<label><input type="radio" name="spot" value="black">On</label>
<label><input type="radio" name="spot" value="off">Off</label></div></fieldset>
<fieldset><legend>Image drift on scroll</legend><div class="choices">
<label><input type="radio" name="drift" value="on">On</label>
<label><input type="radio" name="drift" value="off">Off</label></div></fieldset>
<p class="hint">A: classic card, big image below. B: side by side. C: wide image, card resting on it. The hook sequence is tuned for C.</p>`;
  document.body.append(switcher);
  for (const input of switcher.querySelectorAll('input')) {
    input.checked = prefs[input.name] === input.value;
    input.addEventListener('change', () => { prefs[input.name] = input.value; applyPrefs(); });
  }
  const collapse = switcher.querySelector('[data-collapse]');
  function setCollapsed(value) {
    prefs.collapsed = value;
    switcher.dataset.collapsed = String(value);
    collapse.textContent = value ? 'Show' : 'Hide';
    write(prefsKey, prefs);
  }
  collapse.addEventListener('click', () => setCollapsed(!prefs.collapsed));
  setCollapsed(prefs.collapsed);

  /* ── Sections: the same list the outline shows ───────────────────── */
  const links = [...outline.querySelectorAll('li a[href^="#"]')];
  const sections = links.map(link => ({link, id: link.hash.slice(1), node: document.getElementById(link.hash.slice(1))}))
    .filter(section => section.node && chapter.contains(section.node));
  for (const [i, section] of sections.entries()) {
    const range = document.createRange();
    range.setStartBefore(section.node);
    const next = sections[i + 1]?.node;
    if (next) range.setEndBefore(next); else range.setEndAfter(section.node);
    const words = range.toString().trim().split(/\s+/).filter(Boolean).length;
    section.words = words;
    section.minutes = Math.max(1, Math.round(words / 180));            // the book's reading-time rule
    section.goal = Math.max(15, Math.round(words / 180 * 60 / 3));     // a check after a third of that time
  }
  const reading = Object.assign({active: 0, sections: {}}, read(readingKey, {}));

  function currentSection() {
    const line = innerHeight * 0.35;
    let current = null;
    for (const section of sections) {
      if (section.node.getBoundingClientRect().top <= line) current = section;
    }
    return current || sections[0];
  }

  /* ── The hook sequence ───────────────────────────────────────────
     Everything is driven by scroll position, so it plays the same forward and back:
     1. The opening image holds near the top while the title card slides over it.
     2. The page darkens gradually, finishing before the hook reaches reading height.
     3. The hook is read on black. No image ever sits behind its text.
     4. The "Returning" image comes up and holds, still on black.
     5. The page lightens back to white during that hold; the chapter fades back in. */
  const hook = chapter.querySelector('.etb-hook');
  const opening = chapter.querySelector('.reader-banner:not(.chapter-return)');
  const banner = opening?.querySelector('.chapter-banner');
  const ret = chapter.querySelector('.chapter-return');
  const openHold = el('div', {class: 'hold-spacer open-hold', 'aria-hidden': 'true'});
  banner?.append(openHold);
  let retHold = null;
  if (ret) {
    const pin = el('div', {class: 'linger-pin'});
    pin.append(...ret.childNodes);
    retHold = el('div', {class: 'hold-spacer return-hold', 'aria-hidden': 'true'});
    ret.append(pin, retHold);
    ret.classList.add('linger');
    new ResizeObserver(() => {
      ret.style.setProperty('--pin-top', `${Math.max(header.offsetHeight + 16, (innerHeight - pin.offsetHeight) / 2)}px`);
    }).observe(pin);
  }
  // Everything after the returning image fades back in as the lights come up.
  for (let after = (ret || hook)?.nextElementSibling; after; after = after.nextElementSibling) after.classList.add('after-hook');

  const clamp = value => Math.min(1, Math.max(0, value));
  const ease = value => value * value * (3 - 2 * value);
  function sequence() {
    let dark = 0;
    if (hook && root.dataset.spot !== 'off' && !chapter.hidden) {
      const vh = innerHeight;
      const hookTop = hook.getBoundingClientRect().top;
      const into = ease(clamp((1.2 * vh - hookTop) / (0.65 * vh))) * clamp(scrollY / (0.1 * vh));
      let back = 0;
      if (ret && retHold) {
        const pinTop = parseFloat(getComputedStyle(ret).getPropertyValue('--pin-top')) || vh * 0.2;
        const hold = retHold.offsetHeight;
        const past = pinTop - ret.getBoundingClientRect().top;
        back = ease(clamp((past - 0.35 * hold) / (0.65 * hold + 0.2 * vh)));
      } else {
        back = ease(clamp((0.6 * vh - hook.getBoundingClientRect().bottom) / (0.4 * vh)));
      }
      dark = into * (1 - back);
    }
    root.style.setProperty('--d', dark.toFixed(3));
    root.style.setProperty('--dl', clamp((dark - 0.25) / 0.5).toFixed(3));
    root.style.setProperty('--dc', clamp(dark * 2.2).toFixed(3));
    root.style.setProperty('--dh', clamp((dark - 0.7) / 0.25).toFixed(3));
    // Type switches from dark to light only while it is faded out, so it never sits gray on gray.
    if (dark >= 0.48) root.dataset.ink = 'light'; else delete root.dataset.ink;
    if (dark > 0.02) root.dataset.dark = ''; else delete root.dataset.dark;
  }

  /* ── Outline follows the reader ──────────────────────────────────── */
  let shown = null;
  function follow() {
    const section = chapter.hidden ? null : currentSection();
    if (section === shown) return;
    shown = section;
    for (const {link} of sections) {
      if (link === section?.link) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  /* ── Phone header: one row, extra tools in a menu, tucks away on scroll ── */
  const tools = header.querySelector('.tools');
  const moveable = [...tools.children];
  const more = el('button', {type: 'button', id: 'proto-more', class: 'feedback-action', 'aria-label': 'More tools', 'aria-expanded': 'false', title: 'More tools'});
  more.innerHTML = '<svg viewbox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.6"></circle><circle cx="12" cy="12" r="1.6"></circle><circle cx="19" cy="12" r="1.6"></circle></svg>';
  const menu = el('div', {class: 'proto-more-menu', role: 'group', 'aria-label': 'More tools'});
  const phone = matchMedia('(max-width: 680px)');
  function placeTools() {
    if (phone.matches) {
      for (const node of moveable) menu.append(node);
      for (const node of moveable) if (node.id === 'panini-toggle') node.dataset.moreLabel = 'Mini Paninis';
      for (const node of moveable) if (node.id === 'settings-toggle') node.dataset.moreLabel = ' Reader settings';
      tools.append(progressButton, more, menu);
    } else {
      header.classList.remove('more-open');
      for (const node of moveable) { delete node.dataset.moreLabel; tools.append(node); }
      tools.prepend(progressButton);
      more.remove(); menu.remove();
    }
  }
  more.addEventListener('click', () => {
    const open = !header.classList.contains('more-open');
    header.classList.toggle('more-open', open);
    more.setAttribute('aria-expanded', String(open));
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('button')) { header.classList.remove('more-open'); more.setAttribute('aria-expanded', 'false'); }
  });
  document.addEventListener('click', event => {
    if (!header.classList.contains('more-open') || header.contains(event.target)) return;
    header.classList.remove('more-open');
    more.setAttribute('aria-expanded', 'false');
  });
  let lastY = scrollY;
  function tuck() {
    const down = scrollY > lastY + 6;
    const up = scrollY < lastY - 6;
    if (phone.matches && down && scrollY > 160 && !header.classList.contains('more-open') && sheet.hidden) root.dataset.headerTucked = '';
    if (!phone.matches || up || scrollY < 160) delete root.dataset.headerTucked;
    if (down || up) lastY = scrollY;
  }

  /* ── Progress drawer ─────────────────────────────────────────────── */
  const progressButton = el('button', {type: 'button', id: 'proto-progress-toggle', class: 'feedback-action', 'aria-controls': 'proto-progress', 'aria-expanded': 'false'});
  progressButton.innerHTML = '<svg class="ring" viewbox="0 0 28 28" aria-hidden="true"><circle class="track" cx="14" cy="14" r="11"></circle><circle class="fill" cx="14" cy="14" r="11" stroke-dasharray="69.1" stroke-dashoffset="69.1"></circle></svg><span class="label">Progress</span>';
  const sheet = el('aside', {class: 'proto-sheet', id: 'proto-progress', 'aria-labelledby': 'proto-progress-title', hidden: ''});
  sheet.innerHTML = `
<div class="sheet-head"><h2 id="proto-progress-title">Your Progress · Chapter ${chapterNumber}</h2><button type="button" class="sheet-close" aria-label="Close progress">×</button></div>
<h3>Homework</h3>
<p class="sheet-status" role="status"></p>
<div class="chapter-bar"><div class="bar" data-chapter-tone><span></span></div><b data-chapter-percent>0%</b></div>
<button type="button" class="next-up" hidden></button>
<ul class="concepts"></ul>
<h3>Reading</h3>
<p class="reading-time"><span>Active reading time</span><b data-active>0 min</b></p>
<ul class="sections"></ul>
<p class="sheet-note">Saved on this browser. A section gets a check once you’ve spent about a third of its reading time on it. Time counts only while you’re scrolling, reading, or listening.</p>`;
  document.querySelector('.workspace').append(sheet);
  const conceptList = sheet.querySelector('.concepts');
  const sectionList = sheet.querySelector('.sections');
  const nextUp = sheet.querySelector('.next-up');
  const status = sheet.querySelector('.sheet-status');
  const ringFill = progressButton.querySelector('.fill');

  function setSheet(open) {
    sheet.hidden = !open;
    document.body.dataset.progress = open ? 'open' : 'closed';
    progressButton.setAttribute('aria-expanded', String(open));
    if (open) { render(); delete root.dataset.headerTucked; }
  }
  progressButton.addEventListener('click', () => setSheet(sheet.hidden));
  sheet.querySelector('.sheet-close').addEventListener('click', () => { setSheet(false); progressButton.focus(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !sheet.hidden && !document.querySelector('dialog[open]')) { setSheet(false); progressButton.focus(); }
  });

  function goPractice(number) {
    setSheet(window.matchMedia('(min-width: 1280px)').matches && !sheet.hidden);
    if (location.hash !== '#practice') location.hash = 'practice';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.querySelector(`.practice-list button[data-practice-concept="${number}"]`)?.click();
    }));
  }

  for (const section of sections) {
    const li = el('li');
    const a = el('a', {href: '#' + section.id});
    a.append(el('span', {class: 'mark', 'aria-hidden': 'true'}), el('span', {}, section.link.textContent.trim()), el('span', {class: 'mins'}));
    a.addEventListener('click', () => { if (!window.matchMedia('(min-width: 1280px)').matches) setSheet(false); });
    li.append(a);
    sectionList.append(li);
    section.row = a;
  }

  function render() {
    const panel = document.querySelector('.chapter-progress-panel');
    let chapterPercent = 0;
    if (panel) {
      const meter = panel.querySelector(':scope > .chapter-readiness-meter');
      const bar = meter?.querySelector('progress');
      chapterPercent = bar ? Math.floor(100 * Number(bar.value) / Number(bar.max)) : 0;
      sheet.querySelector('[data-chapter-percent]').textContent = `${chapterPercent}%`;
      const chapterBar = sheet.querySelector('[data-chapter-tone]');
      chapterBar.dataset.tone = meter?.dataset.tone || 'unstarted';
      chapterBar.querySelector('span').style.width = `${chapterPercent}%`;
      const count = panel.querySelector('#chapter-progress-count')?.textContent.trim() || '';
      status.textContent = count === 'Homework Complete' ? 'Homework complete' : `Homework in progress · ${count}`;
      status.dataset.done = String(count === 'Homework Complete');
      conceptList.replaceChildren();
      let next = null;
      for (const [index, row] of [...panel.querySelectorAll('.chapter-progress-table tbody tr')].entries()) {
        const number = index + 1;
        const name = row.querySelector('th span')?.textContent.trim() || `Concept ${number}`;
        const level = row.querySelector('td')?.textContent.trim() || 'Not Started';
        const rowMeter = row.querySelector('.chapter-readiness-meter');
        const rowBar = rowMeter?.querySelector('progress');
        const percent = rowBar ? Math.floor(100 * Number(rowBar.value) / Number(rowBar.max)) : 0;
        if (!next && !['Proficient', 'Mastered'].includes(level)) next = {number, name};
        const button = el('button', {type: 'button', 'aria-label': `${name}: ${level}, ${percent}% toward mastery. Open its practice.`});
        const bar = el('div', {class: 'bar', 'data-tone': rowMeter?.dataset.tone || 'unstarted'});
        const fill = el('span');
        fill.style.width = `${percent}%`;
        bar.append(fill);
        button.append(el('span', {class: 'name'}, name), el('span', {class: 'level'}, `${level} · ${percent}%`), bar);
        button.addEventListener('click', () => goPractice(number));
        const li = el('li');
        li.append(button);
        conceptList.append(li);
      }
      nextUp.hidden = !next;
      if (next) {
        nextUp.textContent = `Next up: ${next.name} practice →`;
        nextUp.onclick = () => goPractice(next.number);
      }
    } else {
      status.textContent = 'Practice progress shows here once this chapter’s practice is set up.';
    }
    ringFill.setAttribute('stroke-dashoffset', String(69.1 * (1 - chapterPercent / 100)));
    progressButton.setAttribute('aria-label', `Your progress: ${chapterPercent}% toward mastery`);
    progressButton.title = `Your progress: ${chapterPercent}% toward mastery`;

    const activeMinutes = Math.floor(reading.active / 60);
    sheet.querySelector('[data-active]').textContent = `${activeMinutes} min`;
    for (const section of sections) {
      const seconds = reading.sections[section.id] || 0;
      const share = Math.min(100, Math.round(100 * seconds / section.goal));
      section.row.dataset.done = String(share >= 100);
      section.row.querySelector('.mark').style.setProperty('--p', share);
      section.row.querySelector('.mins').textContent = `${Math.floor(seconds / 60)} of ~${section.minutes} min`;
      section.row.setAttribute('aria-label', `${section.link.textContent.trim()}: ${share >= 100 ? 'read' : 'not yet read'}, ${Math.floor(seconds / 60)} of about ${section.minutes} minutes`);
    }
  }
  const panel = document.querySelector('.chapter-progress-panel');
  if (panel) {
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; render(); });
    }).observe(panel, {subtree: true, childList: true, characterData: true, attributes: true});
  }

  /* ── Practice in a side sheet: small by default, with Expand ─────── */
  const practiceSheet = el('aside', {class: 'proto-sheet proto-practice', id: 'proto-practice', 'aria-labelledby': 'proto-practice-title', hidden: ''});
  practiceSheet.innerHTML = `
<div class="sheet-head"><div><p class="sheet-kicker"></p><h2 id="proto-practice-title"></h2></div>
<div class="sheet-actions"><button type="button" class="sheet-expand" aria-pressed="false">Expand</button><button type="button" class="sheet-close" aria-label="Close practice">×</button></div></div>
<div class="sheet-frame"></div>`;
  document.querySelector('.workspace').append(practiceSheet);
  const scrim = el('div', {class: 'proto-scrim', hidden: ''});
  document.body.append(scrim);
  const expand = practiceSheet.querySelector('.sheet-expand');
  let borrowed = null;
  function setExpanded(on) {
    practiceSheet.classList.toggle('expanded', on);
    expand.setAttribute('aria-pressed', String(on));
    expand.textContent = on ? 'Shrink' : 'Expand';
    scrim.hidden = !on;
    if (!practiceSheet.hidden) document.body.dataset.progress = on ? 'expanded' : 'open';
  }
  function closePractice() {
    if (borrowed) { borrowed.marker.replaceWith(borrowed.frame); borrowed.opener.focus({preventScroll: true}); borrowed = null; }
    setExpanded(false);
    practiceSheet.hidden = true;
    if (sheet.hidden) document.body.dataset.progress = 'closed';
  }
  function openPractice(panel) {
    const iframe = panel.querySelector('iframe');
    if (!iframe) return;
    closePractice();
    setSheet(false);
    practiceSheet.querySelector('.sheet-kicker').textContent = panel.querySelector('.pp-kicker')?.textContent.trim() || 'Practice';
    practiceSheet.querySelector('h2').textContent = panel.querySelector('.pp-name')?.textContent.trim() || '';
    const marker = document.createComment('practice frame');
    iframe.before(marker);
    iframe.loading = 'eager';
    practiceSheet.querySelector('.sheet-frame').append(iframe);
    borrowed = {frame: iframe, marker, opener: panel.querySelector('summary')};
    practiceSheet.hidden = false;
    document.body.dataset.progress = 'open';
    practiceSheet.querySelector('.sheet-close').focus({preventScroll: true});
  }
  for (const panel of chapter.querySelectorAll('details.pp-panel')) {
    const summary = panel.querySelector('summary');
    const show = summary?.querySelector('.pp-show');
    if (show) show.textContent = 'Practice ▸';
    summary?.addEventListener('click', event => {
      if (chapter.hidden || !panel.closest('.etb.reader')) return; // the Practice tab keeps its own view
      event.preventDefault();
      openPractice(panel);
    });
  }
  expand.addEventListener('click', () => setExpanded(!practiceSheet.classList.contains('expanded')));
  scrim.addEventListener('click', () => setExpanded(false));
  practiceSheet.querySelector('.sheet-close').addEventListener('click', closePractice);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || practiceSheet.hidden || document.querySelector('dialog[open]')) return;
    if (practiceSheet.classList.contains('expanded')) setExpanded(false); else closePractice();
  });
  addEventListener('hashchange', () => { if (location.hash === '#practice' || location.hash === '#resources') closePractice(); });
  progressButton.addEventListener('click', () => { if (!practiceSheet.hidden) closePractice(); }, {capture: true});

  /* Active reading time: counts only while the page is visible and the reader has
     scrolled, typed, pointed, or touched in the last two minutes, or audio is playing. */
  let lastActivity = Date.now();
  for (const type of ['scroll', 'keydown', 'pointermove', 'pointerdown', 'touchstart', 'wheel']) {
    addEventListener(type, () => { lastActivity = Date.now(); }, {passive: true});
  }
  let ticks = 0;
  setInterval(() => {
    const listening = [...document.querySelectorAll('audio')].some(audio => !audio.paused);
    const active = document.visibilityState === 'visible' && !chapter.hidden &&
      (listening || Date.now() - lastActivity < 120000);
    if (!active) return;
    reading.active += 1;
    const section = currentSection();
    if (section) reading.sections[section.id] = (reading.sections[section.id] || 0) + 1;
    reading.updated = new Date().toISOString();
    if (++ticks % 10 === 0) write(readingKey, reading);
    if (!sheet.hidden && ticks % 5 === 0) render();
  }, 1000);
  addEventListener('pagehide', () => write(readingKey, reading));

  /* ── Wire up ─────────────────────────────────────────────────────── */
  let pending = false;
  function paint() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; sequence(); follow(); tuck(); });
  }
  addEventListener('scroll', paint, {passive: true});
  addEventListener('resize', paint);
  addEventListener('hashchange', () => { shown = undefined; paint(); });
  phone.addEventListener('change', placeTools);
  placeTools();
  applyPrefs();
  render();
})();
