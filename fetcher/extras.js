// Επιπλέον λειτουργίες της εφαρμογής (χωρίς δικτυακές κλήσεις, δουλεύει σε Node και σε browser):
//   «Το γράφουν N site»          -> counts:   { id είδησης: πόσα site την έγραψαν }
//   Θερμόμετρο μεταγραφών        -> rumours:  φήμες μεταγραφών, όσο περισσότερα site τόσο «καυτότερες»
//   «Σε 60''»                    -> morning:  τα 10 θέματα του τελευταίου 24ώρου που έγραψαν τα περισσότερα site
//   «Σήμερα στην TV»             -> tv:       ποιο ματς, τι ώρα, σε ποιο κανάλι (από τα άρθρα «αθλητικές μεταδόσεις»)
//   «Δύο όψεις»                  -> derbies:  τι γράφουν τα site κάθε ομάδας για τον αντίπαλο
import { normalize, classify } from "./sports.js";
import { clean } from "./parse.js";

const plain = (s) => normalize(s).replace(/[’'΄`‘]/g, "");
const count = (st) => (st.a || st.s || []).length;

// Άρθρα με το πρόγραμμα της TV: δεν είναι «θέμα» για το πρωινό ή τις φήμες
const TV_TITLE = /μεταδοσεισ|τηλεοπτικο προγραμμα|που θα δειτε|τι θα δειτε/;

// Λέξεις που δείχνουν μεταγραφικό σενάριο (σε κανονικοποιημένο τίτλο: πεζά, χωρίς τόνους, σ αντί για ς)
const RUMOUR = /μεταγραφ|ενδιαφερ|προταση|προτασ|συμφωνι|κλεινει|κλεισιμο|υπογραφ|υπογραφει|δανεισμ|στοχοσ|στοχαστρ|φλερτ|κοντα σε|πλησιαζει|διαπραγματ|ρητρα|αποκτηση|θελει τον|θελει να φερει|ζηταει τον|transfer/;
export const isRumour = (title) => RUMOUR.test(plain(title)) && !TV_TITLE.test(plain(title));

function storyCard(st) {
  return { id: st.id, title: st.h, url: st.u, source: (st.s || [])[0], image: st.im || null,
    sport: st.sp, teams: st.tm && st.tm.length ? st.tm : undefined, n: count(st), t: new Date(st.t).toISOString() };
}

// stories: οι ειδήσεις 36 ωρών από το state (βλ. dedup.js)
export function storyExtras(stories, now = Date.now()) {
  const counts = {};
  for (const st of stories) if (count(st) >= 2) counts[st.id] = count(st);

  const withTitle = stories.filter((st) => st.h && st.u);
  const rumours = withTitle
    .filter((st) => isRumour(st.h))
    .sort((a, b) => count(b) - count(a) || b.t - a.t)
    .slice(0, 40)
    .map(storyCard);

  const morning = withTitle
    .filter((st) => now - st.t < 24 * 3600e3 && count(st) >= 2 && !TV_TITLE.test(plain(st.h)))
    .sort((a, b) => count(b) - count(a) || b.t - a.t)
    .slice(0, 10)
    .map(storyCard);

  return { counts, rumours, morning };
}

/* ------------------------------------------------------------------ */
/* Σήμερα στην TV                                                      */
/* ------------------------------------------------------------------ */

// Ημερομηνία Ελλάδας: { day:5, month:12, iso:"2026-12-05" }
export function athensDate(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Athens", year: "numeric", month: "2-digit", day: "2-digit" })
    .formatToParts(d).map((x) => [x.type, x.value]));
  return { day: +p.day, month: +p.month, iso: `${p.year}-${p.month}-${p.day}` };
}

// Πηγές με τη σειρά που προτιμάμε (έχουν καθαρή μορφή «ώρα κανάλι αγώνας διοργάνωση»)
const TV_PREF = ["in.gr", "SportDay", "Enwsi.gr"];

// Από όλες τις ειδήσεις των feeds: τα σημερινά άρθρα «αθλητικές μεταδόσεις», το καλύτερο πρώτο
export function tvArticles(items, now = Date.now()) {
  const today = athensDate(new Date(now));
  const out = items.filter((it) => {
    const t = plain(it.title);
    if (!/μεταδοσεισ/.test(t) || !/(αθλητικ|τηλεοπτικ|ημερασ|σημερα|που θα δειτε)/.test(t)) return false;
    const dm = t.match(/(\d{1,2})\s*\/\s*(\d{1,2})/);
    if (dm) return +dm[1] === today.day && +dm[2] === today.month;
    return now - it.date < 20 * 3600e3 && athensDate(new Date(it.date)).iso === today.iso;
  });
  const rank = (it) => { const i = TV_PREF.findIndex((p) => it.feed.name.startsWith(p)); return i < 0 ? 9 : i; };
  return out.sort((a, b) => rank(a) - rank(b) || b.date - a.date);
}

const CHANNEL = new RegExp("^(" + [
  "ΣΚΑΪ-ΣΠΟΡ FM TV ?\\d", "ΣΚΑΙ-ΣΠΟΡ FM TV ?\\d", "ΣΠΟΡ FM TV ?\\d",
  "Novasports (?:Premier League|Extra \\d|\\dHD|\\d HD|Start|Prime|Pro|News)", "Novasports",
  "Magenta Sport \\d+(?: League)?", "Cosmote Sport \\d+(?: HD)?",
  "ΕΡΤ ?\\d? ?ΣΠΟΡ(?: HD)?", "ΕΡΤ\\d", "ERT ?SPORTS?(?: HD)?", "ERTFLIX", "ΕΡΤFLIX",
  "ΑΝΤ1\\+?", "ANT1\\+?", "ΣΚΑΪ", "ΣΚΑΙ", "Alpha", "Open", "Star", "Mega", "Eurosport \\d", "DAZN",
  "Vodafone TV", "Action 24", "YouTube(?: [A-Za-zΑ-Ωα-ω.]+)?",
].join("|") + ")\\s+", "iu");

const NOT_OURS = /\b(ATP|WTA|Formula|F1|Grand Prix|UFC|Oktagon|MotoGP|Moto2|Moto3|NFL|NHL|MLB|Golf|Snooker|Darts|Rally)\b|Τένις|Μηχανοκίνητα|Πολεμικ|Στίβος|Κολύμβηση|Ποδηλασία/i;
const COMP_WORD = new Set(["πολο", "βολει", "χαντμπολ", "μπασκετ", "ποδοσφαιρο", "α1", "α2", "ανδρων", "γυναικων", "κυπελλο", "λιγκ", "σουπερ", "πρωταθλημα"]);
const hasGreek = (w) => /\p{Script=Greek}/u.test(w);

function tvSport(text) {
  const t = plain(text);
  if (/gbl|euroleague|eurocup|nba\b|basket|μπασκετ|bcl\b|fiba/.test(t)) return "basket";
  if (/volley|βολει/.test(t)) return "volley";
  if (/πολο|polo|waterpolo/.test(t)) return "polo";
  if (/handball|χαντμπολ/.test(t)) return "handball";
  return "football";
}

// Μία γραμμή, π.χ. «14:30 Novasports Premier League Τσέλσι – Λίβερπουλ Premier League»
// ή «13:00 Ελλάς Σύρου – Αστέρας Β’, ΕΡΤ2 Σπορ»
export function parseTVLine(line) {
  const m = line.match(/^(\d{1,2})[:.](\d{2})\s*[-–:]?\s+(.+)$/);
  if (!m || +m[1] > 23) return null;
  const time = m[1].padStart(2, "0") + ":" + m[2];
  let rest = m[3].trim();
  if (NOT_OURS.test(rest)) return null;
  let ch = "";
  const c = rest.match(CHANNEL);
  if (c) { ch = c[1]; rest = rest.slice(c[0].length); }
  else {
    const k = rest.lastIndexOf(",");
    if (k > 0) { ch = rest.slice(k + 1).trim(); rest = rest.slice(0, k).trim(); }
  }
  if (!ch || ch.length > 30) return null;
  ch = ch.replace(/^(Magenta Sport \d+) League$/, "$1");
  const parts = rest.split(/\s+[–—-]\s+/);
  if (parts.length !== 2) return null;
  // αριστερά: γηπεδούχος (χωρίς αγγλικές λέξεις στην αρχή, π.χ. «League Ρασίνγκ»)
  const home = parts[0].replace(/^(?:[A-Za-z0-9]+\s+)+(?=\p{Script=Greek})/u, "").trim();
  // δεξιά: φιλοξενούμενος και μετά η διοργάνωση
  const words = parts[1].trim().split(/\s+/);
  let i = 0;
  while (i < words.length && (i === 0 || (hasGreek(words[i]) && !COMP_WORD.has(plain(words[i]))))) i++;
  const away = words.slice(0, i).join(" ").replace(/[,.]$/, "");
  const comp = words.slice(i).join(" ");
  if (!home || !away || home.length > 45 || away.length > 45) return null;
  const sport = tvSport(comp + " " + ch + " " + rest);
  const c2 = classify({ title: home + " – " + away, tags: [], text: "", link: "" }, {});
  return { time, ch, home, away, comp: comp || undefined, sport, teams: c2 && c2.teams.length ? c2.teams : undefined };
}

// Σελίδα άρθρου -> γραμμές προγράμματος
export function parseTV(html) {
  const blocks = (html.match(/<(p|li|h[2-4])[\s>][\s\S]*?<\/\1>/gi) || [])
    .flatMap((b) => b.split(/<br\s*\/?>/i))
    .map((b) => clean(b));
  const rows = [], seen = new Set();
  for (const b of blocks) {
    const r = parseTVLine(b);
    if (!r) continue;
    const key = r.time + r.home + r.away;
    if (seen.has(key)) continue;
    seen.add(key);
    rows.push(r);
  }
  return rows.sort((a, b) => a.time.localeCompare(b.time));
}

/* ------------------------------------------------------------------ */
/* Δύο όψεις: ντέρμπι μεταξύ ομάδων που έχουν δικά τους site            */
/* ------------------------------------------------------------------ */
// teamFiles: { id ομάδας: [reels του data/team/<id>.json] }, siteTeams: ομάδες με site
export function buildDerbies(teamFiles, siteTeams, now = Date.now(), hours = 48) {
  const recent = (r) => now - Date.parse(r.published) < hours * 3600e3;
  const about = (a, b) => (teamFiles[a] || []).filter((r) => r.teamSite === a && r.teams && r.teams.includes(b) && recent(r));
  const card = (r) => ({ id: r.id, title: r.title, url: r.url, source: r.source, image: r.image, sport: r.sport, published: r.published });
  const out = [];
  const ids = [...siteTeams];
  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      const A = about(ids[i], ids[j]), B = about(ids[j], ids[i]);
      if (!A.length || !B.length) continue;
      const latest = [...A, ...B].map((r) => r.published).sort().pop();
      out.push({ a: ids[i], b: ids[j], A: A.slice(0, 4).map(card), B: B.slice(0, 4).map(card), t: latest, n: A.length + B.length });
    }
  }
  return out.sort((x, y) => y.n - x.n || y.t.localeCompare(x.t)).slice(0, 8);
}
