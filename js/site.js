/* =====================================================================
   site.js: κοινό για όλες τις σελίδες. Κάνει το πέρασμα από σελίδα σε σελίδα πιο γρήγορο.

   Όταν ο επισκέπτης πλησιάζει ένα link του site (το ποντίκι από πάνω ή το δάχτυλο στην οθόνη),
   ο browser ετοιμάζει κρυφά την επόμενη σελίδα. Στο κλικ είναι ήδη έτοιμη.
   Όποιος browser δεν το υποστηρίζει το αγνοεί και το site δουλεύει όπως πριν.
   ===================================================================== */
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
