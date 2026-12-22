/* =====================================================================
   game-data.js: όλα τα κείμενα του παιχνιδιού στο Not Corporate Corner.
   Για να αλλάξεις μια ερώτηση ή ένα αστείο, αλλάζεις ΜΟΝΟ αυτό το αρχείο.
   Πώς παίζεται το παιχνίδι: js/game.js. Πώς φαίνεται: css/game.css.

   Προσοχή όταν αλλάζεις κείμενα:
   - SPOT: η λέξη "word" πρέπει να υπάρχει ακριβώς μία φορά στο "text".
   - BUZZ: κάθε φράση στο "hits" πρέπει να υπάρχει μία φορά στο "text", γραμμένη ίδια.
   - Μέσα σε κείμενο, τα εισαγωγικά γράφονται \" αλλιώς σπάει ο κώδικας.
   ===================================================================== */

const START = {
  title: "Not Corporate Corner",
  intro: "12 tiny challenges. No KPIs. Nobody will circle back.",
  button: "Clock in",
  noTimer: "No timer (work-life balance mode)"
};

// Find the word. It appears exactly once in the email.
const SPOT = [
  {
    word: "unfortunately",
    prompt: "How fast can you spot \"unfortunately\" in your rejection email?",
    subject: "Your application",
    text: "Dear Candidate, thank you so much for your interest in joining our family. We were truly impressed by your background, your energy and your very nice font. This year we received an extraordinary number of applications, and choosing was incredibly hard for everyone involved, including the office plant. After careful consideration, we have unfortunately decided to move forward with other candidates whose profile more closely matches a profile we did not describe. We will keep your CV on file, in a file, somewhere. We wish you every success.",
    win: "You felt it coming at \"thank you so much\"."
  },
  {
    word: "unfortunately",
    prompt: "Find \"unfortunately\". Careful, this one is hiding.",
    subject: "Great news about our process!",
    text: "Hi there! Fortunately for us, talented people like you keep applying. Your interview was unforgettable, your answers were thoughtful and the team still talks about your spreadsheet. We are fortunate to have met you. The role has unfortunately evolved since Tuesday and now requires twelve years of experience in a tool released last spring. Undoubtedly, our paths will cross again. Until then, please follow our page for uplifting content.",
    win: "Not fooled by \"fortunately\". Impressive."
  },
  {
    word: "unfortunately",
    prompt: "Final boss. Find \"unfortunately\".",
    subject: "An update on your journey with us",
    text: "Dear Applicant, every journey starts with a single step, and yours started with a form that asked you to upload your CV and then type your CV. We value that commitment. Our hiring team met, aligned, realigned and enjoyed some excellent biscuits. Your skills are remarkable, your motivation is clear and your references were lovely on the phone. We carefully looked at the needs of the team, the budget, the moon and the calendar. On this occasion we are unfortunately unable to offer you the position, although we would like to offer you a short survey about how this email made you feel. It takes only fifteen minutes. Thank you for being part of our story.",
    win: "Found it. Now, about that fifteen-minute survey."
  },
  {
    word: "salary",
    prompt: "Find the word \"salary\" in this job ad.",
    subject: "We are hiring a Rockstar!",
    text: "Are you a self-starter who thrives in chaos? Join a young, dynamic team with a flat hierarchy and nine managers. You will own projects end to end, wear many hats and occasionally find the hats. We offer fresh fruit, a table football table, unlimited learning and a beautiful view of the car park. You bring passion, flexibility and a sense of humour. We bring a competitive salary that we are too shy to mention here. Snacks are provided on Thursdays. Apply now and become part of something bigger than your job description.",
    win: "Most people never find it. In any job ad."
  },
  {
    word: "deadline",
    prompt: "Find the \"deadline\" in this very relaxed email.",
    subject: "No rush at all :)",
    text: "Hi! Hope you had a lovely weekend. Absolutely no rush on this, whenever you have a quiet moment. I just wanted to share a few thoughts on the presentation, nothing major, only the structure, the content, the colours and the conclusion. Feel free to be creative. I trust you completely and have added eleven comments. By the way, the deadline is today at noon, but please do not feel any pressure. Enjoy your coffee and take care of yourself!",
    win: "\"No rush\" has never meant no rush."
  },
  {
    word: "mandatory",
    prompt: "Find the word \"mandatory\" in this fun invitation.",
    subject: "Fun Friday is back!",
    text: "Hello team! Get ready for an afternoon of laughter, connection and light exercise. We have prepared games, a quiz about our values and a surprise that involves a parachute from someone's childhood. Come as you are, in the blue shirt we sent you. Bring your best smile and your badge. Joining is completely voluntary and also mandatory for everyone below, above and next to the management level. There will be pizza for the first six people. Let the fun begin at four o'clock sharp!",
    win: "Voluntary and mandatory. The best kind of fun."
  }
];

