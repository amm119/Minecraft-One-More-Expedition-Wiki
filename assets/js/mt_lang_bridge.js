// Language bridge for Mine Treasure data: swaps localized arrays (`lore`, `attrs`,
// `enchants`) between EN and VI based on the wiki language stored by
// assets/wiki-lang-sync.js (default: vi).
(function () {
  var data = typeof MINE_TREASURE_DATA !== "undefined" ? MINE_TREASURE_DATA : null;
  if (!data) return;

  var LOCALIZED_KEYS = ["lore", "attrs", "enchants"];

  function currentLang() {
    try {
      return (localStorage.getItem("ome_wiki_lang") || "vi") === "en" ? "en" : "vi";
    } catch (e) {
      return "vi";
    }
  }

  function patch(obj) {
    if (!obj || typeof obj !== "object") return;
    if (Array.isArray(obj)) {
      obj.forEach(patch);
      return;
    }
    LOCALIZED_KEYS.forEach(function (key) {
      var viKey = key + "_vi";
      if (Array.isArray(obj[key]) && Array.isArray(obj[viKey]) && obj[viKey].length) {
        var enVal = obj[key].slice();
        var viVal = obj[viKey].slice();
        Object.defineProperty(obj, key, {
          configurable: true,
          enumerable: true,
          get: function () {
            return currentLang() === "en" ? enVal : viVal;
          }
        });
      }
    });
    Object.keys(obj).forEach(function (key) {
      if (key === "lore" || key === "lore_vi" || key === "attrs" || key === "attrs_vi" || key === "enchants" || key === "enchants_vi") return;
      patch(obj[key]);
    });
  }

  patch(data);
})();
