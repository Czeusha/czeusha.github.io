/* Przelacznik jezyka.
   Polski jest tekstem domyslnym wpisanym w HTML.
   Kolejne jezyki dodajesz tutaj: wystarczy dopisac nowy blok w TRANSLATIONS
   (np. de: { ... }) oraz przycisk w menu (<button data-lang="de">DE</button>). */

var TRANSLATIONS = {
  en: {
    title: "Czeusha – Mods and projects",
    r_title: "Risen Together – co-op mod for Risen | Czeusha",

    nav_home: "Home",
    nav_links: "Links",
    nav_coop: "Co-op projects",
    nav_other: "Other projects",

    h1: "Mods. Co-op.<br><em>Old games, new life.</em>",
    hero_p: "Small YouTuber, gamer and streamer. I make mods, build co-op projects and prepare ready-made packs of older games that are easy to run on modern computers.",
    btn_projects: "My projects",

    feat_h: "Main project",
    feat_sub: "You'll also find all projects in the menu at the top of the page.",
    btn_view: "View project",
    badge_dev: "In development",
    badge_done: "Released",
    badge_planned: "Planned",
    risen_p: "A co-op mod for Risen. Play the adventure with a friend.",
    dub_h: "Polish dubbing for Morrowind",
    hom_h: "Polish translation for HoM 5",
    guides_h: "Steam guides",
    retro_soon_h: "First packs coming soon",

    about_h: "About me",
    about_sub: "A gamer who loves old productions despite powerful hardware. I mostly play games with a co-op mode, whether through mods or natively. You'll find all my mods and downloads on this site.",
    about_note: "I only share mods, patches and installers. You need your own copy of the original game to use them.",

    links_h: "Links",
    links_sub: "Where to find me.",
    tip_s: "Support my work",
    dc_online: "online",
    dc_members: "members",
    dc_join: "Join on Discord",

    r_hero_p: "A co-op mod for Risen. Explore the island with a friend instead of wandering alone.",
    r_dl: "Download – coming soon",
    r_dl_ok: "Download launcher",
    r_how: "How to install",
    r_about_h: "About the mod",

    r_feat_h: "Features",
    r_done_h: "Already working",
    r_wip_h: "Work in progress",
    r_plan_h: "Planned",





    r_about_sub: "Risen Together is my fan-made co-op mod for the first Risen, and I build it alone as Czeusha. It lets you play together through a Steam lobby: explore the world, fight enemies, gain experience and revive each other after being knocked down. It requires your own copy of Risen x64 Rev. 2045. It is still a test version.",
    r_about_plan: "I plan new content and many improvements: QoL, balance, new quests, dialogues, locations, items and mechanics, a major expansion of magic, and further work on dropping items and trading.",
    r_dev_note: "The Steam lobby is already in the build, and a full test of the current release on four Steam accounts is in progress. Some features have so far only been tried locally or in a limited test scene. New arenas, extra dungeons and expeditions to a new island are still only plans.",
    d1: "Shared exploration: you see your partner's position, rotation and animations",
    d2: "Steam lobby: the host invites friends, prepares the party and starts the game (tested locally with a host and three guests)",
    d3: "Combat: synced enemy movement, animations, HP, hits and death, shared XP and enemy target switching",
    d4: "Reviving a downed partner (10 seconds, with a countdown on the HUD)",
    d5: "Party dialogues: join a conversation and vote on the answer (in the dialogues tested so far)",
    d6: "Personal loot, dropping and handing over items, splitting stacks, quick loot and trading (test interface)",
    d7: "Shared chest: opening and unlocking together, items go into shared storage",
    d8: "Magic: healing your partner, telekinesis, Inferno, illusion, joke, levitation, transformations, freezing, Berserk and Magic Protection",
    d9: "Summons: each player has their own skeleton (Ździchu / Joe)",
    d10: "Second hotbar row, sprint, torches, shared time after sleep and party teleportation with the stone",
    d11: "Farangi map: refreshed location plans, minimap, player arrows, shared markers and pings",
    d12: "Party and enemy HUD: portraits, HP, mana, level, NPC names and health",
    d13: "Saving, loading and resuming sync after reconnecting (initially tested)",
    d14: "Launcher with automatic updates and two presets: Risen+ and Risen Together (new presentation and a 20-track OST)",
    w1: "A full test of the current release on four separate Steam accounts",
    w2: "Bigger campaign test: a route beyond the starting beach on regular saves, switching the leader and ranged combat between players",
    w3: "Persistent trading between players that survives saving, loading and dropped connections",
    w4: "Combat polish: smooth remote animations at 60 FPS, attack trails, a test NPC spawner to measure attack and defense",
    w5: "Moving Risen to a new rendering engine (Vulkan wrapper): better rendering, longer draw distance and more graphics options",
    p1: "New content: new quests, dialogues, locations, items and mechanics",
    p2: "Many QoL improvements and gameplay balance",
    p3: "A major expansion of magic: new spells (including Army of the Dead) and several summon types active at once",
    p4: "Further work on dropping items and trading",
    p5: "Weather sync, item rewards for party quests, further work on shared dialogues and progression",
    p6: "New arenas, extra dungeons and expeditions to a new island",
    p7: "Playing as other characters, and a graphics refresh: shaders and textures",
    p8: "Elira, a troubadour with original songs, and support for a bigger party",
    r_inst_sub: "The launcher checks for updates and picks the files of the preset you choose. This is a test version.",
    r_s1: "Install Risen x64 Rev. 2045 (you need your own original copy of the game).",
    r_s2: "Start Steam, download the launcher with the \"Download launcher\" button at the top of this page and run it.",
    r_s3: "Point the launcher to your game folder.",
    r_s4: "Choose a preset: Risen+ or Risen Together.",
    r_s5: "Click \"Install\", then \"Play\".",
    r_s6: "In the game menu the host picks Co-op and invites friends in the Steam lobby.",
    r_s_note: "Have an older launcher from the previous test? Download the current EXE again, because the update signing key has changed.",
    r_pre_h: "Which preset should I choose?",
    r_pre1_h: "Risen+",
    r_pre1_p: "By default keeps the native player HUD, maps and gameplay music. For those who want the game as close to the original as possible, with co-op added.",
    r_pre2_h: "Risen Together",
    r_pre2_p: "By default turns on the new presentation and OST: a refreshed character sheet, backpack, journal, dialogues, loading screens and music.",
    r_pre_note: "Both presets use the same co-op version, and the launcher options let you adjust components, for example choose the original music.",
    r_log_h: "Version history",
    r_log_sub: "Versions 0.1–0.3 describe stages of the mod's development. The current build is 0.3-local.103, and the launcher has its own numbering (currently 0.6.11). I described the early versions from notes kept during testing.",
    r_v3_t: "0.3 · Lobby, Farangi atlas, presentation and music",
    r_v3_d: "Current build: 0.3-local.103 · launcher 0.6.11",
    r_v3_1: "Steam lobby: the host invites friends, prepares the party and starts the game together. Starting with a host and three guests was tested locally (party HUD, dialogues, voting). A full test on four Steam accounts is still waiting for confirmation.",
    r_v3_2: "Second hotbar row, sprint, torches, trading, stack splitting and quick loot. In build 0.3-local.103 quick loot covers a nearby weapon dropped by a defeated enemy.",
    r_v3_3: "Risen Together preset: refreshed character sheet, backpack, loot, journal, dialogues and loading screens. The Farangi map with a minimap, zoom, player arrows, shared markers and pings, and a new OST (20 tracks).",
    r_v3_4: "Launcher 0.6.11 supports the GitHub Releases channel and checks for updates of the program and the chosen preset.",
    r_v2_t: "0.2 · Co-op expansion and first distribution",
    r_v2_d: "First launcher and two presets",
    r_v2_1: "Co-op beyond the starting beach: syncing NPCs, combat, spell effects, dialogues, quest results and state after loading a save.",
    r_v2_2: "First Windows x64 launcher: choosing the Risen folder, checking Rev. 2045 compatibility, downloading signed packages, resuming, integrity checks and rolling back an unfinished file swap.",
    r_v2_3: "Two presets: Risen+ with a more native look and Risen Together with a custom menu and a changed HUD. The first public launcher test on GitHub was labelled Launcher 0.3.",
    r_v1_t: "0.1-dev · First steps in co-op",
    r_v1_d: "Project start: 21 October 2026",
    r_v1_1: "In two private copies of Risen, the host and the client loaded the same save. Each controlled their own character and saw the other one on the beach.",
    r_v1_2: "Syncing position, rotation and animations, then the first shared fights with birds: hits, damage, health, NPC death, experience and reviving a downed player.",
    r_v1_3: "Prototypes of torch light, item stacks, dropping loot and trading, and separating inventory from the shared world state.",
    r_rel_cur: "Release v0.3-local.103 on GitHub",
    r_rel_old: "Archived launcher 0.3 test",

    r_video_h: "Trailer / showcase",
    r_video_sub: "Once there is a build worth recording, a gameplay video will appear here.",
    r_video_ph: "Video will appear here",
    r_gal_h: "Gallery",
    r_gal_sub: "Screenshots will appear here when there is something to show.",
    r_shot1: "Screenshot 1",
    r_shot2: "Screenshot 2",
    r_shot3: "Screenshot 3",
    r_inst_h: "How to install",
    r_warn: "This is an early, experimental project. Expect bugs and changes. The mod requires your own copy of Risen and is not affiliated with the game's creators or publisher.",

    s_hero_p: "Watch me live and check when the next streams are.",
    s_live_h: "Live",
    s_live_sub: "When I'm streaming, you'll see the stream here. Otherwise you'll see an offline screen.",
    s_sched_h: "Schedule",
    s_sched_sub: "When I usually stream.",
    s_tz: "Times are in Polish time.",
    s_col_day: "Day",
    s_col_time: "Time",
    s_col_what: "What I stream",
    s_mon: "Monday",
    s_tue: "Tuesday",
    s_wed: "Wednesday",
    s_thu: "Thursday",
    s_fri: "Friday",
    s_sat: "Saturday",
    s_sun: "Sunday",

    btn_support: "Support me",
    yt_soon_s: "Coming soon",
    yt_soon_title: "The YouTube channel link will appear soon",

    s_yt_soon: "The YouTube player will appear once I add my channel.",
    s_open_twitch: "Open on Twitch",
    s_open_kick: "Open on Kick",
    s_open_yt: "Open on YouTube",
    s_yt_live: "Live stream",

    n_bell_aria: "Notifications",
    n_pop_h: "Notifications",
    n_pop_p: "Choose what I should notify you about. Each setting works independently.",
    n_updates: "Site and mod updates",
    n_updates_btn: "Notify me about new changes",
    n_twitch: "Stream on Twitch",
    n_kick: "Stream on Kick",
    n_youtube: "YouTube: new videos and streams",
    n_all_on: "Turn on all",
    n_all_off: "Turn off all",
    n_on: "On",
    n_off: "Off",
    n_soon: "Notifications will be available soon.",
    n_stream_h: "Notify me about streams",
    n_stream_p: "You'll get a notification when I go live. Turn on only the platforms you care about, or all at once.",
    n_msg_soon: "Notifications will be available soon.",
    n_msg_loading: "Still loading, try again in a moment.",
    n_msg_error: "Could not change the setting. Your browser or an extension may be blocking it.",
    n_msg_denied: "Your browser blocked notifications. Allow them in the site settings and try again.",
    n_msg_unsupported: "This browser does not support notifications. On iPhone, add the site to your home screen first.",
    n_msg_on: "Turned on.",
    n_msg_off: "Turned off.",

    b_btn: "Report a bug",
    b_h: "Found a bug?",
    b_sub: "The mod is still being tested, so reports help a lot. Fill in the short form: the more precisely you describe the situation, the faster it can be fixed.",
    b_h2: "Report a bug – Risen Together",
    b_close: "Close",
    b_note: "Fields marked * are required. Describe the bug in your own words, in Polish or English.",
    b_email: "Your e-mail *",
    b_version: "Mod version / build",
    b_version_ph: "e.g. build from 20.11",
    b_role: "Role in the game",
    b_role_host: "Host (I create the game)",
    b_role_client: "Client (I join a game)",
    b_role_na: "N/A / not sure",
    b_system: "System and hardware",
    b_system_ph: "e.g. Windows 11, RTX 3060, 16 GB RAM",
    b_what: "1. Situation – what happened? *",
    b_what_ph: "e.g. after trading, the item disappeared for both players",
    b_steps: "2. What do I need to do to reproduce it? *",
    b_steps_ph: "1. Start the game as host\n2. Join as the second player\n3. ...",
    b_expected: "3. What should have happened?",
    b_plugins: "4. Which plugins, mods and co-op options were enabled?",
    b_plugins_ph: "e.g. trading, sprint, new HUD, minimap off",
    b_links: "5. Links to logs, screenshots or a recording",
    b_copy: "Copy text",
    b_send: "Send report",
    b_cancel: "Cancel",
    b_msg_sending: "Sending…",
    b_msg_ok: "Thank you! Your report has been sent.",
    b_msg_err: "Could not send the report. Try again or write on Discord.",
    b_msg_mail: "Your mail app should have opened. Send the prepared message. If nothing opened, copy the text below and send it to %EMAIL%.",
    b_msg_long: "The report is long. Copy the text below and send it to %EMAIL%.",
    b_copied: "Copied."
  }
};

