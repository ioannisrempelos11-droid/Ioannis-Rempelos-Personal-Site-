# Ioannis Rempelos: personal site

Personal portfolio site, built with Claude Code. Plain HTML and CSS, a little JavaScript, no frameworks. The chatbot's 3D robot uses Three.js.

**Live site:** https://ioannisrempelos11-droid.github.io/

## Where everything is

| File or folder | What it is |
|---|---|
| `index.html` | About me (home page) |
| `experience.html` | Experience |
| `education.html` | Education |
| `skills.html` | Certifications, Core Skills and Languages |
| `articles.html` | Articles and Publications (the list) |
| `corner.html` | Not Corporate Corner: everything that is not work, starting with a mini game |
| `js/game-data.js` | Every question and joke in the mini game. Edit the text here |
| `js/game.js`, `css/game.css` | How the mini game works and looks. Loaded only on its own page |
| `js/site.js` | On every page: faster navigation and the chat button |
| `js/faq-data.js` | Everything the chatbot can say, in English and Greek. Edit answers here |
| `js/chatbot.js`, `css/chatbot.css` | How the chatbot works and looks (no AI, no server, no cost) |
| `js/trainee-robot.js` | The chatbot's 3D robot, with Three.js (MIT licence) built in. Loads only when the chat opens, and at the start and end of the mini game |
| `js/chatbot-blocklist.js` | Filter for abusive messages (contains offensive words) |
| `humor.html`, `not-corporate-corner.html` | Old addresses. They only forward to `corner.html` |
| `articles/` | One page for each article, plus the MSc dissertation |
| `css/style.css` | Colours, type and motion for every page |
| `images/` | Photos, article covers, robot pictures and the hand cursor |
| `fonts/` | The typeface used for the name in the header |
| `files/` | Files to open or download (dissertation PDF) |
| `_config.yml` | Keeps notes and instructions out of the published site |
| `docs/` | Content template and progress notes |
| `LEARNING.md` | How the site was built and why, for learning (in Greek) |
| `CLAUDE.md` | Rules Claude follows in this project |
