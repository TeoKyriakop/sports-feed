// Κατάταξη ειδήσεων σε άθλημα και ομάδες (χωρίς AI, με λέξεις-κλειδιά).
// Οι λέξεις γράφονται πεζά και χωρίς τόνους. Ταιριάζουν στην αρχή λέξης,
// άρα το "μπασκετ" πιάνει και "μπασκετμπολιστας". Αν τελειώνουν σε "_",
// πρέπει να είναι ολόκληρη λέξη ("πολο_" δεν πιάνει "πολος").

export const SPORT_IDS = ["football", "basket", "volley", "polo", "handball"];

// Βάρος κάθε αθλήματος στη σειρά της ροής «Όλα» (έμφαση στα πιο δημοφιλή)
export const SPORT_WEIGHT = { football: 3, basket: 2.5, volley: 1, polo: 1, handball: 0.8 };

const SPORTS = {
  football: {
    url: ["podosfairo", "podosfero", "football", "super-league", "superleague", "champions-league", "europa-league",
      "conference-league", "premier-league", "la-liga", "serie-a", "bundesliga", "mountial", "world-cup"],
    words: ["ποδοσφαιρ", "super league", "superleague", "champions league", "europa league", "conference league",
      "premier league", "la liga", "λα λιγκα", "serie a", "σεριε α", "bundesliga", "μπουντεσλιγκα", "ligue 1",
      "μουντιαλ", "football league", "γκολ", "πεναλτι", "τερματοφυλακ", "κορνερ", "οφσαιντ", "var_", "χατ τρικ",
      "επιθετικ", "εξτρεμ", "στοπερ", "μεσοεπιθετικ", "αμυντικο χαφ", "ροναλντο", "μεσι_", "χαλαντ", "εμπαπε",
      "ενδεκαδα", "εντεκαδα", "ποδοσφαιριστ", "uefa", "ουεφα", "fifa", "φιφα", "superbet league", "league 2",
      "σεντρα_", "γκατουζο", "στραικερ", "παε_", "π.α.ε"],
  },
  basket: {
    url: ["basket", "mpasket", "euroleague", "eurocup", "/nba", "nba-", "gbl"],
    words: ["μπασκετ", "euroleague", "ευρωλιγκα", "eurocup", "basket league", "gbl_", "nba_", "εν μπι ει", "fiba",
      "elite league", "final four", "φαιναλ φορ", "ριμπαουντ", "τριποντ", "ασιστ", "καλαθ", "πενταδα",
      "αντετοκουνμπο", "λεμπρον", "γουεμπανιαμα", "γουμπανιαμα", "ντονσιτσ", "γιοκιτσ", "αταμαν", "μπαρτζωκ",
      "βεζενκοφ", "σλουκα", "φουρνιε", "μπασκετμπολιστ", "τζαμπολ", "ncaa", "wbl_", "nl2_", "ομπραντοβιτσ",
      "basketball", "καε_", "κ.α.ε", "basketball champions league", "bcl_",
      // ευρωπαϊκές διοργανώσεις και αντίπαλοι ελληνικών ομάδων μπάσκετ (EuroCup, BCL, FIBA Europe Cup)
      "ευρωκαπ", "γιουροκαπ", "europe cup", "γιουροπ καπ", "παρκε_", "ντερτονα", "τορτονα",
      "τρεντο", "ρεγιερ", "γκραν κανα", "ουλμ_", "λιετκαμπελισ", "μπαχτσεσεχιρ", "τουρκ τελεκομ", "νιμπουρκ",
      "ρυτασ", "ουνικαχα", "μουρθια", "ουτενα", "βεχτα", "ναντερ", "σολε_", "τριεστε", "ρετζιανα", "βαρεζε",
      "ιγκοκεα", "σουμποτιτσα", "τσιμπονα", "τσεντεβιτα", "μπαμπεργκ", "σασαρι", "μπρνο",
      "μοκοκα", "σπανουλ"],
  },
  volley: {
    url: ["volley", "bolei", "volei", "tai-breik", "tie-break"],
    words: ["βολει", "volley", "volleyleague", "cev_", "λιμπερο", "πασαδορ", "διαγωνιοσ", "βολεμπολ",
      "σετ_", "σετσ_", "ται μπρεικ", "ται-μπρεικ", "tie-break", "tie break", "τ.α.α"],
  },
  polo: {
    url: ["/polo", "water-polo", "waterpolo", "ydatosfairi"],
    words: ["πολο_", "water polo", "waterpolo", "υδατοσφαιρ", "πολιστ", "len_", "α-πολο", "νο χιου", "νο πατρων", "νο γλυφαδ"],
  },
  handball: {
    url: ["handball", "xantmpol", "hantmpol", "xant-mpol"],
    words: ["χαντμπολ", "χαντ μπολ", "χαντ-μπολ", "handball", "ehf"],
  },
};

