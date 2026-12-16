/* Supplement sections syncing recent changelog features (v1.6-v1.8,
   Dec 2026) into wiki pages whose main content predates them.
   Each page gets only its own section; labels follow the VI/EN pill.
   Source of truth: changelogs/v1.6.md, v1.7.md, v1.8.md (+ .en.md). */
(function () {
  'use strict';

  function card(title, body, wide) {
    return '<article class="ome-supplement-card' + (wide ? ' wide' : '') + '">' +
      '<h3>' + title + '</h3>' + body + '</article>';
  }
  function list(items) {
    return '<ul>' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>';
  }

  var PAGES = {
    'utility.html': {
      vi: [
        card('🧭 Expedition Menu (<code>/menu</code>) — Mới ở v1.8',
          '<p>Menu trung tâm kiểu Hypixel SkyBlock, mở bằng <code>/menu</code> hoặc vật phẩm menu ở <strong>ô hotbar số 9</strong> (tự cấp cho mọi người chơi; đồ cũ ở ô 9 được chuyển sang ô trống hoặc <code>/stash</code>). Vật phẩm này được khóa cứng: chống vứt, chống đổi tay, chống bán <code>/sell</code>, chống đặt vào Item Frame/Allay và tự ẩn khi chết để không rơi vào mộ.</p>' +
          list([
            '<strong>Profile (Hồ sơ):</strong> xem trực tiếp số dư, Christmas Tokens (❄), cấp Fishing & Adventure, số item trong <code>/stash</code> và Emblem/Prefix đúng màu & kiểu Bold đang dùng.',
            '<strong>8 Expedition Skills</strong> (<code>/menu</code> → Skills): Fishing (<code>/fish</code>), Adventure (<code>/q</code> Daily Quests), Mining (Mine Treasure), Combat (World Bosses & Event), Enchanting (470+ Enchants, Extractors, Holy Water, Divan\'s Alloy); Alchemy, Farming và Rune Crafting đang <em>Coming Soon</em>.',
            '<strong>Lối tắt tiện ích:</strong> Skyblock/Return (tự thành nút Return to Overworld/Nether/The End kèm tọa độ khi ở đảo <code>/is</code>), Ender Chest (<code>/echest</code>), Reward Stash (<code>/stash</code>, chỉ hiện khi có đồ), Auction House (<code>/ah</code> & <code>/orders</code>), Shop (<code>/shop</code> & <code>/daily</code> kèm trạng thái đã nhận), Economy (<code>/eco</code> & <code>/transactions</code>), Party (<code>/pfinder</code> & <code>/p</code>), Emblems (<code>/emblem</code>), RTP (<code>/rtp</code> kèm số lượt còn lại) và Settings & QoL (QoL chung + cài đặt đảo Skyblock).'
          ]), true),
        card('🤝 Party & Social — v1.7–v1.8',
          list([
            '<code>/pfinder</code> mở Party Finder, <code>/p</code> quản lý Party (cũng có lối tắt trong <code>/menu</code>).',
            '<strong>Friendly-Fire Guard:</strong> thành viên cùng Party không gây sát thương lẫn nhau.',
            '<strong>Aqua Glow:</strong> đồng đội hiển thị viền sáng xanh lam nhạt để dễ nhận diện khi combat, tự duy trì qua relog/chết và tắt khi rời Party.',
            '<code>/p revive all</code> hồi sinh toàn bộ thành viên; có thể hồi sinh cả chủ Party (dịch chuyển tới đồng đội còn sống trong Rift/Event).',
            'Khi bắt đầu sự kiện theo Party, hệ thống liệt kê rõ thành viên chưa reset cooldown kèm gợi ý xử lý.'
          ]))
      ],
      en: [
        card('🧭 Expedition Menu (<code>/menu</code>) — New in v1.8',
          '<p>A Hypixel SkyBlock-style hub menu, opened with <code>/menu</code> or the menu item in <strong>hotbar slot 9</strong> (auto-given to everyone; whatever was in slot 9 moves to a free slot or <code>/stash</code>). The item is locked: it cannot be dropped, swapped, sold via <code>/sell</code>, placed in Item Frames/Allays, and it hides on death so it never falls into your grave.</p>' +
          list([
            '<strong>Profile:</strong> live balance, Christmas Tokens (❄), Fishing & Adventure levels, items in <code>/stash</code>, and your Emblem/Prefix in its real color & bold style.',
            '<strong>8 Expedition Skills</strong> (<code>/menu</code> → Skills): Fishing (<code>/fish</code>), Adventure (<code>/q</code> Daily Quests), Mining (Mine Treasure), Combat (World Bosses & Event), Enchanting (470+ Enchants, Extractors, Holy Water, Divan\'s Alloy); Alchemy, Farming and Rune Crafting are <em>Coming Soon</em>.',
            '<strong>Utility shortcuts:</strong> Skyblock/Return (becomes Return to Overworld/Nether/The End with coordinates while on your <code>/is</code> island), Ender Chest (<code>/echest</code>), Reward Stash (<code>/stash</code>, shown only when it holds items), Auction House (<code>/ah</code> & <code>/orders</code>), Shop (<code>/shop</code> & <code>/daily</code> with claim status), Economy (<code>/eco</code> & <code>/transactions</code>), Party (<code>/pfinder</code> & <code>/p</code>), Emblems (<code>/emblem</code>), RTP (<code>/rtp</code> with remaining uses) and Settings & QoL (general QoL + Skyblock island settings).'
          ]), true),
        card('🤝 Party & Social — v1.7–v1.8',
          list([
            '<code>/pfinder</code> opens the Party Finder, <code>/p</code> manages your Party (also shortcut in <code>/menu</code>).',
            '<strong>Friendly-Fire Guard:</strong> party members cannot damage each other.',
            '<strong>Aqua Glow:</strong> teammates get a light-blue glowing outline for combat visibility, maintained through relogs/deaths and removed on leaving.',
            '<code>/p revive all</code> revives the whole party; the party leader can also be revived (teleports to a living teammate in Rift/Event).',
            'Starting a party event lists any member whose cooldown has not reset, with guidance.'
          ]))
      ]
    },

    'christmas.html': {
      vi: [
        card('🔔 Sacred Bell Milestones — Thưởng cột mốc rung chuông (v1.8)',
          '<p>Mở tại <code>/event</code> → <strong>🔔 Sacred Bells</strong>. Tiến độ tính trên <strong>toàn bộ số lần rung chuông tích lũy từ trước tới nay</strong> và là cột mốc vĩnh viễn. Changelog công bố thưởng đặc biệt ở hai mốc lớn:</p>' +
          '<table class="ome-supplement-table"><tr><th>Cột mốc (lượt rung)</th><th>Phần thưởng</th></tr>' +
          '<tr><td>1 / 3 / 5 / 10 / 25 / 50</td><td>Mốc tiến trình vĩnh viễn</td></tr>' +
          '<tr class="highlight"><td>100</td><td>Sách <strong>Legendary Aurora I</strong></td></tr>' +
          '<tr class="highlight"><td>250</td><td>Sách <strong>Infinity Durability</strong> (<code>enchantencore:infinity_durability</code>)</td></tr></table>' +
          '<p style="margin-top:10px;"><strong>Repeatable +50 Bell Gacha:</strong> sau mốc 250, cứ mỗi <strong>50 lượt rung chuông</strong> tiếp theo nhận 1 lượt quay Gacha quà Giáng Sinh — pool gồm <em>Legendary Aurora I</em>, <em>Infinity Durability</em>, <em>Bucket of Holy Water</em>, <em>Extractors</em>, <em>Giáp/Vũ khí Giáng Sinh</em> và <em>Santa\'s Gift Sack</em>.</p>', true),
        card('🎅 Rung chuông tính vào Santa Contributor (v1.8)',
          list([
            'Rung chuông trong chu kỳ hiện tại sẽ được tự động tính vào danh sách <strong>Contributor</strong> của Santa Boss — mặc định đủ điều kiện nhận thưởng Boss, không chỉ tính sát thương.',
            'Bảng đóng góp hiển thị <strong>Top 1–7 (Damage + Bells)</strong> kèm <strong>hạng cá nhân</strong> của từng người.'
          ])),
        card('❄️ Christmas & Rift QoL (v1.8)',
          list([
            '<strong>Miễn phạt cooldown khi crash/rớt mạng:</strong> cửa sổ reconnect 2 phút; miễn phạt cooldown 10 phút nếu server tắt/crash.',
            '<strong>Thông báo tháo Elytra & đồ ngoài event:</strong> chat báo rõ đồ được cất ở túi đồ hay <code>/stash</code> khi mang vào Đảo Giáng Sinh.',
            '<strong>An toàn:</strong> tắt PvP trong Santa Boss Arena; phần thưởng mở <em>Santa\'s Gift Sack</em> khi đầy túi hoặc offline được chuyển vào <code>/stash</code>.'
          ]))
      ],
      en: [
        card('🔔 Sacred Bell Milestones — Bell-ringing rewards (v1.8)',
          '<p>Open via <code>/event</code> → <strong>🔔 Sacred Bells</strong>. Progress counts <strong>every bell you have ever rung</strong> and milestones are permanent. The changelog announces special rewards at the two big milestones:</p>' +
          '<table class="ome-supplement-table"><tr><th>Milestone (rings)</th><th>Reward</th></tr>' +
          '<tr><td>1 / 3 / 5 / 10 / 25 / 50</td><td>Permanent progress milestones</td></tr>' +
          '<tr class="highlight"><td>100</td><td><strong>Legendary Aurora I</strong> book</td></tr>' +
          '<tr class="highlight"><td>250</td><td><strong>Infinity Durability</strong> book (<code>enchantencore:infinity_durability</code>)</td></tr></table>' +
          '<p style="margin-top:10px;"><strong>Repeatable +50 Bell Gacha:</strong> after 250 rings, every additional <strong>50 rings</strong> grants one Christmas Gacha roll — the pool includes <em>Legendary Aurora I</em>, <em>Infinity Durability</em>, <em>Bucket of Holy Water</em>, <em>Extractors</em>, <em>Christmas Armor/Weapons</em> and <em>Santa\'s Gift Sack</em>.</p>', true),
        card('🎅 Bell rings count toward Santa Contributor (v1.8)',
          list([
            'Ringing a bell in the current cycle automatically adds you to the Santa Boss <strong>Contributor</strong> list — you qualify for boss rewards by default, not only via damage.',
            'The contribution board shows <strong>Top 1–7 (Damage + Bells)</strong> plus your <strong>personal rank</strong>.'
          ])),
        card('❄️ Christmas & Rift QoL (v1.8)',
          list([
            '<strong>No cooldown penalty on crash/disconnect:</strong> 2-minute reconnect window; the 10-minute cooldown penalty is waived if the server stops/crashes.',
            '<strong>Elytra & external-gear notice:</strong> chat clearly states whether removed gear went to your inventory or <code>/stash</code> when entering Christmas Island.',
            '<strong>Safety:</strong> PvP is disabled in the Santa Boss Arena; <em>Santa\'s Gift Sack</em> rewards go to <code>/stash</code> when your inventory is full or you are offline.'
          ]))
      ]
    },

    'fishing.html': {
      vi: [
        card('🎣 Cân bằng tiền câu cá theo cấp & theo ngày (v1.8)',
          list([
            '<strong>Lv.1–30:</strong> giữ nguyên tiền gốc Treasure Chest (COMMON → LEGENDARY) và tốc độ tăng tiền <strong>+1.0%/level</strong>. <strong>Lucky Clover</strong> cho <strong>+50% coins</strong> ở Lv ≤ 30.',
            '<strong>Lv.31–50:</strong> tốc độ tăng tiền giảm còn <strong>+0.25%/level</strong>, trần <code>max_coin_multiplier</code> là <strong>1.40x</strong>, Lucky Clover còn <strong>+25% coins</strong> ở Lv &gt; 30.'
          ]) +
          '<table class="ome-supplement-table"><tr><th>Coins câu cá trong ngày</th><th>Tỉ lệ nhận</th></tr>' +
          '<tr><td>$0 – $100,000</td><td>100%</td></tr>' +
          '<tr><td>$100,000 – $200,000</td><td>Giảm dần 100% → 40%</td></tr>' +
          '<tr><td>$200,000 – $350,000</td><td>Giảm dần 40% → 10%</td></tr>' +
          '<tr><td>Trên $350,000</td><td>Sàn 10% (không ảnh hưởng XP, Essence, Cổ Vật hay Sea Creature)</td></tr></table>', true),
        card('💧 Công thức Essence hiện hành (v1.7)',
          '<p><strong>Số liệu hiện hành (thay cho bảng cũ ở tab này):</strong> Essence nền: Common <code>14</code> • Uncommon <code>26</code> • Rare <code>68</code> • Epic <code>175</code> • Legendary <code>420</code>, <code>level_step 2.0</code>. Hệ số chiều: Overworld <code>1.25x</code> • Nether <code>1.35x</code> • End <code>1.60x</code>.</p>' +
          '<p><strong>Dimensional Drift (Epic, rework v1.7):</strong> 40% cơ hội khi hạ thủy quái hút thêm +25% Essence từ chiều không gian khác.</p>')
      ],
      en: [
        card('🎣 Fishing coin balance by level & day (v1.8)',
          list([
            '<strong>Lv.1–30:</strong> base Treasure Chest coins (COMMON → LEGENDARY) unchanged, coin growth <strong>+1.0%/level</strong>. <strong>Lucky Clover</strong> grants <strong>+50% coins</strong> at Lv ≤ 30.',
            '<strong>Lv.31–50:</strong> coin growth drops to <strong>+0.25%/level</strong>, <code>max_coin_multiplier</code> cap is <strong>1.40x</strong>, Lucky Clover grants <strong>+25% coins</strong> above Lv.30.'
          ]) +
          '<table class="ome-supplement-table"><tr><th>Fishing coins earned today</th><th>Payout rate</th></tr>' +
          '<tr><td>$0 – $100,000</td><td>100%</td></tr>' +
          '<tr><td>$100,000 – $200,000</td><td>Scales down 100% → 40%</td></tr>' +
          '<tr><td>$200,000 – $350,000</td><td>Scales down 40% → 10%</td></tr>' +
          '<tr><td>Above $350,000</td><td>10% floor (XP, Essence, Artifacts and Sea Creatures unaffected)</td></tr></table>', true),
        card('💧 Current Essence formula (v1.7)',
          '<p><strong>Current values (superseding the older table in this tab):</strong> Base Essence: Common <code>14</code> • Uncommon <code>26</code> • Rare <code>68</code> • Epic <code>175</code> • Legendary <code>420</code>, <code>level_step 2.0</code>. Dimension scale: Overworld <code>1.25x</code> • Nether <code>1.35x</code> • End <code>1.60x</code>.</p>' +
          '<p><strong>Dimensional Drift (Epic, v1.7 rework):</strong> 40% chance on a sea-creature kill to draw +25% extra Essence from another dimension.</p>')
      ]
    },

    'economy.html': {
      vi: [
        card('💰 Cập nhật thu nhập hằng ngày (v1.6, còn hiệu lực)',
          list([
            '<code>/daily</code>: thưởng điểm danh <strong>$3,000/ngày</strong> (đã tăng từ $1,000 — con số cũ trong phần trên của trang không còn đúng).',
            '<code>/sell</code>: giới hạn kiếm tiền bán vật phẩm <strong>$100,000/ngày</strong> (đã nâng từ $50,000).',
            'Xem nhanh số dư, <code>/daily</code> và trạng thái đã nhận ngay trong <code>/menu</code> → Profile / Shop, hoặc <code>/eco</code> & <code>/transactions</code>.'
          ]), true)
      ],
      en: [
        card('💰 Daily income update (v1.6, still current)',
          list([
            '<code>/daily</code>: <strong>$3,000/day</strong> login reward (raised from $1,000 — the old figure above on this page is outdated).',
            '<code>/sell</code>: item-selling income cap is <strong>$100,000/day</strong> (raised from $50,000).',
            'Check your balance, <code>/daily</code> and claim status right in <code>/menu</code> → Profile / Shop, or via <code>/eco</code> & <code>/transactions</code>.'
          ]), true)
      ]
    },

    'prefix.html': {
      vi: [
        card('🏷️ Lệnh nhanh <code>/emblem</code> (v1.8)',
          '<p>Ngoài <code>/rank</code> và <code>/prefix</code>, bạn mở nhanh giao diện Emblem bằng <code>/emblem</code> — cũng có lối tắt <strong>Emblems</strong> trong <code>/menu</code>. Emblem/Prefix đang dùng còn hiển thị đúng màu & kiểu Bold trong Profile của <code>/menu</code>.</p>', true)
      ],
      en: [
        card('🏷️ Quick command <code>/emblem</code> (v1.8)',
          '<p>Besides <code>/rank</code> and <code>/prefix</code>, open the Emblem UI directly with <code>/emblem</code> — there is also an <strong>Emblems</strong> shortcut in <code>/menu</code>. Your equipped Emblem/Prefix is shown in its real color & bold style in the <code>/menu</code> Profile.</p>', true)
      ]
    },

    'redeem.html': {
      vi: [
        card('🎁 <code>/code</code> thưởng được gì? (v1.7–v1.8)',
          list([
            'Ngoài Coins, XP, Emblem và vật phẩm đặc biệt, code còn thưởng được <strong>Christmas Tokens (❄)</strong> và custom items mới như <em>Santa\'s Gift Sack</em>, <em>Snowman Mask</em>, giáp/vũ khí Event.',
            'Mỗi bản cập nhật thường có <strong>limited update code</strong> giới hạn lượt toàn server, công bố ở đầu changelog — xem trang <a href="changelog.html">Update & Changelog</a> để lấy code mới nhất trước khi hết lượt.',
            'Túi đồ đầy khi nhận thưởng thì vật phẩm tự chuyển vào <code>/stash</code>.'
          ]), true)
      ],
      en: [
        card('🎁 What can <code>/code</code> reward? (v1.7–v1.8)',
          list([
            'Beyond Coins, XP, Emblems and special items, codes can also grant <strong>Christmas Tokens (❄)</strong> and new custom items such as <em>Santa\'s Gift Sack</em>, <em>Snowman Mask</em> and Event armor/weapons.',
            'Each update usually ships a <strong>limited update code</strong> with a server-wide redemption cap, announced at the top of the changelog — check <a href="changelog.html">Update & Changelog</a> for the latest code before it runs out.',
            'If your inventory is full, rewards are routed to <code>/stash</code> automatically.'
          ]), true)
      ]
    },

    'enchants.html': {
      vi: [
        card('⚔️ Abyssal Slayer & Enchant Extractors (v1.8)',
          list([
            '<strong>Abyssal Slayer</strong> (<code>expedition_fishing:abyssal_slayer</code>) nay ép được lên toàn bộ <code>#enchantencore:weapons</code>: Kiếm, Rìu, Thương/Spear, Chùy/Mace và Đinh ba/Trident (không chỉ cần câu).',
            '<strong>Enchant Extractors</strong> tách được enchant trên <strong>custom items</strong>, nhưng chặn tuyệt đối việc tách enchant signature/innate (Stellarity, Incendium, Mine Treasure, D&T, Wither...) và enchant technical.'
          ])),
        card('🔔 Nguồn sở hữu Aurora & Infinity Durability (v1.8)',
          '<p>Hai Ultimate từng ghi nguồn "Bí ẩn (???)" nay đã rõ: sách <strong>Legendary Aurora I</strong> là thưởng <strong>cột mốc 100 lượt rung chuông</strong>, sách <strong>Infinity Durability</strong> là thưởng <strong>cột mốc 250 lượt</strong> trong Sacred Bell Milestones (<code>/event</code> → 🔔 Sacred Bells). Sau mốc 250, mỗi 50 lượt rung thêm còn có cơ hội nhận lại chúng qua Bell Gacha. Chi tiết tại trang <a href="christmas.html">Christmas Event</a>.</p>')
      ],
      en: [
        card('⚔️ Abyssal Slayer & Enchant Extractors (v1.8)',
          list([
            '<strong>Abyssal Slayer</strong> (<code>expedition_fishing:abyssal_slayer</code>) now applies to all <code>#enchantencore:weapons</code>: Swords, Axes, Spears, Maces and Tridents (not just fishing rods).',
            '<strong>Enchant Extractors</strong> can strip enchants from <strong>custom items</strong>, but absolutely block extracting signature/innate enchants (Stellarity, Incendium, Mine Treasure, D&T, Wither...) and technical enchants.'
          ])),
        card('🔔 How to obtain Aurora & Infinity Durability (v1.8)',
          '<p>The two Ultimates previously listed as "Mystery (???)" now have known sources: the <strong>Legendary Aurora I</strong> book is the <strong>100 bell-rings milestone</strong> reward, and the <strong>Infinity Durability</strong> book is the <strong>250 rings milestone</strong> reward in Sacred Bell Milestones (<code>/event</code> → 🔔 Sacred Bells). Past 250, every 50 extra rings can roll them again via the Bell Gacha. See the <a href="christmas.html">Christmas Event</a> page.</p>')
      ]
    },

    'quests.html': {
      vi: [
        card('📜 Hệ số thưởng Daily Quests hiện hành (v1.6)',
          '<p>Các con số scaling ở phần trên của trang chưa được cập nhật theo changelog — thông số đúng hiện tại:</p>' +
          list([
            'Thưởng coin theo cấp độ: <strong>+3.5%/cấp</strong> (đã tăng từ +2.5%/cấp).',
            'Hệ số khu vực: <strong>Nether 1.30x</strong>, <strong>The End 1.55x</strong>.',
            'Thưởng khoảng cách khám phá: <strong>+10% mỗi 1,000 block</strong>.'
          ]), true)
      ],
      en: [
        card('📜 Current Daily Quest reward scaling (v1.6)',
          '<p>The scaling figures above on this page predate the changelog — the current correct values are:</p>' +
          list([
            'Level coin bonus: <strong>+3.5%/level</strong> (raised from +2.5%/level).',
            'Dimension multipliers: <strong>Nether 1.30x</strong>, <strong>The End 1.55x</strong>.',
            'Exploration distance bonus: <strong>+10% per 1,000 blocks</strong>.'
          ]), true)
      ]
    },

    'main.html': {
      vi: [
        card('🧭 Mới ở v1.8: Expedition Menu (<code>/menu</code>)',
          '<p>Menu trung tâm ở <strong>ô hotbar số 9</strong>: Profile, 8 Skills, lối tắt Skyblock/Echest/Stash/AH/Shop/Party/Emblems/RTP và Settings & QoL. Chi tiết tại trang <a href="utility.html">Utility & QoL</a>.</p>'),
        card('🔔 Mới ở v1.8: Sacred Bell Milestones',
          '<p>Rung chuông tích lũy đạt mốc <strong>100</strong> nhận sách <strong>Legendary Aurora I</strong>, mốc <strong>250</strong> nhận <strong>Infinity Durability</strong>; sau đó mỗi 50 lượt là 1 lượt Bell Gacha. Chi tiết tại trang <a href="christmas.html">Christmas Event</a>.</p>')
      ],
      en: [
        card('🧭 New in v1.8: Expedition Menu (<code>/menu</code>)',
          '<p>The hub menu in <strong>hotbar slot 9</strong>: Profile, 8 Skills, and shortcuts for Skyblock/Echest/Stash/AH/Shop/Party/Emblems/RTP plus Settings & QoL. Details on the <a href="utility.html">Utility & QoL</a> page.</p>'),
        card('🔔 New in v1.8: Sacred Bell Milestones',
          '<p>Reach <strong>100</strong> lifetime bell rings for a <strong>Legendary Aurora I</strong> book and <strong>250</strong> for <strong>Infinity Durability</strong>; after that, every 50 rings earns a Bell Gacha roll. Details on the <a href="christmas.html">Christmas Event</a> page.</p>')
      ]
    }
  };

  var HEAD = {
    vi: 'Bổ sung từ changelog gần đây',
    en: 'Added from recent changelogs'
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
    return enBtn && enBtn.classList.contains('active') ? 'en' : 'vi';
  }

  /* Placement rules: keep supplements in their owning region/tab instead of
     appending them at the page foot, where they showed under every sub-tab. */
  var TAB_SECTION = { 'fishing.html': 'guide' };
  var TAB_CARDS = {
    'christmas.html': ['hunt', 'hunt', 'overview'],
    'utility.html': ['qol', 'qol']
  };
  var AFTER_SELECTOR = {
    'economy.html': '#articlesContainer',
    'prefix.html': '#articlesContainer',
    'redeem.html': '#articlesContainer',
    'quests.html': '#overviewGrid',
    'enchants.html': '.hero-banner'
  };

  function activeTab() {
    var b = document.querySelector('.tab-btn.active, .mode-tab-btn.active, .main-tab-btn.active');
    return b && b.dataset ? (b.dataset.tab || '') : '';
  }

  function insertAfterSelector(sec, hostEl, selector) {
    var el = hostEl.querySelector(selector);
    if (!el) return false;
    while (el.parentNode && el.parentNode !== hostEl) el = el.parentNode;
    if (el.parentNode !== hostEl) return false;
    if (el.nextSibling === sec) return true;
    hostEl.insertBefore(sec, el.nextSibling);
    return true;
  }

  function build() {
    var page = window.location.pathname.split('/').pop() || 'main.html';
    var content = PAGES[page];
    if (!content || document.querySelector('.ome-supplement')) return;

    var section = document.createElement('section');
    section.className = 'ome-supplement';
    section.setAttribute('aria-label', HEAD.vi);

    function render() {
      var lang = currentLang();
      section.innerHTML =
        '<div class="ome-supplement-head"><h2>' + HEAD[lang] + '</h2>' +
        '<span class="ome-supplement-badge">v1.6 – v1.8</span></div>' +
        '<div class="ome-supplement-grid">' + content[lang].join('') + '</div>';
      applyTabVisibility();
    }
    render();

    var host = document.querySelector('.page-wrap, .container');
    if (page === 'main.html') {
      var layout = document.querySelector('.main-layout');
      if (layout && layout.parentNode) {
        section.style.padding = '0 20px';
        layout.parentNode.insertBefore(section, layout.nextSibling);
      } else {
        document.body.appendChild(section);
      }
    } else if (host && AFTER_SELECTOR[page]) {
      /* Anchored right after its owning section, before footer nav blocks.
         Some pages render that section late (quests), so retry via observer. */
      if (!insertAfterSelector(section, host, AFTER_SELECTOR[page])) {
        host.appendChild(section);
        if (window.MutationObserver) {
          var anchorObserver = new MutationObserver(function () {
            if (insertAfterSelector(section, host, AFTER_SELECTOR[page])) anchorObserver.disconnect();
          });
          anchorObserver.observe(host, { childList: true, subtree: true });
        }
      }
    } else if (host) {
      host.appendChild(section);
    } else {
      document.body.appendChild(section);
    }

    function applyTabVisibility() {
      var active = activeTab();
      var cardTabs = TAB_CARDS[page];
      if (cardTabs) {
        var anyVisible = false;
        section.querySelectorAll('.ome-supplement-card').forEach(function (card, i) {
          var show = !cardTabs[i] || cardTabs[i] === active;
          card.style.display = show ? '' : 'none';
          if (show) anyVisible = true;
        });
        section.style.display = anyVisible ? '' : 'none';
      } else if (TAB_SECTION[page]) {
        section.style.display = active === TAB_SECTION[page] ? '' : 'none';
      }
    }

    /* Re-apply on sub-tab switches (tab bars toggle .active on their buttons). */
    document.querySelectorAll('.tabs-bar, .main-tabs, #mainTabsBar').forEach(function (bar) {
      bar.addEventListener('click', function () { setTimeout(applyTabVisibility, 0); });
      if (window.MutationObserver) {
        new MutationObserver(applyTabVisibility).observe(bar, {
          attributes: true, attributeFilter: ['class'], subtree: true
        });
      }
    });
    applyTabVisibility();

    ['btnLangEn', 'btnLangVi'].forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', function () { setTimeout(render, 0); });
    });
    var pill = document.querySelector('.ome-lang-pill');
    if (pill) {
      /* Clicks catch pages that switch language without toggling pill classes (enchants). */
      pill.addEventListener('click', function (event) {
        if (event.target.closest && event.target.closest('button')) setTimeout(render, 0);
      });
      if (window.MutationObserver) {
        new MutationObserver(render).observe(pill, {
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
