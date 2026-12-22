/* =====================================================================
   game.js: πώς δουλεύει το παιχνίδι στο Not Corporate Corner.
   Τα κείμενα είναι στο js/game-data.js και η εμφάνιση στο css/game.css.

   Με λίγα λόγια: 12 γύροι, μία κάρτα ο καθένας. Η επόμενη κάρτα μπαίνει στη σελίδα
   ΜΟΝΟ όταν απαντηθεί η προηγούμενη. Έτσι δεν χρειάζεται να μπλοκάρουμε το scroll.

   Όλα τρέχουν στον browser του επισκέπτη. Τίποτα δεν στέλνεται πουθενά.
   Κάθε κείμενο μπαίνει με textContent (απλό κείμενο), ποτέ με innerHTML.
   ===================================================================== */

/* Οι αγκύλες { } γύρω από όλο το αρχείο κρατούν τα ονόματα μέσα τους,
   ώστε να μη μπερδεύονται με ίδια ονόματα στο chatbot.js. */
{

/* ----- 1. Ρυθμίσεις ----- */
const ROUNDS = 12;
const POINTS = 100;              /* πόντοι για μια σωστή απάντηση */
const SPEED_POINTS = 50;         /* το μέγιστο bonus ταχύτητας */
const PENALTY = 1;               /* δευτερόλεπτα που κοστίζει μια λάθος λέξη */
const MAX_SCORE = 2650;          /* το μεγαλύτερο δυνατό σκορ... */
const MAX_SCORE_NO_TIMER = 2050; /* ...και χωρίς χρονόμετρο */
const GOOD_SCORE = 0.6;          /* από εδώ και πάνω το ρομπότ χαίρεται */

/* Κάθε είδος γύρου: ετικέτα, χρώμα κάρτας, δευτερόλεπτα, κουμπί που τον ξεκινά. */
const TYPES = {
  spot:      { label: "Find the word",      tone: "violet", seconds: 20, start: "Open email" },
  lie:       { label: "Find the lie",       tone: "pink",   seconds: 12, start: "Go" },
  translate: { label: "What does it mean?", tone: "blue",   seconds: 10, start: "Go" },
  meeting:   { label: "Meeting or email?",  tone: "orange", seconds: 5,  start: "Go" },
  buzz:      { label: "Buzzword hunt",      tone: "green",  seconds: 15, start: "Go" },
  nothing:   { label: "Do nothing",         tone: "lime",   seconds: 5,  start: "Go" },
  mute:      { label: "Wait for the signal", tone: "indigo", seconds: 3, start: "Go" }
};

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const root = document.documentElement;
const board = document.getElementById("game");          /* εδώ μπαίνουν οι κάρτες */
const startBox = document.getElementById("game-start"); /* εδώ μπαίνει το "Clock in" */


/* ----- 2. Μικρά εργαλεία ----- */

/* Φτιάχνει ένα στοιχείο HTML, π.χ. el("p", "why", "Κείμενο"). */
function el(tag, className = "", text = "") {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function button(className, text, onClick) {
  const element = el("button", className, text);
  element.type = "button";
  element.addEventListener("click", onClick);
  return element;
}

/* Ανακατεύει μια λίστα σαν τράπουλα (χωρίς να πειράξει την αρχική). */
function shuffle(list) {
  const cards = [...list];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

const randomFrom = (list) => list[Math.floor(Math.random() * list.length)];
const formatScore = (score) => score.toLocaleString("en-US");      /* 1840 -> 1,840 */
const formatTime = (seconds) => seconds.toFixed(1) + " s";         /* 2.41 -> 2.4 s */

/* Η μνήμη του browser: μόνο το καλύτερο σκορ και ο καλύτερος χρόνος.
   try/catch: αν είναι κλειστή, το παιχνίδι συνεχίζει χωρίς αυτήν. */
const records = {};
for (const name of ["corner-best", "corner-best-no-timer", "corner-fastest"]) {
  try { records[name] = Number(localStorage.getItem(name)); } catch { records[name] = 0; }   /* 0 = δεν υπάρχει ακόμα */
}
function saveRecord(name, value) {
  records[name] = value;
  try { localStorage.setItem(name, value); } catch { /* θα το θυμάται μόνο μέχρι να κλείσει η σελίδα */ }
}

/* Πηγαίνει σε μια κάρτα. Καλείται μόνο όταν ο παίκτης πατήσει κουμπί, ποτέ από μόνο του. */
function goTo(card) {
  card.scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth", block: "start" });
  card.querySelector("button")?.focus({ preventScroll: true });
}


/* ----- 3. Ποιοι γύροι θα παιχτούν ----- */

/* Η σειρά των ειδών. Ο 1ος είναι πάντα "translate" και ο 12ος πάντα "spot".
   Ανακατεύουμε τους υπόλοιπους μέχρι να βγει σειρά που τηρεί τους κανόνες. */
function pickOrder(timed) {
  while (true) {
    const middle = shuffle(["lie", "lie", "lie", "translate", "translate", "spot", "meeting", "meeting", "buzz", "surprise"]);
    const round = middle.indexOf("surprise") + 2;                    /* +2: μετράμε από το 1, και ο 1ος λείπει */
    const order = ["translate", ...middle, "spot"]
      .map((type) => type === "surprise" && !timed ? "meeting" : type);  /* χωρίς χρόνο, η έκπληξη δεν έχει νόημα */
    const noTwins = order.every((type, i) => type !== order[i - 1]);  /* ποτέ δύο ίδια στη σειρά */
    if (noTwins && round >= 5 && round <= 9) return order;
  }
}

/* Μία "τράπουλα" για κάθε είδος. Τραβάμε από πάνω, και όταν τελειώσει ξαναμπαίνουν όλα.
   Έτσι το "Play again" φέρνει πρώτα όσα δεν έχει δει ακόμα ο παίκτης. */
const boss = SPOT.find((email) => email.prompt.startsWith("Final boss"));   /* μόνο για τον 12ο γύρο */
let bossSeen = false;
const SOURCES = {
  spot: SPOT.filter((email) => email !== boss),
  lie: LIE,
  translate: TRANSLATE,
  meeting: MEETING,
  buzz: BUZZ,
  surprise: [...NOTHING.map((item) => ({ ...item, type: "nothing" })), ...MUTE.map((item) => ({ ...item, type: "mute" }))]
};
const decks = {};

function draw(type, usedNow) {
  if (!decks[type]?.length) {
    decks[type] = shuffle(SOURCES[type].filter((item) => !usedNow.includes(item)));   /* όχι δύο φορές στο ίδιο παιχνίδι */
    if (type === "spot" && usedNow.length > 0) bossSeen = false;
  }
  const item = decks[type].pop();
  usedNow.push(item);
  return item;
}

function pickRounds(timed) {
  const usedNow = [];
  return pickOrder(timed).map((type, i) => {
    if (i === ROUNDS - 1 && boss && !bossSeen) {
      bossSeen = true;
      return { type, item: boss };
    }
    const item = draw(type, usedNow);
    return { type: item.type ?? type, item };       /* το "surprise" γίνεται "nothing" ή "mute" */
  });
}


/* ----- 4. Πόντοι ----- */

/* Από την 3η σωστή στη σειρά: 25, 50, 75 και μετά πάντα 100. */
function streakPoints(streak) {
  return streak < 3 ? 0 : Math.min(100, (streak - 2) * 25);
}

/* Το bonus πέφτει ομαλά από 50 σε 0 όσο περνάει ο χρόνος. */
function speedPoints(used, seconds) {
  return Math.round(SPEED_POINTS * Math.max(0, 1 - used / seconds));
}

/* Ο τίτλος του τέλους: ο τελευταίος που το "from" του έχει ξεπεραστεί. */
function titleFor(share) {
  return TITLES.findLast((title) => share >= title.from) ?? TITLES[0];
}


/* ----- 5. Το χρονόμετρο -----
   Ένα για όλο το παιχνίδι. Ξεκινά μόνο αφού ο παίκτης πατήσει το κουμπί ΚΑΙ φαίνεται
   το 80% της κάρτας. Σταματά όσο η καρτέλα του browser είναι κρυμμένη. */
let clock = null;

function visibleShare(card) {
  const box = card.getBoundingClientRect();
  const top = bar.getBoundingClientRect().bottom;                       /* κάτω από την μπάρα του σκορ */
  const visible = Math.min(box.bottom, innerHeight) - Math.max(box.top, top);
  return visible / Math.min(box.height, innerHeight - top);             /* αν η κάρτα είναι ψηλότερη από την οθόνη, μετράει η οθόνη */
}

function startClock(card, seconds, onTick, onEnd) {
  const me = clock = { used: 0, last: null };
  const step = () => {
    if (clock !== me) return;                                           /* σταμάτησε στο μεταξύ */
    const now = performance.now();
    if (me.last !== null) me.used += (now - me.last) / 1000;
    if (me.last !== null || visibleShare(card) >= 0.8) me.last = now;
    if (me.used >= seconds) {
      clock = null;
      onEnd();
      return;
    }
    onTick(me.used);
    requestAnimationFrame(step);                                        /* ξανά στο επόμενο καρέ της οθόνης */
  };
  step();
}

function stopClock() {
  const used = clock?.used ?? 0;
  clock = null;
  return used;
}

/* Όταν κρύβεται η καρτέλα, τα καρέ σταματούν. Στην επιστροφή μετράμε από "τώρα", όχι από πριν. */
document.addEventListener("visibilitychange", () => {
  if (clock && clock.last !== null) clock.last = performance.now();
});


/* ----- 6. Η μπάρα πάνω: γύρος, σκορ, σερί ----- */
const bar = el("div", "game-bar");
const barFace = el("img");
barFace.src = "images/trainee-robot-head.png";
barFace.alt = "";
barFace.width = 36;
barFace.height = 36;
const barRound = el("span");
const barScore = el("span", "bar-score");
const barStreak = el("span", "bar-streak");
bar.append(barFace, barRound, barScore, barStreak);

let shownScore = 0;    /* ο αριθμός που φαίνεται τώρα, όσο "ανεβαίνει" προς το πραγματικό σκορ */

function updateBar() {
  barStreak.textContent = `Streak ${game.streak}`;
  /* Όσο μεγαλώνει το σερί, τόσο πιο ζεστό το χρώμα (css/game.css). */
  barStreak.dataset.heat = game.streak >= 8 ? 3 : game.streak >= 5 ? 2 : game.streak >= 3 ? 1 : 0;

  const owner = game;
  const from = shownScore;
  const started = performance.now();
  const count = () => {
    if (game !== owner) return;
    const part = reducedMotion.matches ? 1 : Math.min(1, (performance.now() - started) / 500);
    shownScore = Math.round(from + (owner.score - from) * part);
    barScore.textContent = `Score ${formatScore(shownScore)}`;
    if (part < 1) requestAnimationFrame(count);
  };
  count();
}

/* Ο αριθμός του γύρου ακολουθεί την κάρτα που κοιτάει ο παίκτης. */
const roundWatcher = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) barRound.textContent = `Round ${entry.target.dataset.number}/${ROUNDS}`;
  }
}, { rootMargin: "-50% 0px -50% 0px" });               /* μόνο μια γραμμή στη μέση της οθόνης */