var currentLang = 'pl';

/* t(klucz, tekstPolski): zwraca tekst w biezacym jezyku (uzywane przez site.js i notify.js) */
window.t = function (key, pl) {
  var d = TRANSLATIONS[currentLang];
  return (currentLang !== 'pl' && d && d[key] !== undefined) ? d[key] : pl;
};

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    if (el.dataset.pl === undefined) el.dataset.pl = el.innerHTML;
    var text = null;
    if (lang !== 'pl' && TRANSLATIONS[lang]) text = TRANSLATIONS[lang][el.dataset.i18n];
    el.innerHTML = (text !== null && text !== undefined) ? text : el.dataset.pl;
  });

  // atrybuty: data-i18n-aria (aria-label), data-i18n-ph (placeholder), data-i18n-title (title)
  [['aria', 'aria-label'], ['ph', 'placeholder'], ['title', 'title']].forEach(function (pair) {
    var dataKey = 'i18n' + pair[0].charAt(0).toUpperCase() + pair[0].slice(1);
    var store = 'pl' + pair[0];
    document.querySelectorAll('[data-i18n-' + pair[0] + ']').forEach(function (el) {
      if (el.dataset[store] === undefined) el.dataset[store] = el.getAttribute(pair[1]) || '';
      var text = (lang !== 'pl' && TRANSLATIONS[lang]) ? TRANSLATIONS[lang][el.dataset[dataKey]] : null;
      el.setAttribute(pair[1], (text !== null && text !== undefined) ? text : el.dataset[store]);
    });
  });

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  try { localStorage.setItem('lang', lang); } catch (e) {}
  document.dispatchEvent(new Event('langchange'));
}

