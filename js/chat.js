/* =====================================================================
   chat.js: πώς δουλεύει το chatbot. Οι απαντήσεις είναι στο chat-answers.js.

   Όλα τρέχουν μέσα στον browser του επισκέπτη: δεν υπάρχει server ή κλειδί,
   οπότε δεν υπάρχει κόστος, και ό,τι γράφει δεν στέλνεται πουθενά.
   ===================================================================== */

/* ----- 1. Τα κομμάτια της σελίδας που θα αλλάζουμε ----- */
const chatLog = document.querySelector(".chat-log");
const chatChips = document.querySelector(".chat-chips");
const chatForm = document.querySelector(".chat-form");
const chatInput = document.querySelector("#chat-input");
/* Η ίδια εικόνα με την κορυφή της σελίδας. Για να αλλάξει παντού, αλλάζει μόνο στο ask.html. */
const avatarSrc = document.querySelector(".chat-avatar").src;

const CHIPS_SHOWN = 4;          /* πόσα κουμπιά φαίνονται μαζί */
const TYPING_TIME = 500;        /* πόσο "γράφει" πριν απαντήσει, σε χιλιοστά του δευτερολέπτου */
const askedTopics = new Set();  /* τι έχει ήδη ρωτήσει ο επισκέπτης */


/* ----- 2. Βρες την απάντηση ----- */

/* Μικρά γράμματα, χωρίς τόνους και σημεία στίξης: το "What's your JOB?" γίνεται "what s your job". */
function simplify(text) {
  return text
    .toLowerCase()
    .normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/* Κάθε λέξη-κλειδί που βρίσκεται δίνει έναν βαθμό για κάθε λέξη της. */
function scoreTopic(topic, message) {
  let score = 0;
  for (const keyword of topic.keywords) {
    /* Κενό μπροστά = αρχή λέξης. Οι μικρές λέξεις (π.χ. "ai") πρέπει να ταιριάζουν ολόκληρες. */
    const search = keyword.length >= 4 ? " " + keyword : " " + keyword + " ";
    if (message.includes(search)) {
      score += keyword.split(" ").length;
    }
  }
  return score;
}

/* Κερδίζει το θέμα με τους περισσότερους βαθμούς. Με 0 βαθμούς παντού: chatFallback. */
function findAnswer(text) {
  const message = " " + simplify(text) + " ";
  let best = chatFallback;
  let bestScore = 0;
  for (const topic of chatAnswers) {
    const score = scoreTopic(topic, message);
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }
  return best;
}


/* ----- 3. Δείξε τα μηνύματα ----- */

/* Προσθέτει ένα συννεφάκι. who = "bot" ή "visitor".
   Το textContent βάζει το κείμενο ως απλό κείμενο: αν κάποιος γράψει κώδικα HTML, δεν εκτελείται. */
function addMessage(who, text, link) {
  const row = document.createElement("div");
  row.className = "chat-row chat-" + who;

  if (who === "bot") {
    const avatar = document.createElement("img");
    avatar.src = avatarSrc;
    avatar.alt = "";
    avatar.className = "chat-avatar-small";
    row.append(avatar);
  }

  const bubble = document.createElement("div");
  bubble.className = "chat-bubble";
  bubble.textContent = text;

  if (link) {
    const a = document.createElement("a");
    a.href = link.href;
    a.textContent = link.text;
    if (link.href.startsWith("http")) {   /* άλλο site: σε νέα καρτέλα */
      a.target = "_blank";
      a.rel = "noopener";
    }
    bubble.append(a);
  }

  row.append(bubble);
  chatLog.append(row);
  chatLog.scrollTop = chatLog.scrollHeight;   /* κατέβα στο τελευταίο μήνυμα */
  return row;
}

/* Οι τρεις τελείες, όσο "γράφει". */
function addTyping() {
  const row = addMessage("bot", "");
  row.setAttribute("aria-hidden", "true");
  row.querySelector(".chat-bubble").innerHTML = '<span class="chat-dots"><i></i><i></i><i></i></span>';
  return row;
}

/* Τα κουμπιά: οι επόμενες ερωτήσεις που δεν έχουν γίνει ακόμα. */
function showChips() {
  chatChips.replaceChildren();
  chatAnswers
    .filter((topic) => topic.question && !askedTopics.has(topic))
    .slice(0, CHIPS_SHOWN)
    .forEach((topic) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "chat-chip";
      button.textContent = topic.question;
      button.addEventListener("click", () => {
        ask(topic.question, topic);
        /* Το κουμπί που πατήθηκε φεύγει, οπότε το πληκτρολόγιο συνεχίζει από τη συνομιλία. */
        chatLog.focus({ preventScroll: true });
      });
      chatChips.append(button);
    });
}

/* Μία ερώτηση από την αρχή ως το τέλος. */
function ask(text, topic) {
  askedTopics.add(topic);
  const question = addMessage("visitor", text);
  showChips();

  const typing = addTyping();
  setTimeout(() => {
    typing.remove();
    addMessage("bot", topic.answer, topic.link);
    /* Η ερώτηση στην κορυφή: έτσι μια μεγάλη απάντηση διαβάζεται από την αρχή της. */
    chatLog.scrollTop = question.offsetTop - 16;
  }, TYPING_TIME);
}


/* ----- 4. Ξεκίνα ----- */
chatForm.addEventListener("submit", (event) => {
  event.preventDefault();       /* μη φορτώσεις ξανά τη σελίδα */
  const text = chatInput.value.trim();
  if (!text) return;            /* κενό μήνυμα: μην κάνεις τίποτα */
  chatInput.value = "";
  ask(text, findAnswer(text));
});

showChips();
chatForm.hidden = false;        /* το πεδίο φαίνεται μόνο αφού δουλεύει η JavaScript */
