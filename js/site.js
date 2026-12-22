/* =====================================================================
   site.js: κοινό για όλες τις σελίδες. Δύο δουλειές:
   1. Κάνει το πέρασμα από σελίδα σε σελίδα πιο γρήγορο.
   2. Βάζει το κουμπί του chatbot κάτω δεξιά.
   ===================================================================== */

/* ----- 1. Πιο γρήγορη πλοήγηση -----
   Όταν ο επισκέπτης πλησιάζει ένα link του site (το ποντίκι από πάνω ή το δάχτυλο στην οθόνη),
   ο browser ετοιμάζει κρυφά την επόμενη σελίδα. Στο κλικ είναι ήδη έτοιμη.
   Όποιος browser δεν το υποστηρίζει το αγνοεί και το site δουλεύει όπως πριν. */
if (HTMLScriptElement.supports?.("speculationrules")) {
  const rules = document.createElement("script");
  rules.type = "speculationrules";
  rules.textContent = JSON.stringify({
    prerender: [{
      where: { and: [
        { href_matches: "/*" },                 /* links μέσα στο ίδιο site */
        { not: { href_matches: "/*.pdf" } }     /* όχι το PDF: είναι μεγάλο αρχείο */
      ] },
      eagerness: "moderate"                     /* μόνο όταν φαίνεται ότι θα πατήσει */
    }]
  });
  document.head.append(rules);
}


/* ----- 2. Το κουμπί του chatbot -----
   Η σελίδα φορτώνει μόνο το κουμπί. Τα αρχεία του chat (απαντήσεις, λειτουργία, στυλ)
   κατεβαίνουν στο πρώτο πάτημα, ώστε να μην καθυστερούν όσους δεν το ανοίγουν. */

/* Ο φάκελος του site. Έτσι τα ίδια αρχεία βρίσκονται και από τις σελίδες μέσα στο articles/. */
const siteRoot = new URL("../", document.currentScript.src);

const openButton = document.createElement("button");
openButton.type = "button";
openButton.className = "chat-open";
openButton.setAttribute("aria-label", "Open chat: ask about Ioannis");
openButton.setAttribute("aria-expanded", "false");

/* Το πρόσωπο του ρομπότ: μια μικρή εικόνα. Το ζωντανό 3D ρομπότ φορτώνει μόνο όταν ανοίξει το chat. */
const openImage = document.createElement("img");
openImage.src = new URL("images/trainee-robot-head.png", siteRoot);
openImage.alt = "";
openImage.width = 64;
openImage.height = 64;
openButton.append(openImage);
document.body.append(openButton);

/* Κατεβάζει ένα αρχείο και περιμένει να τελειώσει. */
function load(tag, attributes) {
  return new Promise((done, failed) => {
    const element = Object.assign(document.createElement(tag), attributes);
    element.onload = done;
    element.onerror = failed;
    document.head.append(element);
  });
}

let chatFiles;    /* γεμίζει στο πρώτο πάτημα, ώστε τα αρχεία να κατέβουν μία φορά */

function loadChat() {
  const script = (name) => load("script", { src: new URL("js/" + name, siteRoot), async: false });   /* async: false = με τη σειρά */
  return Promise.all([
    load("link", { rel: "stylesheet", href: new URL("css/chatbot.css", siteRoot) }),
    script("faq-data.js"),
    script("chatbot-blocklist.js"),
    script("chatbot.js")
  ]);
}

openButton.addEventListener("click", async () => {
  try {
    chatFiles ??= loadChat();
    await chatFiles;
    toggleChat();             /* από το chatbot.js */
  } catch {
    chatFiles = undefined;    /* π.χ. κόπηκε το internet: το επόμενο πάτημα ξαναδοκιμάζει */
  }
});
