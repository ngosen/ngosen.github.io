// BiAn decoder and editor state, shared by the page and test.mjs. Needs DATA in scope:
// DATA.english (word counts, see findEnglish), DATA.dict (words), DATA.yswap, DATA.layouts[name] = {onset, nucleus, final, codes, sc5, phrases}.
const BiAn = (() => {
  const nfc = s => s.normalize("NFC");
  const MARK = { s: "́", f: "̀", r: "̉", x: "̃", j: "̣" };
  const MARK_KEY = Object.fromEntries(Object.entries(MARK).map(([k, v]) => [v, k]));
  const TONES = "sfrxj";
  const FREQ = DATA.freq || {};
  const VOWELS = "aăâeêioôơuưy";
  const isV = c => VOWELS.includes(c);
  const MEND_SHARE = 0.9;
  const TONE_NAME = { s: "sắc", f: "huyền", r: "hỏi", x: "ngã", j: "nặng" };

  const DICT = new Set(DATA.dict.split(" "));
  // Real names and variants outside the dictionary that the plan lets BiAn type.
  for (const w of ["kon", "vy", "thy", "hy", "qui"]) DICT.add(w);
  const YSWAP = {};
  for (const [a, b] of DATA.yswap) { YSWAP[a] = b; YSWAP[b] = a; }

  const strip = w => nfc(w.normalize("NFD").replace(/[̣̀́̃̉]/g, ""));
  const toneOf = w => { for (const c of w.normalize("NFD")) if (MARK_KEY[c]) return MARK_KEY[c]; return ""; };

  // Where the tone mark goes; old = "hòa, thúy" instead of "hoà, thuý".
  function place(base, tone, old) {
    if (!tone) return base;
    const s = [...base];
    let i = 0;
    if ((base.startsWith("gi") && s.length > 2 && isV(s[2])) || base.startsWith("qu")) i = 2;
    else while (i < s.length && !isV(s[i])) i++;
    let e = i;
    while (e < s.length && isV(s[e])) e++;
    if (i >= e) return base;
    const cl = s.slice(i, e).join(""), fin = e < s.length;
    let k;
    const horn = cl.indexOf("ươ");
    const mark = [...cl].findIndex(c => "êơâăôư".includes(c));
    if (horn >= 0) k = horn + 1;
    else if (mark >= 0) k = mark;
    else if (fin) k = cl.length - 1;
    else if (cl.length === 1) k = 0;
    else if (cl.length === 2) k = !old && ["oa", "oe", "uy"].includes(cl) ? 1 : 0;
    else k = 1;
    s[i + k] = s[i + k] + MARK[tone];
    return nfc(s.join(""));
  }
  const real = (base, tone) => DICT.has(place(base, tone, false)) || DICT.has(place(base, tone, true));

  // Ctrl-tap word: plain Telex for names and loans without a code (Krông, cacbon).
  function telex(keys) {
    let s = [], tone = "";
    for (const c of keys) {
      const last = s[s.length - 1];
      if (c === "d" && last === "d") s[s.length - 1] = "đ";
      else if ("aeo".includes(c) && last === c) s[s.length - 1] = { a: "â", e: "ê", o: "ô" }[c];
      else if (c === "w") {
        let i = s.length - 1;
        while (i >= 0 && !isV(s[i])) i--;
        if (i >= 1 && s[i - 1] === "u" && s[i] === "o") { s[i - 1] = "ư"; s[i] = "ơ"; }
        else if (i >= 0 && "aou".includes(s[i])) s[i] = { a: "ă", o: "ơ", u: "ư" }[s[i]];
        else s.push("ư");
      } else if (TONES.includes(c) && s.some(isV)) tone = c;
      else if (c === "z" && s.some(isV)) tone = "";
      else s.push(c);
    }
    return place(nfc(s.join("")), tone, false);
  }

  function layout(L) {
    const CODE2BASE = {}, BASE2CODE = {};
    for (const [w, c] of Object.entries(L.codes)) { CODE2BASE[c] = w; BASE2CODE[w] = c; }
    for (const [c, w] of Object.entries(L.alias || {})) CODE2BASE[c] = w;   // decodes, but encode keeps the main code
    const SC5 = { ...L.sc5 };
    // Codes that are part of the rules, not shortcuts: the gi key alone types gì.
    const SC4 = L.sc4 || {}, W2SC4 = {};
    for (const [c, w] of Object.entries(SC4)) (W2SC4[w] ??= []).push(c);
    // Double space: onset key, space, space types one more word per onset key.
    const AGAIN = { ...(L.again || {}) }, W2AGAIN = {};
    for (const [k, w] of Object.entries(AGAIN)) W2AGAIN[w] = k;
    const W2SC5 = {};
    for (const [c, w] of Object.entries(SC5)) W2SC5[w] = c;
    const KEY = { onset: {}, nucleus: {}, final: {} };
    for (const slot of Object.keys(KEY)) for (const [k, v] of Object.entries(L[slot])) KEY[slot][v] ??= k;
    // Level 3: combined key -> [final key, tone key or ""].
    const COMBO = {};
    for (const [k, [fin, tone]] of Object.entries(L.combo || {})) COMBO[k] = [KEY.final[fin], tone];

    // keys: lower-case BiAn keys before the end key; tone: "" for space/punctuation.
    function decode(keys, tone, o) {
      const code = keys.join(""), end = tone || "_";
      let w = keys.length === 1 ? SC4[code + end] || null : null;
      if (!w && o.l5 && keys.length === 1) w = SC5[code + end] || null;
      if (!w) {
        const base = CODE2BASE[code];
        if (base && real(base, tone)) w = place(base, tone, o.old);
      }
      if (w && o.y && YSWAP[w]) w = YSWAP[w];
      return w;
    }
    // A code ended without its tone key that no word uses: the word it most likely stood for, unless another is close.
    // Two-key codes stay as typed: abbreviations (vn, gb) look the same.
    function mend(keys, o) {
      const base = keys.length === 3 && CODE2BASE[keys.join("")];
      if (!base || decode(keys, "", o)) return null;
      const use = t => (FREQ[place(base, t, false)] || 0) + (FREQ[place(base, t, true)] || 0);
      const c = [...TONES].filter(t => real(base, t)).map(t => [use(t), t]).sort((a, b) => b[0] - a[0]);
      if (!c.length || !c[0][0]) return null;   // a word nobody uses is no guess: aht is not choát
      if (c.length > 1 && c[0][0] < MEND_SHARE * c.reduce((a, x) => a + x[0], 0)) return null;
      return decode(keys, c[0][1], o);
    }
    // Shortest ways to type one word: [{code, level}], codes use "␣" for space.
    function encode(word, o) {
      const w = nfc(word.toLowerCase());
      const out = (W2SC4[w] || []).map(code => ({ code, level: 1 }));
      if (o.l5 && W2SC5[w]) out.push({ code: W2SC5[w], level: 2 });
      if (o.l5 && o.sp && W2AGAIN[w]) out.push({ code: W2AGAIN[w] + "__", level: 2 });
      const src = o.y && YSWAP[w] ? YSWAP[w] : w;
      const base = strip(src), t = toneOf(src), c = BASE2CODE[base];
      if (c && decode([...c], t, o) === w) {
        if (o.lg && c.length === 3) {
          const k = Object.keys(COMBO).find(k => COMBO[k][0] === c[2] && COMBO[k][1] === t);
          if (k) out.push({ code: c.slice(0, 2) + k, level: 3 });
        }
        out.push({ code: c + (t || "_"), level: 1 });
      }
      return out.map(x => ({ ...x, code: x.code.replace(/_/g, "␣") }));
    }
    // Keys that can come next and still end in a real word, most used first, each with its most used word.
    function next(keys, o) {
      const p = keys.join(""), n = keys.length, out = {};
      for (const [c, base] of Object.entries(CODE2BASE)) {
        if (c.length <= n || !c.startsWith(p)) continue;
        for (const t of ["", ...TONES]) {
          if (!real(base, t)) continue;
          let w = place(base, t, !!o.old);
          const f = (FREQ[place(base, t, false)] || 0) + (FREQ[place(base, t, true)] || 0);
          if (o.y && YSWAP[w]) w = YSWAP[w];
          const e = out[c[n]] ??= { key: c[n], weight: 0, example: w, best: -1 };
          e.weight += f;
          if (f > e.best) { e.best = f; e.example = w; }
        }
      }
      return Object.values(out).sort((a, b) => b.weight - a.weight || (a.key < b.key ? -1 : 1));
    }
    // Level 4: the onset key of each word, then the phrase key, types a fixed phrase. Listed most useful first.
    const PHRASE = { ...(L.phrases || {}) }, PREFIX = new Set();
    for (const c of Object.keys(PHRASE)) for (let i = 1; i <= c.length; i++) PREFIX.add(c.slice(0, i));
    const phrases = code => Object.entries(PHRASE).filter(([c]) => c.startsWith(code));
    const free = Object.keys(L.onset).find(k => L.onset[k] === "k");
    return { ONSET: L.onset, NUCLEUS: L.nucleus, FINAL: L.final, KEY, FREE: free, COMBO, SC5, AGAIN, CODE2BASE, PHRASE, PREFIX,
      decode, mend, encode, next, phrases };
  }
  const LAYOUTS = Object.fromEntries(Object.entries(DATA.layouts).map(([n, L]) => [n, layout(L)]));

  // Where English starts in the keys typed since the last space, or -1. segs: [{at, word}], at = index of the word's first key.
  // Weighs word counts and whether the word before was English; a word in no list is guessed from its length.
  // force: the user asked for the raw keys, so only the start is in question. Measured in nhan-tieng-anh.mjs (rule "guess").
  const E = DATA.english, LOG_NEW = Math.log(0.1), LOG_LETTER = -2.7, NOT_VN = -40;
  const VN_FIRST = 1;   // a close call stays Vietnamese: thưa is not on
  const own = (m, w) => Object.hasOwn(m, w) ? m[w] : 0;
  // The dictionary and the counts may hold only one of hóa, hoá.
  const spellings = w => { const b = strip(w), t = toneOf(w); return new Set([w, place(b, t, false), place(b, t, true)]); };
  const known = w => [...spellings(w)].some(x => DICT.has(x));
  const uses = w => [...spellings(w)].reduce((a, x) => a + (own(E.vn, x) || 0), 0);
  const isEnglish = w => own(E.en, w) > 0;
  function findEnglish(keys, segs, prev, force, lead = VN_FIRST) {
    const odds = [0, 1].map(p => [0, 1].map(c => Math.log(E.tr[p][c] / (E.tr[p][0] + E.tr[p][1]))));
    const vn = segs.map(({ word }, i) => (known(word) ? Math.log((uses(word) || 0.1) / E.tot[0]) : NOT_VN) + odds[i ? 0 : prev][0]);
    const start = (i, before) => before + odds[i ? 0 : prev][1];
    let best = force ? -Infinity : vn.reduce((a, x) => a + x, lead), at = -1, before = 0;
    segs.forEach((s, i) => {
      const w = keys.slice(s.at);
      if (isEnglish(w)) { const x = start(i, before) + Math.log(E.en[w] / E.tot[1]); if (x > best) { best = x; at = i; } }
      before += vn[i];
    });
    const odd = segs.findIndex(s => !known(s.word));
    if (!force && (at >= 0 || odd < 0)) return at;
    before = 0;
    for (let i = 0; i <= (odd < 0 ? segs.length - 1 : odd); i++) {
      const x = start(i, before) + LOG_NEW + LOG_LETTER * (keys.length - segs[i].at);
      if (at < 0 || x > best) { best = x; at = i; }
      before += vn[i];
    }
    return at;
  }

  // ddk as đk, sddt as sđt: dd before a consonant, in keys with none of a e i o u.
  const abbreviation = code => /^[b-df-hj-np-tv-z]*$/.test(code) && /^[^d]*dd[^d]/.test(code) ? code.replace("dd", "đ") : null;

  const caseOf = chars => {
    const L = chars.filter(c => /[a-zA-Z]/.test(c));
    if (L.length >= 2 && L.every(c => c === c.toUpperCase())) return "upper";
    return L.length && L[0] === L[0].toUpperCase() ? "cap" : "lower";
  };
  const applyCase = (w, k) => k === "upper" ? w.toUpperCase() : k === "cap" ? w.charAt(0).toUpperCase() + w.slice(1) : w;
  const PHRASE_KEY = ";";
  const SENTENCE_END = ".!?…\n";

  // opts: {l5, sp, lg, l7, cap, y, old, layout} or a function returning it. sp = double-space words, lg = level 3
  // combined keys, l7 = phrases,
  // cap = capital letter at a sentence start, eng = tell English words apart when a space or mark ends them,
  // fix = a word ended without its tone key becomes the word it most likely stood for.
  class Editor {
    constructor(opts) { this.opts = opts; this.reset(); }
    reset() {
      this.text = ""; this.keys = []; this.pending = false; this.telex = false; this.en = false;
      this.last = null; this.presses = 0; this.done = 0; this.words = 0;
      this.prevEn = 0; this.closed = null; this.undo = null; this.fresh();
    }
    // A capital inside a sentence is as likely a foreign name (Jim) as a Vietnamese one.
    nameLike() {
      const r = this.run, before = this.text.slice(0, r.segs[0].start).trimEnd();
      return caseOf(r.keys) === "cap" && !!before && !SENTENCE_END.includes(before[before.length - 1]);
    }
    // The keys since the last space or mark, as typed, and the words they gave. swap: the switch to raw keys, if made.
    fresh(auto = true, keys = []) { this.run = { keys, at: 0, segs: [], auto, swap: null }; }
    o() { return typeof this.opts === "function" ? this.opts() : this.opts; }
    lay() { return LAYOUTS[this.o().layout || Object.keys(LAYOUTS)[0]]; }
    lower() { return this.keys.map(c => c.toLowerCase()); }
    put(s) { this.text += s; this.last = null; this.fresh(); }
    // A word starts a sentence after . ! ? … or a new line, or at the very start.
    atSentenceStart() {
      const t = this.text.trimEnd();
      return !t || SENTENCE_END.includes(t[t.length - 1]) || /\n\s*$/.test(this.text);
    }
    word(w, keys, raw = false) {
      if (this.pending) this.text += " ";
      this.pending = false;
      if (!raw && this.o().cap && this.atSentenceStart()) w = w.charAt(0).toUpperCase() + w.slice(1);
      const start = this.text.length;
      this.text += w;
      const n = raw ? 1 : w.split(" ").length;   // a phrase counts as its words
      this.last = { start, end: this.text.length, keys: keys.slice(), n };
      this.run.segs.push({ at: this.run.at, start, word: w.toLowerCase(), n });
      this.run.at = this.run.keys.length;
      this.words += n;
      this.done = this.presses;
    }
    // More letters after a word left as raw keys belong to it: tes, t is test.
    extend(start) {
      const keys = [...this.text.slice(start)];
      this.fresh(true, keys);
      this.run.segs = [{ at: 0, start, word: keys.join("").toLowerCase(), n: 1 }];
      this.run.at = keys.length;
    }
    // Puts the raw keys back from word i on.
    swapRaw(i) {
      const r = this.run, s = r.segs[i], vn = this.text.slice(s.start);
      let en = r.keys.slice(s.at).join("");
      if (this.o().cap && isEnglish(en) && (this.text = this.text.slice(0, s.start), this.atSentenceStart())) en = en[0].toUpperCase() + en.slice(1);
      r.swap = { from: s.start, vn, en, n: r.segs.slice(i).reduce((a, x) => a + x.n, 0) - 1, pending: this.pending, last: this.last, on: false };
      this.toggle("");
    }
    // Switches the last run between what BiAn gave and the raw keys; tail = the space or mark typed after it.
    toggle(tail) {
      const s = this.run.swap;
      s.on = !s.on;
      this.text = this.text.slice(0, s.from) + (s.on ? s.en : s.vn) + tail;
      if (this.run.end !== undefined) this.run.end = this.text.length - tail.length;
      this.last = s.on ? { start: s.from, end: s.from + s.en.length, keys: [], n: 1, raw: true } : s.last;
      this.pending = !s.on && !tail && s.pending;
      this.words += s.on ? -s.n : s.n;
      this.prevEn = s.on ? 1 : 0;
    }
    // A space, mark or new line ends the run: switch to English if it reads better that way.
    settle() {
      const r = this.run;
      if (!r.segs.length) { this.fresh(); return; }
      if (r.auto && !r.swap && !r.abbr && this.o().eng) {
        const keys = r.keys.join("").toLowerCase(), i = findEnglish(keys, r.segs, this.prevEn, false, this.nameLike() ? 0 : VN_FIRST);
        if (i >= 0) this.swapRaw(i);
        else this.prevEn = r.segs.length === 1 && r.segs[0].word === keys && isEnglish(keys) ? 1 : 0;
      }
      r.end = this.text.length;
      this.closed = r;
      this.fresh();
    }
    // The word the keys in the buffer stand for with their tone key left out, or null.
    // A known English word, or a capital letter inside a sentence (a name, an abbreviation), is left as typed.
    mended(keys = this.keys) {
      const o = this.o(), lk = keys.map(c => c.toLowerCase()), cs = caseOf(keys);
      if (!o.fix || (o.eng && isEnglish(lk.join(""))) || cs === "upper" || (cs === "cap" && !this.atSentenceStart())) return null;
      return this.lay().mend(lk, o);
    }
    // Ends the word in the buffer. end: "tone" | "combo" (space typed by a combined key) | "space" | "enter" | "tab" | "char".
    finish(end, ch) {
      const keys = this.keys, lk = this.lower();
      this.keys = [];
      if (this.telex) {
        this.telex = false;
        this.word(applyCase(telex(lk), caseOf(keys)), []);
      } else {
        const tone = end === "tone" ? ch.toLowerCase() : "";
        const w = this.lay().decode(lk, tone, this.o()), fixed = !w && !tone ? this.mended(keys) : null;
        const abbr = !w && !tone && !fixed ? abbreviation(lk.join("")) : null;
        if (w || fixed || abbr) {
          this.word(applyCase(w || fixed || abbr, caseOf(tone ? [...keys, ch] : keys)), keys);
          if (fixed) this.last.fixed = true;
          if (abbr) this.run.abbr = true;
          if (tone) { this.pending = true; return; }
        } else {
          this.word(keys.join("") + (tone ? ch : ""), keys, true);
          if (tone) return;
        }
      }
      if (end !== "combo") this.settle();
      if (end === "space" || end === "combo") this.text += " ";
      else if (end === "enter") this.text += "\n";
      else if (end !== "tab") this.text += ch;
    }
    backspace() {
      if (this.unphrase()) return;
      if (this.keys.length) { this.keys.pop(); this.run.keys.pop(); if (!this.keys.length) this.telex = false; return; }
      if (this.telex) { this.telex = false; return; }
      const L = this.last;
      if (L && L.keys.length && this.text.length === L.end) {
        this.text = this.text.slice(0, L.start); this.keys = L.keys; this.pending = false; this.last = null; this.words -= L.n;
        this.fresh(false, [...L.keys]);   // the user is fixing the word by hand, so leave it to them
        return;
      }
      if (this.pending) { this.pending = false; this.fresh(false); return; }
      if (L && L.raw && this.text.length === L.end && L.end > L.start + 1) {
        this.text = this.text.slice(0, -1);
        this.last = { ...L, end: L.end - 1 };
        this.extend(L.start);
        return;
      }
      // Deleting the space or mark right after a word keeps that word reopenable.
      const keep = L && this.text.length === L.end + 1;
      this.text = [...this.text].slice(0, -1).join("");
      this.last = keep ? L : null;
      this.fresh(false);
      if (this.closed && this.closed.end === this.text.length) this.run = { ...this.closed, auto: false };
    }
    // Ctrl alone. Right after a word: switch it between Vietnamese and the keys as typed. Otherwise: one Telex word.
    ctrlTap() {
      if (this.unphrase()) return;
      const u = this.undo;
      this.undo = null;
      if (u && u.presses === this.presses && u.text === this.text) {   // tapped twice: the word is still being typed
        this.text = u.before; this.pending = u.pending; this.keys = u.keys; this.words--; this.last = null; this.run = u.run;
        return;
      }
      const r = this.run, c = this.closed;
      if (!this.telex && !this.keys.length && !this.en) {
        if (r.segs.length && (r.end ?? this.last?.end) === this.text.length) {
          if (r.swap) this.toggle("");
          else {
            const i = findEnglish(r.keys.join("").toLowerCase(), r.segs, this.prevEn, true), k = r.keys.slice(r.segs[i].at).join("");
            if (k !== this.text.slice(r.segs[i].start)) { this.swapRaw(i); return; }
          }
          if (r.swap) return;
        }
        // Just mended: back to the keys as typed, the space or mark stays.
        if (!r.segs.length && c && !c.swap && this.last && this.last.fixed && this.text.length === c.end + 1) {
          const tail = this.text.slice(c.end);
          this.text = this.text.slice(0, c.end);
          this.run = c; this.swapRaw(c.segs.length - 1);
          this.text += tail; this.closed = c; this.fresh();
          return;
        }
        // Just switched by itself: the space or mark is already there.
        if (!r.segs.length && c && c.swap && c.swap.vn !== c.swap.en && c.auto && this.text.length === c.end + 1) {
          const tail = this.text.slice(c.end);
          this.run = c; this.toggle(tail); this.fresh();
          return;
        }
      }
      if (this.keys.length && !this.telex && r.segs.length) {   // test: té is out, t still in the buffer
        const k = this.keys; this.keys = []; this.word(k.join(""), [], true);
        this.swapRaw(findEnglish(r.keys.join("").toLowerCase(), r.segs, this.prevEn, true));
        return;
      }
      if (this.keys.length && !this.telex) {
        const undo = { before: this.text, pending: this.pending, keys: this.keys, run: { ...r, keys: [...r.keys], segs: [...r.segs] } };
        this.keys = []; this.word(undo.keys.join(""), [], true);
        this.undo = { ...undo, text: this.text, presses: this.presses };
        return;
      }
      this.telex = !this.telex;
      this.fresh(false);
      if (!this.telex && this.keys.length) this.keys = [];
    }
    // Level 4: the raw keys since each word start of the run, longest first: [{code, start}]. A phrase is typed in
    // one go, so its code may already have ended a word: dj is "được" until ";" makes it "đơn giản".
    codes() {
      const r = this.run;
      if (!this.o().l7 || this.en || this.telex || r.swap) return [];
      const at = r.segs.map(x => ({ at: x.at, start: x.start }));
      if (this.keys.length) at.push({ at: r.at, start: this.text.length + (this.pending ? 1 : 0) });
      return at.map(x => ({ code: r.keys.slice(x.at).join(""), start: x.start })).filter(x => x.code);
    }
    // The phrase key. What it would give as a semicolon is kept, for Backspace or Ctrl to bring back.
    phrase() {
      const hit = this.codes().find(x => this.lay().PHRASE[x.code.toLowerCase()]);
      if (!hit) return false;
      const n = this.run.segs.filter(x => x.start >= hit.start).reduce((a, x) => a + x.n, 0), words = this.words - n;
      const prefix = (this.text + (this.pending ? " " : "")).slice(0, hit.start);
      this.key(PHRASE_KEY, true);
      const plain = { text: this.text, words: this.words };
      this.text = prefix; this.words = words; this.pending = false;
      this.word(applyCase(this.lay().PHRASE[hit.code.toLowerCase()], caseOf([...hit.code])), []);
      this.last.plain = plain;
      this.pending = true; this.closed = null; this.fresh(false);
      return true;
    }
    unphrase() {
      const L = this.last;
      if (!L || !L.plain || this.keys.length || !this.pending || this.text.length !== L.end) return false;
      this.text = L.plain.text; this.words = L.plain.words;
      this.pending = false; this.last = null; this.fresh(false);
      return true;
    }
    // Returns true when the key was used. replay: a key already counted.
    key(k, replay = false) {
      if (k === "Backspace") { this.backspace(); return true; }
      if (k === "Escape") { const had = this.keys.length || this.telex; this.keys = []; this.telex = false; this.fresh(false); return !!had; }
      if (!replay && k === PHRASE_KEY) {
        this.presses++;
        if (this.phrase()) { this.done = this.presses; return true; }
        replay = true;
      }
      if (this.en) {
        if (k === "Enter") { this.put("\n"); return true; }
        if (k.length !== 1) return false;
        if (!replay) this.presses++; this.put(k); return true;
      }
      if (k === "Enter") {
        if (this.keys.length) this.finish("enter", "\n"); else { this.settle(); this.pending = false; this.put("\n"); }
        return true;
      }
      if (k === "Tab") { if (!this.keys.length) return false; this.finish("tab", ""); return true; }
      if (k.length !== 1) return false;
      if (!replay) this.presses++;
      if (k === " ") {
        const w = this.again();
        if (w) {
          const L = this.last;
          this.text = this.text.slice(0, L.start) + w + " ";
          this.last = { ...L, end: L.start + w.length, again: true };
          this.done = this.presses;
          this.closed = null;
          return true;
        }
        if (this.keys.length) this.finish("space", " ");
        else { this.settle(); this.pending = false; this.put(" "); }
        return true;
      }
      if (/[a-zA-Z]/.test(k)) {
        if (this.run.swap) this.run.swap.on ? this.extend(this.run.swap.from) : this.fresh();
        if (!this.keys.length) this.run.at = this.run.keys.length;
        const cb = this.combo(k);
        this.run.keys.push(k);
        if (cb) { this.keys.push(cb[0]); if (cb[1]) this.finish("tone", cb[1]); else this.finish("combo", " "); return true; }
        if (!this.telex && this.keys.length && TONES.includes(k.toLowerCase())) this.finish("tone", k);
        else this.keys.push(k);
        return true;
      }
      if (this.keys.length) { this.finish("char", k); return true; }
      this.settle();
      if (this.pending && /[0-9]/.test(k)) this.text += " ";
      this.pending = false;
      this.put(k);
      return true;
    }
    preedit() {
      if (!this.keys.length) return "";
      const lk = this.lower(), cs = caseOf(this.keys), L = this.lay();
      if (this.telex) return applyCase(telex(lk), cs);
      let s;
      if (lk.length === 1) s = L.ONSET[lk[0]] === "" ? "y" : L.ONSET[lk[0]];
      else s = L.CODE2BASE[lk.join("")] || (lk.length === 2 && L.NUCLEUS[lk[1]] ? L.ONSET[lk[0]] + L.NUCLEUS[lk[1]] : null);
      return s ? applyCase(s, cs) : this.keys.join("");
    }
    // The word a second space would give now: only right after one onset key ended by space.
    again() {
      const o = this.o(), L = this.last;
      if (!o.l5 || !o.sp || this.en || this.telex || this.keys.length || !L || L.again || L.keys.length !== 1) return null;
      if (this.text.length !== L.end + 1 || this.text[L.end] !== " ") return null;
      const w = this.lay().AGAIN[L.keys[0].toLowerCase()];
      if (!w) return null;
      const up = L.keys[0] !== L.keys[0].toLowerCase() || /^\p{Lu}/u.test(this.text.slice(L.start));
      return up ? w.charAt(0).toUpperCase() + w.slice(1) : w;
    }
    // Level 3: what a combined key typed now would mean, [final key, tone], only when it gives a real word.
    combo(k) {
      if (!this.o().lg || this.telex || this.keys.length !== 2) return null;
      const L = this.lay(), cb = L.COMBO[k.toLowerCase()];
      if (!cb) return null;
      const up = k !== k.toLowerCase(), fin = up ? cb[0].toUpperCase() : cb[0];
      return L.decode([...this.lower(), cb[0]], cb[1], this.o()) ? [fin, up ? cb[1].toUpperCase() : cb[1]] : null;
    }
    // Combined keys that give a word now: [[key, word]].
    combos() {
      if (!this.o().lg || this.telex || this.keys.length !== 2) return [];
      const L = this.lay(), cs = caseOf(this.keys);
      return Object.entries(L.COMBO)
        .map(([k, [f, t]]) => [k, L.decode([...this.lower(), f], t, this.o())])
        .filter(([, w]) => w).map(([k, w]) => [k, applyCase(w, cs)]);
    }
    // What each end key would give now: [[label, word|null]].
    ends() {
      if (!this.keys.length || this.telex) return [];
      const lk = this.lower(), o = this.o(), cs = caseOf(this.keys), L = this.lay();
      return [["␣", ""], ...[...TONES].map(t => [t, t])].map(([lab, t]) => {
        const w = L.decode(lk, t, o) || (!t ? this.mended() || abbreviation(lk.join("")) : null);
        return [lab, w ? applyCase(w, cs) : null];
      });
    }
    // Phrases the code typed so far can still become: [[code, phrase]], most useful first.
    phrases() {
      const L = this.lay(), hit = this.codes().find(x => L.PREFIX.has(x.code.toLowerCase()));
      return hit ? L.phrases(hit.code.toLowerCase()).map(([c, p]) => [c, applyCase(p, caseOf([...hit.code]))]) : [];
    }
    role() { return this.telex ? "telex" : ["onset", "nucleus", "final"][Math.min(this.keys.length, 2)]; }
  }

  return { LAYOUTS, TONE_NAME, YSWAP, PHRASE_KEY, place, strip, toneOf, telex, Editor };
})();