/* Στον υπολογιστή το μενού μένει στην κορυφή, άρα η μπάρα κάθεται από κάτω του. Στο κινητό όχι: κερδίζουμε χώρο. */
const header = document.querySelector(".site-header");
function measureHeader() {
  const sticky = getComputedStyle(header).position === "sticky";
  root.style.setProperty("--head", (sticky ? header.offsetHeight : 0) + "px");
}
addEventListener("resize", measureHeader);


/* ----- 7. Ένας γύρος, από την αρχή ως το τέλος ----- */
let game = null;

function addRound() {
  const { type, item } = game.rounds[game.index];
  const settings = TYPES[type];
  const card = el("section", `slide round tone-${settings.tone}`);
  card.dataset.type = type;
  card.dataset.number = game.index + 1;
  card.setAttribute("aria-label", `Round ${game.index + 1} of ${ROUNDS}`);

  const top = el("div", "round-top");
  const time = el("span", "round-time", formatTime(type === "spot" ? 0 : settings.seconds));   /* το "spot" μετράει προς τα πάνω */
  time.setAttribute("aria-hidden", "true");           /* οι screen readers δεν διαβάζουν κάθε δέκατο */
  top.append(el("p", "kicker", settings.label), time);

  const track = el("div", "round-track");             /* η γραμμή που αδειάζει */
  track.setAttribute("aria-hidden", "true");
  track.append(el("i"));

  /* Στο "meeting" η ερώτηση κρύβεται μέχρι το "Go", αλλιώς τα 5 δευτερόλεπτα δεν έχουν νόημα. */
  const question = el("h2", "round-question", type === "meeting" ? settings.label : item.prompt ?? item.q);
  const body = el("div", "round-body");
  body.tabIndex = -1;
  const result = el("div", "round-result");
  result.setAttribute("role", "status");              /* ο screen reader διαβάζει το αποτέλεσμα μόλις εμφανιστεί */
  result.tabIndex = -1;

  const round = { card, body, question, result, item, type, seconds: settings.seconds, time, track, done: false };

  const go = button("btn btn-primary round-go", settings.start, () => {
    go.remove();
    card.classList.add("is-playing");
    PLAY[type](round);
  });
  body.append(go);

  /* Αν κάποιος κρατάει πατημένο το Enter, να μην απαντήσει κατά λάθος. */
  card.addEventListener("keydown", (event) => {
    if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
  });

  card.append(top, track, question, body, result);
  if (!game.timed) card.classList.add("no-timer");
  board.append(card);
  roundWatcher.observe(card);
  return card;
}

