// Πηγές ειδήσεων (RSS). Μπορείτε να προσθέσετε ή να αφαιρέσετε γραμμές.
//  sport: αν το site γράφει μόνο για ένα άθλημα, οι ειδήσεις του που δεν έχουν
//         άλλη ένδειξη μπαίνουν σε αυτό. null = γενικό αθλητικό site.
//
// Δεν μπήκαν (Δεκέμβριος 2026): Sport24 και Contra (μπλοκάρουν τα αυτόματα προγράμματα, 403),
// SDNA (το RSS έχει μόνο 1 είδηση), Athlitiko.gr (τοπικό site Χανίων, χωρίς εικόνες).
// Basketa και ΠΑΕ ΠΑΟΚ (paokfc.gr): δουλεύουν από υπολογιστή αλλά μπλοκάρουν το GitHub (403).
// Χωρίς λειτουργικό RSS (Δεκ. 2026): ΟΦΗ, ΑΕΛ, Βόλος, Κηφισιά, Κολοσσός, ΠΑΕ Άρης (arisfc.com.gr).
// Πανιώνιος ΓΣΣ (panionios.gr): γράφει κυρίως για κολύμβηση, τζούντο κ.λπ., γι' αυτό δεν μπήκε.
export const FEEDS = [
  // ---------- Γενικά αθλητικά site ----------
  { name: "Gazzetta", url: "https://www.gazzetta.gr/rss", sport: null },
  { name: "Novasports", url: "https://www.novasports.gr/rss/", sport: null },
  { name: "OnSports", url: "https://www.onsports.gr/latest-news?format=feed&type=rss", sport: null },
  { name: "Sportime", url: "https://www.sportime.gr/feed/", sport: null },
  { name: "ΕΡΤ Sports", url: "https://www.ertsports.gr/feed/", sport: null },
  { name: "Metrosport", url: "https://www.metrosport.gr/feed/", sport: null },
  { name: "Athletiko", url: "https://www.athletiko.gr/feed/", sport: null },
  { name: "Sportal", url: "https://www.sportal.gr/feed", sport: null },
  { name: "SportDay", url: "https://www.sportday.gr/feed/", sport: null },
  { name: "to10", url: "https://www.to10.gr/feed/", sport: null },
  { name: "Ole", url: "https://www.ole.gr/feed", sport: null },
  { name: "in.gr Αθλητικά", url: "https://www.in.gr/sports/feed/", sport: null },
  { name: "Ναυτεμπορική Αθλητικά", url: "https://www.naftemporiki.gr/sports/feed/", sport: null },
  { name: "Newsbomb Αθλητικά", url: "https://www.newsbomb.gr/sports?format=feed", sport: null },

  // ---------- Sport-FM (ανά κατηγορία) ----------
  { name: "Sport-FM", url: "https://www.sport-fm.gr/rss/news", sport: null },
  { name: "Sport-FM", url: "https://www.sport-fm.gr/list/1.feed", sport: "football" },
  { name: "Sport-FM", url: "https://www.sport-fm.gr/list/2.feed", sport: "basket" },
  { name: "Sport-FM", url: "https://www.sport-fm.gr/list/7.feed", sport: null },

  // ---------- Ανά άθλημα ----------
  { name: "Eurohoops", url: "https://www.eurohoops.net/el/feed/", sport: "basket" },
  { name: "Volleynews", url: "https://www.volleynews.gr/feed/", sport: "volley" },
  { name: "Volleyball.gr", url: "https://www.volleyball.gr/feed/", sport: "volley" },

  // ---------- Site ομάδων ----------
  // team: οι ειδήσεις τους εμφανίζονται ΜΟΝΟ όταν ο χρήστης διαλέξει αυτή την ομάδα.
  // Κρατιούνται όσες αφορούν την ομάδα (ή δεν αναφέρουν άλλη ομάδα και είναι αθλητικές).
  { name: "PAOK24", url: "https://www.paok24.com/feed", sport: null, team: "paok" },
  { name: "PAOKVoice", url: "https://paokvoice.com/feed", sport: null, team: "paok" },
  { name: "Olympiacos.org", url: "https://www.olympiacos.org/feed/", sport: null, team: "olympiacos" },
  { name: "Panathinaikos24", url: "https://www.panathinaikos24.gr/feed/", sport: null, team: "panathinaikos" },
  { name: "Prasinoforos", url: "https://prasinoforos.gr/feed/", sport: null, team: "panathinaikos" },
  { name: "Enwsi.gr", url: "https://www.enwsi.gr/feed/", sport: null, team: "aek" },
  { name: "AEK-Live", url: "https://www.aek-live.gr/feed/", sport: null, team: "aek" },
  { name: "AEK365", url: "https://www.aek365.org/rss.php?type=RSS2", sport: null, team: "aek" },
  { name: "ΚΑΕ ΑΕΚ", url: "https://www.aekbc.gr/feed/", sport: "basket", team: "aek" },
  { name: "Α.Σ. Άρης", url: "https://www.aris.gr/feed/", sport: null, team: "aris" },
  { name: "Iraklis1908", url: "https://www.iraklis1908.gr/feed/", sport: null, team: "iraklis" },
  { name: "ΚΑΕ Ηρακλής", url: "https://iraklis-bc.gr/feed/", sport: "basket", team: "iraklis" },
  { name: "ΠΑΕ Ατρόμητος", url: "https://www.atromitosfc.gr/feed/", sport: "football", team: "atromitos" },
  { name: "ΠΑΕ Αστέρας Τρίπολης", url: "https://www.asterastripolis.gr/el?format=feed&type=rss", sport: "football", team: "asteras" },
  { name: "ΠΑΕ Λεβαδειακός", url: "https://www.levadiakosfc.gr/feed/", sport: "football", team: "levadiakos" },
  { name: "ΠΑΕ Παναιτωλικός", url: "https://panetolikos.gr/feed/", sport: "football", team: "panaitolikos" },
  { name: "ΠΑΕ Πανσερραϊκός", url: "https://panserraikosfc.gr/feed/", sport: "football", team: "panserraikos" },
  { name: "ΚΑΕ Περιστέρι", url: "https://www.peristeribc.gr/feed/", sport: "basket", team: "peristeri" },
  { name: "ΚΑΕ Προμηθέας", url: "https://promitheasbc.gr/feed/", sport: "basket", team: "promitheas" },
];
