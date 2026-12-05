// Επιλογή νέων ειδήσεων: κατάταξη σε άθλημα/ομάδες και αφαίρεση επαναλήψεων.
// Δεν κάνει δικτυακές κλήσεις, για να ελέγχεται εύκολα (Node και browser).
import { classify } from "./sports.js";
import { checkStory, pruneStories, commonStems } from "./dedup.js";

// items: όλες οι ειδήσεις από όλα τα feeds (από το parseFeed)
// state: { seen:[id…], stories:[…] } – αλλάζει επί τόπου
// debug (προαιρετικό): { dropped:[], repeats:[] } για έλεγχο
// Επιστρέφει τις νέες ειδήσεις, νεότερη πρώτη
export function selectNew(items, state, now = Date.now(), debug = null) {
  const seen = new Set(state.seen || []);
  state.stories = pruneStories(state.stories || [], now);
  const stats = { checked: 0, dropped: 0, repeats: 0 };

  const candidates = items.filter((it) => it.link && it.title);
  const common = commonStems(candidates.map((it) => it.title));
  // Πρώτα τα γενικά site και μετά τα site ομάδων. Σε κάθε ομάδα, από την παλαιότερη
  // στη νεότερη: η πρώτη δημοσίευση μιας είδησης «κερδίζει».
  const order = (it) => (it.feed.team ? 1 : 0);
  candidates.sort((a, b) => order(a) - order(b) || a.date - b.date);

  const fresh = [];
  for (const it of candidates) {
    if (seen.has(it.id)) continue;
    seen.add(it.id); // και τα απορριφθέντα, για να μην ξαναελεγχθούν
    stats.checked++;
    const c = classify(it, it.feed);
    if (!c) { stats.dropped++; debug?.dropped.push(it); continue; }
    const st = checkStory(state.stories, { ...it, ...c }, now, common);
    if (!st.keep) { stats.repeats++; debug?.repeats.push({ it, story: st.story }); continue; }
    fresh.push({ ...it, ...c, story: st.story });
  }
  state.seen = [...seen];
  fresh.sort((a, b) => b.date - a.date);
  return { fresh, stats };
}

// Μορφή μιας είδησης όπως τη διαβάζει η εφαρμογή
export function toReel(it) {
  return {
    id: it.id,
    sport: it.sport,
    teams: it.teams.length ? it.teams : undefined,
    w: it.w,
    story: it.story !== it.id ? it.story : undefined,
    // ειδήσεις από site ομάδας: μόνο στη ροή της ομάδας
    teamSite: it.feed.team || undefined,
    source: it.feed.name,
    url: it.link,
    image: it.image || null,
    title: it.title,
    excerpt: it.excerpt,
    summary: it.summary && it.summary.length > (it.excerpt || "").length + 40 ? it.summary : undefined,
    published: new Date(it.date).toISOString(),
  };
}
