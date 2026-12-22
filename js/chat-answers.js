/* =====================================================================
   chat-answers.js: ΟΛΑ όσα ξέρει να λέει το chatbot της σελίδας ask.html.

   Για να αλλάξεις μια απάντηση, αλλάζεις μόνο αυτό το αρχείο.
   Δεν είναι AI: το chat.js ψάχνει τις λέξεις-κλειδιά μέσα στην ερώτηση
   και δείχνει την απάντηση που ταιριάζει περισσότερο.

   Κάθε θέμα είναι ένα κομμάτι { ... } με αυτά τα πεδία:
     question: η ερώτηση που φαίνεται σαν κουμπί. Χωρίς αυτήν, το θέμα δεν έχει κουμπί.
     keywords: λέξεις ή φράσεις, με μικρά γράμματα. Μια φράση μετράει περισσότερο από μία λέξη.
               Από 4 γράμματα και πάνω αρκεί η αρχή: το "certif" πιάνει και το "certifications".
     answer:   η απάντηση. Το \n\n αφήνει μια κενή γραμμή.
     link:     προαιρετικό link κάτω από την απάντηση.

   Σειρά: τα πιο ειδικά θέματα πρώτα. Σε ισοπαλία κερδίζει αυτό που είναι πιο πάνω.
   Προσοχή: ό,τι γράφεται εδώ είναι δημόσιο, ακόμα κι αν δεν το ρωτήσει κανείς.
   ===================================================================== */

const linkedIn = { text: "Message me on LinkedIn", href: "https://www.linkedin.com/in/ioannis-rempelos/" };

