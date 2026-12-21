/* Shared side menu (drawer) for all One More Expedition Wiki pages.
   Injects a floating "Menu" button + slide-in drawer listing every wiki
   page, grouped by topic. Labels follow the page language (VI/EN pill).
   To add a page later, add one entry to OME_SIDE_MENU below. */
(function () {
  'use strict';

  var OME_SIDE_MENU = [
    {
      vi: 'Tổng quan', en: 'Overview',
      items: [
        { href: 'main.html', icon: 'grass_block_side.png', vi: 'Trang Chủ', en: 'Home' },
        { href: 'christmas.html', icon: 'nether_star.png', vi: 'Christmas Event', en: 'Christmas Event' },
        { href: 'stats.html', icon: 'beacon.png', vi: 'Thống Kê Server', en: 'Server Statistics' },
        { href: 'changelog.html', icon: 'writable_book.png', vi: 'Cập Nhật & Changelog', en: 'Update & Changelog' }
      ]
    },
    {
      vi: 'Khám phá', en: 'Explore',
      items: [
        { href: 'adventure.html', icon: 'spyglass.png', vi: 'Phiêu Lưu (Adventure)', en: 'Adventure' },
        { href: 'world.html', icon: 'compass.png', vi: 'Thế Giới — Biomes & Structures', en: 'World — Biomes & Structures' },
        { href: 'skyblock.html', icon: 'oak_sapling.png', vi: 'Skyblock', en: 'Skyblock' },
        { href: 'warping.html', icon: 'ender_pearl.png', vi: 'Dịch Chuyển — Waypoints', en: 'Teleports — Waypoints' }
      ]
    },
    {
      vi: 'Gameplay', en: 'Gameplay',
      items: [
        { href: 'enchants.html', icon: 'enchanted_book.png', vi: 'Bách Khoa Phù Phép', en: 'Enchantments' },
        { href: 'fishing.html', icon: 'fishing_rod.png', vi: 'Câu Cá', en: 'Fishing' },
        { href: 'bosses.html', icon: 'diamond_sword.png', vi: 'Custom Items & Bosses', en: 'Custom Items & Bosses' },
        { href: 'quests.html', icon: 'book.png', vi: 'Nhiệm Vụ Ngày', en: 'Daily Quests' },
        { href: 'minetreasure.html', icon: 'diamond_pickaxe.png', vi: 'Mine Treasure', en: 'Mine Treasure' },
        { href: 'economy.html', icon: 'emerald.png', vi: 'Kinh Tế (Economy)', en: 'Economy' }
      ]
    },
    {
      vi: 'Hệ thống & Tiện ích', en: 'Systems & Tools',
      items: [
        { href: 'prefix.html', icon: 'name_tag.png', vi: 'Rank / Prefix', en: 'Rank / Prefix' },
        { href: 'redeem.html', icon: 'paper.png', vi: 'Redeem Codes', en: 'Redeem Codes' },
        { href: 'utility.html', icon: 'shield.png', vi: 'Utility & QoL', en: 'Utility & QoL' },
        { href: 'mods.html', icon: 'bundle.png', vi: 'Client Mods', en: 'Client Mods' },
        { href: 'sim_visualizer.html', icon: 'amethyst_shard.png', vi: 'Sim Visualizer', en: 'Sim Visualizer' }
      ]
    }
  ];

  var TEXT = {
    menu: { vi: 'Menu', en: 'Menu' },
    search: { vi: 'Tìm trang wiki...', en: 'Search wiki pages...' },
    empty: { vi: 'Không tìm thấy trang nào.', en: 'No pages found.' },
    close: { vi: 'Đóng menu', en: 'Close menu' },
    open: { vi: 'Mở menu điều hướng', en: 'Open navigation menu' }
  };

  function currentLang() {
    /* Pages use different EN button ids (btnLangEn, fishLangEn, enchLangEn,
       xmasLangEn), so read whichever button is active inside the lang pill. */
    var pill = document.querySelector('.ome-lang-pill');
    if (pill) {
      var activeBtn = pill.querySelector('button.active');
      if (activeBtn) return /en$/i.test(activeBtn.id) ? 'en' : 'vi';
    }
    /* Some pages (enchants) never toggle .active on the pill; they do switch <html lang>. */
    var docLang = document.documentElement.lang;
    if (docLang === 'en' || docLang === 'vi') return docLang;
    var enBtn = document.getElementById('btnLangEn');
    if (enBtn && enBtn.classList.contains('active')) return 'en';
    return 'vi';
  }

  /* Lowercase + strip Vietnamese diacritics so "cau ca" finds "Câu Cá". */
  function normalize(text) {
    return text.toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function currentPage() {
    var page = window.location.pathname.split('/').pop();
    return page === '' ? 'main.html' : page;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function build() {
    if (document.querySelector('.ome-side-drawer')) return;

    var lang = currentLang();
    var page = currentPage();

    /* Floating toggle button */
    var toggle = el('button', 'ome-side-toggle');
    toggle.type = 'button';
    toggle.setAttribute('aria-controls', 'omeSideDrawer');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', TEXT.open[lang]);
    var toggleIcon = el('span', 'ome-side-toggle-icon');
    toggleIcon.setAttribute('aria-hidden', 'true');
    toggleIcon.appendChild(el('span'));
    toggleIcon.appendChild(el('span'));
    toggleIcon.appendChild(el('span'));
    toggle.appendChild(toggleIcon);
    toggle.appendChild(el('span', 'ome-side-toggle-label', TEXT.menu[lang]));

    var overlay = el('div', 'ome-side-overlay');

    /* Drawer */
    var drawer = el('aside', 'ome-side-drawer');
    drawer.id = 'omeSideDrawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('aria-label', 'Wiki menu');

    var head = el('div', 'ome-side-head');
    var headIcon = el('img', 'ome-side-head-icon');
    headIcon.src = 'assets/server-icon.png';
    headIcon.alt = '';
    var headText = el('div', 'ome-side-head-text');
    headText.appendChild(el('span', 'ome-side-head-title', 'One More Expedition'));
    headText.appendChild(el('span', 'ome-side-head-sub', 'KHTN Server Wiki • 26.3'));
    var closeBtn = el('button', 'ome-side-close', '✕');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', TEXT.close[lang]);
    head.appendChild(headIcon);
    head.appendChild(headText);
    head.appendChild(closeBtn);

    var searchWrap = el('div', 'ome-side-search-wrap');
    var search = el('input', 'ome-side-search');
    search.type = 'search';
    search.placeholder = TEXT.search[lang];
    search.setAttribute('aria-label', TEXT.search[lang]);
    searchWrap.appendChild(search);

    var nav = el('nav', 'ome-side-nav');
    nav.setAttribute('aria-label', 'Wiki');
    var empty = el('p', 'ome-side-empty', TEXT.empty[lang]);

    var labelNodes = []; /* {node, vi, en} re-labelled on language switch */

    OME_SIDE_MENU.forEach(function (group) {
      var groupEl = el('div', 'ome-side-group');
      var title = el('h2', 'ome-side-group-title', group[lang]);
      labelNodes.push({ node: title, vi: group.vi, en: group.en });
      groupEl.appendChild(title);

      group.items.forEach(function (item) {
        var link = el('a', 'ome-side-link');
        link.href = item.href;
        link.dataset.search = normalize(item.vi + ' ' + item.en + ' ' + item.href);
        if (item.href === page) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        }
        var img = el('img');
        img.src = 'assets/icons/' + item.icon;
        img.alt = '';
        img.loading = 'lazy';
        var label = el('span', '', item[lang]);
        labelNodes.push({ node: label, vi: item.vi, en: item.en });
        link.appendChild(img);
        link.appendChild(label);
        groupEl.appendChild(link);
      });

      nav.appendChild(groupEl);
    });
    nav.appendChild(empty);

    drawer.appendChild(head);
    drawer.appendChild(searchWrap);
    drawer.appendChild(nav);

    document.body.appendChild(toggle);
    document.body.appendChild(overlay);
    document.body.appendChild(drawer);

    /* Open / close */
    var isOpen = false;
    function setOpen(open) {
      isOpen = open;
      drawer.classList.toggle('open', open);
      overlay.classList.toggle('open', open);
      document.body.classList.toggle('ome-side-locked', open);
      toggle.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      if (open) {
        search.value = '';
        filter('');
        closeBtn.focus();
      } else {
        toggle.focus();
      }
    }

    toggle.addEventListener('click', function () { setOpen(!isOpen); });
    closeBtn.addEventListener('click', function () { setOpen(false); });
    overlay.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen) setOpen(false);
    });

    /* Search filter */
    function filter(query) {
      var q = normalize(query.trim());
      var anyVisible = false;
      nav.querySelectorAll('.ome-side-group').forEach(function (groupEl) {
        var groupVisible = false;
        groupEl.querySelectorAll('.ome-side-link').forEach(function (link) {
          var show = !q || link.dataset.search.indexOf(q) !== -1;
          link.style.display = show ? '' : 'none';
          if (show) groupVisible = true;
        });
        groupEl.style.display = groupVisible ? '' : 'none';
        if (groupVisible) anyVisible = true;
      });
      empty.style.display = anyVisible ? 'none' : 'block';
    }
    search.addEventListener('input', function () { filter(search.value); });
    search.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        var first = nav.querySelector('.ome-side-link:not([style*="none"])');
        if (first) first.click();
      }
    });

    /* Follow the VI/EN pill when the user switches language */
    function applyLang() {
      var next = currentLang();
      labelNodes.forEach(function (entry) { entry.node.textContent = entry[next]; });
      search.placeholder = TEXT.search[next];
      search.setAttribute('aria-label', TEXT.search[next]);
      empty.textContent = TEXT.empty[next];
      closeBtn.setAttribute('aria-label', TEXT.close[next]);
      toggle.setAttribute('aria-label', TEXT.open[next]);
    }
    ['btnLangEn', 'btnLangVi'].forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', function () { setTimeout(applyLang, 0); });
    });
    var pill = document.querySelector('.ome-lang-pill');
    if (pill) {
      /* Clicks catch pages that switch language without toggling pill classes (enchants). */
      pill.addEventListener('click', function (event) {
        if (event.target.closest && event.target.closest('button')) setTimeout(applyLang, 0);
      });
      if (window.MutationObserver) {
        new MutationObserver(applyLang).observe(pill, {
          attributes: true, attributeFilter: ['class'], subtree: true
        });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
