# SPORTS FEED – Αθλητικές ειδήσεις σε reels

Εφαρμογή Android που δείχνει σε μορφή reels **πραγματικές αθλητικές ειδήσεις** από ελληνικά αθλητικά site, για Ελλάδα και εξωτερικό. Δεν χρησιμοποιεί AI.

- **Αθλήματα**: Ποδόσφαιρο, Μπάσκετ, Βόλεϊ, Πόλο, Χάντμπολ. Στην πρώτη σειρά πάνω διαλέγετε άθλημα.
- **Ομάδες**: στη δεύτερη σειρά διαλέγετε ομάδα (π.χ. ΠΑΟΚ). Το «＋ Όλες» ανοίγει όλες τις ομάδες με αναζήτηση. Η επιλογή μένει και στο επόμενο άνοιγμα.
- **Site ομάδων**: όταν διαλέξετε ομάδα, βλέπετε και ειδήσεις από site της ομάδας (π.χ. PAOK24), με την ένδειξη «Site ομάδας». Στη γενική ροή αυτές δεν εμφανίζονται.
- **Λιγότερες επαναλήψεις**: η ίδια είδηση από διαφορετικά site εμφανίζεται **το πολύ 2 φορές**, και όχι σε διπλανά reels.
- **Έμφαση στα δημοφιλή**: η ροή είναι χρονολογική, αλλά το ποδόσφαιρο, το μπάσκετ και οι μεγάλες ομάδες ανεβαίνουν λίγο πιο ψηλά.
- **Ανανέωση κάθε 30 λεπτά**. Το ημερολόγιο ανοίγει το αρχείο των τελευταίων 14 ημερών. Η καρδιά αποθηκεύει μια είδηση.

## Πηγές

**Γενικά αθλητικά (21 feeds):** Gazzetta, Novasports, OnSports, Sportime, ΕΡΤ Sports, Metrosport, Athletiko, Sportal, SportDay, to10, Ole, in.gr Αθλητικά, Ναυτεμπορική Αθλητικά, Newsbomb Αθλητικά, Sport-FM (4 feeds), Eurohoops, Volleynews, Volleyball.gr

**Site ομάδων (17):**
- ΠΑΟΚ: PAOK24, PAOKVoice
- Ολυμπιακός: Olympiacos.org
- Παναθηναϊκός: Panathinaikos24
- ΑΕΚ: Enwsi.gr, AEK-Live, AEK365, ΚΑΕ ΑΕΚ
- Άρης: Α.Σ. Άρης
- Ηρακλής: Iraklis1908, ΚΑΕ Ηρακλής
- Αστέρας Τρίπολης, Λεβαδειακός, Παναιτωλικός, Πανσερραϊκός: τα επίσημα site των ΠΑΕ
- Περιστέρι, Προμηθέας: τα επίσημα site των ΚΑΕ

Κάθε site ομάδας εμφανίζεται μόνο στη δική του ομάδα.

Δεν μπήκαν: Sport24 και Contra (μπλοκάρουν τα αυτόματα προγράμματα), SDNA (το RSS δεν δουλεύει σωστά), Basketa, ΠΑΕ ΠΑΟΚ, Prasinoforos και ΠΑΕ Ατρόμητος (μπλοκάρουν το GitHub). ΟΦΗ, ΑΕΛ, Βόλος, Κηφισιά και Κολοσσός δεν έχουν site με RSS.

**Εφαρμογή στον browser:** εκτός από το Android, η εφαρμογή ανοίγει και στο `https://<το-όνομά-σας>.github.io/sports-feed/`.

## Πού αλλάζουν οι ρυθμίσεις

| Τι θέλετε | Αρχείο |
|---|---|
| Προσθήκη/αφαίρεση πηγής ή site ομάδας | `fetcher/feeds.js` |
| Ομάδες, λέξεις για κάθε άθλημα, βάρος κάθε αθλήματος | `fetcher/sports.js` |
| Πόσες φορές επιτρέπεται η ίδια είδηση (`MAX_SAME`, τώρα 2) | `fetcher/dedup.js` |

Για νέο site ομάδας, προσθέστε γραμμή με `team: "<id ομάδας>"` (τα id είναι στο `fetcher/sports.js`, π.χ. `paok`, `olympiacos`).

## Πώς λειτουργεί

```
Κάθε 30 λεπτά, στο GitHub Actions:
  RSS αθλητικών site ──► fetcher/update.mjs ──► αρχεία JSON στον κλάδο gh-pages
                          (άθλημα, ομάδες,                │
                           επαναλήψεις)                    ▼
                                  https://<όνομα>.github.io/<repo>/data/...
                                                           ▲
Εφαρμογή στο κινητό ────────────────────────────────────────┘
```