// Tap the lie. "a" is the lie, the other three are painfully true.
const LIE = [
  { q: "A post appears in your feed. Find the lie.",
    a: "I am proud to announce that I do not care how many likes this gets.",
    t: ["I wrote this post four times.", "I asked two friends to comment.", "I have checked it since you started reading."],
    why: "They are proud. They also care. A lot." },
  { q: "Find the lie.",
    a: "This will be a quick call.",
    t: ["Someone will say \"can you see my screen?\"", "Someone will join from a car.", "Someone will say \"I'll give you five minutes back\"."],
    why: "The quick call has been going since March." },
  { q: "Things heard at the start of a meeting. Find the lie.",
    a: "I have read the document you sent.",
    t: ["Let's wait two more minutes for people to join.", "Sorry, I was double-booked.", "Who is taking notes?"],
    why: "Nobody has read the document. The author has doubts too." },
  { q: "Find the lie.",
    a: "I accidentally replied to everyone, and it went really well.",
    t: ["Someone replied to everyone to say \"please stop replying to everyone\".", "The coffee machine is broken again.", "The file is called final_v2_FINAL_new."],
    why: "It has never gone well." },
  { q: "An entry-level job ad. Find the lie.",
    a: "No experience needed.",
    t: ["Three to five years of experience needed.", "You must thrive under pressure.", "There is fruit."],
    why: "Entry level, as in the entry to a very tall building." },
  { q: "Your colleague is back from holiday. Find the lie.",
    a: "I feel completely rested and excited about my inbox.",
    t: ["I have 847 unread emails.", "I forgot my password.", "I already need a holiday."],
    why: "The holiday ended at email number three." },
  { q: "A heartfelt post about a sandwich. Find the lie.",
    a: "This sandwich taught me nothing about leadership.",
    t: ["Here is what my sandwich taught me about B2B sales.", "Agree?", "Thoughts?"],
    why: "Every sandwich teaches leadership. Read the next 14 lines to find out how." },
  { q: "Find the lie.",
    a: "We only needed one meeting to decide.",
    t: ["We scheduled a meeting to plan the meeting.", "We agreed to take it offline.", "We will sync again next week."],
    why: "The decision is expected in a follow-up to the follow-up." },
  { q: "It is Friday, 16:55. Find the lie.",
    a: "I am sending you this now so you have time to do it properly.",
    t: ["\"Quick one before the weekend!\"", "\"Nothing urgent, just needed for Monday.\"", "Your laptop has decided to install updates."],
    why: "Quick ones have never been quick." },
  { q: "The software training. Find the lie.",
    a: "I read the terms and conditions from start to finish.",
    t: ["I clicked \"Next\" eleven times.", "I passed the quiz on the third attempt.", "I turned it off and on again."],
    why: "Not even the person who wrote them did." },
  { q: "Someone shares good news online. Find the lie.",
    a: "I am humbled, and that is why I wrote 600 words about myself.",
    t: ["I am thrilled to share some personal news.", "There is a photo of a badge.", "There is a rocket emoji."],
    why: "Nobody has ever been humbled in 600 words." },
  { q: "The open-plan office. Find the lie.",
    a: "It is wonderful for concentration.",
    t: ["You know everyone's lunch plans.", "The temperature is either Arctic or desert.", "Someone has a very confident keyboard."],
    why: "Headphones are the real walls." },
  { q: "The presentation. Find the lie.",
    a: "I will not read the slides out loud.",
    t: ["You can probably all read this. I will read it anyway.", "Sorry, this slide is a bit busy.", "I know we are short on time, so I will skip ahead to slide 74."],
    why: "Every word. Every bullet. With feeling." },
  { q: "The shared kitchen. Find the lie.",
    a: "Someone washed the mug the same day.",
    t: ["There is a passive-aggressive note on the fridge.", "The note has a reply.", "The good mug disappeared in 2019."],
    why: "The mug is now \"soaking\". It has been soaking since Tuesday." }
];

