/* =====================================================================
   chatbot.js: πώς δουλεύει το chatbot.
   Οι απαντήσεις είναι στο faq-data.js και το φίλτρο στο chatbot-blocklist.js.

   Δεν είναι AI. Όλα τρέχουν μέσα στον browser του επισκέπτη: δεν υπάρχει server,
   κλειδί ή κόστος, και ό,τι γράφει δεν αποθηκεύεται ούτε στέλνεται πουθενά.

   Το αρχείο φορτώνει μόνο όταν κάποιος ανοίξει το chat (δες js/site.js).
   Το ρομπότ (js/trainee-robot.js) είναι μόνο η εικόνα: αν δεν φορτώσει, το chat δουλεύει κανονικά.
   ===================================================================== */

/* ----- 1. Ρυθμίσεις και κείμενα του παραθύρου ----- */
const MAX_LENGTH = 300;       /* μέγιστοι χαρακτήρες ανά μήνυμα */
const MAX_BLOCKED = 3;        /* στο τρίτο μπλοκαρισμένο μήνυμα, η συνομιλία κλείνει */
const REPLY_DELAY = 1200;     /* πόσο "σκέφτεται" πριν απαντήσει, σε χιλιοστά του δευτερολέπτου */
const TYPING_PAUSE = 1600;    /* πόση ώρα χωρίς πληκτρολόγηση, μέχρι να σταματήσει να "ακούει" */
const START_SUGGESTIONS = ["about-01", "work-01", "proj-01", "contact-01"];
const LINKEDIN_TEXT = "linkedin.com/in/ioannis-rempelos";

const UI_TEXT = {
  en: {
    title: "Ioannis's assistant", note: "Automated, not AI", close: "Close chat",
    placeholder: "Ask about his work", input: "Your question", send: "Send",
    log: "Conversation", suggestions: "Suggested questions", hidden: "Message hidden"
  },
  el: {
    title: "Ο βοηθός του Γιάννη", note: "Αυτόματος, όχι AI", close: "Κλείσιμο συνομιλίας",
    placeholder: "Ρώτα για τη δουλειά του", input: "Η ερώτησή σου", send: "Στείλε",
    log: "Συνομιλία", suggestions: "Προτεινόμενες ερωτήσεις", hidden: "Το μήνυμα αποκρύφτηκε"
  }
};

/* Πολύ γενικές λέξεις: μετράνε λιγότερο, ώστε στο "experience with Scrum" να κερδίσει το Scrum. */
const GENERIC_KEYS = ["ai", "experience", "εμπειρια", "empeiria", "δουλεια", "douleia", "tools", "help", "βοηθεια", "voitheia"];
/* Στο "hello, can you assess his skills?" κερδίζει η ερώτηση και όχι ο χαιρετισμός. */
const SMALL_TALK = ["greeting-01", "thanks-01", "bye-01"];


/* ----- 2. Καθάρισμα του κειμένου ----- */

/* Μικρά γράμματα, χωρίς τόνους και σημεία στίξης, και το "ς" γίνεται "σ".
   Παράδειγμα: "Πού μένει;" -> "που μενει" */
