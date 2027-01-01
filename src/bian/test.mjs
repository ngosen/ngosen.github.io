// Checks the BiAn typing engine and every code shown on the page. usage: npm run check:bian
import fs from "node:fs";
const here = new URL(".", import.meta.url).pathname;
const DATA = JSON.parse(fs.readFileSync(here + "data.json", "utf8"));
const BiAn = new Function("DATA", fs.readFileSync(here + "engine.js", "utf8") + "\nreturn BiAn;")(DATA);

let bad = 0, n = 0;
const typed = (keys, o, ctrlAt = []) => {
  const e = new BiAn.Editor(o);
  [...keys].forEach((k, i) => { if (ctrlAt.includes(i)) e.ctrlTap(); e.key(k === "<" ? "Backspace" : k); });
  if (ctrlAt.includes(keys.length)) e.ctrlTap();
  return e.text + (e.pending ? "·" : "") + (e.keys.length ? "[" + e.preedit() + "]" : "");
};
const eq = (what, got, want) => { n++; if (got !== want) { bad++; console.log("FAIL", what, JSON.stringify(got), "want", JSON.stringify(want)); } };

const M4 = { l5: false, layout: "mem" }, M5 = { l5: true, layout: "mem" }, MY = { l5: true, y: true, layout: "mem" };
const dec = (keys, tone, o) => BiAn.LAYOUTS[o.layout].decode(keys, tone, o);
const enc = (w, o) => BiAn.LAYOUTS[o.layout].encode(w, o);
const cases = [
  [M4, "ban␣ ban, lam␣ lam, laf là, dag␣ đang, saks sách, hhkj hoạch, dqks đắk, buks búk"],
  // Memorable layout, rimes ending in i y u o typed as written (log 2026-12-06-bian-de-nho/220736-3729997).
  [M4, "vvtj việt, kkg␣ không, dncj được, enif người, eayf ngày, eaif ngài, ivuf nhiều, cbr của, iwgx những, uog␣ trong, yah␣ anh, yem␣ em, yvu␣ yêu"],
  [M4, "ong␣ thương, ungf trường, wvts quyết, dihj định, acnj chuyện, xhy␣ xoay, hh␣ hoa, onor thuở, boog␣ boong, sao␣ sao, sau␣ sau, oif thì, vzyj vậy"],
  [M4, "tay␣ tay, tai␣ tai, mzys mấy, czuf cầu, dzu␣ đâu, ceoj kẹo, keos khéo, ehif ngoài, tbir tuổi, kyur khuỷu, ab␣ chua, mb␣ mua, mvs mía, mn␣ mưa, kc␣ khuya, au␣ chu"],
  [M4, "miyx mỹ, liys lý, lis lí, mix mĩ, dqks đắk, lqks lắk, qanj kạn, qon␣ kon, qkg␣ kông, wyts quít, wy␣ qui, yiir ỉ, cos có, laf là, tki␣ tôi, tkis tối, viy␣ vy"],
  [MY, "lis lý, liys lí"],
  [M5, "e␣ ngay, t␣ tôi, tr tưởng"],
  [M5, "k␣ không, dj được, ef người, cs có, lf là, u␣ trong, of thì, q␣ a, qs ý, qf ừ"],
  // gì shares its i with the onset gi, so the gi key alone types it at every level.
  [M4, "j␣ gì, jf gì, jif gì, ja␣ gia, jis gí"],
  [M5, "j␣ gì, ja␣ gia, js giá"],
  // Written k before i e ê y: c (the sound) or the free key (the letter) both type it.
  [M4, "cdr kể, qdr kể, cis kí, qis kí, qvns kiến, qeos kéo, qanj kạn, cos có"],
  [M4, "czn␣ cân, boog␣ boong, xoog␣ xoong, kkg␣ không"],
];
// Level 3: a free third-slot key types final + end key together.
const G6 = { ...M5, lg: true };
for (const pair of "kkd không, dnb được, cae các, vvb việc, cuv cùng, oaw tháng, coa con, coz còn, uod trong, ddq đến, tkl tôi, hal hai".split(", ")) {
  const [keys, want] = pair.split(" ");
  eq(`combo ${keys}`, typed(keys, G6), want + (/[adl]$/.test(keys) ? " " : "·"));
}
// No second code for â ê (aa ee, cut on 16/12): a after a and e after e are the combined keys.
for (const [k, w] of [["baa", "ban "], ["laa", "lan "], ["see", "séc·"], ["xee", "xéc·"]]) eq(`combo after the same vowel key ${k}`, typed(k, G6), w);
// The final t has no combined key since the row layout (20/12): the old t keys now mean ng and c.
eq("no combined key for t: một", enc("một", G6).some(x => x.level === 3), false);
eq("no combined key for t: biết", enc("biết", G6).some(x => x.level === 3), false);
// One rule: the row is the tone. Upper row sắc, home row none, bottom row huyền, except b = c + nặng.
{ const T = { q: "s", w: "s", e: "s", a: "", d: "", l: "", z: "f", v: "f", b: "j" };
  eq("combined keys follow their row", Object.entries(BiAn.LAYOUTS.mem.COMBO).map(([k, [, t]]) => k + t).sort().join(), Object.entries(T).map(([k, t]) => k + t).sort().join()); }
