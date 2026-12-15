// Biome tab: tô màu từng mob theo độ hiếm (giống tab Thủy Quái & Bosses).
// fishing.js đã mã hóa nên script này chỉ đọc FISHING_WIKI_DATA + DOM đã render.
(function () {
  var RARITIES = ['COMMON', 'UNCOMMON', 'RARE', 'EPIC', 'LEGENDARY', 'MYTHIC', 'SPECIAL'];
  var rarityById = null;
  // __fishOpenModal('mob', 'cod') (bản hiện tại) hoặc openMobModal('cod') (bản cũ)
  var MOB_ID_RE = /(?:__fishOpenModal\(\s*['"]mob['"]\s*,\s*|openMobModal\(\s*)(['"])([^'"]+)\1/;

  function buildRarityMap() {
    var map = {};
    var mobs = (window.FISHING_WIKI_DATA && window.FISHING_WIKI_DATA.mobs) || [];
    mobs.forEach(function (mob) {
      if (mob && mob.id && mob.rarity) map[mob.id] = String(mob.rarity).toUpperCase();
    });
    return map;
  }

  function isBiomesTabActive() {
    var active = document.querySelector('.mode-tab-btn.active');
    return !!active && active.getAttribute('data-tab') === 'biomes';
  }

  function paintBiomeMobTags() {
    if (!isBiomesTabActive()) return;
    var area = document.getElementById('wikiContentArea');
    if (!area) return;
    if (!rarityById) rarityById = buildRarityMap();

    area.querySelectorAll('.mini-tag').forEach(function (tag) {
      if (tag.dataset.fishRarityPainted) return;
      var match = (tag.getAttribute('onclick') || '').match(MOB_ID_RE);
      // Land Mob tags không có onclick, text chính là mob id (vd: "chicken")
      var mobId = match ? match[2] : tag.textContent.trim();
      var rarity = rarityById[mobId];
      if (!rarity || RARITIES.indexOf(rarity) === -1) return;
      RARITIES.forEach(function (r) { tag.classList.remove('mob-rar-' + r); });
      tag.classList.add('mob-rar-' + rarity);
      tag.dataset.fishRarityPainted = rarity;
      tag.title = rarity;
    });
  }

  function schedulePaint() {
    setTimeout(paintBiomeMobTags, 0);
  }

  function init() {
    var area = document.getElementById('wikiContentArea');
    if (area) {
      new MutationObserver(paintBiomeMobTags).observe(area, { childList: true, subtree: true });
    }
    var bar = document.getElementById('mainTabsBar');
    if (bar) {
      bar.addEventListener('click', function (event) {
        if (event.target.closest && event.target.closest('[data-tab="biomes"]')) {
          schedulePaint();
          setTimeout(paintBiomeMobTags, 100);
        }
      });
      // Tab active được set có thể sau khi content render xong → bắt cả thay đổi class của tab bar
      new MutationObserver(schedulePaint).observe(bar, { attributes: true, subtree: true });
    }
    paintBiomeMobTags();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