Χρειάζεται μόνο λογαριασμός GitHub. Δεν υπάρχει server, κλειδί ή κόστος.

---

# Οδηγός βήμα-βήμα

## Βήμα 1 – Νέο repository στο GitHub
1. Μπείτε στο https://github.com/new
2. **Repository name**: `sports-feed`
3. Επιλέξτε **Public**. Χρειάζεται για το δωρεάν GitHub Pages.
4. Πατήστε **Create repository**.

## Βήμα 2 – Ανέβασμα των αρχείων
1. Στη σελίδα του νέου repository πατήστε τον σύνδεσμο **uploading an existing file**.
2. Από τον φάκελο `SPORTS FEED` σύρετε στη σελίδα **μόνο** τα: `.github`, `app`, `fetcher`, `README.md`, `.gitignore`. **Όχι** τον φάκελο `_test`, που είναι μόνο για δοκιμές.
3. Κάτω κάτω πατήστε **Commit changes**.
4. Έλεγχος: στο repository πρέπει να φαίνεται ο φάκελος `.github`. Αν λείπει, δείτε το «Πρόβλημα Α».

## Βήμα 3 – Δικαιώματα και πρώτη συλλογή
1. **Settings → Actions → General → Workflow permissions** → «Read and write permissions» → **Save**.
2. Καρτέλα **Actions**. Αν εμφανιστεί «I understand my workflows, go ahead and enable them», πατήστε το.
3. Αριστερά **Update news (SPORTS FEED)** → **Run workflow** → πράσινο **Run workflow**.
4. Σε 1-3 λεπτά πρέπει να εμφανιστεί πράσινο ✓.

## Βήμα 4 – Ενεργοποίηση GitHub Pages
1. **Settings → Pages**.
2. **Source**: «Deploy from a branch».
3. **Branch**: `gh-pages`, φάκελος `/ (root)` → **Save**.
4. Μετά από 1-2 λεπτά ανοίξτε `https://<το-όνομά-σας>.github.io/sports-feed/data/index.json`. Αν δείτε κάτι σαν `{"chunks":["2026-12-05T12-30"],…}`, όλα δουλεύουν.

## Βήμα 5 – Η εφαρμογή Android
1. **Actions → Build Android (SPORTS FEED) → Run workflow**, «Έκδοση» `1.0.0` → **Run workflow**.
2. Μετά από 5-8 λεπτά ανοίξτε το run και κατεβάστε από το **Artifacts** το `sports-feed-1.0.0-…`.
3. Το `.apk` εγκαθίσταται στο κινητό για δοκιμή.

## Βήμα 6 (προαιρετικό) – Υπογραφή για το Play Store
Όπως στη WO: **Settings → Secrets and variables → Actions**, τα ίδια τέσσερα secrets (`KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`). Μετά ξανατρέξτε το Βήμα 5.

---

## Προβλήματα

**Α. Δεν ανέβηκε ο φάκελος `.github`.**
**Add file → Create new file**, όνομα `.github/workflows/news.yml`, και επικολλήστε το περιεχόμενο του αρχείου από τον υπολογιστή. Το ίδιο για το `.github/workflows/android.yml`.

**Β. Μετά από 2 μήνες σταμάτησε η ανανέωση.**
Το GitHub παγώνει τις αυτόματες εργασίες σε repository χωρίς δραστηριότητα. **Actions → Update news (SPORTS FEED) → Enable workflow**.

**Γ. Μια πηγή δεν φέρνει ειδήσεις.**
Στο τελευταίο run του **Update news**, στο τέλος του βήματος «Λήψη νέων ειδήσεων», φαίνονται οι πηγές που απέτυχαν. Αφαιρέστε τις από το `fetcher/feeds.js`.

## Αρχεία

| Αρχείο | Τι κάνει |
|---|---|
| `app/www/index.html` | Όλη η εφαρμογή (reels, φίλτρα αθλήματος/ομάδας, αρχείο, αποθηκευμένα) |
| `app/assets/` | Εικονίδιο και splash για Android |
| `fetcher/feeds.js` | Λίστα πηγών και site ομάδων |
| `fetcher/sports.js` | Αθλήματα, ομάδες και λέξεις-κλειδιά |
| `fetcher/dedup.js` | Αναγνώριση ίδιας είδησης από πολλά site |
| `fetcher/build.js` | Επιλογή νέων ειδήσεων |
| `fetcher/parse.js` | Ανάγνωση RSS |
| `fetcher/update.mjs` | Συλλογή ειδήσεων, εκτελείται κάθε 30 λεπτά |
| `.github/workflows/news.yml` | Συλλογή ειδήσεων → GitHub Pages |
| `.github/workflows/android.yml` | Build APK/AAB |
| `_test/` | Μόνο για δοκιμές στον υπολογιστή, δεν ανεβαίνει |
