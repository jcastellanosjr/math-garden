/* Math Garden — Soft Meadow visual kit: icons, buddy, hats, world scenes, bosses, plants. Loaded after words.js. */
(function () {
  const K = window.K;
  const P = {
    map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    bag: '<rect x="5" y="7" width="14" height="14" rx="3"/><path d="M9 7V5a3 3 0 0 1 6 0v2M5 13h14M11 13v2h2v-2"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    sound: '<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>',
    mute: '<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M16 9l5 6M21 9l-5 6"/>',
    flower: '<circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="12" r="3"/>',
    spell: '<path d="M4 18l4-11 4 11M5.5 14h5"/><path d="M15 11.5a2.5 2.5 0 1 1 0 5h-1v-8.5"/>',
    book: '<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5z"/><path d="M12 6v13"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    lock: '<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>',
    tent: '<path d="M3 20L12 5l9 15z"/><path d="M12 20l-3-5h6z"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    chat: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H10l-5 4v-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
    play: '<path d="M8 5l11 7-11 7z"/>',
    lantern: '<path d="M9 3h6M10 3v2h4V3"/><rect x="7" y="5" width="10" height="13" rx="3"/><path d="M12 9v5M9 21h6"/>',
    hop: '<path d="M5 6l7 6-7 6zM13 6l7 6-7 6z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    leaf: '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19l8-8"/>',
    voice: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    cloud: '<path d="M7 17h10a4 4 0 0 0 .4-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 17z"/><path d="M10 20l1.5-3M14 20l1.5-3"/>',
    suncloud: '<circle cx="9" cy="8" r="3"/><path d="M9 2v1.5M3 8h1.5M4.8 3.8l1 1M13.2 3.8l-1 1"/><path d="M8 19h9a3.5 3.5 0 0 0 .3-7 5 5 0 0 0-9.3 1.3A2.9 2.9 0 0 0 8 19z"/>',
    squid: '<path d="M12 3c3 0 5 2.5 5 6v4H7V9c0-3.5 2-6 5-6z"/><path d="M8 13c0 3-1 5-2 6M10.5 13v7M13.5 13v7M16 13c0 3 1 5 2 6"/><circle cx="10" cy="9" r=".9"/><circle cx="14" cy="9" r=".9"/>',
    volcano: '<path d="M3 20l6-10h6l6 10z"/><path d="M9 10l1.5 2 1.5-2 1.5 2 1.5-2"/><path d="M10.5 7c0-2 1.5-2 1.5-4M14 7c0-1.5 1.5-1.5 1.5-3"/>',
    alien: '<ellipse cx="12" cy="12" rx="7" ry="8"/><ellipse cx="9.2" cy="11.5" rx="2" ry="1.4"/><ellipse cx="14.8" cy="11.5" rx="2" ry="1.4"/><path d="M10 16.5h4M9 4L7 2M15 4l2-2"/>',
  };
  K.icon = (name, size = 24, color = "currentColor", sw = 2) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ""}</svg>`;
  K.filledStar = (size, on) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P.star.match(/d="([^"]+)"/)[1]}" fill="${on ? "#E9A07A" : "#ECE6DA"}" stroke="${on ? "#D98A62" : "#E0D8C8"}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
  K.filledHeart = (size, on) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P.heart.match(/d="([^"]+)"/)[1]}" fill="${on ? "#E9A07A" : "#FFFFFF"}" stroke="${on ? "#D98A62" : "#D9D1C2"}" stroke-width="1.8" stroke-linejoin="round"/></svg>`;

  // ---------- buddy ----------
  K.SPECIES = ["fox", "bear", "bunny", "owl", "dino"];
  const EMOJI_SPECIES = { "🦊": "fox", "🐱": "fox", "🐯": "fox", "🦁": "fox", "🐻": "bear", "🐼": "bear", "🐨": "bear", "🐵": "bear", "🐶": "bear", "🐰": "bunny", "🦉": "owl", "🐧": "owl", "🐲": "dino", "🦖": "dino", "🦄": "dino", "🐸": "dino", "🐙": "dino" };
  K.speciesOf = (a) => (K.SPECIES.includes(a) ? a : EMOJI_SPECIES[a] || "fox");
  K.BUDDY_COLORS = ["#F2B48F", "#A9CBAE", "#9CC3E0", "#C3B3E0", "#F2D58A", "#EFA9A9", "#E3CBA8", "#9ED8C3"];
  const OLD_COLORS = { "#ffd6a5": "#F2B48F", "#caffbf": "#A9CBAE", "#9bf6ff": "#9CC3E0", "#bdb2ff": "#C3B3E0", "#ffc6ff": "#EFA9A9", "#fdffb6": "#F2D58A", "#ffadad": "#EFA9A9", "#a0c4ff": "#9CC3E0" };
  K.buddyColor = (c) => OLD_COLORS[(c || "").toLowerCase()] || c || "#F2B48F";
  K.HAT_IDS = { "🧢": "cap", "🎀": "bow", "👑": "crown", "🎩": "tophat", "🤠": "cowboy", "🎓": "grad" };
  K.HAT_NAMES = { "": "No hat", "🧢": "Cap", "🎀": "Bow", "👑": "Crown", "🎩": "Top hat", "🤠": "Cowboy hat", "🎓": "Grad cap" };
  function hatSVG(h) {
    switch (K.HAT_IDS[h]) {
      case "cap": return '<path d="M36 34a24 22 0 0 1 48 0z" fill="#5873A8"/><path d="M78 33h22a4 4 0 0 1 0 6H78z" fill="#41598A"/><circle cx="60" cy="13" r="3" fill="#41598A"/>';
      case "bow": return '<path d="M60 26L40 14v24zM60 26l20-12v24z" fill="#E77B8E"/><circle cx="60" cy="26" r="6" fill="#D35F75"/>';
      case "crown": return '<path d="M38 36l-2-24 12 12 12-16 12 16 12-12-2 24z" fill="#F2C14E" stroke="#D9A632" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="27" r="3.5" fill="#E77B8E"/>';
      case "tophat": return '<rect x="44" y="4" width="32" height="28" rx="3" fill="#33363F"/><rect x="34" y="30" width="52" height="7" rx="3.5" fill="#33363F"/><rect x="44" y="22" width="32" height="5" fill="#C9734F"/>';
      case "cowboy": return '<path d="M44 30c0-14 4-20 16-20s16 6 16 20z" fill="#B07A4A"/><path d="M26 32c10 6 58 6 68 0-4 8-60 8-68 0z" fill="#946238"/>';
      case "grad": return '<path d="M60 8l30 12-30 12-30-12z" fill="#33363F"/><path d="M46 26v8c8 5 20 5 28 0v-8" fill="#33363F"/><path d="M88 21v14" stroke="#F2C14E" stroke-width="2.5"/><circle cx="88" cy="36" r="3" fill="#F2C14E"/>';
      default: return "";
    }
  }
  K.hatIcon = (h, size = 40) =>
    h ? `<svg width="${Math.round(size * 1.15)}" height="${Math.round(size * 0.65)}" viewBox="24 2 72 40" aria-hidden="true">${hatSVG(h)}</svg>`
      : `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#A39C8E" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M6.5 6.5l11 11"/></svg>`;
  K.buddySVG = (b, size) => {
    if (!b) return "";
    const c = K.buddyColor(b.color), sp = K.speciesOf(b.animal);
    let top = "";
    if (sp === "fox") top = `<path d="M30 46L36 14L56 34Z" fill="${c}"/><path d="M90 46L84 14L64 34Z" fill="${c}"/>`;
    if (sp === "bear") top = `<circle cx="32" cy="34" r="13" fill="${c}"/><circle cx="88" cy="34" r="13" fill="${c}"/><circle cx="32" cy="34" r="6" fill="#FFFFFF" opacity=".45"/><circle cx="88" cy="34" r="6" fill="#FFFFFF" opacity=".45"/>`;
    if (sp === "bunny") top = `<ellipse cx="44" cy="20" rx="9" ry="22" fill="${c}"/><ellipse cx="76" cy="20" rx="9" ry="22" fill="${c}"/><ellipse cx="44" cy="22" rx="4" ry="14" fill="#FFFFFF" opacity=".45"/><ellipse cx="76" cy="22" rx="4" ry="14" fill="#FFFFFF" opacity=".45"/>`;
    if (sp === "owl") top = `<path d="M30 40L32 18L48 30Z" fill="${c}"/><path d="M90 40L88 18L72 30Z" fill="${c}"/>`;
    if (sp === "dino") top = `<path d="M44 26l6-14 6 12zM56 22l6-14 6 14zM68 26l6-12 4 14z" fill="${c}" stroke="#2B2B33" stroke-opacity=".15" stroke-width="2"/>`;
    const eyes = sp === "owl"
      ? `<circle cx="45" cy="62" r="11" fill="#FFFFFF" opacity=".75"/><circle cx="75" cy="62" r="11" fill="#FFFFFF" opacity=".75"/><circle cx="45" cy="62" r="6" fill="#2B2B33"/><circle cx="75" cy="62" r="6" fill="#2B2B33"/><path d="M56 72l4 6 4-6z" fill="#E9A07A"/>`
      : `<circle cx="45" cy="62" r="6" fill="#2B2B33"/><circle cx="75" cy="62" r="6" fill="#2B2B33"/><ellipse cx="60" cy="74" rx="5" ry="3.5" fill="#2B2B33"/>`;
    return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true" style="overflow:visible">${top}<circle cx="60" cy="66" r="44" fill="${c}"/><ellipse cx="60" cy="86" rx="26" ry="19" fill="#FFFFFF" opacity=".5"/>${eyes}<circle cx="47" cy="60" r="2" fill="#FFFFFF"/><circle cx="77" cy="60" r="2" fill="#FFFFFF"/><path d="M52 82q8 7 16 0" fill="none" stroke="#2B2B33" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="77" r="5" fill="#E77B8E" opacity=".35"/><circle cx="86" cy="77" r="5" fill="#E77B8E" opacity=".35"/><g transform="translate(0,-14)">${hatSVG(b.hat)}</g></svg>`;
  };

  // ---------- worlds ----------
  const DECO = [
    // Animal Forest
    '<path d="M0 430 Q240 360 470 410 T940 380 V600 H0z" fill="#D3E5CF"/><path d="M0 520 Q300 470 600 515 T940 500 V600 H0z" fill="#C4DCC0"/><circle cx="830" cy="100" r="44" fill="#F7E3B5"/><path d="M50 300l20-46 20 46zM650 210l24-52 24 52zM760 560l18-38 18 38zM250 600l16-36 16 36z" fill="#A9CBAE"/><rect x="68" y="300" width="4" height="10" fill="#8BAF92"/><rect x="672" y="210" width="4" height="10" fill="#8BAF92"/>',
    // Ocean Reef
    '<path d="M0 470 Q235 440 470 470 T940 460 V600 H0z" fill="#F1E3C6"/><path d="M60 150q20-10 40 0t40 0M700 120q20-10 40 0t40 0M520 250q20-10 40 0t40 0" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".8"/><circle cx="820" cy="300" r="8" fill="none" stroke="#FFFFFF" stroke-width="3" opacity=".8"/><circle cx="840" cy="270" r="5" fill="none" stroke="#FFFFFF" stroke-width="3" opacity=".8"/><circle cx="240" cy="340" r="6" fill="none" stroke="#FFFFFF" stroke-width="3" opacity=".8"/><path d="M60 600c0-40 20-50 10-90M90 600c0-30-15-40-5-70M860 600c0-40 20-50 10-90" fill="none" stroke="#7FB59A" stroke-width="6" stroke-linecap="round"/>',
    // Dino Valley
    '<path d="M0 440 Q260 380 520 430 T940 400 V600 H0z" fill="#E8D3AE"/><circle cx="120" cy="90" r="40" fill="#F7D99A"/><path d="M800 600v-90" stroke="#B9875A" stroke-width="8"/><path d="M800 510c-30-10-50 0-60 15M800 510c30-12 50-2 60 12M800 510c-10-25-30-30-45-28M800 510c12-26 32-30 46-26" fill="none" stroke="#8DB27A" stroke-width="8" stroke-linecap="round"/><ellipse cx="300" cy="560" rx="40" ry="16" fill="#D9C19A"/><ellipse cx="640" cy="200" rx="28" ry="12" fill="#E8D3AE"/>',
    // Star Station
    '<circle cx="80" cy="60" r="2" fill="#F3E2B8"/><circle cx="250" cy="140" r="1.6" fill="#F3E2B8"/><circle cx="700" cy="90" r="2" fill="#F3E2B8"/><circle cx="880" cy="230" r="1.6" fill="#F3E2B8"/><circle cx="600" cy="190" r="1.3" fill="#F3E2B8"/><circle cx="320" cy="40" r="1.3" fill="#F3E2B8"/><circle cx="40" cy="380" r="1.6" fill="#F3E2B8"/><circle cx="900" cy="500" r="1.6" fill="#F3E2B8"/><path d="M820 60a32 32 0 1 0 26 50 26 26 0 1 1-26-50z" fill="#F3E2B8"/><circle cx="160" cy="250" r="22" fill="#7B86C2"/><ellipse cx="160" cy="250" rx="38" ry="9" fill="none" stroke="#C3B3E0" stroke-width="3"/><path d="M0 480 Q300 430 560 480 T940 460 V600 H0z" fill="#1F2A44"/>',
  ];
  const BG = ["#E3EEDC", "#D7EAF2", "#F4E9D4", "#26324F"];
  const BOSS_ICON = [["cloud", "suncloud"], ["squid", "squid"], ["volcano", "volcano"], ["alien", "alien"]];
  K.worldBg = (i) => BG[i % 4];
  K.worldDeco = (i) => `<svg viewBox="0 0 940 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%">${DECO[i % 4]}</svg>`;
  K.bossIcon = (i, friend, size = 40, color = "currentColor", sw = 2) => K.icon(BOSS_ICON[i % 4][friend ? 1 : 0], size, color, sw);
  K.SHORT_BOSS = ["Storm Cloud", "Squid", "Volcano", "Alien"];

  // ---------- garden ----------
  const PETALS = ["#E9A07A", "#E77B8E", "#F2C14E", "#C3B3E0", "#9CC3E0", "#F2B48F"];
  K.plantSVG = (i, size = 44) => {
    const c = PETALS[i % PETALS.length];
    return `<svg width="${size}" height="${size}" viewBox="0 0 40 48" aria-hidden="true"><path d="M20 46V22" stroke="#6E9A78" stroke-width="3" stroke-linecap="round"/><path d="M20 36c-6 0-10-3-11-8 6 0 10 3 11 8zM20 32c6 0 9-3 10-7-5 0-9 2-10 7z" fill="#8DB27A"/><g fill="${c}"><circle cx="20" cy="10" r="6"/><circle cx="12" cy="16" r="6"/><circle cx="28" cy="16" r="6"/><circle cx="15" cy="24" r="6"/><circle cx="25" cy="24" r="6"/></g><circle cx="20" cy="18" r="4.5" fill="#F7E3B5"/></svg>`;
  };
  K.logo = (size = 36) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true"><g fill="#E9A07A"><circle cx="20" cy="9" r="7"/><circle cx="9.5" cy="16.5" r="7"/><circle cx="30.5" cy="16.5" r="7"/><circle cx="13.5" cy="28.5" r="7"/><circle cx="26.5" cy="28.5" r="7"/></g><circle cx="20" cy="20" r="6" fill="#4F7F63"/><path d="M17 20h6M20 17v6" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></svg>`;
})();