eq("no aa", dec([..."caan"], "f", M4), null);
eq("no ee", dec([..."deen"], "s", M4), null);
eq("encode bạc", enc("bạc", G6).map(x => x.code + x.level).join(), "bab3,bacj1");
eq("encode keeps the main code for â", enc("cần", M4).map(x => x.code).join(), "cznf");
eq("combo off at level 2", typed("kkd", M5), "[kkd]");
eq("combo only at the third key", typed("ve ", G6), "ve ");
eq("combo slip with no word stays raw", typed("kkb", G6), "[kkb]");
eq("combo keeps case", typed("KKD", G6), "KHÔNG ");
eq("combo reopens to full keys", typed("kkd<<", G6), "[không]");
eq("encode combo", enc("được", G6).map(x => x.code + x.level).join(), "dj2,dnb3,dncj1");
// Every common word with a combined-key code types back to itself.
for (const [o, name] of [[G6, "mem"]]) {
  let tried = 0;
  for (const w of Object.keys(DATA.freq).slice(0, 3000)) {
    const c = enc(w, o).find(x => x.level === 3);
    if (!c) continue;
    tried++;
    eq(`${name} combo ${c.code} for ${w}`, typed(c.code, o).replace(/[·\s]$/, ""), w);
  }
  eq(`${name} combo words tried`, tried > 300, true);
}
for (const [o, list] of cases)
  for (const pair of list.split(", ")) {
    const [code, want] = pair.split(" ");
    const keys = [...code.replace("␣", "")].map(c => c);
    const tone = code.endsWith("␣") ? "" : keys.pop();
    eq(code + JSON.stringify(o), dec(keys, tone, o), want);
  }

eq("sentence no spaces after tones", typed("tki dag hocjtvgsvvtj.", M4), "tôi đang học tiếng việt.");
eq("Binh An", typed("Bihf Yan ", M4), "Bình An ");
eq("reopen after tone", typed("cos<f", M4), "cò·");
eq("punct ends", typed("kk. kkg.", M4), "khô. không.");
eq("raw when no word", typed("Bwk ", M4), "Bwk ");
eq("caps", typed("CS K ", M5), "CÓ Không ");
eq("pending + digit", typed("cos1", M4), "có 1");
eq("Telex one word", typed("Kroong kkg ", M4, [0]), "Krông không ");
eq("ctrl keeps raw keys", typed("te", M4, [2]) , "te");
eq("preedit steps", [typed("k", M4), typed("kk", M4), typed("kkg", M4), typed("y", M4)].join(" "), "[kh] [khô] [không] [y]");
eq("preedit of oo", [typed("ka", M4), typed("koo", M4)].join(" "), "[kha] [khoo]");
eq("no oo for ô", dec([..."koog"], "", M4), null);
eq("encode", JSON.stringify(enc("người", M5)), JSON.stringify([{ code: "ef", level: 2 }, { code: "enif", level: 1 }]));
eq("encode y", enc("lý", MY).map(x => x.code).join(), "lis");
eq("encode kể keeps c", enc("kể", M4).map(x => x.code).join(), "cdr");
eq("encode gì", enc("gì", M4).map(x => x.code).join(), "j␣,jf,jif");
eq("type gì", typed("Laf j ", M4), "Là gì ");
eq("old style", dec(["h", "h"], "f", { old: true, layout: "mem" }), "hòa");
eq("mem sentence", typed("Tki dag hocjtvgsVvtj", M4), "Tôi đang học tiếng Việt·");
eq("mem reopen", typed("kkg <<<", M4), "[khô]");