/* Ξεκινά τον χρόνο του γύρου. Χωρίς χρονόμετρο δεν κάνει τίποτα. */
function runClock(round, onEnd, countUp = false) {
  if (!game.timed) return;
  startClock(round.card, round.seconds, (used) => {
    round.time.textContent = formatTime(countUp ? used : round.seconds - used);
    round.track.firstChild.style.transform = `scaleX(${1 - used / round.seconds})`;
  }, onEnd);
}

/* Τέλος γύρου. Το "outcome" λέει τι έγινε:
     ok = σωστό ή λάθος, timeUp = τελείωσε ο χρόνος, line = η ατάκα,
     note = μια πληροφορία (π.χ. "Found in 2.4 s"), used = χρόνος, noSpeed = χωρίς bonus ταχύτητας */
function finish(round, { ok, timeUp = false, line = "", note = "", used = 0, noSpeed = false }) {
  if (round.done) return;
  round.done = true;
  stopClock();
  round.card.classList.remove("is-playing");
  round.card.classList.add("is-done", ok ? "is-right" : "is-wrong");
  if (timeUp) round.time.textContent = formatTime(game.timed && round.type === "spot" ? round.seconds : 0);

  let speed = 0;
  let extra = 0;
  if (ok) {
    game.streak += 1;
    game.longest = Math.max(game.longest, game.streak);
    speed = game.timed && !noSpeed ? speedPoints(used, round.seconds) : 0;
    extra = streakPoints(game.streak);
    game.score += POINTS + speed + extra;
  } else {
    game.streak = 0;
  }
  updateBar();

  /* Το κουτί με το αποτέλεσμα: εικονίδιο και λέξη, όχι μόνο χρώμα. */
  const head = el("p", "result-head");
  const icon = el("span", "result-icon", ok ? "\u2713" : "\u2717");     /* ✓ ή ✗ */
  icon.setAttribute("aria-hidden", "true");
  head.append(icon, el("strong", "", ok ? `Correct, +${POINTS + speed + extra}` : timeUp ? "Time's up, +0" : "Miss, +0"));
  if (extra) head.append(el("span", "result-extra", `streak bonus +${extra}`));

  const lines = el("div", "result-lines");
  if (note) lines.append(el("p", "result-note", note));
  lines.append(el("p", "", randomFrom(ok ? RIGHT : timeUp ? TIMEUP : WRONG)));
  if (line) lines.append(el("p", "", line));
  if (ok && STREAK[game.streak]) lines.append(el("p", "result-streak", STREAK[game.streak]));

  /* Τώρα, και μόνο τώρα, μπαίνει στη σελίδα το επόμενο: άλλος γύρος ή το τέλος. */
  const isLast = game.index === ROUNDS - 1;
  game.index += 1;
  const next = isLast ? addEnd() : addRound();

  const hint = el("span", "scroll-hint", "Scroll \u2193");              /* ↓ */
  hint.setAttribute("aria-hidden", "true");
  lines.append(hint);
  const nextButton = button("btn btn-next", isLast ? "See my result" : "Next", () => goTo(next));

  /* Αν ο παίκτης ήταν μέσα στην κάρτα με το πληκτρολόγιο, συνεχίζει από το αποτέλεσμα. */
  const wasInside = round.card.contains(document.activeElement) || document.activeElement === document.body;
  for (const option of round.body.querySelectorAll("button")) option.disabled = true;
  for (const word of round.body.querySelectorAll(".word")) {
    word.tabIndex = -1;
    word.setAttribute("aria-disabled", "true");
  }
  round.result.append(head, lines, nextButton);
  if (wasInside) round.result.focus({ preventScroll: true });
}


