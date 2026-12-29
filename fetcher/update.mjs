// SPORTS FEED – συλλογή αθλητικών ειδήσεων (χωρίς AI)
// Τρέχει κάθε 30 λεπτά στο GitHub Actions: διαβάζει τα RSS των αθλητικών site, κατατάσσει
// τις ειδήσεις σε άθλημα και ομάδες, αφαιρεί τις επαναλήψεις και γράφει αρχεία JSON
// που δημοσιεύονται στο GitHub Pages.
//
// Χρήση:  node fetcher/update.mjs <φάκελος-εξόδου>
// Γράφει:
//   data/index.json            -> { updated, chunks:[…] } τα «πακέτα» ειδήσεων, νεότερο πρώτο
//   data/c/<πακέτο>.json       -> οι ειδήσεις κάθε εκτέλεσης (π.χ. 2026-12-05T10-30)
//   data/sport/<άθλημα>.json   -> οι πιο πρόσφατες ειδήσεις κάθε αθλήματος
//   data/team/<ομάδα>.json     -> οι πιο πρόσφατες ειδήσεις κάθε ομάδας
//   data/extras.json           -> «Το γράφουν N site», φήμες μεταγραφών, «Σε 60''», TV σήμερα, «Δύο όψεις»
//   data/state.json            -> ό,τι χρειάζεται η επόμενη εκτέλεση (ελεγμένοι σύνδεσμοι, ειδήσεις 36 ωρών)

import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { FEEDS } from "./feeds.js";
import { SPORT_IDS, TEAMS, isTennis } from "./sports.js";
import { selectNew, toReel } from "./build.js";
import { parseFeed, decode, clean, pageSummary } from "./parse.js";
import { storyExtras, tvArticles, parseTV, buildDerbies, athensDate } from "./extras.js";

const KEEP_DAYS = 14;       // ημέρες αρχείου
const SEEN_LIMIT = 15000;   // μνήμη συνδέσμων για να μη διπλο-εμφανίζονται ειδήσεις
const SPORT_LIMIT = 300;    // ειδήσεις ανά άθλημα
const TEAM_LIMIT = 150;     // ειδήσεις ανά ομάδα
const PAGE_LIMIT = 200;     // πόσες σελίδες ανοίγει ανά εκτέλεση (για εικόνα και περίληψη)
const EXCERPT = 220;        // μήκος αποσπάσματος (χαρακτήρες)
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

const out = process.argv[2] || "site";
const dataDir = join(out, "data");

async function readJSON(file, fallback) {
  try { return JSON.parse(await readFile(file, "utf8")); } catch { return fallback; }
}
const writeJSON = (file, data) => writeFile(file, JSON.stringify(data));
// Όνομα πακέτου σε ώρα Ελλάδας, π.χ. 2026-12-05T10-30
function chunkName(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Athens", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(d).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}-${p.minute}`;
}