// Άλλα αθλήματα: αν κυριαρχούν, η είδηση δεν μπαίνει στην εφαρμογή
const OTHER = {
  url: ["tennis", "tenis", "/f1", "formula", "gmotion", "motor", "stivos", "golf", "moto-gp", "motogp"],
  words: ["τενις", "τεννις", "τσιτσιπα", "σακκαρη", "formula", "φορμουλα", "f1_", "grand prix", "motogp", "ραλι_",
    "στιβο", "γκολφ", "μποξ", "πυγμαχ", "ufc", "mma", "ποδηλασ", "σκι_", "ιστιοπλο", "κωπηλασ", "ενοργαν",
    "επιτραπεζια αντισφαιρ", "σκακ", "nfl", "χοκει", "ραγκμπι", "μαραθωνιο δρομο","αρση βαρων", "τζουντο", "ταεκβοντο",
    "ξιφασκ", "καταδυσ", "κολυμβηση_", "κολυμβητ", "τοξοβολ", "σκοποβολ", "esports", "padel"],
};

// Τένις: έχει κι αυτό «σετ» και «τάι μπρέικ», και συχνά το άρθρο δεν γράφει πουθενά τη λέξη «τένις»
const TENNIS = ["τενισ", "τεννισ", "tennis", "τσιτσιπα", "σακκαρη", "τζοκοβιτσ", "αλκαραθ", "σινερ_", "ζβερεφ",
  "μεντβεντεφ", "μουζετι", "ναδαλ_", "φεντερερ", "σβιοντεκ", "σβιατεκ", "σαμπαλενκα", "αντρεεβα", "γκοφ_", "ριμπακινα",
  "ντρεϊπερ", "ρουμπλεφ", "ρουουντ", "ντε μινορ", "σελτον", "τιαφο", "μπερετινι", "κυργιοσ", "πεγκουλα",
  "παολινι", "six kings slam", "grand slam", "γκραν σλαμ", "γουιμπλεντον", "ουιμπλεντον", "wimbledon", "ρολαν γκαρο",
  "roland garros", "australian open", "us open", "atp_", "wta_", "davis cup", "ντειβισ καπ"];
OTHER.words.push(...TENNIS);
// Λέξεις που έχει μόνο το βόλεϊ (όχι «σετ», «τάι μπρέικ», «διαγώνιος»)
const VOLLEY_ONLY = ["βολει", "volley", "βολεμπολ", "cev_", "λιμπερο", "πασαδορ"];

// Είναι τένις και όχι βόλεϊ; (it: { title, text, link })
export function isTennis(it) {
  const text = plain(`${it.title} | ${it.text || ""}`), url = (it.link || "").toLowerCase();
  if (hits(text, VOLLEY_ONLY) || urlHits(url, SPORTS.volley.url.slice(0, 3))) return false;
  return /\/ten+is(\/|-)/.test(url) || hits(text, TENNIS) > 0;
}