function detectLang() {
  try {
    var saved = localStorage.getItem('lang');
    if (saved === 'pl' || TRANSLATIONS[saved]) return saved;
  } catch (e) {}
  var nav = (navigator.language || 'pl').slice(0, 2).toLowerCase();
  return (nav === 'pl' || !TRANSLATIONS[nav]) ? (nav === 'pl' ? 'pl' : 'en') : nav;
}

document.querySelectorAll('.lang button').forEach(function (b) {
  b.addEventListener('click', function () { setLang(b.dataset.lang); });
});

setLang(detectLang());


/* Menu rozwijane w nawigacji.
   Na komputerze lista pokazuje sie po najechaniu myszka (robi to CSS).
   Ten kod dodaje otwieranie klikniecem/dotknieciem (telefon) i zamykanie klawiszem Esc. */
(function () {
  var dds = document.querySelectorAll('.dropdown');

  function closeAll(except) {
    dds.forEach(function (d) {
      if (d === except) return;
      d.classList.remove('open');
      var b = d.querySelector('.dd-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }

  dds.forEach(function (d) {
    var btn = d.querySelector('.dd-btn');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var willOpen = !d.classList.contains('open');
      closeAll(d);
      d.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  document.addEventListener('click', function () { closeAll(null); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(null); });
})();
