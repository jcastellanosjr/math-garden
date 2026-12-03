/* Math Garden — learning loop: skill map, question tagging, mastery + spaced review, adaptive picks, check-ups.
   Loaded after words.js. Shared by the kid app and the parent page. */
(function () {
  const K = window.K;
  const rand = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const pick = (a) => a[rand(0, a.length - 1)];
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = rand(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const today = () => K.localDay(Date.now());
  const addDays = (day, n) => { const d = new Date(day + "T12:00:00"); d.setDate(d.getDate() + n); return K.localDay(d); };
  K.addDays = addDays;

  // ---------------- the skill map (codes match the Tutor Playbook) ----------------
  const SP_PLAY = ["R-A2", "R-A3", "R-A4", "R-A4", "R-A5", "R-A6", "R-A7"];
  K.SKILLS = [
    { id: "M-F10", subject: "math", name: "Adding within 10", play: "M-B1", max: 10, tip: "Counters on a ten-frame: show 4 + 3, then count on from the bigger number." },
    { id: "M-M10", subject: "math", name: "Make 10 and doubles", play: "M-B2", max: 20, tip: "Flash a ten-frame: \"I say 7, you say 3.\" Doubles with dice and fingers until instant." },
    { id: "M-F20", subject: "math", name: "Adding to 20 (no crossing 10)", play: "M-B3", max: 20, tip: "13 + 4 is \"ten and 3, plus 4 more.\" Use a 20-bead string or two ten-frames." },
    { id: "M-X10", subject: "math", name: "Adding to 20, crossing 10", play: "M-B3", max: 20, tip: "Make-ten bridge: 8 + 5 = 8 + 2 + 3. Show it on two ten-frames, then without them." },
    { id: "M-S50", subject: "math", name: "Adding to 50", play: "M-B4", max: 50, tip: "Tens first, then ones: 27 + 15 → 37 + 5 = 42. Base-ten blocks, then a number line." },
    { id: "M-S100", subject: "math", name: "Adding to 100", play: "M-B4", max: 100, tip: "Same tens-then-ones strategy; estimate first (\"about 70?\"), then check." },
    ...K.WORD_LEVELS.map((L, i) => ({ id: "S-" + L.key, subject: "spell", name: "Spelling: " + L.name, play: SP_PLAY[i], level: i,
      tip: `Word family practice (${L.eg}): read 5 words with the pattern, then dictate 5 words and one sentence.` })),
    { id: "R-T0", subject: "read", name: "Reading short sentences", play: "R-D1", tier: 0, tip: "Read a short book together; after each page ask \"what happened?\" and \"how do you know?\"" },
    { id: "R-T1", subject: "read", name: "Reading longer sentences", play: "R-D3", tier: 1, tip: "Pause on one sentence per page: have them read it aloud, then explain it in their own words." },
    { id: "R-T2", subject: "read", name: "Reading multi-clue sentences", play: "R-D3", tier: 2, tip: "Riddle books: read every clue aloud, and ask which clue rules out each wrong answer." },
  ];
  K.SKILL = Object.fromEntries(K.SKILLS.map((s) => [s.id, s]));
  K.SUBJECTS = [["math", "Math"], ["spell", "Spelling"], ["read", "Reading"]];
  K.skillsOf = (subject) => K.SKILLS.filter((s) => s.subject === subject);

  // ---------------- tagging: which skill does an item test? ----------------
  K.mathSkill = (a, b) => {
    const t = a + b;
    if (t <= 20 && (a === b || t === 10)) return "M-M10";
    if (t <= 10) return "M-F10";
    if (t <= 20) return K.crossesTen(a, b) ? "M-X10" : "M-F20";
    return t <= 50 ? "M-S50" : "M-S100";
  };
  K.skillOfAttempt = (a) => {
    if (a.game === "kakooma_add" || a.game === "math_quick") return a.addends ? K.mathSkill(a.addends[0], a.addends[1]) : null;
    if (a.game === "word_build" || a.game === "word_pick") return a.skill ? "S-" + a.skill : null;
    if (a.game === "read_pick") return "R-T" + ((a.skill || "x:0").split(":")[1] || 0);
    return null;
  };

  // ---------------- item generators per skill ----------------
  K.mathQuestion = (a, b) => {
    const t = a + b;
    const near = t + pick([-2, -1, 1, 2]);
    let third = [a, b].find((x) => x !== t && x !== near && x > 0);
    if (!third) third = t + 3;
    return { type: "math", target: t, addends: [a, b], answer: t, choices: shuffle([t, near > 0 ? near : t + 1, third]) };
  };
  function mathItem(id) {
    const ranges = { "M-F10": [1, 10], "M-M10": [2, 20], "M-F20": [11, 20], "M-X10": [11, 18], "M-S50": [21, 50], "M-S100": [51, 100] };
    const [lo, hi] = ranges[id];
    for (let i = 0; i < 500; i++) {
      let t = rand(lo, hi), a, b;
      if (id === "M-M10" && Math.random() < 0.5) { a = b = rand(1, 10); t = a + b; }
      else { a = rand(1, t - 1); b = t - a; }
      if (b < 1 || K.mathSkill(a, b) !== id) continue;
      if (t > 20 && (a < 3 || b < 3)) continue;
      return K.mathQuestion(a, b);
    }
    return K.mathQuestion(3, 4);
  }
  K.makeItemForSkill = (id) => {
    const s = K.SKILL[id];
    if (s.subject === "math") return { ...mathItem(id), skillId: id };
    if (s.subject === "spell") return { ...K.makeSpellPick(s.level), skillId: id };
    return { ...K.makeReadQuestion(s.tier), skillId: id };
  };

  // ---------------- mastery + spaced review ----------------
  // learning → practicing → mastered (8 recent first tries, ≥85%, on 2+ days) → reviews at 3, 7, 14, 30, 60 days.
  const INTERVALS = [3, 7, 14, 30, 60];
  K.recordSkill = (st, id, correct, source) => {
    if (!id || !K.SKILL[id]) return null;
    const d = today();
    st.skillmap = st.skillmap || {};
    const r = (st.skillmap[id] = st.skillmap[id] || { n: 0, hist: [], status: "new", box: 0, due: null, rev: [] });
    r.n++; r.last = d;
    r.hist.push([d, correct ? 1 : 0, source === "checkup" ? 1 : 0]);
    if (r.hist.length > 12) r.hist.shift();
    if (r.status === "mastered") {
      const last5 = r.hist.slice(-5);
      if (last5.length === 5 && last5.filter((h) => !h[1]).length >= 3) { r.status = "practicing"; r.box = 0; r.due = null; r.rev = []; return r; }
      if (r.due && r.due <= d) {
        r.rev.push(correct ? 1 : 0);
        const ok = r.rev.filter(Boolean).length, bad = r.rev.length - ok;
        if (ok >= 2) { r.box = Math.min(r.box + 1, INTERVALS.length - 1); r.due = addDays(d, INTERVALS[r.box]); r.rev = []; }
        else if (bad >= 2) { r.status = "practicing"; r.box = 0; r.due = null; r.rev = []; }
      }
      return r;
    }
    const recent = r.hist.slice(-8), acc = recent.reduce((s, h) => s + h[1], 0) / recent.length;
    const days = new Set(recent.map((h) => h[0])).size;
    if (recent.length >= 8 && acc >= 0.85 && days >= 2) { r.status = "mastered"; r.box = 0; r.due = addDays(d, INTERVALS[0]); r.since = d; r.rev = []; }
    else if (r.n < 4) r.status = r.n >= 2 && acc === 1 ? "practicing" : "learning";
    else r.status = acc >= 0.7 ? "practicing" : "learning";
    return r;
  };
  K.skillRec = (st, id) => (st.skillmap || {})[id] || { n: 0, hist: [], status: "new" };
  K.isDue = (r) => r.status === "mastered" && r.due && r.due <= today();
  K.recentAcc = (r) => { const h = (r.hist || []).slice(-8); return h.length ? Math.round((100 * h.reduce((s, x) => s + x[1], 0)) / h.length) : null; };

  // ---------------- what to work on: focus, frontier, reviews, stretch ----------------
  function floorIndex(subject, settings) {
    if (subject === "spell") return settings.word_level | 0;
    if (subject === "read") return settings.read_tier | 0;
    return 0;
  }
  function ceilIndex(subject, settings) {
    const list = K.skillsOf(subject);
    if (subject !== "math") return list.length - 1;
    let i = 0;
    list.forEach((s, j) => { if (s.max <= Math.max(10, settings.max_sum)) i = j; });
    return i;
  }
  K.plan = (subject, st, settings) => {
    const list = K.skillsOf(subject), s = K.withDefaults(settings);
    const rec = (x) => K.skillRec(st, x.id);
    const fl = Math.min(floorIndex(subject, s), list.length - 1), ce = ceilIndex(subject, s);
    let fi = list.findIndex((x, i) => i >= fl && rec(x).status !== "mastered");
    if (fi < 0) fi = list.length - 1;
    const frontier = list[fi];
    const gaps = list.filter((x, i) => i < fi && ["learning", "practicing"].includes(rec(x).status));
    const focus = [...gaps, frontier].filter((x, i, a) => a.indexOf(x) === i);
    const due = list.filter((x) => K.isDue(rec(x)));
    const stretch = list[fi + 1] && fi + 1 <= ce ? list[fi + 1] : null;
    return { frontier, focus, due, stretch, ceiling: list[ce] };
  };
  // Mix for everyday play: about 60% focus, 25% due reviews, 15% stretch.
  K.pickSkill = (subject, st, settings) => {
    const p = K.plan(subject, st, settings), r = Math.random();
    if (r < 0.25 && p.due.length) return pick(p.due).id;
    if (r < 0.4 && p.stretch) return p.stretch.id;
    if (p.focus.length > 1 && Math.random() < 0.5) return p.frontier.id; // extra weight on the frontier
    return pick(p.focus).id;
  };

  // ---------------- check-up (every 14 days) ----------------
  K.CHECKUP_DAYS = 14;
  K.checkupDue = (st) => !st.nextCheckup || st.nextCheckup <= today();
  K.buildCheckup = (st, settings) => {
    const perSubject = K.SUBJECTS.map(([subj]) => {
      const p = K.plan(subj, st, settings), list = K.skillsOf(subj);
      const items = [];
      const add = (x, n) => { for (let i = 0; i < n; i++) items.push({ skillId: x.id, probe: false }); };
      const known = list.some((x) => K.skillRec(st, x.id).n > 0);
      p.focus.slice(0, 2).forEach((x) => add(x, 2));
      p.due.slice(0, 2).forEach((x) => add(x, 1));
      const ahead = list[list.indexOf(p.frontier) + 1];
      if (ahead) items.push({ skillId: ahead.id, probe: true });
      if (!known && list[list.indexOf(p.frontier) + 2]) items.push({ skillId: list[list.indexOf(p.frontier) + 2].id, probe: true });
      return items.slice(0, subj === "read" ? 4 : 6);
    });
    const out = [];
    for (let i = 0; perSubject.some((a) => a.length); i++) perSubject.forEach((a) => { if (a.length) out.push(a.shift()); });
    return out.map((it) => ({ ...it, q: K.makeItemForSkill(it.skillId) }));
  };
  // After a miss, add one item from the previous skill (to find where the gap starts).
  K.checkupFollowUp = (st, skillId, asked) => {
    const s = K.SKILL[skillId], list = K.skillsOf(s.subject), i = list.indexOf(s);
    const prev = list[i - 1];
    if (!prev || asked.has(prev.id) || K.skillRec(st, prev.id).status === "mastered") return null;
    return { skillId: prev.id, probe: true, followUp: true, q: K.makeItemForSkill(prev.id) };
  };

  K.STATUS_LABEL = { new: "Not started", learning: "Learning", practicing: "Practicing", mastered: "Mastered", due: "Review due" };
  K.statusOf = (r) => (K.isDue(r) ? "due" : r.status || "new");
})();