async function main() {
  for (const d of ["c", "sport", "team"]) await mkdir(join(dataDir, d), { recursive: true });
  await writeFile(join(out, ".nojekyll"), "");

  const state = await readJSON(join(dataDir, "state.json"), { seen: [], stories: [] });

  const results = await Promise.allSettled(FEEDS.map(fetchFeed));
  const failed = [];
  const items = [];
  results.forEach((r, i) => (r.status === "fulfilled" ? items.push(...r.value) : failed.push(`${FEEDS[i].name} (${FEEDS[i].url}): ${r.reason?.message}`)));

  const { fresh, stats } = selectNew(items, state);

  // Όπου το RSS δεν έχει εικόνα ή αρκετό κείμενο, ανοίγουμε τη σελίδα της είδησης
  const needPage = fresh.filter((it) => !it.image || it.summary.length < 300).slice(0, PAGE_LIMIT);
  await pool(needPage, 10, async (it) => {
    const page = await fetchPage(it.link);
    if (!page) return;
    if (!it.image) it.image = page.image;
    if (page.summary.length > it.summary.length) it.summary = page.summary;
    // κάποια feeds κόβουν τον τίτλο: κρατάμε τον πλήρη από τη σελίδα
    if (page.title && page.title.length > it.title.length && page.title.startsWith(it.title.slice(0, 25))) it.title = page.title;
  });

  const reels = fresh.map(toReel);
  // Οι ειδήσεις των site ομάδων μπαίνουν μόνο στα αρχεία των ομάδων
  const general = reels.filter((r) => !r.teamSite);
  const index = await readJSON(join(dataDir, "index.json"), { chunks: [] });

  if (general.length) {
    const name = chunkName();
    const file = join(dataDir, "c", name + ".json");
    const existing = await readJSON(file, []);
    await writeJSON(file, [...general, ...existing]);
    index.chunks = [name, ...index.chunks.filter((c) => c !== name)];
  }
  if (reels.length) {
    // Αρχεία ανά άθλημα και ανά ομάδα (μόνο όσα άλλαξαν)
    for (const s of SPORT_IDS) {
      const mine = general.filter((r) => r.sport === s);
      if (!mine.length) continue;
      const f = join(dataDir, "sport", s + ".json");
      await writeJSON(f, [...mine, ...(await readJSON(f, []))].slice(0, SPORT_LIMIT));
    }
    for (const t of TEAMS) {
      // Ένα site ομάδας εμφανίζεται μόνο στη δική του ομάδα (όχι π.χ. site του Ολυμπιακού στην ΑΕΚ)
      const mine = reels.filter((r) => (r.teamSite ? r.teamSite === t.id : r.teams && r.teams.includes(t.id)));
      if (!mine.length) continue;
      const f = join(dataDir, "team", t.id + ".json");
      await writeJSON(f, [...mine, ...(await readJSON(f, []))].slice(0, TEAM_LIMIT));
    }
  }

  // Τένις που είχε μπει παλιότερα στο βόλεϊ: αφαιρείται και από το αρχείο
  for (const f of [join(dataDir, "sport", "volley.json"), ...index.chunks.map((c) => join(dataDir, "c", c + ".json"))]) {
    const list = await readJSON(f, []);
    const ok = list.filter((r) => !(r.sport === "volley" && isTennis({ title: r.title, text: r.excerpt, link: r.url })));
    if (ok.length !== list.length) await writeJSON(f, ok);
  }

  // Παλιά πακέτα (πάνω από KEEP_DAYS ημέρες) σβήνονται
  const days = [...new Set(index.chunks.map((c) => c.slice(0, 10)))].sort().reverse();
  const keepDays = new Set(days.slice(0, KEEP_DAYS));
  for (const c of index.chunks.filter((c) => !keepDays.has(c.slice(0, 10)))) await rm(join(dataDir, "c", c + ".json"), { force: true });
  index.chunks = index.chunks.filter((c) => keepDays.has(c.slice(0, 10)));
  index.updated = new Date().toISOString();
  await writeJSON(join(dataDir, "index.json"), index);
  await writeJSON(join(dataDir, "teams.json"), teamList());

  // ---------- Επιπλέον: «Το γράφουν N site», φήμες, «Σε 60''», TV, «Δύο όψεις» ----------
  const byStory = new Map(state.stories.map((s) => [s.id, s]));
  for (const r of reels) { const st = byStory.get(r.story || r.id); if (st && !st.im && r.image) st.im = r.image; }
  const prev = await readJSON(join(dataDir, "extras.json"), {});
  const today = athensDate().iso;
  let tv = prev.tv && prev.tv.date === today ? prev.tv : { date: today, rows: [] };
  const arts = tvArticles(items);
  if (arts.length && !(tv.rows.length >= 5 && tv.url === arts[0].link)) {
    for (const art of arts.slice(0, 3)) {
      try {
        const r = await fetchWithTimeout(art.link, 15000);
        if (!r.ok) continue;
        const rows = parseTV(await r.text());
        if (rows.length >= 5) { tv = { date: today, url: art.link, source: art.feed.name, rows }; break; }
      } catch {}
    }
  }
  const siteTeams = [...new Set(FEEDS.filter((f) => f.team).map((f) => f.team))];
  const teamFiles = {};
  for (const id of siteTeams) teamFiles[id] = await readJSON(join(dataDir, "team", id + ".json"), []);
  const derbies = buildDerbies(teamFiles, siteTeams);
  const ex = storyExtras(state.stories);
  await writeJSON(join(dataDir, "extras.json"), { updated: index.updated, ...ex, tv, derbies });
  console.log(`TV σήμερα: ${tv.rows.length} μεταδόσεις (${tv.source || "δεν βρέθηκε άρθρο"}) | φήμες: ${ex.rumours.length}` +
    ` | «Σε 60''»: ${ex.morning.length} | «Δύο όψεις»: ${derbies.length}`);

  await writeJSON(join(dataDir, "state.json"), {
    updated: index.updated,
    seen: state.seen.slice(-SEEN_LIMIT),
    stories: state.stories,
  });

  const by = general.reduce((m, r) => ((m[r.sport] = (m[r.sport] || 0) + 1), m), {});
  console.log(`Ελέγχθηκαν ${stats.checked} νέοι σύνδεσμοι από ${items.length} στα feeds.`);
  console.log(`Δημοσιεύτηκαν ${general.length}`, by, `+ ${reels.length - general.length} από site ομάδων`,
    `| εκτός θέματος: ${stats.dropped} | επαναλήψεις: ${stats.repeats}`);
  if (failed.length) console.log("Πηγές που απέτυχαν:\n  " + failed.join("\n  "));
}

// Οι ομάδες για το φίλτρο της εφαρμογής (χωρίς τις λέξεις-κλειδιά)
export function teamList() {
  return TEAMS.map(({ id, name, short, group, pop, color, sports }) => ({ id, name, short, group, pop, color, sports }));
}

/* ------------------------------------------------------------------ */
/* Δίκτυο                                                              */
/* ------------------------------------------------------------------ */

async function fetchWithTimeout(url, ms = 20000) {
  return fetch(url, {
    signal: AbortSignal.timeout(ms),
    headers: { "User-Agent": UA, "Accept-Language": "el-GR,el;q=0.9" },
  });
}

async function fetchFeed(feed) {
  const r = await fetchWithTimeout(feed.url);
  if (!r.ok) throw new Error("HTTP " + r.status);
  return parseFeed(await r.text(), feed, EXCERPT);
}

// Σελίδα είδησης -> { image, summary }
async function fetchPage(link) {
  try {
    const r = await fetchWithTimeout(link, 12000);
    if (!r.ok) return null;
    const html = (await r.text()).slice(0, 800000);
    const m =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
    const t =
      html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i);
    return { image: m ? decode(m[1]) : null, summary: pageSummary(html), title: t ? clean(t[1]) : "" };
  } catch {
    return null;
  }
}

// Εκτελεί τη δουλειά για όλα τα στοιχεία, το πολύ `n` ταυτόχρονα
async function pool(list, n, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < list.length) await fn(list[i++]);
  }));
}

main().catch((e) => { console.error(e); process.exit(1); });