// What does it really mean? "a" is the correct answer.
const TRANSLATE = [
  { q: "\"Per my last email\"", a: "I wrote this already. You did not read it.", w: ["I enjoy writing to you.", "This is my last email ever.", "Email is my last name."], why: "The most polite shout in the world." },
  { q: "\"Let's take this offline\"", a: "Please stop talking about this now.", w: ["Turn off the Wi-Fi.", "Let's go fishing.", "Print it."], why: "Offline is a place where topics go to rest." },
  { q: "\"Let's circle back\"", a: "We will never speak of this again.", w: ["Everybody stand up and hold hands.", "I am lost in the car park.", "The answer is a circle."], why: "The circle has no end. That is the point." },
  { q: "\"We are like a family here\"", a: "Can you work this weekend?", w: ["You will inherit something.", "Grandma is in accounting.", "Sunday lunch is included."], why: "Families also argue about who touched the thermostat." },
  { q: "\"Fast-paced environment\"", a: "Nobody has a plan.", w: ["The chairs have engines.", "Lunch is a relay race.", "We are a delivery service for cheetahs."], why: "The pace is fast. The direction is under review." },
  { q: "\"I'll let you get back to your day\"", a: "I want to leave this call.", w: ["I had stolen your day.", "I have a time machine.", "It is your birthday."], why: "So generous. So muted." },
  { q: "\"Just a friendly reminder\"", a: "This is not that friendly.", w: ["I made a new friend.", "I baked something.", "I miss you."], why: "The second friendly reminder arrives without the word friendly." },
  { q: "\"Interesting idea!\"", a: "No.", w: ["Yes, start immediately.", "Here is the budget.", "I am writing a book about it."], why: "\"Interesting\" is where ideas go to retire." },
  { q: "\"Let's touch base\"", a: "Another meeting.", w: ["We are playing baseball.", "I found your guitar.", "Please bring a military base."], why: "The base has been touched. Nothing happened." },
  { q: "\"We need to be more agile\"", a: "Same work, more sticky notes.", w: ["Everyone starts yoga.", "The desks have a trampoline.", "We are hiring a cat."], why: "The sticky notes are doing great." },
  { q: "\"Competitive salary\"", a: "We would rather not say the number.", w: ["You must win it in a race.", "There is a podium.", "The salary shouts at other salaries."], why: "It competes. It does not always win." },
  { q: "\"Do you have a quick minute?\"", a: "Cancel your afternoon.", w: ["I am selling watches.", "Exactly sixty seconds.", "I collect minutes."], why: "Minutes are longer in the office. Physics cannot explain it." },
  { q: "\"Best regards\"", a: "I am a bit annoyed.", w: ["I love you.", "These regards won an award.", "I have worse ones too."], why: "Wait until you see \"Regards\" on its own." },
  { q: "\"Out of the box thinking\"", a: "Do it differently, but exactly like last year.", w: ["We lost the box.", "The office is a box.", "Free boxes for everyone."], why: "The box was very expensive. Please stay near it." }
];

// "m" = meeting, "e" = email
const MEETING = [
  { q: "Fourteen people need to know that the printer has moved.", a: "e", why: "The printer would also prefer an email." },
  { q: "To announce that there will be fewer meetings.", a: "e", why: "Somebody already booked the room." },
  { q: "Two teams have been misunderstanding each other for three weeks, in 94 emails.", a: "m", why: "Fifteen minutes with faces. Finally." },
  { q: "The Wi-Fi password.", a: "e", why: "Unless you enjoy spelling \"capital H, dollar sign\" out loud." },
  { q: "A colleague's first day and they know nobody.", a: "m", why: "Say hello like a human. Bring coffee." },
  { q: "Weekly status update: \"no changes since last week\".", a: "e", why: "Five words. One hour. Nine people." },
  { q: "Brainstorming a name for the brainstorming session.", a: "e", why: "The winner was \"Session 1\"." },
  { q: "Giving someone difficult feedback.", a: "m", why: "Never in writing at 17:58." },
  { q: "To ask whether everybody got your email.", a: "e", why: "Actually, neither. They got it." },
  { q: "The new system goes live tomorrow and half the team is worried.", a: "m", why: "People trust people, not attachments." }
];

