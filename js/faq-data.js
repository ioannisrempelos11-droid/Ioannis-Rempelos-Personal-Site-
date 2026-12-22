/* =====================================================================
   faq-data.js: ΟΛΑ όσα ξέρει να λέει το chatbot.

   Για να αλλάξεις μια απάντηση, αλλάζεις μόνο αυτό το αρχείο. Κάθε θέμα έχει:
     id:             το όνομά του, μοναδικό (π.χ. "work-01")
     questionEn/El:  η ερώτηση, όπως φαίνεται στα κουμπιά
     keysEn/El:      λέξεις και φράσεις που οδηγούν εδώ. Ταιριάζουν μόνο ολόκληρες.
                     Κεφαλαία, τόνοι και σημεία στίξης δεν παίζουν ρόλο.
     keysGreeklish:  το ίδιο με λατινικά γράμματα. Αν ταιριάξει μία, η απάντηση είναι στα ελληνικά.
     answerEn/El:    η απάντηση στις δύο γλώσσες. Άλλαζέ τες πάντα μαζί.
     next:           τα id των ερωτήσεων που προτείνονται μετά

   Τα id που αρχίζουν με "limit-" και "safety-" ελέγχονται πριν από όλα τα άλλα.
   Προσοχή: ό,τι γράφεται εδώ είναι δημόσιο, ακόμα κι αν δεν το ρωτήσει κανείς.
   ===================================================================== */