// Dropping the final (the old level 4) is gone, also for a browser that saved the switch on.
const OLD7 = { l5: true, lg: true, l6: true, layout: "mem" };
eq("no dropped final: chuyện", dec([..."ac"], "j", OLD7), null);
eq("no dropped final: các has full and combined codes only", enc("các", OLD7).map(x => x.level).join(), "3,1");
// Hints: every suggested key must lead to its example word: one of its codes (main or alias) starts with what was typed plus that key.
for (const layout of ["mem"])
  for (const pre of ["", "e", "ea", "v", "vv", "kk", "o", "on", "d", "y", "id", "u", "q", "qd", "ba", "te", "bo", "boo"]) {
    const L = BiAn.LAYOUTS[layout], o = { layout };
    for (const x of L.next([...pre], o)) {
      const base = BiAn.strip(x.example), lead = pre + x.key;
      const ok = Object.entries(L.CODE2BASE).some(([c, b]) => b === base && c.startsWith(lead));
      eq(`${layout} hint ${pre}+${x.key} ${x.example}`, ok, true);
    }
  }
eq("mem hint ng+a: y gives ngày, listed first", BiAn.LAYOUTS.mem.next([..."ea"], M4).map(x => x.key + "=" + x.example)[0], "y=ngày");
// Every drill word must be typeable with its lesson's switches, and must come back when typed with its shortest code.
const tpl = fs.readFileSync(here + "template.html", "utf8");
const drills = [...tpl.matchAll(/data-lv="(\d)" data-words="([^"]+)"( data-sp="1")?/g)].map(m => [+m[1], m[2].split(" "), !!m[3]]);
const sents = DATA.sent.flatMap(([, list]) => list.map(s => [1, s.split(" ")]));
const lessonPhrases = tpl.match(/data-words="([^"]+)" data-phrases="([^"]+)"/);
eq("phrase lesson lists the same words twice", lessonPhrases[2].split("|").join(" "), lessonPhrases[1]);
for (const p of lessonPhrases[2].split("|")) {
  const c = Object.entries(BiAn.LAYOUTS.mem.PHRASE).find(([, w]) => w === p)?.[0];
  eq(`lesson phrase ${p}`, c && typed(c + ";", { ...G6, l7: true }), p + "·");
}
eq("found 8 lessons and the sentences", drills.length === 8 && sents.length >= 12, true);
eq("one lesson drills every double-space word", drills.filter(d => d[2]).map(d => d[1].slice().sort().join()).join("|"), Object.values(BiAn.LAYOUTS.mem.AGAIN).sort().join());
for (const [lv, words, sp] of [...drills, ...sents])
  for (const raw of words) {
    const w = raw.replace(/[.,!?]/g, "");
   for (const layout of ["mem"]) {
    const o = { l5: lv >= 2, sp: !!sp, lg: lv >= 3, layout };
    const c = enc(w, o);
    if (!c.length) { eq(layout + ": no code for " + w, "", "code"); continue; }
    const best = c.reduce((a, x) => x.code.length < a.code.length ? x : a).code;
    if (sp) eq(`${w} uses double space`, best.endsWith("␣␣"), true);
    const out = typed(best.replace(/␣/g, " "), o).replace(/[·\s]$/, "");
    eq(`${layout}: type ${best} for ${w}`, out.toLowerCase(), w.toLowerCase());
   }
  }
// Level 4: onset keys then ";" type a fixed phrase. Words show as they are typed; only the phrase key changes them.
const P7 = { ...G6, l7: true };
for (const [keys, want] of [["on;", "thế nào"], ["caj;", "có chuyện gì"], ["ajv;", "chuyện gì vậy"], ["aj;", "chuyện gì"],
  ["tcd;", "tất cả đều"], ["bco;", "bạn có thể"], ["Kbj;", "Không bao giờ"]])
  eq(`phrase ${keys}`, typed(keys, P7), want + "·");
let badPhrase = [];
for (const [c, p] of Object.entries(BiAn.LAYOUTS.mem.PHRASE)) if (typed(c + ";", P7) !== p + "·") badPhrase.push(c);
eq("all phrases type", badPhrase.join(" "), "");
for (const keys of ["caj ", "aj ", "kkd ", "dnb ", "lsd ", "kbjo ", "ajvb ", "bjs ", "on "])
  eq(`no phrase key types as before: ${keys}`, typed(keys, P7), typed(keys, G6));
for (const [keys, want] of [["dj", "được·"], ["dj;", "đơn giản·"], ["dj;<", "được;"], ["kkg;", "không;"], ["kkg;<", "không"], ["qq;", "qq;"],
  ["cosdj;", "có đơn giản·"], ["Dj;", "Đơn giản·"], ["dj ;", "được ;"], ["dj;on;", "đơn giản thế nào·"], ["dj;l<<", "được;"]])
  eq(`phrase key ${keys}`, typed(keys, P7), want);
eq("ctrl after a phrase", typed("dj;", P7, [3]), "được;");
eq("; with nothing typed is a mark", typed("on;;", P7), "thế nào;");
eq("phrase off: ; ends the word", typed("on;", G6), typed("on", G6).replace(/\[.*\]$/, "") + typed("on ", G6).trim() + ";");
// Double space: onset key, space, space swaps in that key's second word; needs the shortcut switch.
const S5 = { ...M5, sp: true };
eq("again l", typed("l  ", S5), "làm ");
eq("again y", typed("y  ", S5), "anh ");
eq("again cap", typed("L  ", S5), "Làm ");
eq("again once: third space is a space", typed("l   ", S5), "làm  ");
eq("again off", typed("l  ", M5), typed("l ", M5) + " ");
eq("again needs shortcuts", typed("l  ", { ...M4, sp: true }), typed("l ", M4) + " ");
eq("again not after a full word", typed("tki  ", S5), "tôi  ");
eq("again not after a tone end", typed("cs ", S5), "có ");
eq("again reopen", typed("l  <<", S5), "[l]");
eq("again all type", Object.entries(BiAn.LAYOUTS.mem.AGAIN).filter(([k, w]) => typed(k + "  ", S5) !== w + " ").join(), "");
eq("again encode", enc("làm", S5).map(x => x.code).join(), "l␣␣,lamf");
{ const e = new BiAn.Editor(S5); for (const k of "l  ") e.key(k); eq("again counts", e.done + "/" + e.words, "3/1"); }
// Capital letter at a sentence start.
const C4 = { ...M4, cap: true };
eq("cap first word", typed("ban ban ", C4), "Ban ban ");
eq("cap after a full stop", typed("ban. ban? ban ", C4), "Ban. Ban? Ban ");
eq("cap after a new line", typed("ban\nban ", C4), "Ban\nBan ");
eq("cap off", typed("ban ", M4), "ban ");
eq("cap leaves raw keys", typed("qqq ", C4), "qqq ");
{ const e = new BiAn.Editor(P7); for (const k of "caj;") e.key(k); eq("phrase counts its words", e.done + "/" + e.words, "4/3");
  e.key("Backspace"); eq("a phrase taken back uncounts its words", e.words, 1); }
eq("cap phrase", typed("on;", { ...P7, cap: true }), "Thế nào·");
// English words: told apart at the space; Ctrl switches the word just typed between Vietnamese and the raw keys.
const E6 = { ...P7, sp: true, eng: true };
const tap = (keys, o) => { const e = new BiAn.Editor(o); for (const k of keys) k === "^" ? e.ctrlTap() : e.key(k === "<" ? "Backspace" : k); return e.text + (e.pending ? "·" : "") + (e.telex ? "[Telex]" : "") + (e.keys.length ? "[" + e.keys.join("") + "]" : ""); };
for (const [keys, want] of [["test ", "test "], ["code ", "code "], ["Test, ", "Test, "], ["up\n", "up\n"], ["cosgame ", "có game "], ["cosconcerto ", "có concerto "]])
  eq(`english auto ${keys}`, tap(keys, E6), want);
eq("english off", tap("test ", { ...E6, eng: false }), "té tôi ");
for (const keys of ["of ", "vs ", "cos ", "on;", "tesmu "]) eq(`english leaves Vietnamese ${keys}`, tap(keys, E6), tap(keys, { ...E6, eng: false }));
eq("ctrl to raw", tap("of^ ", E6), "of ");
eq("ctrl twice is Vietnamese again", tap("of^^", E6), "thì·");
eq("ctrl keeps the word before", tap("cosof^", E6), "có of");
eq("ctrl in the last key", tap("test^", E6), "test");
eq("ctrl undoes the switch after the space", tap("test ^", E6), "té tôi ");
eq("ctrl undoes the switch, then English again", tap("test ^^", E6), "test ");
eq("ctrl after backspacing the space", tap("of <^", E6), "of");
eq("ctrl after a space is still Telex", tap("cs ^kroong ", E6), "có krông ");
eq("ctrl on a phrase", tap("on;^", E6), "thưa;");
eq("a Vietnamese word reopened by hand is left alone", tap("cos <<", E6), tap("cos <<", { ...E6, eng: false }));
eq("a letter of an English word retyped", tap("test <<t ", E6), "test ");
eq("an English word made longer", tap("test <s ", E6), "tests ");
eq("an English word deleted whole", tap("test <<<<<of ", E6), "thì ");
eq("english cap", tap("test. game ", { ...E6, cap: true }), "Test. Game ");
{ const e = new BiAn.Editor(E6); for (const k of "test ") e.key(k); eq("english counts words", e.words, 1); e.ctrlTap(); const w = e.words; e.ctrlTap(); eq("switching back restores the count", `${w} ${e.words}`, "2 1"); }
// A word ended without its tone key: mended when one word is far ahead, on the free pad only.
const F4 = { ...M4, eng: true, fix: true };
for (const [keys, want] of [["mkt ", "một "], ["cac ", "các "], ["rki ", "rồi "], ["dnc.", "được."], ["Mkt ", "Một "], ["cosmkt ", "có một "],
  ["mkt ^", "mkt "], ["mkt ^^", "một "], ["mkt <^", "mkt"], ["cac <<j", "cạc·"]])
  eq(`mend ${keys}`, tap(keys, F4), want);
for (const [why, keys] of [["a close call", "hvu "], ["two keys", "vn "], ["English", "set "], ["a name", "ban Jim "], ["capitals", "BQT "]])
  eq(`mend leaves ${why}`, tap(keys, F4), keys);
eq("mend leaves a word nobody uses", tap("aht git ", F4), "aht git ");
eq("a second ctrl brings back a word still being typed", tap("vvt^^j ", F4), "việt ");
eq("ctrl, then more keys", tap("vvt^ ^Kroong ", F4), "vvt Krông ");
for (const k of ['"', "'", "/", "-", "(", "”"]) eq(`no space before ${k}`, tap("cos" + k, F4), "có" + k);
eq("quoted word", tap('"cos" ', F4), '"có" ');
for (const s of ["cos.com ", "a@com ", "cos/git "]) eq(`mend leaves an address ${s}`, tap(s, F4).slice(-4), s.slice(-4));
for (const old of [false, true]) eq(`every word stays Vietnamese, old=${old}`, DATA.dict.split(" ").filter(w => (DATA.freq[w] || 0) > 20 && /[ou][aey]$/.test(w.normalize("NFD").replace(/[\u0300-\u036f]/g, "")))
  .flatMap(w => enc(w, { ...M4, old: true }).slice(0, 1).map(x => x.code.replace("␣", " "))).filter(k => tap(k + (k.endsWith(" ") ? "" : " "), { ...F4, old }) !== tap(k + (k.endsWith(" ") ? "" : " "), { ...F4, old, eng: false })).join(), "");
eq("a close call stays Vietnamese", tap("on hax ", F4), "thưa hã ".replace("hã", tap("hax ", { ...F4, eng: false }).trim()));
eq("mend off", tap("mkt ", { ...F4, fix: false }), "mkt ");
{ const e = new BiAn.Editor(F4); for (const k of "mkt ") e.key(k); eq("mend counts", e.done + "/" + e.words, "4/1"); }
eq("mend never changes a full code", DATA.dict.split(" ").filter(w => { const c = enc(w, M4).map(x => x.code.replace("␣", " ")); return c.some(k => tap(k, F4) !== tap(k, { ...F4, fix: false })); }).join(), "");
// The four vowels that changed keys, and abbreviations with đ.
eq("ô ơ oe oă", typed("mktjmgisklrhpcj", M4), "một mới khoẻ hoặc·");
for (const [keys, want] of [["ddk ", "đk "], ["DDK ", "ĐK "], ["ddky ", "đky "], ["cosddk ", "có đk "], ["sddt.", "sđt."], ["ddt ", "đt "], ["ddk <", "đk"],
  ["ddk ^", "đk [Telex]"], ["hdd ", "hdd "], ["ddm ", "đêm "], ["ddn ", "đến "]]) eq(`abbreviation ${keys}`, tap(keys, F4), want);
console.log(`${n - bad}/${n} passed`);
process.exit(bad ? 1 : 0);