function normalise(text) {
  return text
    .toLowerCase()
    .normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/ς/g, "σ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/* Για το φίλτρο: ξεσκεπάζει λέξεις γραμμένες με νούμερα, σύμβολα ή πολλά ίδια γράμματα. */
function normaliseDisguised(text) {
  const swaps = { "@": "a", "$": "s", "0": "o", "1": "i", "3": "e", "4": "a", "5": "s" };
  return normalise(text.replace(/[@$01345]/g, (sign) => swaps[sign])).replace(/(.)\1{2,}/gu, "$1");
}

/* Ψάχνει ολόκληρη λέξη ή φράση, όχι κομμάτι λέξης. Γι' αυτό βάζουμε κενά γύρω γύρω. */
function hasPhrase(message, phrase) {
  return (" " + message + " ").includes(" " + phrase + " ");
}


/* ----- 3. Ετοιμασία των δεδομένων (μία φορά) ----- */
const entries = new Map();    /* id -> θέμα, για να βρίσκουμε γρήγορα ένα θέμα από το id του */

for (const item of FAQ_DATA) {
  const greeklish = item.keysGreeklish.map(normalise);
  const others = [...item.keysEn, ...item.keysEl, item.questionEn, item.questionEl].map(normalise);
  entries.set(item.id, {
    ...item,
    greeklish,
    phrases: [...new Set([...others, ...greeklish])].filter(Boolean)
  });
}

const blockedStems = CHAT_BLOCKLIST.stems.map(normalise);
const blockedWords = CHAT_BLOCKLIST.words.map(normalise);


/* ----- 4. Βρες ποιο θέμα ταιριάζει ----- */

function isBlocked(text) {
  return [normalise(text), normaliseDisguised(text)].some((message) =>
    message.split(" ").some((word) => blockedStems.some((stem) => word.startsWith(stem))) ||
    blockedWords.some((phrase) => hasPhrase(message, phrase))
  );
}

/* Όσο περισσότερες λέξεις έχει η φράση που ταίριαξε, τόσο μεγαλύτερος ο βαθμός.
   Κάθε επιπλέον φράση που ταιριάζει δίνει ένα μικρό bonus. 0 = δεν ταιριάζει. */
function scoreEntry(entry, message) {
  const found = entry.phrases.filter((phrase) => hasPhrase(message, phrase));
  if (found.length === 0) return 0;
  const points = found.map((phrase) => GENERIC_KEYS.includes(phrase) ? 0.5 : phrase.split(" ").length);
  const score = Math.max(...points) + 0.1 * (found.length - 1);
  return SMALL_TALK.includes(entry.id) ? score / 100 : score;
}

/* Το καλύτερο θέμα μιας ομάδας ή null. Σε ισοπαλία κερδίζει αυτό που είναι πιο πάνω στο αρχείο. */
function bestMatch(message, belongs) {
  let best = null;
  let bestScore = 0;
  for (const entry of entries.values()) {
    const score = belongs(entry.id) ? scoreEntry(entry, message) : 0;
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }
  return best;
}

/* Η σειρά των ελέγχων. Σταματάει στον πρώτο που ταιριάζει, και η ασφάλεια είναι πάντα πρώτη. */
function findEntry(text) {
  const message = normalise(text);
  const isLimit = (id) => id.startsWith("limit-");
  const isNormal = (id) => !isLimit(id) && !id.startsWith("safety-") && id !== "fallback-01";

  return bestMatch(message, (id) => id === "safety-01")
    || (isBlocked(text) ? entries.get("safety-02") : null)
    || bestMatch(message, isLimit)
    || bestMatch(message, isNormal)
    || entries.get("fallback-01");
}

/* Όταν δεν ξέρει: οι 3 ερωτήσεις με τις περισσότερες παρόμοιες λέξεις.
   Παρόμοιες = ίδια πρώτα 5 γράμματα, π.χ. "certification" και "certificates". */
function closestQuestions(text) {
  const starts = (words) => new Set(words.split(" ").filter((word) => word.length >= 5).map((word) => word.slice(0, 5)));
  const asked = starts(normalise(text));
  const close = [...entries.values()]
    .filter((entry) => !/^(limit|safety|fallback|greeting|thanks|bye)-/.test(entry.id))
    .map((entry) => {
      const known = starts(entry.phrases.join(" "));
      return { id: entry.id, common: [...asked].filter((start) => known.has(start)).length };
    })
    .filter((item) => item.common > 0)
    .sort((a, b) => b.common - a.common)
    .map((item) => item.id);
  /* Αν δεν φτάνουν, συμπληρώνουμε με τις γενικές. */
  return [...new Set([...close, ...entries.get("fallback-01").next])].slice(0, 3);
}

/* Ελληνικά γράμματα ή λέξη σε Greeklish: ελληνικά. Αλλιώς αγγλικά. */
function detectLanguage(text, entry) {
  const isGreek = /\p{Script=Greek}/u.test(text)
    || entry.greeklish.some((phrase) => hasPhrase(normalise(text), phrase));
  return isGreek ? "el" : "en";
}


/* ----- 5. Το παράθυρο ----- */
let language = "en";
let blockedCount = 0;
let suggestionIds = START_SUGGESTIONS;

const chatWindow = document.createElement("section");
chatWindow.className = "chat-window tone-violet";
chatWindow.id = "chat-window";
chatWindow.setAttribute("role", "dialog");
chatWindow.hidden = true;
/* Σταθερός κώδικας δικός μας, χωρίς τίποτα από τον επισκέπτη: μόνο γι' αυτό επιτρέπεται εδώ το innerHTML. */
chatWindow.innerHTML = `
  <header class="chat-head">
    <div class="chat-titles"><h2 class="chat-title"></h2><p class="chat-note"></p></div>
    <button type="button" class="chat-lang" data-lang="en" aria-label="English">EN</button>
    <button type="button" class="chat-lang" data-lang="el" aria-label="Ελληνικά">EL</button>
    <button type="button" class="chat-close">&times;</button>
  </header>
  <div class="chat-robot"><img alt="" width="400" height="440"></div>
  <div class="chat-scroll" role="region" tabindex="0">
    <div class="chat-log" role="log"></div>
    <div class="chat-chips" role="group"></div>
  </div>
  <form class="chat-form">
    <input type="text" maxlength="${MAX_LENGTH}" autocomplete="off" enterkeyhint="send">
    <button type="submit" class="chat-send"></button>
  </form>`;

const find = (selector) => chatWindow.querySelector(selector);
const chatRobot = find(".chat-robot");
const chatScroll = find(".chat-scroll");                   /* το μέρος που κυλάει: συνομιλία και προτάσεις */
const chatLog = find(".chat-log");
const chatChips = find(".chat-chips");
const chatInput = find(".chat-form input");
const chatSend = find(".chat-send");
const chatButton = document.querySelector(".chat-open");   /* το στρογγυλό κουμπί, από το site.js */

/* Βάζει τα κείμενα του παραθύρου στη γλώσσα που ισχύει τώρα. */
function setLanguage(newLanguage) {
  language = newLanguage;
  const ui = UI_TEXT[language];
  chatWindow.lang = language;
  chatWindow.setAttribute("aria-label", ui.title);
  find(".chat-title").textContent = ui.title;
  find(".chat-note").textContent = ui.note;
  find(".chat-close").setAttribute("aria-label", ui.close);
  chatScroll.setAttribute("aria-label", ui.log);
  chatChips.setAttribute("aria-label", ui.suggestions);
  chatInput.placeholder = ui.placeholder;
  chatInput.setAttribute("aria-label", ui.input);
  chatSend.textContent = ui.send;
  for (const button of chatWindow.querySelectorAll(".chat-lang")) {
    button.setAttribute("aria-pressed", button.dataset.lang === language);
  }
  robot?.setLang(language);
  showSuggestions(suggestionIds);
}

/* Προσθέτει ένα συννεφάκι. who = "bot", "visitor" ή "hidden".
   textContent = μπαίνει ως απλό κείμενο. Αν κάποιος γράψει κώδικα, φαίνεται όπως είναι και δεν εκτελείται. */
function addMessage(who, text) {
  const bubble = document.createElement("p");
  bubble.className = "chat-bubble chat-" + who;
  bubble.lang = language;
  bubble.textContent = text;
  chatLog.append(bubble);
  chatScroll.scrollTop = chatScroll.scrollHeight;
  return bubble;
}

/* Γράφει μια απάντηση σε συννεφάκι. Μόνο το LinkedIn, και μόνο στις δικές μας απαντήσεις, γίνεται link. */
function fillAnswer(bubble, entry) {
  const text = language === "el" ? entry.answerEl : entry.answerEn;
  const [before, after] = text.split(LINKEDIN_TEXT);
  bubble.dataset.entry = entry.id;    /* για να μεταφραστεί, αν αλλάξει η γλώσσα */
  bubble.lang = language;
  bubble.textContent = before;
  if (after !== undefined) {
    const link = document.createElement("a");
    link.href = "https://www." + LINKEDIN_TEXT + "/";
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = LINKEDIN_TEXT;
    bubble.append(link, after);
  }
}

function showSuggestions(ids) {
  suggestionIds = ids;
  chatChips.replaceChildren(...ids.map((id) => {
    const entry = entries.get(id);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chat-chip";
    button.textContent = language === "el" ? entry.questionEl : entry.questionEn;
    button.addEventListener("click", () => {
      const question = addMessage("visitor", button.textContent);
      chatScroll.focus({ preventScroll: true });   /* το κουμπί φεύγει, οπότε το πληκτρολόγιο συνεχίζει από εδώ */
      reply(entry, question, entry.next);
    });
    return button;
  }));
}

/* Δείχνει την απάντηση αφού το ρομπότ "σκεφτεί" λίγο, με τρεις τελείες στο μεταξύ. */
let finishReply = null;    /* η απάντηση που περιμένει να εμφανιστεί, αν υπάρχει */

function reply(entry, question, nextIds) {
  showSuggestions([]);
  const dots = document.createElement("p");
  dots.className = "chat-bubble chat-bot chat-dots";
  dots.setAttribute("aria-hidden", "true");
  dots.append(...Array.from({ length: 3 }, () => document.createElement("i")));

  const showAnswer = () => {
    clearTimeout(timer);
    finishReply = null;
    dots.remove();
    fillAnswer(addMessage("bot", ""), entry);
    showSuggestions(nextIds);
    chatScroll.scrollTop = question.offsetTop - 12;   /* η ερώτηση στην κορυφή, για να διαβάζεται η απάντηση από την αρχή */
    robotAnswers(entry.id);
  };

  /* Αν κάποιος μπορεί να κινδυνεύει, η απάντηση έρχεται αμέσως. */
  const delay = entry.id === "safety-01" ? 0 : REPLY_DELAY;
  const timer = setTimeout(showAnswer, delay);
  finishReply = showAnswer;
  if (delay > 0) {
    chatLog.append(dots);
    chatScroll.scrollTop = chatScroll.scrollHeight;
    robotDoes("thinking");
  }
}

function closeConversation() {
  chatInput.disabled = true;
  chatSend.disabled = true;
}


/* ----- 6. Το ρομπότ -----
   Δεν είναι ο Γιάννης: είναι ο βοηθός του, στην πρώτη του μέρα στη δουλειά.
   Μόνο του κοιτάει τον κέρσορα, χαιρετάει και κοιμάται. Εμείς του λέμε μόνο πώς να αντιδράσει. */
let robot = null;             /* null = δεν έχει φορτώσει, ή το chat είναι κλειστό */
let robotRest = "idle";       /* η στάση του όταν δεν συμβαίνει κάτι */
let typingTimer;

const stillRobot = chatRobot.querySelector("img");         /* ακίνητη εικόνα, μέχρι να φορτώσει το 3D */
stillRobot.src = new URL("images/trainee-robot-full.png", siteRoot);

function robotDoes(state, options) {
  clearTimeout(typingTimer);
  robot?.setState(state, options);
}

/* Η αντίδραση που ταιριάζει σε κάθε απάντηση. */
function robotAnswers(id) {
  robotRest = { "safety-01": "care", "safety-03": "blocked" }[id] ?? "idle";
  if (robotRest !== "idle") robotDoes(robotRest);          /* μένει έτσι, δεν γυρίζει μόνο του στο "idle" */
  else if (id === "safety-02") robotDoes("blocked", { duration: 5000 });
  else if (id === "fallback-01") robotDoes("unknown");
  else if (id === "thanks-01") robotDoes("happy");
  else robotDoes("talking", { duration: 4000 });
}

/* "Ακούει" όσο ο επισκέπτης γράφει. */
function robotListens() {
  if (!robot || finishReply) return;                       /* finishReply: σκέφτεται ήδη μια απάντηση */
  if (robot.state !== "listening") robotDoes("listening");
  clearTimeout(typingTimer);
  typingTimer = setTimeout(() => robotDoes(robotRest), TYPING_PAUSE);
}

let robotFile;    /* γεμίζει στο πρώτο άνοιγμα, ώστε το αρχείο (0,6 MB) να κατέβει μία φορά */

async function startRobot() {
  try {
    robotFile ??= load("script", { src: new URL("js/trainee-robot.js", siteRoot) });   /* load: από το site.js */
    await robotFile;
    if (chatWindow.hidden || robot) return;                /* έκλεισε το chat όσο φόρτωνε */
    robot = TraineeRobot.mount(chatRobot, {
      lang: language,
      fallback: stillRobot.src,                            /* αν η συσκευή δεν δείχνει 3D */
      greet: robotRest === "idle" && !finishReply
    });
    stillRobot.hidden = true;
    if (finishReply) robotDoes("thinking");
    else if (robotRest !== "idle") robotDoes(robotRest);
  } catch {
    robotFile = undefined;    /* μένει η ακίνητη εικόνα, και το επόμενο άνοιγμα ξαναδοκιμάζει */
  }
}

/* Όταν κλείνει το chat, το ρομπότ φεύγει από τη μνήμη, για να μην κουράζει τη συσκευή. */
function stopRobot() {
  clearTimeout(typingTimer);
  robot?.destroy();
  robot = null;
  chatRobot.replaceChildren(stillRobot);
  stillRobot.hidden = false;
}


/* ----- 7. Τι γίνεται όταν ο επισκέπτης... ----- */

/* ...στέλνει μήνυμα */
find(".chat-form").addEventListener("submit", (event) => {
  event.preventDefault();       /* μη φορτώσεις ξανά τη σελίδα */
  const text = chatInput.value.trim();
  if (!text || text.length > MAX_LENGTH || chatInput.disabled) return;
  chatInput.value = "";
  finishReply?.();              /* αν η προηγούμενη απάντηση περιμένει ακόμα, εμφανίζεται τώρα */

  let entry = findEntry(text);
  setLanguage(detectLanguage(text, entry));

  if (entry.id === "safety-02") {
    /* Το μήνυμα δεν εμφανίζεται ποτέ: στη θέση του μπαίνει το "Message hidden". */
    const hidden = addMessage("hidden", UI_TEXT[language].hidden);
    blockedCount += 1;
    if (blockedCount >= MAX_BLOCKED) {
      entry = entries.get("safety-03");
      closeConversation();
    }
    reply(entry, hidden, entry.next);
    return;
  }

  const question = addMessage("visitor", text);
  reply(entry, question, entry.id === "fallback-01" ? closestQuestions(text) : entry.next);
});

/* ...γράφει, χωρίς να έχει στείλει ακόμα */
chatInput.addEventListener("input", robotListens);

/* ...αλλάζει γλώσσα: μεταφράζονται και οι απαντήσεις που φαίνονται ήδη */
for (const button of chatWindow.querySelectorAll(".chat-lang")) {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    for (const bubble of chatLog.querySelectorAll("[data-entry]")) {
      fillAnswer(bubble, entries.get(bubble.dataset.entry));
    }
  });
}