// Ειδήσεις που δεν αφορούν την εφαρμογή (στοίχημα, τηλεοπτικό πρόγραμμα, life style)
const EXCLUDE = ["στοιχημα", "προγνωστικ", "αποδοσεισ_", "bet_", "τυχεροι αριθμοι", "τζοκερ", "λοττο", "eurojackpot",
  "κινο_", "που θα δειτε", "τηλεοπτικο προγραμμα", "αθλητικεσ μεταδοσεισ", "οι μεταδοσεισ", "ζωδι", "ωροσκοπ",
  "συνταγ", "καιροσ_", "εκλογ", "προσκληση εκδηλωσησ ενδιαφεροντοσ", "προσκληση ενδιαφεροντοσ"];
const EXCLUDE_URL = /\/(plus|viral|lifestyle|life|ten-files|epikairotita|gossip|politiki|pame-stoihima|stoixima|prognostika|bet|betting|kairos|syntages|travel|tech)(\/|-|$)/i;

/* ------------------------------------------------------------------ */
/* Ομάδες                                                              */
/* ------------------------------------------------------------------ */
// group: gr = Ελλάδα, eu = Ευρώπη (ποδόσφαιρο), eub = Ευρώπη (μπάσκετ), nba = NBA
// sports: σε ποια αθλήματα εμφανίζεται στο φίλτρο ομάδας
// pop: πόσο δημοφιλής είναι (1-5). Οι πιο δημοφιλείς ανεβαίνουν στη ροή.
// not: φράσεις που μοιάζουν αλλά δεν είναι η ομάδα
const ALL = SPORT_IDS;
export const TEAMS = [
  // ---------- Ελλάδα ----------
  { id: "olympiacos", name: "Ολυμπιακός", short: "ΟΣΦΠ", group: "gr", pop: 5, color: "#d6202a", sports: ALL,
    words: ["ολυμπιακ", "θρυλ", "ερυθρολευκ", "olympiacos", "olympiakos"],
    not: ["θρυλικ", "θρυλοι", "θρυλων", "θρυλουσ", "θρυλου τ", "θρυλοσ τ", "θρυλο τ", "θρυλοσ του", "θρυλοσ τησ",
      "ολυμπιακοι αγων", "ολυμπιακουσ αγων", "ολυμπιακων αγων", "ολυμπιακο χωριο", "ολυμπιακο σταδιο",
      "ολυμπιακη φλογα", "ολυμπιακο μεταλλ", "ολυμπιακη πρωταθλ", "ολυμπιακο ρεκορ", "ολυμπιακο ακινητο",
      "ολυμπιακο αθλημα", "ολυμπιακα αθληματ", "ολυμπιακο τιτλο", "ολυμπιακη ομαδα", "ολυμπιακο ταε κβο"] },
  { id: "panathinaikos", name: "Παναθηναϊκός", short: "ΠΑΟ", group: "gr", pop: 5, color: "#0b8a3e", sports: ALL,
    words: ["παναθηναικ", "παο_", "τριφυλλ", "panathinaikos"] },
  { id: "aek", name: "ΑΕΚ", short: "ΑΕΚ", group: "gr", pop: 5, color: "#f2c200", sports: ALL,
    words: ["αεκ_", "α.ε.κ", "aek_"] },
  { id: "paok", name: "ΠΑΟΚ", short: "ΠΑΟΚ", group: "gr", pop: 5, color: "#1a1a1a", sports: ALL,
    words: ["παοκ_", "paok"] },
  { id: "aris", name: "Άρης", short: "ΑΡΗΣ", group: "gr", pop: 4, color: "#f2c200", sports: ["football", "basket", "volley"],
    words: ["αρησ_", "αρη_", "αρεωσ_", "aris_"] },
  { id: "national", name: "Εθνική Ελλάδας", short: "ΕΘΝ", group: "gr", pop: 5, color: "#1f5fbf", sports: ALL,
    words: ["εθνικη ελλαδ", "εθνικησ ελλαδ", "εθνικη ομαδα", "εθνικησ ομαδασ", "γαλανολευκ", "εθνικη ανδρων",
      "εθνικησ ανδρων", "εθνικη γυναικων", "εθνικησ γυναικων", "εθνικη_", "εθνικησ_", "ethniki"],
    not: ["εθνικη οδ", "εθνικη τραπεζ", "εθνικη λυρικ", "εθνικη αρχη", "εθνικη επιτροπ", "εθνικησ οδου",
      "α εθνικη", "β εθνικη", "γ εθνικη", "δ εθνικη", "α εθνικησ", "β εθνικησ", "γ εθνικησ"] },
  { id: "ofi", name: "ΟΦΗ", short: "ΟΦΗ", group: "gr", pop: 3, color: "#111111", sports: ["football"], words: ["οφη_", "ofi_"] },
  { id: "asteras", name: "Αστέρας Τρίπολης", short: "ΑΣΤ", group: "gr", pop: 2, color: "#ffcc00", sports: ["football"],
    words: ["αστερασ τριπολ", "αστερα τριπολ", "αστερα_", "αστερασ aktor", "asteras"],
    not: ["ερυθροσ αστερασ", "ερυθρου αστερα", "ερυθρο αστερα"] },
  { id: "atromitos", name: "Ατρόμητος", short: "ΑΤΡ", group: "gr", pop: 2, color: "#1b4fa0", sports: ["football"], words: ["ατρομητ"] },
  { id: "levadiakos", name: "Λεβαδειακός", short: "ΛΕΒ", group: "gr", pop: 2, color: "#0c7a3c", sports: ["football"], words: ["λεβαδειακ"] },
  { id: "panaitolikos", name: "Παναιτωλικός", short: "ΠΑΝ", group: "gr", pop: 2, color: "#f2c200", sports: ["football"], words: ["παναιτωλικ"] },
  { id: "kifisia", name: "Κηφισιά", short: "ΚΗΦ", group: "gr", pop: 1, color: "#2d6fd2", sports: ["football"], words: ["κηφισια"] },
  { id: "volos", name: "Βόλος", short: "ΒΟΛ", group: "gr", pop: 1, color: "#1d3f8a", sports: ["football"], words: ["βολοσ_", "βολου_", "νπσ βολοσ"] },
  { id: "ael", name: "ΑΕΛ", short: "ΑΕΛ", group: "gr", pop: 2, color: "#8b1a2b", sports: ["football", "volley"], words: ["αελ_"] },
  { id: "iraklis", name: "Ηρακλής", short: "ΗΡΑ", group: "gr", pop: 2, color: "#1f5fbf", sports: ["football", "basket", "volley"], words: ["ηρακλη_", "ηρακλησ_"] },
  { id: "panionios", name: "Πανιώνιος", short: "ΠΓΣ", group: "gr", pop: 2, color: "#7b1630", sports: ["football", "basket"], words: ["πανιων"] },
  { id: "panserraikos", name: "Πανσερραϊκός", short: "ΠΣΡ", group: "gr", pop: 1, color: "#c41f2f", sports: ["football"], words: ["πανσερραικ"] },
  { id: "peristeri", name: "Περιστέρι", short: "ΠΕΡ", group: "gr", pop: 2, color: "#2d6fd2", sports: ["basket"], words: ["περιστερι"] },
  { id: "promitheas", name: "Προμηθέας", short: "ΠΡΟ", group: "gr", pop: 2, color: "#f0b000", sports: ["basket"], words: ["προμηθε"] },
  { id: "kolossos", name: "Κολοσσός", short: "ΚΟΛ", group: "gr", pop: 1, color: "#1d3f8a", sports: ["basket"], words: ["κολοσσ"] },
  { id: "lavrio", name: "Λαύριο", short: "ΛΑΥ", group: "gr", pop: 1, color: "#1d3f8a", sports: ["basket"], words: ["λαυριο"] },
  { id: "karditsa", name: "Καρδίτσα", short: "ΚΑΡ", group: "gr", pop: 1, color: "#1b7a3a", sports: ["basket"], words: ["καρδιτσα"] },
  { id: "vouliagmeni", name: "ΝΟ Βουλιαγμένης", short: "ΝΟΒ", group: "gr", pop: 1, color: "#0b6fa4", sports: ["polo"], words: ["βουλιαγμεν"] },
  { id: "ethnikos", name: "Εθνικός Πειραιά", short: "ΕΘΝ", group: "gr", pop: 1, color: "#1f5fbf", sports: ["polo"], words: ["εθνικοσ πειρα", "εθνικο πειρα", "εθνικου πειρα"] },
  { id: "foinikas", name: "Φοίνικας Σύρου", short: "ΦΟΙ", group: "gr", pop: 1, color: "#d6202a", sports: ["volley"], words: ["φοινικα συρου", "φοινικασ συρου", "φοινικα_"],
    not: ["φοινικα πολιχν", "φοινικα τουμπ", "φοινικα καλαμαρ"] },
  { id: "milonas", name: "Μίλωνας", short: "ΜΙΛ", group: "gr", pop: 1, color: "#1f5fbf", sports: ["volley"], words: ["μιλωνα"] },
  { id: "diomidis", name: "Διομήδης Άργους", short: "ΔΙΟ", group: "gr", pop: 1, color: "#1f5fbf", sports: ["handball"], words: ["διομηδ"] },

  // ---------- Ευρώπη (ποδόσφαιρο) ----------
  { id: "real", name: "Ρεάλ Μαδρίτης", short: "RMA", group: "eu", pop: 4, color: "#e7e7e7", sports: ["football", "basket"],
    words: ["ρεαλ_", "real madrid"] },
  { id: "barcelona", name: "Μπαρτσελόνα", short: "FCB", group: "eu", pop: 4, color: "#a50044", sports: ["football", "basket"],
    words: ["μπαρτσελον", "μπαρσα_", "barcelona", "barca_"] },
  { id: "manutd", name: "Μάντσεστερ Γιουνάιτεντ", short: "MUN", group: "eu", pop: 4, color: "#da291c", sports: ["football"],
    words: ["μαντσεστερ γιουναιτ", "γιουναιτεντ", "manchester united", "man utd"] },
  { id: "mancity", name: "Μάντσεστερ Σίτι", short: "MCI", group: "eu", pop: 4, color: "#6cabdd", sports: ["football"],
    words: ["μαντσεστερ σιτι", "manchester city", "man city"] },
  { id: "liverpool", name: "Λίβερπουλ", short: "LIV", group: "eu", pop: 4, color: "#c8102e", sports: ["football"], words: ["λιβερπουλ", "liverpool"] },
  { id: "arsenal", name: "Άρσεναλ", short: "ARS", group: "eu", pop: 4, color: "#ef0107", sports: ["football"], words: ["αρσεναλ", "arsenal"] },
  { id: "chelsea", name: "Τσέλσι", short: "CHE", group: "eu", pop: 3, color: "#034694", sports: ["football"], words: ["τσελσι", "chelsea"] },
  { id: "tottenham", name: "Τότεναμ", short: "TOT", group: "eu", pop: 3, color: "#e9e9e9", sports: ["football"], words: ["τοτεναμ", "tottenham"] },
  { id: "bayern", name: "Μπάγερν", short: "FCB", group: "eu", pop: 4, color: "#dc052d", sports: ["football", "basket"], words: ["μπαγερν", "bayern"] },
  { id: "dortmund", name: "Ντόρτμουντ", short: "BVB", group: "eu", pop: 3, color: "#fde100", sports: ["football"], words: ["ντορτμουντ", "dortmund"] },
  { id: "psg", name: "Παρί Σεν Ζερμέν", short: "PSG", group: "eu", pop: 3, color: "#004170", sports: ["football"],
    words: ["παρι σεν ζερμεν", "παρι_", "σεν ζερμεν", "psg_"] },
  { id: "juventus", name: "Γιουβέντους", short: "JUV", group: "eu", pop: 3, color: "#e5e5e5", sports: ["football"], words: ["γιουβεντουσ", "γιουβε_", "juventus"] },
  { id: "inter", name: "Ίντερ", short: "INT", group: "eu", pop: 3, color: "#0068a8", sports: ["football"], words: ["ιντερ_"] },
  { id: "milan", name: "Μίλαν", short: "MIL", group: "eu", pop: 3, color: "#fb090b", sports: ["football"], words: ["μιλαν_"] },
  { id: "napoli", name: "Νάπολι", short: "NAP", group: "eu", pop: 2, color: "#12a0d7", sports: ["football"], words: ["ναπολι"] },
  { id: "atletico", name: "Ατλέτικο Μαδρίτης", short: "ATM", group: "eu", pop: 3, color: "#cb3524", sports: ["football"], words: ["ατλετικο μαδριτ", "ατλετικο_"] },
  { id: "galatasaray", name: "Γαλατασαράι", short: "GAL", group: "eu", pop: 2, color: "#a90432", sports: ["football"], words: ["γαλατασαραι"] },

  // ---------- Ευρώπη (μπάσκετ) ----------
  { id: "fenerbahce", name: "Φενέρμπαχτσε", short: "FEN", group: "eub", pop: 3, color: "#f5d600", sports: ["basket", "football"], words: ["φενερμπαχτσ", "φενερ_"] },
  { id: "efes", name: "Αναντολού Εφές", short: "EFS", group: "eub", pop: 2, color: "#003a70", sports: ["basket"], words: ["εφεσ_", "αναντολου"] },
  { id: "maccabi", name: "Μακάμπι Τελ Αβίβ", short: "MTA", group: "eub", pop: 2, color: "#f5d600", sports: ["basket"], words: ["μακαμπι"] },
  { id: "partizan", name: "Παρτιζάν", short: "PAR", group: "eub", pop: 2, color: "#222222", sports: ["basket"], words: ["παρτιζαν"] },
  { id: "zvezda", name: "Ερυθρός Αστέρας", short: "CZV", group: "eub", pop: 2, color: "#d6202a", sports: ["basket", "football"],
    words: ["ερυθροσ αστερασ", "ερυθρου αστερα", "ερυθρο αστερα", "τσρβενα ζβεζντα"] },
  { id: "zalgiris", name: "Ζαλγκίρις", short: "ZAL", group: "eub", pop: 2, color: "#006b3f", sports: ["basket"], words: ["ζαλγκιρ"] },
  { id: "monaco", name: "Μονακό", short: "MON", group: "eub", pop: 2, color: "#d6202a", sports: ["basket", "football"], words: ["μονακο"] },
  { id: "baskonia", name: "Μπασκόνια", short: "BKN", group: "eub", pop: 1, color: "#1d3f8a", sports: ["basket"], words: ["μπασκονια"] },
  { id: "virtus", name: "Βίρτους Μπολόνια", short: "VIR", group: "eub", pop: 1, color: "#111111", sports: ["basket"], words: ["βιρτουσ"] },
  { id: "milano", name: "Αρμάνι Μιλάνο", short: "EA7", group: "eub", pop: 1, color: "#d6202a", sports: ["basket"], words: ["αρμανι", "ολιμπια μιλανο"] },
  { id: "hapoel", name: "Χάποελ Τελ Αβίβ", short: "HTA", group: "eub", pop: 1, color: "#d6202a", sports: ["basket"], words: ["χαποελ"] },

  // ---------- NBA ----------
  { id: "antetokounmpo", name: "Αδελφοί Αντετοκούνμπο", short: "GIA", group: "nba", pop: 5, color: "#00471b", sports: ["basket"], words: ["αντετοκουνμπο", "γιαννησ αντετ"] },
  { id: "bucks", name: "Μιλγουόκι Μπακς", short: "MIL", group: "nba", pop: 3, color: "#00471b", sports: ["basket"], words: ["μπακσ_", "μιλγουοκι"] },
  { id: "lakers", name: "Λέικερς", short: "LAL", group: "nba", pop: 3, color: "#552583", sports: ["basket"], words: ["λεικερσ"] },
  { id: "warriors", name: "Γκόλντεν Στέιτ Γουόριορς", short: "GSW", group: "nba", pop: 3, color: "#1d428a", sports: ["basket"], words: ["γουοριορσ", "γκολντεν στειτ"] },
  { id: "celtics", name: "Μπόστον Σέλτικς", short: "BOS", group: "nba", pop: 3, color: "#007a33", sports: ["basket"], words: ["σελτικσ"] },
  { id: "knicks", name: "Νιου Γιορκ Νικς", short: "NYK", group: "nba", pop: 2, color: "#f58426", sports: ["basket"], words: ["νικσ_"] },
  { id: "thunder", name: "Οκλαχόμα Θάντερ", short: "OKC", group: "nba", pop: 2, color: "#007ac1", sports: ["basket"], words: ["θαντερ"] },
  { id: "spurs", name: "Σαν Αντόνιο Σπερς", short: "SAS", group: "nba", pop: 2, color: "#8a8d8f", sports: ["basket"], words: ["σπερσ_"] },
];

