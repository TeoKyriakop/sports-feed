// Ίδια είδηση από πολλά site: τη δείχνουμε το πολύ MAX_SAME φορές (από διαφορετικά site).
// Δύο τίτλοι θεωρούνται ίδια είδηση όταν μοιράζονται αρκετές «ρίζες» λέξεων,
// είναι για το ίδιο άθλημα και δεν αφορούν εντελώς διαφορετικές ομάδες.
// Δουλεύει σε Node και σε browser.
import { normalize } from "./sports.js";

export const MAX_SAME = 2;        // πόσες φορές το πολύ εμφανίζεται η ίδια είδηση (γενικά site)
export const MAX_TEAM_SITE = 1;   // + πόσες φορές από site ομάδων (φαίνονται μόνο στη ροή της ομάδας)
export const STORY_HOURS = 36;    // πόσες ώρες θυμόμαστε μια είδηση

const STOP = new Set((
  "και για του τησ την των τον τουσ τισ στο στη στην στον στα στισ στουσ στησ στου στων απο που πωσ οτι " +
  "μετα πριν ενα μια ενασ μιασ θα να δεν μην ειναι ηταν εχει εχουν ειχε ολα ολοι ολεσ αυτο αυτη αυτοσ " +
  "πολυ πιο ακομα ακομη τωρα σημερα αυριο χθεσ εδω εκει ποιοσ ποια ποιο ποιοι ποιεσ γιατι οταν μεχρι " +
  "κατα μεσα εξω πανω κατω μαζι χωρισ μονο ομωσ αλλα αλλη αλλο ειπε λεει δηλωσε δηλωσεισ αποκαλυψη " +
  "επι προσ κοντρα ενοψει εναντιον κανενα κανεναν τι ωρα καναλι ματσ " +
  "βιντεο video vids vid pic pics photos φωτο φωτογραφιεσ live update νεα νεο νεοσ τελικα επισημο επισημα " +
  "the and for with from").split(" "));

// Ρίζες λέξεων του τίτλου (οι 5 πρώτοι χαρακτήρες, ώστε «Ολυμπιακός» = «Ολυμπιακού»)
export function signature(title) {
  const words = normalize(title).split(/[^\p{L}\p{N}]+/u);
  const out = new Set();
  for (const w of words) {
    if (!w || STOP.has(w)) continue;
    if (/^\d+$/.test(w)) { out.add(w); continue; }   // σκορ, ημερομηνίες, ποσά
    if (w.length < 3) continue;
    out.add(w.slice(0, 5));
  }
  return [...out];
}

// Ρίζες που εμφανίζονται σε πάρα πολλούς τίτλους (ονόματα μεγάλων ομάδων, «league» κ.λπ.)
// μετράνε μισές, γιατί από μόνες τους δεν δείχνουν ότι πρόκειται για την ίδια είδηση.
export function commonStems(titles) {
  const df = new Map();
  for (const t of titles) for (const s of signature(t)) df.set(s, (df.get(s) || 0) + 1);
  const limit = Math.max(6, titles.length * 0.02);
  return new Set([...df].filter(([, n]) => n >= limit).map(([s]) => s));
}

export function sameStory(a, b, common = new Set()) {
  const B = new Set(b);
  let shared = 0;
  for (const x of a) if (B.has(x)) shared += common.has(x) ? 0.5 : 1;
  const small = Math.min(a.length, b.length);
  if (!small) return false;
  const ratio = shared / small;
  return (shared >= 3 && ratio >= 0.5) || (shared >= 2 && small <= 3 && ratio >= 0.67);
}

const disjoint = (a, b) => a.length && b.length && !a.some((x) => b.includes(x));

// stories: [{ id, k:[ρίζες], sp:άθλημα, tm:[ομάδες], n:γενικά site, tn:site ομάδων, s:[πηγές που δείχνουμε],
//             a:[όλες οι πηγές], h:τίτλος, u:σύνδεσμος, im:εικόνα, t:χρόνος }]
// item: { id, title, feed, sport, teams }
// Επιστρέφει { keep:boolean, story:id }
export function checkStory(stories, item, now = Date.now(), common) {
  const sig = signature(item.title);
  const src = item.feed.name;
  const teamSite = !!item.feed.team;
  for (const st of stories) {
    if (st.sp && item.sport && st.sp !== item.sport) continue;
    if (disjoint(st.tm || [], item.teams || [])) continue;
    if (!sameStory(sig, st.k, common)) continue;
    // a: όλα τα site που έγραψαν την είδηση (και όσα δεν δείχνουμε), για το «Το γράφουν N site»
    if (!st.a) st.a = [...st.s];
    if (!st.a.includes(src)) st.a.push(src);
    if (st.s.includes(src)) return { keep: false, story: st.id };
    if (teamSite) {
      if ((st.tn || 0) >= MAX_TEAM_SITE) return { keep: false, story: st.id };
      st.tn = (st.tn || 0) + 1;
    } else {
      if (st.n >= MAX_SAME) return { keep: false, story: st.id };
      st.n++;
    }
    st.s.push(src);
    return { keep: true, story: st.id };
  }
  // h, u: τίτλος και σύνδεσμος της πρώτης δημοσίευσης (για το «πρωινό» και τις φήμες)
  stories.push({ id: item.id, k: sig, sp: item.sport, tm: item.teams || [], n: teamSite ? 0 : 1, tn: teamSite ? 1 : 0,
    s: [src], a: [src], h: item.title, u: item.link, t: now });
  return { keep: true, story: item.id };
}

export function pruneStories(stories, now = Date.now()) {
  return stories.filter((s) => now - s.t < STORY_HOURS * 3600e3);
}