/* ...ανοίγει ή κλείνει το παράθυρο. Το κλείσιμο δεν σβήνει τη συνομιλία. */
function toggleChat(open = chatWindow.hidden) {
  chatWindow.hidden = !open;
  chatButton.setAttribute("aria-expanded", open);
  if (!open) {
    stopRobot();
    chatButton.focus();
    return;
  }
  startRobot();                 /* χωρίς αναμονή: το chat δουλεύει ήδη όσο φορτώνει το ρομπότ */
  if (matchMedia("(hover: hover)").matches && !chatInput.disabled) {
    chatInput.focus();
  } else {
    chatScroll.focus();         /* στο κινητό όχι στο πεδίο, για να μην πεταχτεί το πληκτρολόγιο */
  }
}

find(".chat-close").addEventListener("click", () => toggleChat(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !chatWindow.hidden) toggleChat(false);
});

/* ...ανοίγει το πληκτρολόγιο του κινητού. Το πληκτρολόγιο μπαίνει ΠΑΝΩ από τη σελίδα, οπότε μετράμε
   πόσο χώρο αφήνει και τον δίνουμε στο CSS. Όταν μένει λίγος, το ρομπότ κρύβεται (css/chatbot.css). */
function fitAboveKeyboard() {
  const screen = window.visualViewport;
  if (screen.scale > 1) return;                            /* ο επισκέπτης έχει κάνει ζουμ: δεν πειράζουμε τίποτα */
  const covered = window.innerHeight - screen.height - screen.offsetTop;
  chatWindow.style.setProperty("--covered", Math.max(0, covered) + "px");
  chatWindow.style.setProperty("--visible", screen.height + "px");
}
window.visualViewport?.addEventListener("resize", fitAboveKeyboard);
window.visualViewport?.addEventListener("scroll", fitAboveKeyboard);


/* ----- 8. Ξεκίνα ----- */
document.body.append(chatWindow);
setLanguage("en");
fillAnswer(addMessage("bot", ""), entries.get("greeting-01"));