/* ------------------------------------------------------------------ */
/* Ταίριασμα λέξεων                                                    */
/* ------------------------------------------------------------------ */
export function normalize(s) {
  return (s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ς/g, "σ");
}

const cache = new Map();
function matcher(word) {
  if (!cache.has(word)) {
    const whole = word.endsWith("_");
    const w = normalize(whole ? word.slice(0, -1) : word).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    cache.set(word, new RegExp(`(^|[^\\p{L}\\p{N}])${w}${whole ? "(?![\\p{L}\\p{N}])" : ""}`, "u"));
  }
  return cache.get(word);
}
const hits = (text, words) => words.reduce((n, w) => n + (matcher(w).test(text) ? 1 : 0), 0);
const urlHits = (url, parts) => parts.reduce((n, p) => n + (url.includes(p) ? 1 : 0), 0);

// Αφαιρεί από το κείμενο φράσεις που μοιάζουν με την ομάδα αλλά δεν είναι (π.χ. «Ολυμπιακοί Αγώνες»)
function withoutNot(text, not) {
  if (!not) return text;
  for (const n of not) text = text.split(normalize(n)).join(" ");
  return text;
}

/* ------------------------------------------------------------------ */
/* Κατάταξη                                                            */
/* ------------------------------------------------------------------ */
// χωρίς αποστρόφους, ώστε «Α’ Εθνική» = «Α Εθνική»
const plain = (s) => normalize(s).replace(/[’'΄`‘]/g, "");

// Επιστρέφει { sport, teams: [id…], w } ή null (= να μη δημοσιευτεί)
export function classify(item, feed) {
  const title = plain(item.title);
  const tags = plain(item.tags.join(" | "));
  const body = plain(item.text);
  const lead = body.slice(0, 400);
  const url = (item.link || "").toLowerCase().replace(/^https?:\/\/[^/]+/, "");
  if (!title) return null;
  if (hits(title, EXCLUDE) || hits(tags, EXCLUDE) || EXCLUDE_URL.test(url)) return null;

  // Ομάδες: στον τίτλο, στις ετικέτες ή στην αρχή του κειμένου
  const teams = [];
  for (const t of TEAMS) {
    const tt = withoutNot(title, t.not), tg = withoutNot(tags, t.not), ld = withoutNot(lead, t.not);
    const score = hits(tt, t.words) * 3 + hits(tg, t.words) * 2 + hits(ld, t.words);
    if (score) teams.push({ t, score });
  }
  teams.sort((a, b) => b.score - a.score || b.t.pop - a.t.pop);
  // Οι ετικέτες κάποιων site έχουν πολλές ομάδες: κρατάμε τις 4 πιο σχετικές
  const teamIds = teams.slice(0, 4).map((x) => x.t.id);

  // Site ομάδας: κρατάμε μόνο ό,τι αφορά την ομάδα του site.
  // Αν δεν αναφέρει καμία ομάδα, το δεχόμαστε μόνο αν είναι σαφώς αθλητικό (ελέγχεται πιο κάτω).
  let siteTeamOnly = false;
  if (feed.team) {
    const own = teams.find((x) => x.t.id === feed.team);
    if (!own && teams.length) return null;             // π.χ. είδηση για τη Λίβερπουλ σε site της ΑΕΚ
    const rest = teamIds.filter((id) => id !== feed.team).slice(0, 3);
    teamIds.splice(0, teamIds.length, feed.team, ...rest);
    siteTeamOnly = !own;
  }

  // Άθλημα
  // (οι λέξεις στην αρχή του κειμένου μετράνε διπλά)
  const score = (def) => urlHits(url, def.url) * 4 + hits(title, def.words) * 3 + hits(tags, def.words) * 3 +
    hits(body, def.words) + hits(lead, def.words);
  let sport = null, best = 0;
  // Ομάδες που παίζουν σε 1-2 αθλήματα (π.χ. Προμηθέας = μπάσκετ) δείχνουν και το άθλημα
  const teamHint = {};
  for (const { t, score: ts } of teams) {
    if (t.sports.length <= 2 && ts >= 2) for (const s of t.sports) teamHint[s] = (teamHint[s] || 0) + 2;
  }
  // Το σκορ προδίδει το άθλημα: «3-1 σετ» = βόλεϊ, «80-51» = μπάσκετ (στο ποδόσφαιρο δεν πάει πάνω από 40)
  const head = title + " | " + lead;
  if (/(^|[^\d])[0-3]\s*-\s*[0-3] σετ/.test(head)) teamHint.volley = (teamHint.volley || 0) + 6;
  for (const m of head.matchAll(/(?:^|[^\d])(\d{2,3})\s*-\s*(\d{2,3})(?!\d)/g)) {
    const a = +m[1], b = +m[2];
    if (a >= 40 && b >= 40 && a <= 160 && b <= 160) { teamHint.basket = (teamHint.basket || 0) + 6; break; }
  }
  for (const id of SPORT_IDS) {
    const s = score(SPORTS[id]) + (teamHint[id] || 0);
    if (s > best) { sport = id; best = s; }
  }
  const other = score(OTHER);
  if (other > best) return null; // τένις, F1, στίβος κ.λπ.
  if (sport === "volley" && isTennis(item)) return null; // «2-0 σετ» που δεν είναι βόλεϊ
  if (siteTeamOnly && best < 1 && !feed.sport) return null; // μη αθλητική είδηση σε site ομάδας
  // Site ενός αθλήματος: άλλο άθλημα μόνο με ισχυρή ένδειξη
  if (feed.sport && sport && sport !== feed.sport && best < 4) sport = feed.sport;
  if (!sport || best < 2) {
    if (feed.sport) sport = feed.sport;
    else if (best >= 1) { /* μία ασθενής ένδειξη αρκεί */ }
    else if (feed.team) sport = "football";
    // Είδηση για ομάδα χωρίς άλλη ένδειξη: στα ελληνικά site είναι σχεδόν πάντα ποδόσφαιρο
    else if (teams.length && teams[0].t.sports.includes("football")) sport = "football";
    else return null;
  }

  // Βάρος για τη σειρά της ροής: άθλημα + πόσο δημοφιλής είναι η ομάδα
  const pop = teams.length ? Math.max(...teams.slice(0, 3).map((x) => x.t.pop)) : 0;
  const w = Math.round((SPORT_WEIGHT[sport] + pop * 0.8) * 10) / 10;
  return { sport, teams: teamIds, w };
}