/* ----- 8. Τα είδη των γύρων ----- */

/* 8α. Επιλογές: "lie", "translate" και "meeting". options = [{ text, right }] */
function playChoice(round, options) {
  const list = el("div", "options");
  const buttons = options.map((option) => {
    const choice = button("option", option.text, () => answer(choice));
    return choice;
  });
  const rightButton = buttons[options.findIndex((option) => option.right)];

  function answer(choice) {
    if (round.done) return;
    const used = stopClock();
    const ok = choice === rightButton;
    rightButton.classList.add("right");
    rightButton.append(el("span", "option-tag", "\u2713 Right answer"));
    if (choice && !ok) {
      choice.classList.add("wrong");
      choice.append(el("span", "option-tag", "\u2717 Your answer"));
    }
    finish(round, { ok, timeUp: !choice, used, line: round.item.why });
  }

  list.append(...buttons);
  round.body.append(list);
  buttons[0].focus({ preventScroll: true });
  runClock(round, () => answer(null));                /* null = δεν πρόλαβε να διαλέξει */
}

/* 8β. Λέξεις που πατιούνται: "spot" και "buzz".
   Κόβει το κείμενο σε λέξεις. Οι φράσεις του "hits" μένουν ενωμένες, π.χ. "move the needle". */
function buildWords(text, hits, onPick) {
  const box = el("p", "words");
  const pattern = new RegExp(`\\b(${hits.join("|")})\\b`, "i");
  const words = [];

  const addWord = (piece, isHit) => {
    const word = el("span", "word", piece);
    word.setAttribute("role", "button");
    word.tabIndex = -1;
    word.addEventListener("click", () => onPick(word, isHit));
    words.push(word);
    box.append(word);
  };

  text.split(pattern).forEach((part, i) => {
    if (i % 2 === 1) { addWord(part, true); return; } /* οι θέσεις 1, 3, 5... είναι οι φράσεις που ψάχνουμε */
    for (const piece of part.split(/(\s+)/)) {
      if (/\p{L}/u.test(piece)) addWord(piece, false);
      else box.append(piece);                         /* κενά και σημεία στίξης */
    }
  });

  /* Πληκτρολόγιο: τα βελάκια αλλάζουν λέξη, το Enter ή το κενό τη διαλέγει. */
  words[0].tabIndex = 0;
  box.addEventListener("keydown", (event) => {
    const now = words.indexOf(event.target);
    if (now < 0) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!event.repeat) words[now].click();
      return;
    }
    const target = {
      ArrowRight: () => words[now + 1],
      ArrowLeft: () => words[now - 1],
      ArrowDown: () => nearestWord(words, now, 1),
      ArrowUp: () => nearestWord(words, now, -1)
    }[event.key];
    if (!target) return;
    event.preventDefault();                           /* να μην κυλήσει και η σελίδα */
    const next = target();
    if (!next) return;
    words[now].tabIndex = -1;
    next.tabIndex = 0;
    next.focus();
  });

  return { box, words };
}

