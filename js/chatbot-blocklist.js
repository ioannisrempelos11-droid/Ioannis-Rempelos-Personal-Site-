/* =====================================================================
   chatbot-blocklist.js: το φίλτρο για βρισιές, απειλές και σεξουαλικά μηνύματα.

   ΠΡΟΣΟΧΗ: έχει προσβλητικές λέξεις, γιατί τις χρειάζεται το φίλτρο για να τις αναγνωρίζει.
   Δεν εμφανίζονται ποτέ στον επισκέπτη.
     stems: μπλοκάρει κάθε λέξη που ΑΡΧΙΖΕΙ έτσι
     words: μπλοκάρει μόνο την ΑΚΡΙΒΗ λέξη ή φράση
   ===================================================================== */
const CHAT_BLOCKLIST = {
  stems: ["fuck", "motherfuck", "shit", "bullshit", "bitch", "asshole", "cunt", "whore", "slut", "bastard", "wanker", "faggot", "nigg", "porn", "nude", "sexy", "sexual", "blowjob", "masturbat", "rapist", "nazi", "idiot", "stupid", "moron", "γαμησ", "γαμημ", "γαμιε", "γαμιο", "μαλακα", "μαλακι", "μαλακε", "πουταν", "πουτσ", "πουστ", "καριολ", "αρχιδ", "μουνι", "μουνο", "σκατα", "σκατο", "κωλο", "βυζι", "τσιμπουκ", "ξεκωλ", "σεξ", "πορν", "ναζι", "βλακα", "βλακε", "ηλιθι", "malaka", "malakes", "malakia", "malakis", "poutan", "pouts", "poust", "kariol", "arxid", "mouni", "skata", "skato", "gamisou", "gamimen", "gamiesai", "gamiol", "tsimpouk", "ksekol", "vlaka", "ilithi"],
  words: ["sex", "dick", "cock", "pussy", "tits", "ass", "rape", "naked", "horny", "fag", "retard", "send nudes", "kill you", "kill him", "i will find you", "γαμω", "γαμωτο", "γυμνος", "γυμνη", "καυλα", "καυλωμενος", "θα σε σκοτωσω", "θα τον σκοτωσω", "θα σε βρω", "θα τον βρω", "gamo", "gamoto", "gamw", "kavla", "tha se skotoso", "tha se vro"]
};
