/* SPDX-License-Identifier: MPL-2.0 */
const GameLayout = (() => {
  // CSS lays the original, live controls into columns. Turning a page moves
  // the same nodes, including their cooldowns, handlers and keyboard focus.
  function makePages(host, label) {
    const nav = document.createElement('nav');
    nav.className = 'pageTurns';
    nav.setAttribute('aria-label', label);
    nav.hidden = true;
    host.prepend(nav);
    let flow = null;
    let page = 0;
    let count = 1;
    let stride = 0;
    const makeKey = (text, name, offset) => {
      const key = document.createElement('button');
      key.type = 'button';
      key.textContent = text;
      key.setAttribute('aria-label', name);
      key.onclick = () => show(page + offset);
      return key;
    };
    const previous = makeKey('‹', 'Previous page', -1);
    const next = makeKey('›', 'Next page', 1);
    const number = document.createElement('span');
    number.setAttribute('aria-live', 'polite');
    const jump = document.createElement('select');
    jump.setAttribute('aria-label', 'Go to page');
    jump.onchange = () => show(Number(jump.value));
    const pageLabel = document.createElement('label');
    pageLabel.append(number, jump);
    nav.append(previous, pageLabel, next);

    function namePages() {
      const names = Array.from({length: count}, (_, i) => 'Page ' + (i + 1));
      const named = new Set();
      const origin = flow.getBoundingClientRect().left;
      for (const item of flow.querySelectorAll('.button, .storeRow, .workerRow, .outfitRow, .perkRow, .blueprintRow')) {
        if (!item.offsetWidth || item.closest('.tooltip')) continue;
        const index = Math.floor((item.getBoundingClientRect().left - origin + 1) / stride);
        if (named.has(index) || index < 0 || index >= count) continue;
        const label = item.matches('.button') ? item.firstChild : item.querySelector('.row_key');
        const text = label?.textContent.trim();
        if (text) {
          names[index] += ' · ' + text;
          named.add(index);
        }
      }
      jump.replaceChildren(...names.map((name, i) => new Option(name, String(i))));
      jump.value = String(page);
    }
    jump.addEventListener('focus', namePages);
    jump.addEventListener('pointerdown', namePages);

    function show(index) {
      page = Math.max(0, Math.min(count - 1, index));
      if (flow) flow.style.translate = page ? (-page * stride) + 'px 0' : '';
      previous.setAttribute('aria-disabled', String(!page));
      next.setAttribute('aria-disabled', String(page === count - 1));
      const value = (page + 1) + ' / ' + count;
      if (number.textContent !== value) number.textContent = value;
      jump.value = String(page);
    }

    function followFocus(event) {
      const x = event.target.getBoundingClientRect().left - flow.getBoundingClientRect().left;
      if (stride) show(Math.floor(Math.max(0, x) / stride));
    }

    return {
      reset(node) {
        if (flow) {
          flow.style.translate = '';
          flow.removeEventListener('focusin', followFocus);
        }
        flow = node;
        page = 0;
        if (flow) flow.addEventListener('focusin', followFocus);
        nav.hidden = true;
      },
      measure() {
        if (!flow || !flow.clientWidth) return;
        const gap = parseFloat(getComputedStyle(flow).columnGap) || 0;
        stride = flow.clientWidth + gap;
        count = Math.max(1, Math.ceil((flow.scrollWidth + gap - 1) / stride));
        nav.hidden = count === 1;
        jump.hidden = count < 3;
        if (!jump.hidden && jump.length !== count) namePages();
        show(page);
      }
    };
  }

  let panel, pages, observer, frame;
  function refresh() {
    frame = 0;
    document.querySelectorAll('.eventPanel[open]').forEach(dialog => dialog.fitPages?.());
    if (!panel || !panel.isConnected) return;
    if (!document.body.classList.contains('settlement')) {
      const board = document.getElementById('content');
      if (board && board.clientWidth) {
        board.style.setProperty('--board-scale', Math.min(1, board.clientWidth / 700, board.clientHeight / 700));
      }
      return;
    }
    // Village details, perks and the shared inventory form the right-hand
    // ledger on a wide desk and follow the actions on a narrow one.
    const ledger = ['village', 'workers', 'perks', 'blueprints', 'storesContainer']
      .map(id => document.getElementById(id))
      .filter(node => node && node.parentElement === panel);
    const tail = Array.from(panel.children).slice(-ledger.length);
    if (ledger.some((el, i) => tail[i] !== el)) panel.append(...ledger);
    ledger.forEach((el, i) => el.classList.toggle('ledgerStart', !i));
    pages.measure();
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(refresh);
  }

  function fitEvent(dialog) {
    const viewport = document.createElement('div');
    viewport.className = 'eventViewport';
    const flow = document.createElement('div');
    flow.className = 'eventFlow';
    flow.append(dialog.querySelector('#description'), dialog.querySelector('#buttons'));
    viewport.append(flow);
    const footer = document.createElement('div');
    footer.className = 'eventPages';
    dialog.append(viewport, footer);
    const turns = makePages(footer, 'Event pages');
    turns.reset(flow);
    dialog.fitPages = () => {
      dialog.removeAttribute('data-paged');
      if (dialog.scrollHeight > dialog.clientHeight + 1) {
        dialog.setAttribute('data-paged', '');
        turns.measure();
      } else {
        turns.reset(flow);
      }
    };
    new MutationObserver(schedule).observe(flow, {childList:true, subtree:true});
    dialog.fitPages();
  }

  function init() {
    pages = makePages(document.querySelector('.gameTools'), 'Location pages');
    observer = new MutationObserver(schedule);
    const header = document.getElementById('header');
    const select = document.getElementById('locationSelect');
    function syncLocations() {
      const tabs = Array.from(header.querySelectorAll('.headerButton'));
      select.replaceChildren(...tabs.map(tab => new Option(tab.textContent, tab.id, false, tab.classList.contains('selected'))));
    }
    new MutationObserver(syncLocations).observe(header, {childList:true, subtree:true, attributes:true, attributeFilter:['class']});
    select.onchange = () => document.getElementById(select.value).click();
    const resize = new ResizeObserver(schedule);
    for (const id of ['wrapper', 'locationSlider', 'content']) resize.observe(document.getElementById(id));
    document.fonts.ready.then(schedule);
  }
  function enter(element, settlement) {
    panel = element;
    observer.disconnect();
    pages.reset(settlement ? panel : null);
    if (settlement) observer.observe(panel, {childList:true, subtree:true});
    schedule();
  }
  return {init, enter, fitEvent};
})();