/* Η πιο κοντινή λέξη στην από πάνω (-1) ή στην από κάτω (1) γραμμή. */
function nearestWord(words, now, direction) {
  const place = (word) => word.getClientRects()[0];
  const from = place(words[now]);
  let best = null;
  let bestDistance = Infinity;
  for (const word of words) {
    const to = place(word);
    const down = (to.top - from.top) * direction;
    if (down < from.height / 2) continue;             /* ίδια γραμμή, ή λάθος κατεύθυνση */
    const distance = down * 100 + Math.abs(to.left - from.left);   /* πρώτα η κοντινή γραμμή, μετά η κοντινή λέξη */
    if (distance < bestDistance) { best = word; bestDistance = distance; }
  }
  return best;
}

/* Λάθος λέξη: κουνιέται και κοστίζει 1 δευτερόλεπτο. Η ίδια λέξη δεν κοστίζει δεύτερη φορά. */
function wrongWord(word) {
  if (word.classList.contains("wrong")) return;
  word.classList.add("wrong");
  if (clock) {
    clock.used += PENALTY;
    word.dataset.cost = `+${PENALTY} s`;              /* το δείχνει το CSS πάνω από τη λέξη */
  }
}

/* Το χαρτί του email ή της ανάρτησης. */
function showPaper(round, box, subject) {
  const paper = el("div", "game-paper");
  if (subject) paper.append(el("p", "email-subject", `Subject: ${subject}`));
  paper.append(box);
  round.body.append(paper);
}