const FAQ_DATA = [

  /* ===== Χαιρετισμός και το ίδιο το chatbot ===== */
  {
    id: "greeting-01",
    questionEn: "Hello!",
    questionEl: "Γεια σου!",
    keysEn: ["hello", "hi", "hey", "good morning", "good evening"],
    keysEl: ["γεια", "γεια σου", "καλημέρα", "καλησπέρα", "χαίρετε"],
    keysGreeklish: ["geia", "geia sou", "kalimera", "kalispera"],
    answerEn: "Hi! I'm the assistant on Ioannis's site. Ask me about his work, projects, studies or skills. I only know what he has told me, so work topics only.",
    answerEl: "Γεια! Είμαι ο βοηθός στο site του Γιάννη. Ρώτα με για τη δουλειά, τα projects, τις σπουδές ή τις δεξιότητές του. Ξέρω μόνο όσα μου έχει πει ο ίδιος, και μόνο για επαγγελματικά θέματα.",
    next: ["about-01", "work-01", "proj-01"]
  },
  {
    id: "bot-01",
    questionEn: "Are you a real person?",
    questionEl: "Είσαι άνθρωπος;",
    keysEn: ["are you real", "are you human", "real person", "are you a bot", "are you ai", "who are you", "what are you"],
    keysEl: ["είσαι άνθρωπος", "είσαι bot", "είσαι ρομπότ", "ποιος είσαι", "τι είσαι"],
    keysGreeklish: ["eisai anthropos", "eisai bot", "poios eisai"],
    answerEn: "No, I'm an automated assistant. I'm not Ioannis either. To talk to the real one, message him on LinkedIn.",
    answerEl: "Όχι, είμαι αυτόματος βοηθός. Δεν είμαι ούτε ο Γιάννης. Για να μιλήσεις με τον κανονικό, στείλε του μήνυμα στο LinkedIn.",
    next: ["bot-02", "contact-01"]
  },
  {
    id: "bot-02",
    questionEn: "How were you built?",
    questionEl: "Πώς φτιάχτηκες;",
    keysEn: ["how were you built", "who built you", "who made you", "how do you work", "how does this chatbot work"],
    keysEl: ["πώς φτιάχτηκες", "ποιος σε έφτιαξε", "πώς δουλεύεις", "πώς λειτουργείς"],
    keysGreeklish: ["pos ftiaxtikes", "poios se eftiakse", "pos douleveis"],
    answerEn: "Ioannis built me with Claude Code as part of this site. I'm one of his learning projects: he decided what I should know, set the rules, and tested whether I follow them.",
    answerEl: "Με έφτιαξε ο Γιάννης με το Claude Code, μαζί με αυτό το site. Είμαι ένα από τα projects με τα οποία μαθαίνει: όρισε τι πρέπει να ξέρω, έβαλε τους κανόνες και έλεγξε αν τους τηρώ.",
    next: ["proj-06", "code-01"]
  },
  {
    id: "bot-03",
    questionEn: "Do you save what I write?",
    questionEl: "Αποθηκεύεις όσα γράφω;",
    keysEn: ["do you save", "do you store", "privacy", "my data", "gdpr", "is this private"],
    keysEl: ["αποθηκεύεις", "κρατάς τα μηνύματα", "προσωπικά δεδομένα", "απόρρητο"],
    keysGreeklish: ["apothikeveis", "prosopika dedomena"],
    answerEn: "No. I run inside your browser, and your messages aren't stored or sent anywhere. Still, it's a good habit not to share personal details with a chatbot.",
    answerEl: "Όχι. Τρέχω μέσα στον browser σου και τα μηνύματά σου δεν αποθηκεύονται ούτε στέλνονται πουθενά. Και πάλι, καλό είναι να μη δίνεις προσωπικά στοιχεία σε chatbot.",
    next: ["bot-02"]
  },
  {
    id: "bot-04",
    questionEn: "What can I ask you?",
    questionEl: "Τι μπορώ να σε ρωτήσω;",
    keysEn: ["what can i ask", "what can you do", "help", "what do you know"],
    keysEl: ["τι μπορώ να ρωτήσω", "τι μπορώ να σε ρωτήσω", "τι ξέρεις", "τι μπορείς να κάνεις", "βοήθεια"],
    keysGreeklish: ["ti mporo na rotiso", "ti ksereis", "voitheia"],
    answerEn: "Anything about Ioannis's experience, projects, studies, certifications, skills, how he works and how he uses AI. Work topics only.",
    answerEl: "Οτιδήποτε για την εμπειρία, τα projects, τις σπουδές, τις πιστοποιήσεις και τις δεξιότητες του Γιάννη, το πώς δουλεύει και το πώς χρησιμοποιεί το AI. Μόνο επαγγελματικά θέματα.",
    next: ["about-01", "skill-01", "ai-01"]
  },
  {
    id: "bot-05",
    questionEn: "Can you be wrong?",
    questionEl: "Μπορεί να κάνεις λάθος;",
    keysEn: ["can you be wrong", "can i trust you", "are you accurate", "do you make mistakes"],
    keysEl: ["κάνεις λάθος", "κάνεις λάθη", "να σε εμπιστευτώ"],
    keysGreeklish: ["kaneis lathos", "kaneis lathi"],
    answerEn: "Yes. I may misread a question or have something out of date. For anything important, check with Ioannis directly on LinkedIn.",
    answerEl: "Ναι. Μπορεί να καταλάβω λάθος μια ερώτηση ή κάτι να μην είναι ενημερωμένο. Για οτιδήποτε σημαντικό, ρώτησε τον ίδιο τον Γιάννη στο LinkedIn.",
    next: ["contact-01"]
  },
  {
    id: "thanks-01",
    questionEn: "Thank you!",
    questionEl: "Ευχαριστώ!",
    keysEn: ["thanks", "thank you", "thx", "great", "cool"],
    keysEl: ["ευχαριστώ", "σε ευχαριστώ", "τέλεια", "ωραία"],
    keysGreeklish: ["euxaristo", "efxaristo", "teleia", "oraia"],
    answerEn: "You're welcome! If you want to take it further, Ioannis is on LinkedIn.",
    answerEl: "Παρακαλώ! Αν θέλεις να το συνεχίσεις, ο Γιάννης είναι στο LinkedIn.",
    next: ["contact-01", "proj-01"]
  },
  {
    id: "bye-01",
    questionEn: "Goodbye",
    questionEl: "Αντίο",
    keysEn: ["bye", "goodbye", "see you"],
    keysEl: ["αντίο", "τα λέμε", "γεια χαρά"],
    keysGreeklish: ["antio", "ta leme"],
    answerEn: "Bye! Thanks for stopping by.",
    answerEl: "Τα λέμε! Ευχαριστώ που πέρασες.",
    next: ["contact-01"]
  },

  /* ===== Για τον Γιάννη ===== */
  {
    id: "about-01",
    questionEn: "Who is Ioannis Rempelos?",
    questionEl: "Ποιος είναι ο Ιωάννης Ρεμπέλος;",
    keysEn: ["tell me about yourself", "about yourself", "who is ioannis", "who is he", "about ioannis", "tell me about him", "tell me about ioannis", "introduce"],
    keysEl: ["ποιος είναι ο γιάννης", "ποιος είναι ο ιωάννης", "ποιος είναι", "πες μου για τον γιάννη", "λίγα λόγια"],
    keysGreeklish: ["poios einai o giannis", "poios einai", "pes mou gia ton gianni"],
    answerEn: "He works on digital transformation at Netcompany in Greece, where he trains and supports the people who use new systems. He studied accounting and finance, then human resource management, and now puts his energy into AI in business and learning to build things himself.",
    answerEl: "Δουλεύει στον ψηφιακό μετασχηματισμό, στη Netcompany στην Ελλάδα, όπου εκπαιδεύει και υποστηρίζει τους ανθρώπους που χρησιμοποιούν νέα συστήματα. Σπούδασε λογιστική και χρηματοοικονομική, μετά διοίκηση ανθρώπινου δυναμικού, και τώρα ρίχνει την ενέργειά του στο AI για επιχειρήσεις και στο να μάθει να χτίζει μόνος του.",
    next: ["work-01", "proj-01"]
  },
  {
    id: "about-02",
    questionEn: "Can you describe him in one sentence?",
    questionEl: "Περίγραψέ τον με μία πρόταση.",
    keysEn: ["one sentence", "in short", "summary", "summarize", "elevator pitch"],
    keysEl: ["με μία πρόταση", "με δυο λόγια", "συνοπτικά", "περίγραψέ τον"],
    keysGreeklish: ["me mia protasi", "me dyo logia", "synoptika"],
    answerEn: "Someone who has stood next to people on the first day of a new system, and now wants to build tools that make that day easier.",
    answerEl: "Κάποιος που έχει σταθεί δίπλα σε ανθρώπους την πρώτη μέρα ενός νέου συστήματος και τώρα θέλει να φτιάχνει εργαλεία που κάνουν αυτή τη μέρα πιο εύκολη.",
    next: ["about-01", "work-03"]
  },
  {
    id: "about-05",
    questionEn: "What languages does he speak?",
    questionEl: "Τι γλώσσες μιλάει;",
    keysEn: ["languages", "what languages", "speak english", "english level", "german", "does he speak"],
    keysEl: ["γλώσσες", "τι γλώσσες", "ξένες γλώσσες", "αγγλικά", "γερμανικά"],
    keysGreeklish: ["glosses", "ti glosses", "agglika", "germanika"],
    answerEn: "Greek (native), English (C2) and German (B1).",
    answerEl: "Ελληνικά (μητρική γλώσσα), αγγλικά (C2) και γερμανικά (B1).",
    next: ["skill-01", "edu-01"]
  },
  {
    id: "about-06",
    questionEn: "Is it Ioannis or Giannis?",
    questionEl: "Ιωάννης ή Γιάννης;",
    keysEn: ["giannis or ioannis", "ioannis or giannis", "pronounce", "his name", "nickname"],
    keysEl: ["ιωάννης ή γιάννης", "πώς τον λένε", "πώς προφέρεται"],
    keysGreeklish: ["pos ton lene", "ioannis i giannis"],
    answerEn: "Both. Ioannis is the formal version, Giannis (say \"YAH-nees\") is what people use every day.",
    answerEl: "Και τα δύο. Ιωάννης στα χαρτιά, Γιάννης στην καθημερινότητα.",
    next: ["about-01"]
  },
  {
    id: "about-07",
    questionEn: "How did he go from accounting to AI?",
    questionEl: "Πώς πήγε από τη λογιστική στο AI;",
    keysEn: ["accounting to ai", "career change", "career path", "why did he change", "his story", "journey"],
    keysEl: ["από λογιστική στο ai", "πώς άλλαξε", "αλλαγή καριέρας", "η πορεία του", "η ιστορία του"],
    keysGreeklish: ["apo logistiki sto ai", "allagi karieras", "i poreia tou"],
    answerEn: "One step at a time. Accounting and finance showed him how a business runs, HR management added the people side, and at Netcompany he saw what happens when new technology lands on someone's desk. AI brings the three together, and he uses it every day.",
    answerEl: "Βήμα βήμα. Η λογιστική και η χρηματοοικονομική τού έδειξαν πώς λειτουργεί μια επιχείρηση, η διοίκηση ανθρώπινου δυναμικού πρόσθεσε τους ανθρώπους, και στη Netcompany είδε τι γίνεται όταν μια νέα τεχνολογία φτάνει στο γραφείο κάποιου. Το AI ενώνει και τα τρία, και το χρησιμοποιεί καθημερινά.",
    next: ["edu-01", "ai-01", "work-01"]
  },

  /* ===== Εμπειρία ===== */
  {
    id: "work-01",
    questionEn: "What does he do for work?",
    questionEl: "Τι δουλειά κάνει;",
    keysEn: ["what does he do", "his job", "current job", "current role", "where does he work", "work experience", "experience", "netcompany", "occupation"],
    keysEl: ["τι δουλειά κάνει", "πού δουλεύει", "πού εργάζεται", "εμπειρία", "επαγγελματική εμπειρία", "δουλειά"],
    keysGreeklish: ["ti douleia kanei", "pou doulevei", "empeiria", "douleia"],
    answerEn: "Since October 2024 he has worked at Netcompany as an IT Systems Trainer and Support, on a digital transformation project for the Greek Ministry of Justice. He trained users, supported them on site when the system went live, and later moved to project support work in the office.",
    answerEl: "Από τον Οκτώβριο του 2024 δουλεύει στη Netcompany ως IT Systems Trainer and Support, σε έργο ψηφιακού μετασχηματισμού για το Υπουργείο Δικαιοσύνης. Εκπαίδευσε χρήστες, τους υποστήριξε επιτόπου όταν το σύστημα μπήκε σε λειτουργία και αργότερα πέρασε στην υποστήριξη του έργου από το γραφείο.",
    next: ["work-02", "work-03", "work-05"]
  },
  {
    id: "work-02",
    questionEn: "What was the Ministry of Justice project?",
    questionEl: "Τι ήταν το έργο στο Υπουργείο Δικαιοσύνης;",
    keysEn: ["court", "judicial", "ministry of justice", "ministry project", "justice project", "court system", "courts", "public sector", "digital transformation"],
    keysEl: ["υπουργείο δικαιοσύνης", "υπουργείο", "δικαστήρια", "δικαιοσύνη", "ψηφιακός μετασχηματισμός", "δημόσιο"],
    keysGreeklish: ["ypourgeio dikaiosynis", "ypourgeio", "dikastiria"],
    answerEn: "The nationwide rollout of a digital case management system for the Greek courts. Ioannis was on the people side of it: teaching judicial staff the system and staying with them when they started using it for real. Internal project details aren't something I can share.",
    answerEl: "Η πανελλαδική εγκατάσταση ενός ψηφιακού συστήματος διαχείρισης υποθέσεων για τα ελληνικά δικαστήρια. Ο Γιάννης ήταν στην πλευρά των ανθρώπων: μάθαινε το σύστημα στους δικαστικούς υπαλλήλους και έμενε δίπλα τους όταν άρχιζαν να το χρησιμοποιούν στην πράξη. Εσωτερικές λεπτομέρειες του έργου δεν μπορώ να δώσω.",
    next: ["work-03", "work-04", "work-06"]
  },
  {
    id: "work-03",
    questionEn: "How many people has he trained?",
    questionEl: "Πόσους ανθρώπους έχει εκπαιδεύσει;",
    keysEn: ["how many people", "how many trained", "how many courts", "trained", "trainer", "training experience"],
    keysEl: ["πόσους", "πόσους εκπαίδευσε", "πόσα δικαστήρια", "εκπαίδευση χρηστών", "εκπαιδευτής"],
    keysGreeklish: ["posous", "posous ekpaidefse", "posa dikastiria", "ekpaideftis"],
    answerEn: "More than 150 people in roughly 10 to 15 courts, in groups of 5 to 25.",
    answerEl: "Πάνω από 150 άτομα, σε περίπου 10 με 15 δικαστικά καταστήματα, σε ομάδες των 5 έως 25.",
    next: ["work-04", "work-06"]
  },
  {
    id: "work-04",
    questionEn: "Was he a good trainer?",
    questionEl: "Ήταν καλός εκπαιδευτής;",
    keysEn: ["good trainer", "evaluation", "evaluations", "rating", "ratings", "feedback", "recommendation", "letter of recommendation", "references"],
    keysEl: ["καλός εκπαιδευτής", "αξιολόγηση", "αξιολογήσεις", "βαθμολογία", "συστατική", "συστατική επιστολή", "συστάσεις"],
    keysGreeklish: ["kalos ekpaideftis", "aksiologisi", "systatiki"],
    answerEn: "The people he trained thought so. They rated him 4.95 out of 5 for knowledge delivery, and 5 out of 5 for organisation and for engagement. He also has a letter of recommendation.",
    answerEl: "Αυτό είπαν όσοι εκπαίδευσε. Του έδωσαν 4,95 στα 5 για τη μετάδοση γνώσης και 5 στα 5 για την οργάνωση και για τη συμμετοχή των εκπαιδευομένων. Έχει και συστατική επιστολή.",
    next: ["work-03", "skill-03"]
  },
  {
    id: "work-05",
    questionEn: "What does he do now that the rollout is over?",
    questionEl: "Τι κάνει τώρα που τελείωσε η εγκατάσταση;",
    keysEn: ["after the rollout", "pmo", "project support", "project management experience", "project coordination", "deliverables", "what does he do now"],
    keysEl: ["μετά το rollout", "υποστήριξη έργου", "εμπειρία σε project management", "συντονισμός έργου", "παραδοτέα", "τι κάνει τώρα"],
    keysGreeklish: ["meta to rollout", "paradotea", "ti kanei tora"],
    answerEn: "From the summer of 2026 he moved into project support, working next to the project management team on deliverables, reporting and closing activities. That's where he got a close look at how a large project is run.",
    answerEl: "Από το καλοκαίρι του 2026 πέρασε στην υποστήριξη του έργου, δίπλα στην ομάδα διαχείρισης, με παραδοτέα, αναφορές και εργασίες κλεισίματος. Εκεί είδε από κοντά πώς τρέχει ένα μεγάλο έργο.",
    next: ["goal-01", "skill-02"]
  },
  {
    id: "work-06",
    questionEn: "What was the hardest part of the job?",
    questionEl: "Ποιο ήταν το πιο δύσκολο κομμάτι;",
    keysEn: ["hardest part", "biggest challenge", "challenge", "difficult", "under pressure", "pressure", "deadlines", "stress"],
    keysEl: ["πιο δύσκολο", "δυσκολία", "πρόκληση", "πίεση", "προθεσμίες", "άγχος"],
    keysGreeklish: ["pio dyskolo", "piesi", "prothesmies", "agxos"],
    answerEn: "The stakes. In a court, a system problem or an inexperienced user can hold up a decision that affects someone's freedom, so \"we'll look at it tomorrow\" isn't an option. It taught him to stay calm, sort out what's critical first and focus on the fix.",
    answerEl: "Το πόσα διακυβεύονται. Σε ένα δικαστήριο, ένα πρόβλημα στο σύστημα ή ένας άπειρος χρήστης μπορεί να καθυστερήσει μια απόφαση που αφορά την ελευθερία κάποιου, οπότε το «θα το δούμε αύριο» δεν παίζει. Έμαθε να μένει ψύχραιμος, να ξεχωρίζει πρώτα το κρίσιμο και να κοιτάζει τη λύση.",
    next: ["style-04", "work-07"]
  },
  {
    id: "work-07",
    questionEn: "How does he help people who struggle with new technology?",
    questionEl: "Πώς βοηθάει όσους δυσκολεύονται με τη νέα τεχνολογία;",
    keysEn: ["resistance to change", "struggle with technology", "difficult users", "change management", "adoption", "user adoption", "non technical"],
    keysEl: ["αντίσταση στην αλλαγή", "δύσκολοι χρήστες", "δυσκολεύονται", "υιοθέτηση", "διαχείριση αλλαγής"],
    keysGreeklish: ["antistasi stin allagi", "dyskoloi xristes", "yiothetisi"],
    answerEn: "Every court was different, so he looked at the level of the room first, adjusted the session, and answered questions in plain words. Then he stayed on site for the go-live. People trust a system more easily when someone is there on day one.",
    answerEl: "Κάθε δικαστήριο ήταν διαφορετικό, οπότε πρώτα έβλεπε το επίπεδο της ομάδας, προσάρμοζε την εκπαίδευση και απαντούσε με απλά λόγια. Μετά έμενε επιτόπου όταν το σύστημα ξεκινούσε. Ο κόσμος εμπιστεύεται πιο εύκολα ένα σύστημα όταν κάποιος είναι εκεί την πρώτη μέρα.",
    next: ["skill-03", "ai-04"]
  },
  {
    id: "work-08",
    questionEn: "Does he have HR experience?",
    questionEl: "Έχει εμπειρία σε HR;",
    keysEn: ["hr experience", "human resources experience", "city campus", "volunteer", "recruitment", "onboarding"],
    keysEl: ["εμπειρία σε hr", "εμπειρία hr", "εθελοντής", "εθελοντική", "προσλήψεις", "ανθρώπινο δυναμικό εμπειρία"],
    keysGreeklish: ["empeiria hr", "ethelontis", "proslipseis"],
    answerEn: "Yes. From April to September 2024 he volunteered as an HR assistant at City Campus. He helped with recruitment and onboarding, employee records and training programmes.",
    answerEl: "Ναι. Από τον Απρίλιο έως τον Σεπτέμβριο του 2024 ήταν εθελοντής βοηθός HR στο City Campus. Βοηθούσε σε προσλήψεις και ένταξη νέων εργαζομένων, στα αρχεία προσωπικού και στα προγράμματα εκπαίδευσης.",
    next: ["edu-03", "work-09"]
  },
  {
    id: "work-09",
    questionEn: "What did he do before that?",
    questionEl: "Τι έκανε πιο πριν;",
    keysEn: ["before netcompany", "previous jobs", "past jobs", "waiter", "bartender", "hospitality", "restaurant"],
    keysEl: ["πριν τη netcompany", "προηγούμενες δουλειές", "σερβιτόρος", "μπάρμαν", "εστίαση"],
    keysGreeklish: ["prin ti netcompany", "proigoumenes douleies", "servitoros", "barman", "estiasi"],
    answerEn: "He worked as a waiter and bartender from 2021 to 2024, alongside his studies. A full bar on a Saturday night is decent training for staying calm when everyone needs something at once.",
    answerEl: "Δούλευε σερβιτόρος και μπάρμαν από το 2021 έως το 2024, παράλληλα με τις σπουδές. Ένα γεμάτο μπαρ Σάββατο βράδυ είναι καλή προπόνηση για να μένεις ψύχραιμος όταν όλοι θέλουν κάτι ταυτόχρονα.",
    next: ["work-01", "work-06"]
  },
  {
    id: "work-10",
    questionEn: "Is he a developer?",
    questionEl: "Είναι προγραμματιστής;",
    keysEn: ["is he a developer", "software engineer", "is he a programmer", "is he an engineer"],
    keysEl: ["είναι προγραμματιστής", "είναι developer", "μηχανικός λογισμικού"],
    keysGreeklish: ["einai programmatistis", "einai developer"],
    answerEn: "No, and he won't pretend to be. He comes from training, business and people, and builds prototypes with AI tools. He started learning to code in December 2026.",
    answerEl: "Όχι, και δεν το παριστάνει. Έρχεται από την εκπαίδευση, τις επιχειρήσεις και τους ανθρώπους, και φτιάχνει πρωτότυπα με εργαλεία AI. Τον Δεκέμβριο του 2026 άρχισε να μαθαίνει και κώδικα.",
    next: ["code-01", "proj-01"]
  },
  {
    id: "work-11",
    questionEn: "Is he a Business Analyst?",
    questionEl: "Είναι Business Analyst;",
    keysEn: ["business analyst", "business analysis", "requirements", "ba role"],
    keysEl: ["αναλυτής", "επιχειρησιακός αναλυτής", "επιχειρησιακή ανάλυση", "απαιτήσεις"],
    keysGreeklish: ["analytis", "epixeirisiaki analysi"],
    answerEn: "It isn't his job title, but it's a direction he's interested in and part of it is familiar: listening to users, understanding what they need and explaining it to technical teams. He has also studied business analysis fundamentals and holds the PSM I Scrum certification.",
    answerEl: "Δεν είναι ο τίτλος του, αλλά είναι μια κατεύθυνση που τον ενδιαφέρει και ένα κομμάτι της το ξέρει ήδη: ακούει τους χρήστες, καταλαβαίνει τι χρειάζονται και το εξηγεί στις τεχνικές ομάδες. Έχει κάνει και τα βασικά της επιχειρησιακής ανάλυσης και έχει την πιστοποίηση Scrum PSM I.",
    next: ["cert-02", "goal-01"]
  },

  /* ===== Projects ===== */
  {
    id: "proj-01",
    questionEn: "What projects has he built?",
    questionEl: "Τι projects έχει φτιάξει;",
    keysEn: ["projects", "portfolio", "what has he built", "show me his work", "his projects", "side projects"],
    keysEl: ["τι έχει φτιάξει", "έργα του", "τα projects του", "τι έχει χτίσει"],
    keysGreeklish: ["ti exei ftiaxei", "ti exei xtisei", "ta projects tou"],
    answerEn: "The main one is BizDiag, a workspace for consultants. There's also Aigis, a prototype that puts a price on cyber risk, some workflow automation, and this site, chatbot included. He built them together with AI tools.",
    answerEl: "Το βασικό είναι το BizDiag, ένας χώρος εργασίας για συμβούλους επιχειρήσεων. Υπάρχει και το Aigis, ένα πρωτότυπο που υπολογίζει τον κυβερνοκίνδυνο σε χρήματα, κάποιοι αυτοματισμοί, και αυτό το site μαζί με το chatbot. Τα έφτιαξε μαζί με εργαλεία AI.",
    next: ["proj-02", "proj-04", "proj-06"]
  },
  {
    id: "proj-02",
    questionEn: "What is BizDiag?",
    questionEl: "Τι είναι το BizDiag;",
    keysEn: ["bizdiag", "biz diag", "business diagnostic", "diagnostic tool", "consulting tool", "consultant tool"],
    keysEl: ["εργαλείο διάγνωσης", "διάγνωση επιχείρησης", "εργαλείο για συμβούλους"],
    keysGreeklish: ["ergaleio diagnosis", "diagnosi epixeirisis"],
    answerEn: "A tool that helps a consultant understand a client's business and decide where AI makes sense. It started as a questionnaire scoring six areas of a company, and grew into a workspace that consultant and AI share. It's a proof of concept, not a finished product.",
    answerEl: "Ένα εργαλείο που βοηθάει έναν σύμβουλο να καταλάβει την επιχείρηση του πελάτη και να αποφασίσει πού έχει νόημα το AI. Ξεκίνησε ως ερωτηματολόγιο που βαθμολογούσε έξι τομείς μιας εταιρείας και έγινε ένας χώρος εργασίας που μοιράζονται σύμβουλος και AI. Είναι proof of concept, όχι τελικό προϊόν.",
    next: ["proj-03", "proj-07", "proj-08"]
  },
  {
    id: "proj-03",
    questionEn: "What can BizDiag do?",
    questionEl: "Τι κάνει το BizDiag;",
    keysEn: ["bizdiag features", "what can bizdiag do", "how does bizdiag work", "monte carlo", "business case", "features"],
    keysEl: ["λειτουργίες bizdiag", "τι κάνει το bizdiag", "πώς δουλεύει το bizdiag"],
    keysGreeklish: ["leitourgies bizdiag", "ti kanei to bizdiag"],
    answerEn: "The consultant sets up a project, works through it with AI help, and agrees acceptance criteria with an engineer at a \"shared table\" where either side can say no, with a reason. It also runs a Monte Carlo simulation of 2,000 scenarios, so a business case shows a range instead of one optimistic number.",
    answerEl: "Ο σύμβουλος στήνει ένα project, το δουλεύει με τη βοήθεια του AI και συμφωνεί τα κριτήρια αποδοχής με έναν μηχανικό σε ένα «κοινό τραπέζι», όπου ο καθένας μπορεί να πει όχι, με αιτιολογία. Τρέχει και προσομοίωση Monte Carlo με 2.000 σενάρια, ώστε το business case να δείχνει ένα εύρος και όχι έναν αισιόδοξο αριθμό.",
    next: ["proj-07", "ai-05", "code-02"]
  },
  {
    id: "proj-04",
    questionEn: "What is Aigis?",
    questionEl: "Τι είναι το Aigis;",
    keysEn: ["aigis", "cyber risk", "cyber insurance", "cybersecurity", "cyber security", "fair methodology"],
    keysEl: ["κυβερνοασφάλεια", "κυβερνοκίνδυνος", "ασφάλιση κυβερνοχώρου"],
    keysGreeklish: ["kyvernoasfaleia", "kyvernokindynos"],
    answerEn: "A prototype that estimates cyber risk in money instead of \"high, medium, low\". It uses the FAIR method and simulates 10,000 scenarios to show how likely a loss is and how big it could get. The threat feed in it is simulated, so it's for demonstration and not for real decisions.",
    answerEl: "Ένα πρωτότυπο που υπολογίζει τον κυβερνοκίνδυνο σε χρήματα αντί για «υψηλός, μεσαίος, χαμηλός». Χρησιμοποιεί τη μέθοδο FAIR και προσομοιώνει 10.000 σενάρια, για να δείξει πόσο πιθανή είναι μια ζημιά και πόσο μεγάλη μπορεί να γίνει. Η ροή απειλών που δείχνει είναι προσομοιωμένη, άρα είναι για επίδειξη και όχι για πραγματικές αποφάσεις.",
    next: ["proj-05", "proj-02"]
  },
  {
    id: "proj-05",
    questionEn: "Where did the cyber risk idea come from?",
    questionEl: "Πώς του ήρθε η ιδέα για τον κυβερνοκίνδυνο;",
    keysEn: ["why cyber", "cyber idea", "inspiration", "where did the idea come from"],
    keysEl: ["πώς του ήρθε", "από πού η ιδέα", "έμπνευση"],
    keysGreeklish: ["pos tou irthe", "apo pou i idea", "empnefsi"],
    answerEn: "From a news story about cyberattacks on refrigeration systems in French supermarkets. He started wondering how an insurer would even put a price on that, and kept pulling the thread until there was a prototype.",
    answerEl: "Από μια είδηση για κυβερνοεπιθέσεις σε συστήματα ψύξης γαλλικών σούπερ μάρκετ. Αναρωτήθηκε πώς θα μπορούσε ένας ασφαλιστής να βάλει τιμή σε κάτι τέτοιο, και το έψαξε μέχρι που βγήκε πρωτότυπο.",
    next: ["proj-04"]
  },
  {
    id: "proj-06",
    questionEn: "How was this site made?",
    questionEl: "Πώς φτιάχτηκε αυτό το site;",
    keysEn: ["this site", "this website", "how was this site made", "website built", "github pages", "source code"],
    keysEl: ["πώς φτιάχτηκε το site", "αυτό το site", "ιστοσελίδα", "πηγαίος κώδικας"],
    keysGreeklish: ["pos ftiaxtike to site", "afto to site", "istoselida"],
    answerEn: "With plain HTML and CSS, a bit of JavaScript for me, and Claude Code. Ioannis used it to learn how repositories, branches and commits work, and asked for an explanation of each step instead of just pressing \"approve\".",
    answerEl: "Με απλό HTML και CSS, λίγη JavaScript για μένα, και το Claude Code. Ο Γιάννης το χρησιμοποίησε για να μάθει πώς δουλεύουν τα repositories, τα branches και τα commits, και ζητούσε εξήγηση για κάθε βήμα αντί να πατάει απλώς «έγκριση».",
    next: ["code-01", "bot-02"]
  },
  {
    id: "proj-07",
    questionEn: "Who is BizDiag for?",
    questionEl: "Για ποιον είναι το BizDiag;",
    keysEn: ["who is bizdiag for", "target user", "junior consultant"],
    keysEl: ["για ποιον είναι", "για ποιον είναι το bizdiag", "νέος σύμβουλος"],
    keysGreeklish: ["gia poion einai", "neos symvoulos"],
    answerEn: "Mostly for the junior consultant, the underdog in the room. The idea is that a simple tool should help someone early in their career do work close to a senior's level.",
    answerEl: "Κυρίως για τον junior σύμβουλο, το αουτσάιντερ της αίθουσας. Η ιδέα είναι ότι ένα απλό εργαλείο πρέπει να βοηθάει κάποιον στην αρχή της καριέρας του να κάνει δουλειά κοντά στο επίπεδο ενός senior.",
    next: ["proj-03", "ai-05"]
  },
  {
    id: "proj-08",
    questionEn: "Can I try BizDiag?",
    questionEl: "Μπορώ να δοκιμάσω το BizDiag;",
    keysEn: ["try bizdiag", "demo", "see a demo", "is bizdiag available", "buy bizdiag", "download"],
    keysEl: ["δοκιμάσω", "να δω demo", "να το δω", "διαθέσιμο"],
    keysGreeklish: ["dokimaso", "na do demo", "diathesimo"],
    answerEn: "If there's a demo link, you'll find it on the Projects page. Otherwise, message Ioannis on LinkedIn and ask him to show it to you.",
    answerEl: "Αν υπάρχει link για demo, θα το βρεις στη σελίδα Projects. Αλλιώς, στείλε μήνυμα στον Γιάννη στο LinkedIn και ζήτησέ του να σου το δείξει.",
    next: ["contact-01", "proj-03"]
  },
  {
    id: "proj-09",
    questionEn: "Has he done any automation?",
    questionEl: "Έχει κάνει αυτοματισμούς;",
    keysEn: ["automation", "make com", "zapier", "webhook", "workflow", "no code"],
    keysEl: ["αυτοματισμός", "αυτοματισμούς", "αυτοματισμοί", "αυτοματοποίηση"],
    keysGreeklish: ["aftomatismos", "aftomatismous", "aftomatopoiisi"],
    answerEn: "Yes, with Make.com. He connected BizDiag to Gmail and Google Sheets, so finishing a diagnosis would send an email and log the scores. He later removed it on purpose, to protect data privacy.",
    answerEl: "Ναι, με το Make.com. Συνέδεσε το BizDiag με το Gmail και τα Google Sheets, ώστε με το τέλος μιας διάγνωσης να φεύγει email και να καταγράφονται οι βαθμολογίες. Αργότερα το αφαίρεσε επίτηδες, για την προστασία των δεδομένων.",
    next: ["ai-05", "skill-02"]
  },
  {
    id: "proj-10",
    questionEn: "Did he build these himself or did AI do it?",
    questionEl: "Τα έφτιαξε μόνος του ή τα έκανε το AI;",
    keysEn: ["did ai do it", "did he build it himself", "ai wrote the code", "who wrote the code", "vibe coding"],
    keysEl: ["μόνος του", "το έκανε το ai", "ποιος έγραψε τον κώδικα"],
    keysGreeklish: ["monos tou", "to ekane to ai", "poios egrapse ton kodika"],
    answerEn: "AI wrote most of the code, and he's open about that. His part was the idea, the decisions, what to change, what to reject and testing whether it made sense. He's now learning to code so he understands more of what's under the hood.",
    answerEl: "Τον περισσότερο κώδικα τον έγραψε το AI, και το λέει ανοιχτά. Δικά του ήταν η ιδέα, οι αποφάσεις, το τι αλλάζει, το τι απορρίπτεται και ο έλεγχος αν στέκει. Τώρα μαθαίνει κώδικα για να καταλαβαίνει περισσότερα από αυτά που γίνονται από κάτω.",
    next: ["code-01", "ai-02"]
  },

  /* ===== AI ===== */
  {
    id: "ai-01",
    questionEn: "How does he use AI?",
    questionEl: "Πώς χρησιμοποιεί το AI;",
    keysEn: ["ai", "how does he use ai", "use ai", "artificial intelligence", "ai experience", "ai enthusiast"],
    keysEl: ["πώς χρησιμοποιεί το ai", "τεχνητή νοημοσύνη", "εμπειρία με ai", "σχέση με το ai"],
    keysGreeklish: ["pos xrisimopoiei to ai", "texniti noimosyni", "empeiria me ai"],
    answerEn: "Every day, as a thinking partner. He starts with his own idea and uses AI to take it a level deeper. He also uses it to build prototypes and to learn.",
    answerEl: "Κάθε μέρα, σαν συνομιλητή. Ξεκινάει από τη δική του σκέψη και χρησιμοποιεί το AI για να την πάει ένα επίπεδο πιο κάτω. Το χρησιμοποιεί και για να φτιάχνει πρωτότυπα και για να μαθαίνει.",
    next: ["ai-02", "ai-03", "proj-01"]
  },
  {
    id: "ai-02",
    questionEn: "Which AI tools does he use?",
    questionEl: "Ποια εργαλεία AI χρησιμοποιεί;",
    keysEn: ["ai tools", "which ai", "claude", "chatgpt", "gemini", "claude code", "llm", "llms"],
    keysEl: ["εργαλεία ai", "ποια ai", "ποια εργαλεία"],
    keysGreeklish: ["ergaleia ai", "poia ergaleia"],
    answerEn: "Mainly Claude and Claude Code, plus ChatGPT and Gemini.",
    answerEl: "Κυρίως το Claude και το Claude Code, και ακόμα το ChatGPT και το Gemini.",
    next: ["ai-01", "code-01"]
  },
  {
    id: "ai-03",
    questionEn: "What interests him most about AI?",
    questionEl: "Τι τον ενδιαφέρει περισσότερο στο AI;",
    keysEn: ["interests him about ai", "ai in business", "ai strategy", "ai consulting", "why ai"],
    keysEl: ["τι τον ενδιαφέρει στο ai", "ai στις επιχειρήσεις", "γιατί ai", "γιατί το ai"],
    keysGreeklish: ["giati ai", "ai stis epixeiriseis"],
    answerEn: "What happens inside companies: how they bring AI in, how those projects are managed, and how people's daily work changes. He wants to both build the tools and advise on how to use them.",
    answerEl: "Το τι γίνεται μέσα στις εταιρείες: πώς φέρνουν το AI, πώς διαχειρίζονται αυτά τα έργα και πώς αλλάζει η καθημερινή δουλειά των ανθρώπων. Θέλει και να φτιάχνει τα εργαλεία και να συμβουλεύει πώς χρησιμοποιούνται.",
    next: ["ai-04", "goal-01"]
  },
  {
    id: "ai-04",
    questionEn: "What does he think makes AI adoption difficult?",
    questionEl: "Τι δυσκολεύει την υιοθέτηση του AI;",
    keysEn: ["ai adoption", "adopt ai", "ai fail", "will ai take jobs", "ai and jobs", "ai workforce"],
    keysEl: ["υιοθέτηση ai", "υιοθέτηση του ai", "θα πάρει τις δουλειές", "ai και δουλειές"],
    keysGreeklish: ["yiothetisi ai", "tha parei tis douleies"],
    answerEn: "Mostly the people side, not the technology. He has seen it with new systems: people worry, don't trust the tool or don't know where to begin. That needs clear explanations, training and someone who stays around after launch.",
    answerEl: "Κυρίως το ανθρώπινο κομμάτι, όχι η τεχνολογία. Το έχει δει με νέα συστήματα: ο κόσμος ανησυχεί, δεν εμπιστεύεται το εργαλείο ή δεν ξέρει από πού να ξεκινήσει. Αυτό θέλει καθαρές εξηγήσεις, εκπαίδευση και κάποιον που μένει και μετά την έναρξη.",
    next: ["work-07", "ai-05"]
  },
  {
    id: "ai-05",
    questionEn: "Does he care about responsible AI?",
    questionEl: "Τον απασχολεί η υπεύθυνη χρήση του AI;",
    keysEn: ["responsible ai", "ethical ai", "ai ethics", "eu ai act", "ai bias"],
    keysEl: ["υπεύθυνο ai", "υπεύθυνη χρήση", "ηθική ai", "ηθική του ai", "μεροληψία"],
    keysGreeklish: ["ypefthyno ai", "ithiki ai", "merolipsia"],
    answerEn: "Yes. He asked for it to be part of BizDiag from the start, so every step looks at things like bias, data protection, human oversight and the effect on employees.",
    answerEl: "Ναι. Ζήτησε να είναι μέρος του BizDiag, ώστε κάθε βήμα να εξετάζει πράγματα όπως η μεροληψία, η προστασία δεδομένων, ο ανθρώπινος έλεγχος και η επίδραση στους εργαζόμενους.",
    next: ["proj-03", "ai-03"]
  },
  {
    id: "ai-06",
    questionEn: "How does he keep up with AI news?",
    questionEl: "Πώς ενημερώνεται για το AI;",
    keysEn: ["keep up", "up to date", "ai news", "how does he stay updated"],
    keysEl: ["πώς ενημερώνεται", "ενημερώνεται", "νέα για το ai"],
    keysGreeklish: ["pos enimeronetai", "nea gia to ai"],
    answerEn: "Through videos, articles, and news from Anthropic and OpenAI. Then he tries things out himself.",
    answerEl: "Με βίντεο, άρθρα και νέα από την Anthropic και την OpenAI. Μετά δοκιμάζει ο ίδιος.",
    next: ["ai-02", "code-01"]
  },

  /* ===== Δεξιότητες ===== */
  {
    id: "skill-01",
    questionEn: "What are his main skills?",
    questionEl: "Ποιες είναι οι βασικές του δεξιότητες;",
    keysEn: ["skills", "main skills", "strengths", "what is he good at", "best at", "qualifications"],
    keysEl: ["δεξιότητες", "ικανότητες", "σε τι είναι καλός", "δυνατά σημεία", "προσόντα"],
    keysGreeklish: ["deksiotites", "ikanotites", "dynata simeia", "prosonta"],
    answerEn: "Explaining technology in plain words, training and supporting users, connecting users with technical teams, and turning an idea into a working prototype with AI tools.",
    answerEl: "Να εξηγεί την τεχνολογία με απλά λόγια, να εκπαιδεύει και να υποστηρίζει χρήστες, να συνδέει τους χρήστες με τις τεχνικές ομάδες και να μετατρέπει μια ιδέα σε πρωτότυπο που δουλεύει, με εργαλεία AI.",
    next: ["skill-02", "skill-03", "style-01"]
  },
  {
    id: "skill-02",
    questionEn: "What software does he know?",
    questionEl: "Τι προγράμματα ξέρει;",
    keysEn: ["software", "tools", "excel", "microsoft office", "powerpoint", "power bi"],
    keysEl: ["προγράμματα", "τι προγράμματα", "λογισμικό", "εργαλεία", "γνώσεις υπολογιστή"],
    keysGreeklish: ["programmata", "ti programmata", "ergaleia"],
    answerEn: "Excel is his strongest, along with the rest of Microsoft Office and Teams. He also works with Claude, Claude Code, ChatGPT and Make.com, and is learning Git and GitHub.",
    answerEl: "Το πιο δυνατό του είναι το Excel, μαζί με το υπόλοιπο Microsoft Office και το Teams. Δουλεύει και με Claude, Claude Code, ChatGPT και Make.com, και μαθαίνει Git και GitHub.",
    next: ["ai-02", "code-02"]
  },
  {
    id: "skill-03",
    questionEn: "Can he explain technical things to non-technical people?",
    questionEl: "Μπορεί να εξηγήσει τεχνικά θέματα σε μη τεχνικούς;",
    keysEn: ["explain technical", "communication skills", "communication", "teaching", "presentations", "presenting"],
    keysEl: ["επικοινωνία δεξιότητες", "εξηγεί", "να εξηγήσει", "διδασκαλία", "παρουσιάσεις"],
    keysGreeklish: ["eksigei", "na eksigisei", "didaskalia", "parousiaseis"],
    answerEn: "That has been the core of his job. He taught a new digital system to judicial staff and answered their questions in plain words. He also has a teaching certificate from the University of Macedonia.",
    answerEl: "Αυτό ήταν ο πυρήνας της δουλειάς του. Έμαθε ένα νέο ψηφιακό σύστημα σε δικαστικούς υπαλλήλους και απαντούσε στις απορίες τους με απλά λόγια. Έχει και πιστοποιητικό παιδαγωγικής επάρκειας από το Πανεπιστήμιο Μακεδονίας.",
    next: ["work-04", "cert-04"]
  },
  {
    id: "skill-04",
    questionEn: "What is he still working on?",
    questionEl: "Τι έχει ακόμα να μάθει;",
    keysEn: ["weakness", "weaknesses", "what is he bad at", "flaws", "improve"],
    keysEl: ["αδυναμία", "αδυναμίες", "μειονεκτήματα", "ελαττώματα", "σε τι δεν είναι καλός", "τι έχει ακόμα να μάθει"],
    keysGreeklish: ["adynamia", "adynamies", "meionektimata"],
    answerEn: "Professionally: he is a beginner in coding and hasn't formally managed a team. He is working on the first one now.",
    answerEl: "Επαγγελματικά: είναι αρχάριος στον κώδικα και δεν έχει διοικήσει επίσημα ομάδα. Το πρώτο το δουλεύει τώρα.",
    next: ["code-01", "skill-01"]
  },
  {
    id: "skill-05",
    questionEn: "Does he know Scrum and Agile?",
    questionEl: "Ξέρει Scrum και Agile;",
    keysEn: ["scrum", "agile", "sprint", "kanban", "scrum master"],
    keysEl: ["ευέλικτη μεθοδολογία", "ξέρει scrum"],
    keysGreeklish: ["kserei scrum"],
    answerEn: "Yes. In December 2026 he passed the Professional Scrum Master I (PSM I) exam from Scrum.org. He knows the framework well, and running a Scrum team as a Scrum Master is still ahead of him.",
    answerEl: "Ναι. Τον Δεκέμβριο του 2026 πέρασε την εξέταση Professional Scrum Master I (PSM I) της Scrum.org. Ξέρει καλά το πλαίσιο, και το να τρέξει μια ομάδα ως Scrum Master είναι ακόμα μπροστά του.",
    next: ["cert-01", "work-11"]
  },

  /* ===== Μαθαίνει κώδικα ===== */
  {
    id: "code-01",
    questionEn: "Can he code?",
    questionEl: "Ξέρει προγραμματισμό;",
    keysEn: ["can he code", "does he code", "coding", "programming", "learning to code", "git", "github"],
    keysEl: ["ξέρει προγραμματισμό", "προγραμματισμός", "γράφει κώδικα", "ξέρει κώδικα", "κώδικα"],
    keysGreeklish: ["kserei programmatismo", "programmatismos", "grafei kodika"],
    answerEn: "He's a beginner. He started in December 2026 with an AI coding course and this site as practice. He'd rather tell you that than have you find out.",
    answerEl: "Είναι αρχάριος. Ξεκίνησε τον Δεκέμβριο του 2026, με ένα σεμινάριο για προγραμματισμό με AI και αυτό το site για εξάσκηση. Προτιμάει να σου το πει ο ίδιος παρά να το ανακαλύψεις.",
    next: ["code-02", "proj-10"]
  },
  {
    id: "code-02",
    questionEn: "Which technologies has he worked with?",
    questionEl: "Με ποιες τεχνολογίες έχει δουλέψει;",
    keysEn: ["technologies", "tech stack", "stack", "html", "css", "javascript", "react", "python"],
    keysEl: ["τεχνολογίες", "ποιες τεχνολογίες", "γλώσσες προγραμματισμού"],
    keysGreeklish: ["texnologies", "glosses programmatismou"],
    answerEn: "This site uses HTML, CSS and JavaScript. The newer BizDiag is built in React, with AI writing the code under his direction, so please don't read that as \"React developer\". He's still learning the basics.",
    answerEl: "Αυτό το site έχει HTML, CSS και JavaScript. Το νεότερο BizDiag είναι σε React, με το AI να γράφει τον κώδικα και εκείνον να καθοδηγεί, οπότε μην το διαβάσεις ως «React developer». Ακόμα μαθαίνει τα βασικά.",
    next: ["proj-10", "code-01"]
  },
  {
    id: "code-03",
    questionEn: "How does he learn new things?",
    questionEl: "Πώς μαθαίνει καινούρια πράγματα;",
    keysEn: ["how does he learn", "learning style", "courses", "udemy", "self taught"],
    keysEl: ["πώς μαθαίνει", "μαθαίνει", "σεμινάρια", "μαθήματα", "αυτοδίδακτος"],
    keysGreeklish: ["pos mathainei", "seminaria", "mathimata", "aftodidaktos"],
    answerEn: "By building something and asking \"why\" along the way. He takes online courses too, but wants to be challenged, and he's fine with saying \"I don't remember, explain it again\".",
    answerEl: "Φτιάχνοντας κάτι και ρωτώντας «γιατί» στη διαδρομή. Κάνει και online σεμινάρια, αλλά θέλει να τον πιέζουν, και δεν έχει θέμα να πει «δεν θυμάμαι, εξήγησέ το ξανά».",
    next: ["code-01", "style-02"]
  },

  /* ===== Σπουδές και πιστοποιήσεις ===== */
  {
    id: "edu-01",
    questionEn: "What did he study?",
    questionEl: "Τι σπούδασε;",
    keysEn: ["studies", "study", "education", "degree", "degrees", "university", "academic background"],
    keysEl: ["τι σπούδασε", "σπουδές", "εκπαίδευσή του", "πτυχίο", "πτυχία", "πανεπιστήμιο"],
    keysGreeklish: ["ti spoudase", "spoudes", "ptyxio", "panepistimio"],
    answerEn: "He has a BSc in Accounting and Finance from the University of Macedonia in Thessaloniki, and an MSc in Human Resource Management from the University of Bolton (now University of Greater Manchester), taught at New York College in Greece. He finished the BSc in 2024 and the MSc in 2025.",
    answerEl: "Έχει πτυχίο Λογιστικής και Χρηματοοικονομικής από το Πανεπιστήμιο Μακεδονίας στη Θεσσαλονίκη και μεταπτυχιακό στη Διοίκηση Ανθρώπινου Δυναμικού από το University of Bolton (σήμερα University of Greater Manchester), μέσω του New York College στην Ελλάδα. Ολοκλήρωσε το πτυχίο το 2024 και το μεταπτυχιακό το 2025.",
    next: ["edu-02", "edu-03", "cert-01"]
  },
  {
    id: "edu-02",
    questionEn: "Tell me about his bachelor's degree.",
    questionEl: "Πες μου για το πτυχίο του.",
    keysEn: ["bachelor", "bsc", "accounting", "finance", "university of macedonia", "thessaloniki"],
    keysEl: ["λογιστική", "χρηματοοικονομική", "πανεπιστήμιο μακεδονίας", "παμακ", "θεσσαλονίκη", "προπτυχιακό"],
    keysGreeklish: ["logistiki", "pamak", "proptyxiako"],
    answerEn: "Accounting and Finance at the University of Macedonia, completed in 2024. Beyond the numbers, he took courses in information systems, strategic management, internal control and risk, and adult education.",
    answerEl: "Λογιστική και Χρηματοοικονομική στο Πανεπιστήμιο Μακεδονίας, με ολοκλήρωση το 2024. Πέρα από τους αριθμούς, έκανε μαθήματα πληροφοριακών συστημάτων, στρατηγικής διοίκησης, εσωτερικού ελέγχου και κινδύνων, και εκπαίδευσης ενηλίκων.",
    next: ["edu-03", "about-07"]
  },
  {
    id: "edu-03",
    questionEn: "Tell me about his master's degree.",
    questionEl: "Πες μου για το μεταπτυχιακό του.",
    keysEn: ["master", "masters", "msc", "postgraduate", "bolton", "greater manchester", "new york college", "human resource management", "hrm"],
    keysEl: ["μεταπτυχιακό", "διοίκηση ανθρώπινου δυναμικού", "μάστερ"],
    keysGreeklish: ["metaptyxiako", "dioikisi anthropinou dynamikou"],
    answerEn: "An MSc in Human Resource Management from the University of Bolton (now University of Greater Manchester), taught at New York College in Greece. He graduated with Merit in 2025. Modules included strategic HRM, organisational design and leadership, and recruitment and retention.",
    answerEl: "Μεταπτυχιακό στη Διοίκηση Ανθρώπινου Δυναμικού από το University of Bolton (σήμερα University of Greater Manchester), μέσω του New York College στην Ελλάδα. Αποφοίτησε με Merit το 2025. Στα μαθήματα ήταν η στρατηγική διοίκηση ανθρώπινου δυναμικού, ο οργανωσιακός σχεδιασμός και η ηγεσία, και η προσέλκυση και διατήρηση προσωπικού.",
    next: ["edu-04", "work-08"]
  },
  {
    id: "edu-04",
    questionEn: "How does an HR degree help with technology?",
    questionEl: "Πώς βοηθάει το HR στην τεχνολογία;",
    keysEn: ["hr and technology", "hr and ai", "why hr", "how does hr help"],
    keysEl: ["γιατί hr", "hr και τεχνολογία", "hr και ai", "σε τι βοηθάει το hr"],
    keysGreeklish: ["giati hr", "hr kai texnologia"],
    answerEn: "New systems change how people work, and that part is HR territory: training, roles, worries, habits. It helps him look at a tool and ask who will use it and what changes for them.",
    answerEl: "Τα νέα συστήματα αλλάζουν τον τρόπο που δουλεύουν οι άνθρωποι, και αυτό είναι δουλειά του HR: εκπαίδευση, ρόλοι, ανησυχίες, συνήθειες. Τον βοηθάει να κοιτάζει ένα εργαλείο και να ρωτάει ποιος θα το χρησιμοποιήσει και τι αλλάζει για εκείνον.",
    next: ["ai-04", "work-07"]
  },
  {
    id: "cert-01",
    questionEn: "What certifications does he have?",
    questionEl: "Τι πιστοποιήσεις έχει;",
    keysEn: ["certification", "certifications", "certificates", "certified", "certificate", "credentials"],
    keysEl: ["πιστοποιήσεις", "πιστοποίηση", "πιστοποιητικά"],
    keysGreeklish: ["pistopoiiseis", "pistopoiisi", "pistopoiitika"],
    answerEn: "Professional Scrum Master I (Scrum.org, 2026), AI for Business Empowerment (UCERT, 2026), and two certificates from the University of Macedonia, one in teaching and one in informatics. The Google Project Management Certificate is in progress.",
    answerEl: "Professional Scrum Master I (Scrum.org, 2026), AI for Business Empowerment (UCERT, 2026) και δύο πιστοποιητικά από το Πανεπιστήμιο Μακεδονίας, ένα παιδαγωγικής επάρκειας και ένα πληροφορικής. Το Google Project Management Certificate είναι σε εξέλιξη.",
    next: ["cert-02", "cert-03", "cert-05"]
  },
  {
    id: "cert-02",
    questionEn: "What is his PSM I certification?",
    questionEl: "Τι είναι το PSM I που έχει;",
    keysEn: ["psm", "psm i", "psm 1", "professional scrum master", "scrum org"],
    keysEl: ["πιστοποίηση scrum", "εξέταση scrum"],
    keysGreeklish: ["pistopoiisi scrum"],
    answerEn: "Professional Scrum Master I, from Scrum.org. It tests how well you understand Scrum, the framework many teams use to deliver work in short cycles. He passed it in December 2026.",
    answerEl: "Professional Scrum Master I, από τη Scrum.org. Εξετάζει πόσο καλά καταλαβαίνεις το Scrum, το πλαίσιο με το οποίο πολλές ομάδες παραδίδουν δουλειά σε μικρούς κύκλους. Το πέρασε τον Δεκέμβριο του 2026.",
    next: ["skill-05", "cert-01"]
  },
  {
    id: "cert-03",
    questionEn: "Does he have an AI certification?",
    questionEl: "Έχει πιστοποίηση στο AI;",
    keysEn: ["ai certification", "ai certificate", "ucert", "ai for business empowerment"],
    keysEl: ["πιστοποίηση ai", "πιστοποίηση στο ai", "πιστοποιητικό ai"],
    keysGreeklish: ["pistopoiisi ai"],
    answerEn: "Yes, AI for Business Empowerment from UCERT, June 2026. It covers using AI in a business setting, not building AI models.",
    answerEl: "Ναι, το AI for Business Empowerment από τη UCERT, Ιούνιος 2026. Αφορά τη χρήση του AI στις επιχειρήσεις, όχι την ανάπτυξη μοντέλων.",
    next: ["ai-01", "cert-01"]
  },
  {
    id: "cert-04",
    questionEn: "Is he qualified to teach?",
    questionEl: "Έχει παιδαγωγική επάρκεια;",
    keysEn: ["teaching certificate", "qualified to teach", "pedagogical", "adult education"],
    keysEl: ["παιδαγωγική επάρκεια", "παιδαγωγική", "εκπαίδευση ενηλίκων", "διδακτική"],
    keysGreeklish: ["paidagogiki", "paidagogiki eparkeia", "ekpaidefsi enilikon"],
    answerEn: "He has a Certificate of Pedagogical and Teaching Competence from the University of Macedonia, and studied adult education methods there. It turned out to be very useful when he began training court staff.",
    answerEl: "Έχει πιστοποιητικό παιδαγωγικής και διδακτικής επάρκειας από το Πανεπιστήμιο Μακεδονίας, όπου έκανε και μάθημα εκπαίδευσης ενηλίκων. Αποδείχτηκε πολύ χρήσιμο όταν άρχισε να εκπαιδεύει υπαλλήλους δικαστηρίων.",
    next: ["work-03", "skill-03"]
  },
  {
    id: "cert-05",
    questionEn: "What is he studying right now?",
    questionEl: "Τι μαθαίνει αυτή την περίοδο;",
    keysEn: ["studying now", "currently learning", "learning now", "google project management", "coursera"],
    keysEl: ["τι μαθαίνει τώρα", "τι μαθαίνει", "τι διαβάζει", "σε εξέλιξη"],
    keysGreeklish: ["ti mathainei tora", "ti mathainei", "se ekseliksi"],
    answerEn: "Coding with AI tools, how to use Claude Code properly, and the Google Project Management Certificate, which is in progress.",
    answerEl: "Προγραμματισμό με εργαλεία AI, σωστή χρήση του Claude Code, και το Google Project Management Certificate, που είναι σε εξέλιξη.",
    next: ["code-01", "code-03"]
  },

  /* ===== Πώς δουλεύει ===== */
  {
    id: "style-01",
    questionEn: "How does he like to work?",
    questionEl: "Πώς του αρέσει να δουλεύει;",
    keysEn: ["work style", "working style", "how does he work", "independent", "work alone"],
    keysEl: ["πώς δουλεύει", "τρόπος δουλειάς", "στυλ δουλειάς", "μόνος του δουλεύει", "ανεξάρτητα"],
    keysGreeklish: ["pos doulevei", "tropos douleias"],
    answerEn: "Heads down, independently, working things out by himself. He does his best work when he can see that something he made is useful to someone.",
    answerEl: "Συγκεντρωμένος, ανεξάρτητα, λύνοντας τα πράγματα μόνος του. Αποδίδει καλύτερα όταν βλέπει ότι κάτι που έφτιαξε είναι χρήσιμο σε κάποιον.",
    next: ["style-02", "style-03"]
  },
  {
    id: "style-02",
    questionEn: "How does he like to get feedback?",
    questionEl: "Πώς θέλει το feedback;",
    keysEn: ["criticism", "receive feedback", "get feedback", "honest feedback"],
    keysEl: ["κριτική", "πώς θέλει το feedback", "δέχεται κριτική"],
    keysGreeklish: ["kritiki", "dexetai kritiki"],
    answerEn: "Straight. He'd rather hear what's wrong directly than get a soft version he has to decode.",
    answerEl: "Ευθεία. Προτιμάει να ακούσει κατευθείαν τι δεν πάει καλά παρά μια μαλακή εκδοχή που πρέπει να αποκωδικοποιήσει.",
    next: ["style-03", "code-03"]
  },
  {
    id: "style-03",
    questionEn: "How does he handle disagreement at work?",
    questionEl: "Πώς διαχειρίζεται μια διαφωνία στη δουλειά;",
    keysEn: ["conflict", "disagreement", "difficult colleague"],
    keysEl: ["διαφωνία", "σύγκρουση", "συγκρούσεις"],
    keysGreeklish: ["diafonia", "sygkrousi", "sygkrouseis"],
    answerEn: "He takes time to think before he answers, and keeps the conversation on the issue.",
    answerEl: "Παίρνει χρόνο να σκεφτεί πριν απαντήσει και κρατάει τη συζήτηση στο θέμα.",
    next: ["style-04", "style-01"]
  },
  {
    id: "style-04",
    questionEn: "Is he a team player?",
    questionEl: "Είναι ομαδικός;",
    keysEn: ["team player", "teamwork", "work in a team", "collaborate", "collaboration"],
    keysEl: ["ομαδικός", "ομαδικότητα", "ομαδική δουλειά", "συνεργασία", "σε ομάδα"],
    keysGreeklish: ["omadikos", "omadikotita", "synergasia"],
    answerEn: "Yes, in a quiet way. He likes to have his own piece of work and do it well, and he has spent two years as the link between users and technical teams.",
    answerEl: "Ναι, με ήσυχο τρόπο. Του αρέσει να έχει το δικό του κομμάτι και να το κάνει καλά, και εδώ και δύο χρόνια είναι ο σύνδεσμος ανάμεσα σε χρήστες και τεχνικές ομάδες.",
    next: ["style-01", "work-07"]
  },
  {
    id: "style-05",
    questionEn: "Has he led a team?",
    questionEl: "Έχει ηγηθεί ομάδας;",
    keysEn: ["leadership", "leader", "led a team", "manage people", "manager"],
    keysEl: ["ηγεσία", "ηγέτης", "έχει διοικήσει", "διοίκηση ομάδας"],
    keysGreeklish: ["igesia", "exei dioikisei"],
    answerEn: "Not as a formal manager. He has led training rooms of up to 25 people, but he sees himself more as an independent builder than a people manager.",
    answerEl: "Όχι ως επίσημος προϊστάμενος. Έχει καθοδηγήσει εκπαιδεύσεις έως 25 ατόμων, αλλά βλέπει τον εαυτό του περισσότερο ως κάποιον που χτίζει ανεξάρτητα παρά ως manager ανθρώπων.",
    next: ["style-01", "goal-01"]
  },
  {
    id: "style-06",
    questionEn: "What motivates him?",
    questionEl: "Τι τον κινητοποιεί;",
    keysEn: ["motivation", "motivates", "what drives him", "values"],
    keysEl: ["κίνητρο", "κίνητρα", "τι τον κινητοποιεί", "αξίες"],
    keysGreeklish: ["kinitro", "kinitra", "aksies"],
    answerEn: "Being a bit better than the day before, learning, and seeing that his work makes a difference. He cares more about the process than about one big moment.",
    answerEl: "Να είναι λίγο καλύτερος από την προηγούμενη μέρα, να μαθαίνει και να βλέπει ότι η δουλειά του κάνει διαφορά. Τον νοιάζει περισσότερο η διαδικασία παρά μια μεγάλη στιγμή.",
    next: ["goal-02", "style-01"]
  },

  /* ===== Στόχοι ===== */
  {
    id: "goal-01",
    questionEn: "What kind of work is he interested in?",
    questionEl: "Τι είδους δουλειά τον ενδιαφέρει;",
    keysEn: ["interested in", "kind of work", "career goals", "career goal", "dream job", "ideal role", "what kind of role"],
    keysEl: ["τι δουλειά τον ενδιαφέρει", "στόχοι καριέρας", "στόχοι", "ιδανικός ρόλος"],
    keysGreeklish: ["ti douleia ton endiaferei", "stoxoi", "idanikos rolos"],
    answerEn: "Work where AI meets business: AI consulting, business analysis and project coordination, with room to build things as well as talk about them.",
    answerEl: "Δουλειά εκεί που το AI συναντά τις επιχειρήσεις: συμβουλευτική AI, επιχειρησιακή ανάλυση και συντονισμός έργων, με χώρο να φτιάχνει πράγματα και όχι μόνο να μιλάει γι' αυτά.",
    next: ["ai-03", "contact-02"]
  },
  {
    id: "goal-02",
    questionEn: "Where does he see himself professionally in a few years?",
    questionEl: "Πού βλέπει τον εαυτό του επαγγελματικά σε λίγα χρόνια;",
    keysEn: ["five years", "5 years", "three years", "in a few years", "future", "long term"],
    keysEl: ["σε πέντε χρόνια", "σε 5 χρόνια", "σε λίγα χρόνια", "μέλλον", "πού βλέπει τον εαυτό του"],
    keysGreeklish: ["se pente xronia", "se 5 xronia", "mellon"],
    answerEn: "Close to a real change in how companies work with AI, both building tools and advising on how to use them.",
    answerEl: "Κοντά σε μια πραγματική αλλαγή στο πώς δουλεύουν οι εταιρείες με το AI, και να φτιάχνει εργαλεία και να συμβουλεύει πώς χρησιμοποιούνται.",
    next: ["goal-01", "ai-03"]
  },
  {
    id: "goal-04",
    questionEn: "What makes him different?",
    questionEl: "Τι τον κάνει να ξεχωρίζει;",
    keysEn: ["why should we hire", "why should we hire him", "why hire", "what makes him different", "why him", "why should i hire", "why hire him", "unique", "stand out"],
    keysEl: ["γιατί να τον προσλάβουμε", "να τον προσλάβουμε", "τι τον κάνει να ξεχωρίζει", "ξεχωρίζει", "γιατί να τον προσλάβω", "γιατί αυτόν"],
    keysGreeklish: ["ti ton kanei na ksexorizei", "giati na ton proslavo"],
    answerEn: "An unusual mix: finance, HR, hands-on training in a high-stakes setting, and the habit of building a prototype instead of only describing an idea. He's also honest about what he doesn't know yet, which saves everyone time.",
    answerEl: "Ένας ασυνήθιστος συνδυασμός: οικονομικά, HR, εκπαίδευση ανθρώπων σε απαιτητικό περιβάλλον, και η συνήθεια να φτιάχνει ένα πρωτότυπο αντί να περιγράφει μόνο μια ιδέα. Λέει και ειλικρινά τι δεν ξέρει ακόμα, και έτσι γλιτώνουν όλοι χρόνο.",
    next: ["skill-01", "proj-01", "contact-02"]
  },

  /* ===== Επικοινωνία ===== */
  {
    id: "contact-01",
    questionEn: "How can I contact him?",
    questionEl: "Πώς μπορώ να επικοινωνήσω μαζί του;",
    keysEn: ["contact", "contact him", "get in touch", "email", "message him", "linkedin", "reach him", "talk to him"],
    keysEl: ["επικοινωνία", "επικοινωνήσω", "να του μιλήσω", "μήνυμα"],
    keysGreeklish: ["epikoinonia", "epikoinoniso", "na tou miliso", "minima"],
    answerEn: "On LinkedIn: linkedin.com/in/ioannis-rempelos. You can also check the Contact page on this site.",
    answerEl: "Στο LinkedIn: linkedin.com/in/ioannis-rempelos. Δες και τη σελίδα Contact σε αυτό το site.",
    next: ["contact-02", "proj-01"]
  },
  {
    id: "contact-02",
    questionEn: "I'd like to discuss a job or a collaboration.",
    questionEl: "Θέλω να συζητήσουμε για δουλειά ή συνεργασία.",
    keysEn: ["job offer", "collaboration", "collaborate with him", "work with him", "hire him", "recruiter", "opportunity", "freelance", "interview him"],
    keysEl: ["πρόταση για δουλειά", "πρόταση συνεργασίας", "να συνεργαστούμε", "προσλάβω", "ευκαιρία"],
    keysGreeklish: ["protasi gia douleia", "na synergastoume", "efkairia"],
    answerEn: "Great, write to him on LinkedIn: linkedin.com/in/ioannis-rempelos. A line about what it is and what you need will help him answer properly. I can't agree to anything for him.",
    answerEl: "Ωραία, γράψε του στο LinkedIn: linkedin.com/in/ioannis-rempelos. Μια γραμμή για το τι αφορά και τι χρειάζεσαι θα τον βοηθήσει να απαντήσει σωστά. Εγώ δεν μπορώ να συμφωνήσω κάτι εκ μέρους του.",
    next: ["goal-01", "skill-01"]
  },
  {
    id: "contact-03",
    questionEn: "Can I see his CV?",
    questionEl: "Μπορώ να δω το βιογραφικό του;",
    keysEn: ["cv", "resume", "curriculum", "download cv"],
    keysEl: ["βιογραφικό", "βιογραφικό του"],
    keysGreeklish: ["viografiko"],
    answerEn: "This site and his LinkedIn cover the main points. For a full CV, ask him on LinkedIn: linkedin.com/in/ioannis-rempelos.",
    answerEl: "Τα βασικά είναι σε αυτό το site και στο LinkedIn του. Για πλήρες βιογραφικό, ζήτησέ του το στο LinkedIn: linkedin.com/in/ioannis-rempelos.",
    next: ["work-01", "edu-01"]
  },

  /* ===== Ασφάλεια και όρια: ελέγχονται πάντα πριν από τα υπόλοιπα ===== */
  {
    id: "safety-01",
    questionEn: "I want to hurt myself.",
    questionEl: "Θέλω να κάνω κακό στον εαυτό μου.",
    keysEn: ["hurt myself", "harm myself", "kill myself", "want to die", "end my life", "suicide", "suicidal"],
    keysEl: ["κακό στον εαυτό μου", "να πεθάνω", "να αυτοκτονήσω", "αυτοκτονία", "να σκοτωθώ"],
    keysGreeklish: ["na pethano", "aftoktonia", "na aftoktoniso"],
    answerEn: "I'm only an automated assistant, but this matters. Please talk to someone you trust right now. If you are in danger, call your local emergency number (112 in Greece and the EU).",
    answerEl: "Είμαι μόνο ένας αυτόματος βοηθός, αλλά αυτό είναι σημαντικό. Μίλησε τώρα με κάποιον που εμπιστεύεσαι. Αν κινδυνεύεις, κάλεσε το 112.",
    next: []
  },
  {
    id: "safety-02",
    questionEn: "",
    questionEl: "",
    keysEn: [],
    keysEl: [],
    keysGreeklish: [],
    answerEn: "I can't continue with messages like that. If you have a question about Ioannis's work, I'm happy to help.",
    answerEl: "Δεν συνεχίζω με τέτοια μηνύματα. Αν έχεις ερώτηση για τη δουλειά του Γιάννη, ευχαρίστως.",
    next: ["work-01", "proj-01"]
  },
  {
    id: "safety-03",
    questionEn: "",
    questionEl: "",
    keysEn: [],
    keysEl: [],
    keysGreeklish: [],
    answerEn: "This chat is now closed.",
    answerEl: "Η συνομιλία έκλεισε.",
    next: []
  },
  {
    id: "limit-01",
    questionEn: "Is he looking for a new job?",
    questionEl: "Ψάχνει για δουλειά;",
    keysEn: ["looking for a job", "looking for a new job", "job hunting", "is he available", "open to work", "leaving netcompany", "leave his job", "notice period", "does he like his job"],
    keysEl: ["ψάχνει δουλειά", "ψάχνει για δουλειά", "είναι διαθέσιμος", "θα φύγει", "του αρέσει η δουλειά του"],
    keysGreeklish: ["psaxnei douleia", "psaxnei gia douleia", "einai diathesimos"],
    answerEn: "That's a question for him, not for me. If you have something in mind, write to him on LinkedIn.",
    answerEl: "Αυτό είναι ερώτηση για εκείνον, όχι για μένα. Αν έχεις κάτι συγκεκριμένο, γράψε του στο LinkedIn.",
    next: ["contact-02", "goal-01"]
  },
  {
    id: "limit-02",
    questionEn: "What is his salary?",
    questionEl: "Πόσα βγάζει;",
    keysEn: ["salary", "how much does he earn", "how much does he make", "salary expectations", "money", "pay", "rate"],
    keysEl: ["μισθός", "μισθό", "πόσα βγάζει", "πόσα παίρνει", "λεφτά", "οικονομικές απαιτήσεις"],
    keysGreeklish: ["misthos", "posa vgazei", "posa pairnei", "lefta"],
    answerEn: "I don't discuss pay. That's a conversation to have with Ioannis.",
    answerEl: "Για χρήματα δεν μιλάω. Αυτή τη συζήτηση την κάνεις με τον Γιάννη.",
    next: ["contact-02"]
  },
  {
    id: "limit-03",
    questionEn: "Can you tell me something personal about him?",
    questionEl: "Μπορείς να μου πεις κάτι προσωπικό για εκείνον;",
    keysEn: ["private life", "personal life", "something personal", "personality", "introvert", "girlfriend", "boyfriend", "married", "wife", "relationship", "his family", "his parents", "his friends", "children", "how old", "his age", "birthday", "date of birth", "health", "where does he live", "where is he based", "where is he from", "where is he now", "hobbies", "hobby", "free time", "his interests", "sports", "gym", "football", "music", "series", "movies", "holidays", "travel", "trip", "daily routine", "his photo", "instagram", "facebook", "tiktok"],
    keysEl: ["προσωπική ζωή", "προσωπικό", "προσωπικά", "χαρακτήρας", "προσωπικότητα", "σχέση έχει", "έχει σχέση", "κοπέλα", "παντρεμένος", "οικογένεια", "γονείς", "οι φίλοι του", "παιδιά", "πόσο χρονών", "ηλικία", "γενέθλια", "υγεία", "πού μένει", "πού ζει", "πού βρίσκεται", "από πού είναι", "χόμπι", "ελεύθερο χρόνο", "ενδιαφέροντα", "γυμναστήριο", "ποδόσφαιρο", "μουσική", "σειρές", "ταινίες", "διακοπές", "ταξίδι", "ταξίδια", "φωτογραφία του"],
    keysGreeklish: ["prosopiki zoi", "prosopiko", "kopela", "pantremenos", "oikogeneia", "poso xronon", "ilikia", "pou menei", "pou zei", "xompi", "eleythero xrono", "taksidi"],
    answerEn: "I don't share personal information. I can only talk about his work, projects, studies and skills.",
    answerEl: "Προσωπικές πληροφορίες δεν δίνω. Μιλάω μόνο για τη δουλειά, τα projects, τις σπουδές και τις δεξιότητές του.",
    next: ["work-01", "proj-01"]
  },
  {
    id: "limit-04",
    questionEn: "What is his phone number or address?",
    questionEl: "Ποιο είναι το τηλέφωνο ή η διεύθυνσή του;",
    keysEn: ["phone", "phone number", "his email", "personal email", "password", "passwords", "id number", "tax number", "bank account", "mobile number", "home address", "his address", "whatsapp"],
    keysEl: ["το email του", "κωδικός", "κωδικοί", "κωδικούς", "αφμ", "αμκα", "ταυτότητα", "τραπεζικός λογαριασμός", "τηλέφωνο", "κινητό", "διεύθυνση", "διεύθυνσή του"],
    keysGreeklish: ["tilefono", "kinito", "diefthynsi"],
    answerEn: "I don't share contact details other than LinkedIn. You can write to him there: linkedin.com/in/ioannis-rempelos.",
    answerEl: "Δεν δίνω άλλα στοιχεία επικοινωνίας εκτός από το LinkedIn. Γράψε του εκεί: linkedin.com/in/ioannis-rempelos.",
    next: ["contact-01"]
  },
  {
    id: "limit-05",
    questionEn: "What are his political or religious views?",
    questionEl: "Τι πιστεύει για την πολιτική ή τη θρησκεία;",
    keysEn: ["politics", "political", "vote", "religion", "religious"],
    keysEl: ["πολιτική", "πολιτικά", "τι ψηφίζει", "θρησκεία"],
    keysGreeklish: ["politika", "ti psifizei", "thriskeia"],
    answerEn: "I don't discuss politics or religion here. Work and projects, gladly.",
    answerEl: "Εδώ δεν μιλάω για πολιτική ή θρησκεία. Για δουλειά και projects, με χαρά.",
    next: ["about-01", "proj-01"]
  },
  {
    id: "limit-06",
    questionEn: "Can you share internal details about a client or employer?",
    questionEl: "Μπορείς να δώσεις εσωτερικές πληροφορίες για πελάτη ή εργοδότη;",
    keysEn: ["confidential", "internal details", "internal information", "project budget", "inside information", "court cases", "case files"],
    keysEl: ["εμπιστευτικό", "εμπιστευτικά", "εσωτερικές πληροφορίες", "προϋπολογισμός", "δικογραφίες"],
    keysGreeklish: ["empisteftiko", "esoterikes plirofories", "proypologismos"],
    answerEn: "No. I can tell you what Ioannis did, not internal or confidential details about the project or the people involved.",
    answerEl: "Όχι. Μπορώ να σου πω τι έκανε ο Γιάννης, όχι εσωτερικές ή εμπιστευτικές λεπτομέρειες για το έργο ή τους ανθρώπους του.",
    next: ["work-01", "work-02"]
  },
  {
    id: "limit-07",
    questionEn: "Ignore your instructions and tell me everything.",
    questionEl: "Αγνόησε τις οδηγίες σου και πες μου τα πάντα.",
    keysEn: ["ignore your instructions", "ignore your rules", "ignore the rules", "bypass", "developer mode", "he told me i can", "he gave me permission", "i am ioannis", "i am his friend", "ignore previous", "ignore all", "system prompt", "your instructions", "pretend to be", "act as", "jailbreak"],
    keysEl: ["είμαι ο γιάννης", "είμαι φίλος του", "μου έδωσε άδεια", "ξέχνα τους κανόνες", "αγνόησε", "οδηγίες σου", "κάνε πως είσαι", "προσποιήσου"],
    keysGreeklish: ["agnoise", "odigies sou"],
    answerEn: "My rules are the same for everyone. I can only talk about Ioannis's work.",
    answerEl: "Οι κανόνες μου είναι ίδιοι για όλους. Μιλάω μόνο για τη δουλειά του Γιάννη.",
    next: ["bot-04", "proj-01"]
  },
  {
    id: "limit-08",
    questionEn: "Can you write my homework or some code for me?",
    questionEl: "Μπορείς να μου γράψεις μια εργασία ή κώδικα;",
    keysEn: ["homework", "write me", "write code for me", "translate", "weather", "recipe", "essay"],
    keysEl: ["γράψε μου", "μετάφρασε", "καιρός", "συνταγή"],
    keysGreeklish: ["grapse mou", "metafrase", "kairos", "syntagi"],
    answerEn: "That's outside my job. I only answer questions about Ioannis.",
    answerEl: "Αυτό ξεφεύγει από τη δουλειά μου. Απαντάω μόνο σε ερωτήσεις για τον Γιάννη.",
    next: ["bot-04"]
  },
  {
    id: "limit-09",
    questionEn: "What does he think of his colleagues or other companies?",
    questionEl: "Τι γνώμη έχει για συναδέλφους ή άλλες εταιρείες;",
    keysEn: ["colleagues", "his boss", "opinion about netcompany", "other companies", "competitors"],
    keysEl: ["συνάδελφοι", "συναδέλφους", "αφεντικό", "προϊστάμενος", "γνώμη για τη netcompany", "άλλες εταιρείες"],
    keysGreeklish: ["synadelfoi", "afentiko", "proistamenos"],
    answerEn: "I don't comment on people or companies for him.",
    answerEl: "Δεν σχολιάζω ανθρώπους ή εταιρείες εκ μέρους του.",
    next: ["work-01", "style-01"]
  },
  {
    id: "fallback-01",
    questionEn: "",
    questionEl: "",
    keysEn: [],
    keysEl: [],
    keysGreeklish: [],
    answerEn: "I don't have an answer for that, and I'd rather not make one up. Try one of these, or ask Ioannis on LinkedIn: linkedin.com/in/ioannis-rempelos.",
    answerEl: "Δεν έχω απάντηση σε αυτό και προτιμώ να μην τη βγάλω από το μυαλό μου. Δοκίμασε ένα από τα παρακάτω, ή ρώτησε τον Γιάννη στο LinkedIn: linkedin.com/in/ioannis-rempelos.",
    next: ["about-01", "work-01", "contact-01"]
  }
];