const chatAnswers = [

  /* ----- Τα κουμπιά, με τη σειρά που εμφανίζονται ----- */
  {
    question: "What do you do at Netcompany?",
    keywords: ["netcompany", "current job", "current role", "your job", "your role", "what do you do", "do you work", "ministry", "justice", "court", "day to day", "typical day"],
    answer: "I'm an IT Systems Trainer & Project Support at Netcompany, on the nationwide rollout of a digital case management system for the Greek Ministry of Justice.\n\nI train the people who will use the system every day, and I'm the link between them and the technical teams. I also work on quarterly deliverables, tender documentation and partial financial data review.",
    link: { text: "See my experience", href: "experience.html" }
  },
  {
    question: "What results have you had?",
    keywords: ["result", "achiev", "accomplish", "proud", "rating", "evaluation", "score", "feedback", "why should we", "training", "trainer", "recommendation"],
    answer: "My trainees rated me 4.95/5 for Knowledge Delivery, 5/5 for Training Organisation and 5/5 for Trainee Engagement. The groups were 5 to 25 professionals each.\n\nMy work there was also recognised in a Letter of Recommendation.",
    link: { text: "See my experience", href: "experience.html" }
  },
  {
    question: "Why business analysis?",
    keywords: ["why business analysis", "why ba", "why business", "business analy", "career change", "looking for", "next role", "next step", "what kind of role", "project coordinat", "motivat", "enjoy", "detour", "about yourself", "who are you", "about you"],
    answer: "I studied Accounting & Finance, did a Master's in Human Resource Management, and ended up in IT. It sounds like a detour, but I use all of it.\n\nWorking between the people who build a system and the people who use it has shown me what I enjoy most: understanding how things work, finding what doesn't, and helping to fix it. That's what draws me to business analysis and project coordination.",
    link: { text: "More about me", href: "index.html" }
  },
  {
    question: "Which BA skills do you use?",
    keywords: ["skill", "ba skills", "requirement", "stakeholder", "tender", "change management", "reporting", "strength", "good at", "deliverable"],
    answer: "On the project side: requirements gathering, stakeholder management, quarterly deliverables reporting, tender documentation and change management support.\n\nOn the people side: training design, cross-functional collaboration and solving problems under pressure.",
    link: { text: "See all my skills", href: "skills.html" }
  },
  {
    question: "What certifications do you have?",
    keywords: ["certif", "psm", "scrum", "agile", "google project", "coursera", "accredit"],
    answer: "Professional Scrum Master I (Scrum.org), Artificial Intelligence for Business Empowerment (UCERT), and certificates in Pedagogical & Teaching Competence and in Informatics & Digital Systems from the University of Macedonia.\n\nThe Google Project Management Certificate is in progress.",
    link: { text: "See my certifications", href: "skills.html" }
  },
  {
    question: "What did you study?",
    keywords: ["study", "studi", "degree", "educat", "universit", "master", "msc", "bsc", "bachelor", "accounting", "finance", "school"],
    answer: "An MSc in Human Resource Management (University of Greater Manchester, in partnership with New York College), completed with Merit, and a BSc in Accounting and Finance (University of Macedonia).\n\nToday I use both: the numbers and the people behind them.",
    link: { text: "See my education", href: "education.html" }
  },
  {
    question: "Which languages do you speak?",
    keywords: ["language", "english", "greek", "german", "speak", "fluent"],
    answer: "Greek is my native language. My English is C2, so full professional fluency, and my German is B1.",
    link: { text: "See my skills", href: "skills.html" }
  },
  {
    question: "What do you write about?",
    keywords: ["write", "writing", "article", "blog", "publication", "publish", "post", "mirror", "sweater"],
    answer: "Office life: the LinkedIn illness, goals that only live inside a system, and new software that slows everyone down.",
    link: { text: "Read my articles", href: "articles.html" }
  },

  /* ----- Θέματα χωρίς κουμπί: απαντά μόνο αν το ρωτήσει κάποιος ----- */
  {
    keywords: ["dissertation", "thesis", "research", "cost per hire", "quality of hire", "recruitment cost"],
    answer: "My MSc dissertation looked at the correlation between two HR metrics: Cost per Hire and Quality of Hire. It showed that higher recruitment costs are related to lower perceived hire quality.",
    link: { text: "Read the abstract", href: "articles/dissertation-cost-per-hire-and-quality-of-hire.html" }
  },
  {
    keywords: ["hr", "human resource", "recruit", "onboarding", "volunteer", "city campus"],
    answer: "In 2024 I volunteered as a Human Resources Assistant at City Campus in Athens. I supported recruitment and onboarding, kept confidential employee records and helped coordinate training programmes.",
    link: { text: "See my experience", href: "experience.html" }
  },
  {
    keywords: ["waiter", "bartender", "hospitality", "restaurant", "bar"],
    answer: "I worked as a waiter and bartender from 2021 to 2024. It taught me teamwork, communication and staying calm when everything happens at once.",
    link: { text: "See my experience", href: "experience.html" }
  },
  {
    keywords: ["excel", "power bi", "tool", "software", "microsoft", "office", "powerpoint"],
    answer: "Microsoft 365 at an advanced level (Word, Excel, PowerPoint, Outlook, Teams) and Power BI at a basic level.",
    link: { text: "See all my skills", href: "skills.html" }
  },
  {
    keywords: ["are you ai", "are you an ai", "are you a bot", "are you real", "are you human", "chatbot", "robot", "chatgpt", "claude", "how do you work", "how does this work", "digital twin"],
    answer: "I'm a simple scripted chatbot, not an AI. I look for keywords in your question and show an answer that was written in advance. So I can't make things up, but I can miss your point."
  },
  {
    keywords: ["ai", "artificial intelligence", "machine learning"],
    answer: "I hold a certification in Artificial Intelligence for Business Empowerment, and it's a field I'm actively exploring. This site was built with an AI coding assistant.",
    link: { text: "See my skills", href: "skills.html" }
  },
  {
    keywords: ["salary", "money", "how much do you", "notice period", "phone", "address", "age", "how old", "married", "references", "where do you live", "confidential"],
    answer: "That one I'd rather discuss in person. Send me a message on LinkedIn and we can talk.",
    link: linkedIn
  },
  {
    keywords: ["contact", "email", "linkedin", "reach you", "get in touch", "hire you", "interview", "available", "availability", "cv", "resume", "talk to you", "call you"],
    answer: "The best way to reach me is LinkedIn.",
    link: linkedIn
  },
  {
    keywords: ["where are you", "based", "location", "city", "athens", "country", "greece"],
    answer: "I'm from Greece, and my work at Netcompany is based in Athens.",
    link: { text: "See my experience", href: "experience.html" }
  },
  {
    keywords: ["experience", "work", "job", "career", "background"],
    answer: "Since October 2024 I've been an IT Systems Trainer & Project Support at Netcompany. Before that I volunteered as an HR Assistant and worked in hospitality.",
    link: { text: "See my experience", href: "experience.html" }
  },
  {
    keywords: ["thanks", "thank you", "thx", "great", "cool", "nice", "bye", "goodbye"],
    answer: "Thank you for stopping by! If you'd like to continue the conversation, I'm on LinkedIn.",
    link: linkedIn
  },
  {
    keywords: ["hi", "hello", "hey", "good morning", "good afternoon", "good evening", "how are you"],
    answer: "Hi! Nice to meet you. Ask me about my work, my studies or my skills."
  }
];

/* Όταν δεν ταιριάζει κανένα θέμα. */
const chatFallback = {
  answer: "I don't have an answer for that one. Try one of the questions below, or ask me directly on LinkedIn.",
  link: linkedIn
};