const PLAY = {
  lie(round) {
    const { a, t } = round.item;
    playChoice(round, shuffle([{ text: a, right: true }, ...t.map((text) => ({ text }))]));
  },

  translate(round) {
    const { a, w } = round.item;
    playChoice(round, shuffle([{ text: a, right: true }, ...w.map((text) => ({ text }))]));
  },

  meeting(round) {
    round.question.textContent = round.item.q;
    playChoice(round, [
      { text: "Meeting", right: round.item.a === "m" },
      { text: "Email", right: round.item.a === "e" }
    ]);
  },

  spot(round) {
    const { word: wanted, text, subject, win } = round.item;
    const { box, words } = buildWords(text, [wanted], (word, isHit) => {
      if (round.done) return;
      if (!isHit) { wrongWord(word); return; }
      const used = stopClock();
      word.classList.add("found");
      if (game.timed && wanted === "unfortunately") {
        saveRecord("corner-fastest", Math.min(records["corner-fastest"] || Infinity, used));
      }
      finish(round, { ok: true, used, line: win, note: game.timed ? `Found in ${formatTime(used)}` : "" });
    });
    showPaper(round, box, subject);
    words[0].focus({ preventScroll: true });
    runClock(round, () => {
      words.find((word) => word.textContent.toLowerCase() === wanted).classList.add("missed");
      finish(round, { ok: false, timeUp: true, note: "The word is marked in the email." });
    }, true);
  },

  buzz(round) {
    const { text, hits, why } = round.item;
    const found = new Set();
    const counter = el("p", "buzz-count");
    const showCount = () => { counter.textContent = `${found.size} of ${hits.length} found`; };

    const end = (timeUp, used) => {
      for (const word of words) {
        if (hits.includes(word.textContent) && !found.has(word)) word.classList.add("missed");
      }
      finish(round, {
        ok: found.size >= hits.length / 2,            /* οι μισές αρκούν για σωστό... */
        noSpeed: found.size < hits.length,            /* ...αλλά το bonus θέλει όλες */
        timeUp, used, line: why, note: `${found.size} of ${hits.length} found`
      });
    };

    const { box, words } = buildWords(text, hits, (word, isHit) => {
      if (round.done || found.has(word)) return;
      if (!isHit) { wrongWord(word); return; }
      found.add(word);
      word.classList.add("found");
      showCount();
      if (found.size === hits.length) end(false, stopClock());
    });
    showCount();
    showPaper(round, box);
    round.body.append(counter);
    if (!game.timed) {
      /* Χωρίς χρονόμετρο ο γύρος δεν τελειώνει μόνος του, οπότε χρειάζεται ένα κουμπί. */
      round.body.append(button("btn btn-secondary buzz-done", "I'm done", () => end(false, 0)));
    }
    words[0].focus({ preventScroll: true });
    runClock(round, () => end(true, round.seconds));
  },

  nothing(round) {
    const { button: label, win, lose } = round.item;
    round.body.append(button("btn btn-primary btn-tempting", label, () => finish(round, { ok: false, line: lose })));
    round.body.focus({ preventScroll: true });        /* όχι πάνω στο κουμπί: θα ήταν παγίδα για όσους παίζουν με πληκτρολόγιο */
    runClock(round, () => finish(round, { ok: true, line: win }));
  },

  mute(round) {
    const { signal, button: label, win, early, late } = round.item;
    let signalled = false;
    const sign = el("p", "mute-sign");
    sign.setAttribute("role", "alert");               /* ο screen reader το λέει αμέσως */
    const act = button("btn btn-primary btn-tempting", label, () => {
      const used = stopClock();
      finish(round, signalled ? { ok: true, used, line: win } : { ok: false, line: early });
    });
    round.body.append(sign, act);
    act.focus({ preventScroll: true });

    /* Πρώτα μια τυχαία αναμονή από 1,5 έως 4 δευτερόλεπτα, μετά το σήμα και ο κανονικός χρόνος. */
    startClock(round.card, 1.5 + Math.random() * 2.5, () => {}, () => {
      signalled = true;
      round.card.classList.replace("tone-indigo", "tone-yellow");
      sign.textContent = signal;
      runClock(round, () => finish(round, { ok: false, timeUp: true, line: late }));
    });
  }
};