// Tap every buzzword. Each phrase in "hits" appears once in the text.
const BUZZ = [
  { q: "Tap all 6 buzzwords before they align.",
    text: "Good morning everyone. We want to leverage our synergy and pick the low-hanging fruit first. If we think outside the box, we can move the needle before lunch. The soup today is lentil. Let's keep it holistic and enjoy the weather.",
    hits: ["leverage", "synergy", "low-hanging fruit", "outside the box", "move the needle", "holistic"],
    why: "The only useful sentence was about the soup." },
  { q: "Tap all 6 buzzwords in this very normal post.",
    text: "Yesterday I bought a chair. It was a game-changer. The chair is disruptive, it empowers my back and it unlocks real value. I am now a thought leader in sitting. My mindset has four legs. The delivery was late and the box was heavy.",
    hits: ["game-changer", "disruptive", "empowers", "value", "thought leader", "mindset"],
    why: "It is a chair." },
  { q: "Tap all 6 buzzwords before the call ends.",
    text: "Can everybody hear me? Great. We have limited bandwidth, so let's deep dive into the roadmap and find some quick wins. My cat is on the keyboard, sorry. We need a scalable paradigm by Thursday. Does anyone have a charger?",
    hits: ["bandwidth", "deep dive", "roadmap", "quick wins", "scalable", "paradigm"],
    why: "The cat had the best input." }
];

// Do not press the button.
const NOTHING = [
  { q: "Someone sent an email to the whole company by mistake. Do nothing for 5 seconds.", button: "Reply all", win: "A hero. History will not know your name.", lose: "2,314 people have now received \"Please remove me from this list\"." },
  { q: "Your colleague made a tiny typo in a message to everyone. Do nothing for 5 seconds.", button: "Correct it publicly", win: "Inner peace. Certified.", lose: "*their. Was it worth it?" },
  { q: "The meeting is ending. Do nothing for 5 seconds.", button: "One more question", win: "Everyone gets their lunch. You are loved.", lose: "The meeting now has a part two." }
];

// Tap when the signal appears, not before.
const MUTE = [
  { q: "You have been talking for a while. Unmute when they notice.", signal: "THEY ARE WAITING FOR YOU", button: "Unmute", win: "They heard everything except the good part.", early: "They heard you ordering lunch.", late: "\"I think you're on mute.\"" },
  { q: "Your camera is about to turn on. Look busy at the right moment.", signal: "CAMERA ON", button: "Look busy", win: "Very focused. Very professional. Very pyjamas.", early: "You looked busy at nobody.", late: "They saw the biscuit." }
];

// Shown at random after an answer, together with the "why" line.
const RIGHT = ["Correct. Please add this to your CV.", "Nailed it. No follow-up needed.", "Yes! This has been noted in the minutes.", "Aligned.", "Exceeds expectations.", "Correct. You may have one biscuit."];
const WRONG = ["Let's park that one.", "Interesting idea!", "We will keep your answer on file.", "A learning opportunity.", "Partially aligned. The other part is wrong.", "Thank you for your input."];
const TIMEUP = ["Time's up. Let's schedule a follow-up.", "Out of time, like every meeting.", "The deadline has moved. To before you answered."];
const STREAK = { 3: "Three in a row! Momentum!", 5: "Five! Somebody call HR, but in a good way.", 8: "Eight! You are now a case study.", 12: "Twelve out of twelve. Please take the rest of the day off." };

// "from" is the share of the highest possible score.
const TITLES = [
  { from: 0,    title: "Intern of the Future", line: "Everybody starts somewhere. You started here, and that is brave." },
  { from: 0.2,  title: "Junior Associate of Good Intentions", line: "Great attitude. The results are on their way, by post." },
  { from: 0.4,  title: "Regional Manager of Almost", line: "So close. We will circle back to this." },
  { from: 0.6,  title: "Senior Vice President of Nodding", line: "You understand the language. You have been in the rooms." },
  { from: 0.8,  title: "Chief Buzzword Officer", line: "You see through everything. Meetings fear you." },
  { from: 0.93, title: "Free Human", line: "You closed the laptop at 17:00. A legend." }
];

const END = {
  heading: "Your performance review",
  again: "Play again",
  copy: "Copy my result",
  copied: "Copied. Now go and be humble about it.",
  footer: "No managers were harmed in the making of this game."
};