/* ----- 9. Το τέλος ----- */
function addEnd() {
  const share = game.score / (game.timed ? MAX_SCORE : MAX_SCORE_NO_TIMER);
  const title = titleFor(share);

  const recordName = game.timed ? "corner-best" : "corner-best-no-timer";
  const isBest = game.score > records[recordName];
  if (isBest) saveRecord(recordName, game.score);
  const fastest = game.timed && records["corner-fastest"];

  const card = el("section", "slide round game-end tone-indigo");
  card.setAttribute("aria-label", END.heading);

  const text = el("div", "end-text");
  const list = el("dl", "end-stats");                 /* <dl> = λίστα με ζευγάρια "όνομα: τιμή" */
  const addStat = (name, value) => {
    const row = el("div");
    row.append(el("dt", "", name), el("dd", "", value));
    list.append(row);
  };
  if (fastest) addStat("Fastest \"unfortunately\"", formatTime(fastest));
  addStat("Longest streak", String(game.longest));
  addStat(isBest ? "New best score" : "Best score", formatScore(records[recordName]));

  const said = el("p", "end-copied");
  said.setAttribute("role", "status");
  const buttons = el("div", "btn-group");
  buttons.append(
    button("btn btn-primary", END.again, startGame),
    button("btn btn-secondary", END.copy, () => copyResult(title, fastest, said))
  );

  text.append(
    el("p", "kicker", END.heading),
    el("p", "end-score", formatScore(game.score)),
    el("h2", "", title.title),
    el("p", "lead", title.line),
    list, buttons, said,
    el("p", "end-footer", END.footer)
  );
  const robotBox = el("div", "game-robot");
  card.append(text, robotBox);
  board.append(card);

  /* Μόλις ο παίκτης φτάσει στην κάρτα: ξαναβγαίνει το κουμπί του chat και ζωντανεύει το ρομπότ. */
  showRobot(robotBox);
  const watcher = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    watcher.disconnect();
    root.classList.remove("in-round");
    startRobot(robotBox, share >= GOOD_SCORE ? "happy" : "unknown");
  }, { threshold: 0.4 });
  watcher.observe(card);
  return card;
}

async function copyResult(title, fastest, said) {
  const score = `I scored ${formatScore(game.score)} in the Not Corporate Corner. Official title: ${title.title}.`;
  const time = fastest ? ` Fastest "unfortunately": ${formatTime(fastest)}.` : "";
  const address = document.querySelector('meta[property="og:url"]').content;    /* η δημόσια διεύθυνση της σελίδας */
  const text = `${score}${time} ${address}`;
  try {
    await navigator.clipboard.writeText(text);
    said.textContent = END.copied;
  } catch {
    said.textContent = text;                          /* αν ο browser δεν επιτρέπει αντιγραφή, το δείχνουμε για να το επιλέξει */
  }
}


/* ----- 10. Το ρομπότ -----
   Μόνο στην αρχή και στο τέλος, για να μένουν οι γύροι γρήγοροι. Είναι στολίδι:
   αν δεν φορτώσει, μένει η ακίνητη εικόνα του και το παιχνίδι δουλεύει κανονικά. */
const ROBOT_IMAGE = "images/trainee-robot-full.png";
let robot = null;

function showRobot(box) {
  const image = el("img");
  image.src = ROBOT_IMAGE;
  image.alt = "";
  image.width = 400;
  image.height = 440;
  box.replaceChildren(image);
}

async function startRobot(box, state) {
  const owner = game;
  try {
    if (typeof TraineeRobot === "undefined") await load("script", { src: "js/trainee-robot.js" });   /* load: από το site.js */
    if (game !== owner || !box.isConnected) return;   /* ξεκίνησε παιχνίδι όσο φόρτωνε */
    box.replaceChildren();
    robot = TraineeRobot.mount(box, { lang: "en", fallback: ROBOT_IMAGE, greet: !state });
    if (state) robot.setState(state);
  } catch {
    showRobot(box);
  }
}

function stopRobot() {
  robot?.destroy();
  robot = null;
}


/* ----- 11. Ξεκίνα ----- */
const noTimer = el("input");

function startGame() {
  stopClock();
  stopRobot();
  showRobot(startRobotBox);
  /* Αν το chat είναι ανοιχτό, κλείνει: αλλιώς θα σκέπαζε τις επιλογές. */
  if (typeof chatWindow !== "undefined" && !chatWindow.hidden) toggleChat(false);

  const timed = !noTimer.checked;
  game = { rounds: pickRounds(timed), timed, index: 0, score: 0, streak: 0, longest: 0 };
  shownScore = 0;
  root.classList.add("playing", "in-round");          /* το CSS αλλάζει το μενού και κρύβει το κουμπί του chat */
  measureHeader();
  roundWatcher.disconnect();
  barRound.textContent = `Round 1/${ROUNDS}`;
  board.replaceChildren(bar);
  updateBar();
  goTo(addRound());
}

/* Η αρχική κάρτα: τα κείμενα έρχονται από το START του game-data.js. */
document.querySelector("h1").textContent = START.title;
noTimer.type = "checkbox";
noTimer.setAttribute("role", "switch");
const noTimerLabel = el("label", "no-timer-switch");
noTimerLabel.append(noTimer, el("span", "", START.noTimer));
startBox.append(el("p", "lead", START.intro), button("btn btn-primary", START.button, startGame), noTimerLabel);

/* Το 3D ρομπότ της αρχής περιμένει να τελειώσει η σελίδα, για να μην την καθυστερεί. */
const startRobotBox = document.getElementById("start-robot");
function wakeStartRobot() {
  (window.requestIdleCallback ?? setTimeout)(() => { if (!game) startRobot(startRobotBox); });
}
function whenLoaded() {
  if (document.readyState === "complete") wakeStartRobot();
  else addEventListener("load", wakeStartRobot);
}
/* Αν ο browser ετοιμάζει τη σελίδα κρυφά (js/site.js), περιμένουμε να την ανοίξει πραγματικά ο επισκέπτης. */
if (document.prerendering) document.addEventListener("prerenderingchange", whenLoaded, { once: true });
else whenLoaded();

}
