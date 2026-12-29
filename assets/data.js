/* ============================================================
   EDIT THIS FILE. Everything on the site comes from here.

   - Leave a value as "" (or a list as []) and that bit of the
     page disappears. Nothing shows as broken or empty.
   - Images live in assets/img.
   - README.md explains how to add a project.
   ============================================================ */
window.SITE = {
  name: "Sourish",
  accent: "#2f5bff", // the one accent colour. Change it here and the whole site follows.

  intro: [
    "I’m a student. I build websites, hackathon apps, and a Roblox game with two friends.",
    "I’m also a business and microeconomics guy. I resell things online, with 150+ sales so far.",
  ],
  // The little tags under your intro. Keep them short.
  chips: ["ATL Finance Asst", "1600 SAT", "Fullstack Dev"],
  deckNote: "go on, flick it",

  // Friends to link. Their name turns into a link wherever a project's "role" mentions it.
  people: { Sidney: "https://github.com/sxia123" },

  // The "Before you go" links at the bottom right. "play" can be flick, flip or break.
  goodbye: [
    { label: "flick a card", play: "flick" },
    { label: "read the back", play: "flip" },
    { label: "break the site", play: "break" },
  ],

  resume: "resume/",

  contact: {
    line: "I’m open for small and medium website projects, and for anyone who wants to talk about the stuff above.",
    email: "",           // TO ADD: the address you want public. Shows a copy-email button.
    discord: "sourishh", // shows a copy button
    links: [
      { label: "GitHub", url: "https://github.com/sourishwebdev" },
      { label: "Instagram", url: "https://www.instagram.com/sourisharva/" },
    ],
  },

  /* ---------- The deck. Three to five projects, best one first.
     Add "small: true" to move one down to "Smaller things". ---------- */
  projects: [
    {
      slug: "warp",
      title: "WARP",
      year: "2026",
      line: "A winter storm map that shows which roads ice first and how much salt they need.",
      role: "Developer. Made with Sidney and Tanzim.",
      image: "warp",
      alt: "WARP checking a drive from Lake Placid to Plattsburgh. The route goes from red to yellow to green, with risky stretches listed on the left",
      note: "same drive, three colors. the start is the scary part.",
      stickers: ["ice", "33 sensors"],
      live: "https://hackstead-winterfest.vercel.app",
      code: "https://github.com/sxia123/Hackstead-Winterfest",
      story: {
        first: "WARP kept telling big cities they needed “0 lb” of salt. It was right for that hour, but it looked broken.",
        changed: "Now it says when the roads will need salt, and one tap jumps you to that hour.",
        note: "A correct answer that looks wrong is still a bug.",
      },
      page: {
        question: "Which road ices first?",
        problem: "In a storm, road crews have a few trucks and only so much salt, and every road freezes at a different time. Drivers have the same problem from the other side: they need to know which part of the trip is bad.",
        result: "WARP covers towns across the US and Canada. Drivers check a route and see the risky stretches. Crews see every road in town, the salt each one needs and how many truckloads that is. We made it for Hackstead: Winterfest.",
        early: {
          title: "The number that looked broken",
          text: "Open a big city before a storm and WARP often said it needed 0 lb of salt. That was true for the hour on screen, but it looked like the app had failed. I added a note that finds the worst hour coming up and a button that takes you there.",
        },
        tradeoff: {
          title: "Saved roads, live weather",
          text: "Road maps come from free public servers that sometimes hang. For the demo towns I saved the road maps ahead of time, so they open right away. Those roads can go slightly out of date, but the weather on top of them is always live.",
        },
        role: "I was a developer on WARP, on a team of three with Sidney and Tanzim. We used Claude as a coding assistant.",
        learned: "Check it against the real world. We compared WARP with 33 road sensors over 9,209 winter hours, and it was typically within 2.7°F. Then we replayed a real ice storm in Montréal and it only flagged 6 of the 16 hours of freezing rain, because the forecast it relied on was wrong too. Both results are in the app.",
        shots: [
          { img: "warp-crew", alt: "Crew mode in Lake Placid with every road colored by risk and a 4.1 ton salt total", cap: "Crew mode in Lake Placid. The whole village needs about one truckload, 4.1 tons." },
          { img: "warp-bridge", alt: "Close-up of a bridge on South Main Street with air at 23 degrees and pavement at 20", cap: "Tap a bridge and it tells you why. The air is 23°F, but the road is already at 20°F." },
        ],
        links: [
          { label: "Watch the demo", url: "https://www.youtube.com/watch?v=SdY8PCgu65Y" },
          { label: "Devpost", url: "https://devpost.com/software/warp-winter-alerts-road-planner" },
        ],
      },
    },
    {
      slug: "vouch",
      title: "Vouch",
      year: "2026",
      line: "A study app that feels like posting. You show what you learned and friends vouch for it.",
      role: "Developer. Made with Sidney.",
      image: "vouch",
      alt: "Vouch home feed with a study post about price ceilings, a squad leaderboard and friends who are studying live",
      note: "if it sounds fake, your friends call cap.",
      stickers: ["cap", "hackathon"],
      live: "https://vouch-lac.vercel.app",
      code: "",
      story: {
        first: "I’m not a big studier. But I do like posting, and I like when people go “wow, he did that.”",
        changed: "So Vouch turns a study session into a post. The timer isn’t enough. You explain one thing you learned.",
        note: "I tried to cheat it. Total nonsense got through, so that’s what gets fixed next.",
      },
      page: {
        question: "What if studying felt like posting?",
        problem: "Study apps count hours. You can leave a timer running all night and win. Someone who studies for 40 minutes and can explain it ends up near the bottom.",
        result: "In Vouch you pick one task, do a focus block, then post proof of what you learned. Friends vouch for it or call cap. Points stop after a daily limit, so all-nighters don’t win. We made it for ConstructEd 2026. The demo has a made-up squad you can play with, no account needed.",
        early: {
          title: "Then I tried to cheat",
          text: "On December 28 I tested the live site with answers written to fool it. It accepted all 8 real ones, but it only caught 2 of 5 lazy ones, and all 7 nonsense answers got through. The AI check wasn’t running, and the backup only looks at how much you write, not whether it makes sense.",
        },
        tradeoff: {
          title: "No webcam, so some fakes get through",
          text: "The easy way to stop cheating is to record people while they study. We didn’t want that. Vouch asks for one small piece of proof and lets your friends judge it. That’s a lot less creepy, and it means the check has to get better.",
        },
        role: "I was a developer on Vouch, which I made with Sidney. We used AI tools, including Claude, for testing and the write-up.",
        learned: "Whatever you give points for is what people will do. In our simulation, 14 steady hours over a week scored 1,300 and 28 crammed hours scored 780, which is what we wanted. It also showed you could farm points with one-minute sessions, which we didn’t.",
        shots: [
          { img: "vouch-proof", alt: "Proof screen where a student explains why a price ceiling causes a shortage", cap: "The proof step. You explain it in your own words, or you earn less." },
          { img: "vouch-tests", alt: "Test results: 14 hours over 7 days scores 1,300, 28 hours over 2 days scores 780, and nonsense got through", cap: "From the demo video. We left the bad result in on purpose." },
        ],
      },
    },
    {
      slug: "savingsooner",
      title: "SavingSooner",
      year: "2026",
      line: "A summer economics bootcamp, and the site students use to find it.",
      role: "Co-founder. I also designed and built the site.",
      image: "savingsooner",
      alt: "SavingSooner home page. Headline: Students don’t just study markets. They create them.",
      note: "the word in the box keeps changing. it broke the phone layout.",
      stickers: ["curve", "Next.js"],
      live: "https://savingsooner.vercel.app",
      code: "https://github.com/sourishwebdev/savingsooner",
      story: {
        first: "Version one was a pitch to schools. The big button said “Bring SavingSooner to your school.”",
        changed: "I rewrote the page for the student instead, because it’s a summer thing you choose to join.",
        note: "Same page, different reader. Almost every sentence had to change.",
      },
      page: {
        question: "How do you get a student to pick economics for the summer?",
        problem: "SavingSooner teaches microeconomics and business models in a summer bootcamp. A student who lands on the site has to work out what it is and what they’d learn before they lose interest.",
        result: "One page. It says what the bootcamp is, then opens up the full curriculum topic by topic, then asks for your school and the grade you’re starting in the fall.",
        early: {
          title: "First I wrote it for the wrong person",
          text: "The first version talked to schools. It had a “Bring SavingSooner to your school” button and a line about already being in schools. The bootcamp is something students choose, so I took the classroom wording out, renamed the last section to sign-up, and swapped the “your role” field for a grade menu.",
        },
        tradeoff: {
          title: "One moving word, one broken phone layout",
          text: "The word in the blue box rotates. To stop the headline jumping, the page measures every word first, in a hidden row. That row was wider than a phone, so the whole page slid sideways. I kept the effect and stacked the hidden words on top of each other instead.",
        },
        role: "I co-founded SavingSooner and help run it. I also did the design, writing and code for the site. Built with Next.js and TypeScript, with Cursor as my coding assistant.",
        learned: "Something you can’t see can still break the layout. Now I check a real phone width before I call a page done.",
        shots: [
          { img: "savingsooner-curriculum", alt: "Curriculum section with two cards, Microeconomics and Business models", cap: "The curriculum is long, so each card stays short until you open it." },
          { img: "savingsooner-phone", alt: "SavingSooner on a phone, with the rotating word on its own line", cap: "On a phone the moving word gets its own line. This is the part that used to slide sideways.", tall: true },
        ],
      },
    },
    {
      slug: "dawn",
      title: "Dawn",
      year: "2026",
      line: "An alarm that locks your distracting apps the second you turn it off.",
      role: "I built the site. The app is still early.",
      image: "dawn",
      alt: "Dawn home page. Headline: You wake up. You reach for your phone. Twenty minutes disappear.",
      note: "to shut it up you have to scan a code in the kitchen.",
      stickers: ["sunrise", "in progress"],
      live: "https://dawn-website-theta.vercel.app",
      code: "https://github.com/sourishwebdev/dawn-website",
      story: {
        first: "Alarm apps get you up. Blocker apps stop the scrolling. You still have to switch the blocker on while half asleep.",
        changed: "Dawn joins the two. Turning off the alarm is what starts the lock.",
        note: "The app isn’t out yet. The site explains the idea while we build it.",
      },
      page: {
        question: "What if turning off your alarm also turned off Instagram?",
        problem: "You wake up, reach for your phone, and twenty minutes are gone. Alarm apps don’t stop that, and app blockers only work if you remember to start them.",
        result: "Dawn is one motion. You get up and scan a code in another room, the alarm stops, and the apps you picked lock for a set time. The site is live. The app itself is at the very start.",
        early: {
          title: "The site came first",
          text: "The app project is still a blank Flutter starter next to a written plan. The site was the faster way to find out if the idea makes sense to someone in one sentence. The spot for ratings and downloads is marked as a placeholder, because there are none yet.",
        },
        tradeoff: {
          title: "iPhone first, and only the alarm",
          text: "A really hard-to-skip alarm and real app blocking both need special permission from Apple. So the plan is to get the alarm solid on iPhone, add the lock, and only then bring it to Android.",
        },
        role: "I designed and built the site in Next.js, with a dark and a light theme. The app is being made under the name AP Works.",
        learned: "Writing down what the app won’t do was as useful as the feature list. No snooze and no early unlock is the whole product.",
        shots: [
          { img: "dawn-compare", alt: "Comparison table of Dawn, Alarmy and app blockers", cap: "This table is the argument for Dawn. Look at the last row." },
        ],
      },
    },
    {
      slug: "built-sites",
      title: "Built sites",
      year: "2026",
      line: "Practice websites for real local spots: a brewery, a pizza place, a tavern and a taco shop.",
      role: "I don’t put my name on Sourish Web Design client sites, so I show these instead. The client ones are similar.",
      image: "fallside",
      alt: "Fallside Brewing home page: beer splashing out of a glass between two red roses, with the headline Beer, Crafted with Passion",
      note: "four spots. none of them look alike.",
      stickers: ["taco", "4 spots"],
      live: "fallside/index.html",
      liveLabel: "Open Fallside",
      code: "https://github.com/sourishwebdev/sourishwebdev.github.io",
      story: {
        first: "I started with a taco shop and made its homepage three times. The first one was a big photo and a lot of scrolling.",
        changed: "Then I did a brewery, a pizza place and a tavern. Each one gets its own look, like a different person made it.",
        note: "They’re practice. None of these places use them.",
      },
      page: {
        question: "What does a hungry person want from a restaurant site?",
        problem: "Somebody on their phone wants the menu, the hours and how to get there. A lot of restaurant sites give them a big photo and make them hunt for the rest.",
        result: "Four places so far. Fallside Brewing has a tap list, a full menu and a live music calendar. Red Front Pizza lets you build a pie and see the price. Tugboat Tavern has a boat that bobs on the water. The taco shop has three versions of one homepage. They’re practice designs, and none of the places use them.",
        early: {
          title: "The taco shop took three tries",
          text: "Take one had a great photo and a fun headline, and you had to scroll past both to learn anything useful. Take three gave up the full-width photo and put directions, reviews and pickup hours next to the headline. It looks less like a poster. It’s a lot faster to use.",
          shot: { img: "tacos-1", alt: "First taco shop version with a centered headline over a taco photo", cap: "Take one. Two buttons, and everything else is further down." },
        },
        tradeoff: {
          title: "One file for everything that changes",
          text: "A brewery’s beers and shows change all the time. On Fallside, the prices, taps, hours and bands all sit in one file, and a small script turns it into the four pages. That keeps the pages simple, but someone has to run the script after every change.",
        },
        role: "When I make a site through Sourish Web Design, I don’t put my name on it or take credit for it. That’s just how I run it. So I show these instead. The client sites are similar, and these give you a good idea of what you’d get. The logos, photos and menus belong to the places themselves.",
        learned: "Redoing one page three times taught me what goes first: the menu, the hours and the directions. Every site I’ve made since has all three.",
        shots: [
          { img: "fallside-food", alt: "Fallside food page with links to each part of the menu above four dish photos", cap: "Fallside’s food page. The links jump straight to each part of the menu." },
          { img: "fallside-events", alt: "Fallside events page with a full taproom and three weekly and monthly nights", cap: "Fallside’s events page. Old shows drop off the list by themselves." },
          { img: "red-front", alt: "Red Front Pizza home page in tomato red, with a drawing of a sheet pan pizza", cap: "Red Front Pizza. They put the cheese on the bottom, so the headline does too." },
          { img: "red-front-builder", alt: "Red Front pizza builder with a drawn pizza, size, style and topping buttons", cap: "Pick your toppings. The pizza draws itself and the price adds up." },
          { img: "tugboat", alt: "Tugboat Tavern home page with a drawing of an orange tugboat on teal waves", cap: "Tugboat Tavern. The boat rocks and the waves move." },
          { img: "tacos-3", alt: "Third taco shop design: headline Big flavor. Clean build. Street tacos done right, beside an ordering panel", cap: "The taco shop, take three. Directions are one tap away now." },
        ],
        links: [
          { label: "Red Front Pizza", url: "red-front/index.html" },
          { label: "Tugboat Tavern", url: "tugboat-tavern/index.html" },
          { label: "Tacos, take one", url: "tacos%20n%20stuff/index.html" },
          { label: "Tacos, take two", url: "files/index.html" },
          { label: "Tacos, take three", url: "projects/index.html" },
        ],
      },
    },
    {
      slug: "groundworks",
      small: true, // shows under "Smaller things" instead of in the deck
      title: "Groundworks Studio",
      year: "2026",
      line: "Free websites for nonprofits, with four demo sites to show the idea.",
      role: "I designed and built the site and the demos.",
      image: "groundworks",
      alt: "Groundworks Studio home page. Headline: Web design that carries your mission, without the invoice.",
      note: "every demo gets its own fonts. none of them match.",
      stickers: ["zero", "4 demos"],
      live: "https://groundworks-lemon.vercel.app",
      code: "https://github.com/sourishwebdev/groundworks",
      story: {
        first: "A page that says “we make websites” doesn’t prove anything.",
        changed: "I built four demos: an animal shelter, a gallery, a soccer club and a barbershop.",
        note: "The hard part was making them look like four different people made them.",
      },
      page: {
        question: "How do you show a nonprofit what they’d get for free?",
        problem: "Small nonprofits often can’t pay for a website. A free offer sounds suspicious unless you can show what the work looks like.",
        result: "A studio site that explains the offer, plus four complete demo sites you can click through.",
        early: {
          title: "The demos aren’t perfect",
          text: "The soccer demo still has a label that says “Photo placeholder” where a real match photo should go. They’re demos I made to show a style, not finished work for those groups.",
          shot: { img: "gw-saints", alt: "Soccer club demo in blue with a match photo", cap: "The soccer demo. The label in the bottom corner is the unfinished part." },
        },
        tradeoff: {
          title: "Plain files, no framework",
          text: "The whole thing is HTML, CSS and a little JavaScript. I gave up reusable components, so shared changes have to be made more than once. In return, anyone can open the files and host them anywhere.",
        },
        role: "Design, writing and code for the studio site and all four demos.",
        learned: "Fonts do most of the work. Swap those and the same layout feels like a different place.",
        shots: [
          { img: "gw-gallery", alt: "Gallery demo with a large serif title on white", cap: "The gallery demo is mostly empty space and one big title." },
          { img: "gw-shelter", alt: "Animal shelter demo with a photo of two dogs", cap: "The shelter demo leads with the animals." },
        ],
      },
    },
  ],

  /* ---------- Smaller things ---------- */
  archive: [
    { title: "Focus Check", year: "2026", line: "A quiz that starts over if you switch tabs. It was a small part of a bigger project, a lockdown browser to stop cheating.", image: "focus", url: "https://siteon-five.vercel.app" },
    { title: "Flavorful Vibez", year: "2026", line: "A soul food menu that opens and closes by category. Practice design.", image: "flavorful", url: "flavorfulvibez/index.html" },
    { title: "Study prompt reader", year: "2026", line: "Searchable, works offline. The 20 prompts are by @k.buildsapps, the reader is mine.", image: "prompts", url: "https://claudeschool-seven.vercel.app" },
  ],

  /* ---------- Experience. Fill in "when" to show dates. ---------- */
  experience: [
    { when: "2024 to now", kind: "Co-founder", what: "Run a free economics bootcamp for students", where: "Co-founder and director, SavingSooner", more: "210 students in 25 states so far, all on Zoom. 130 of them finished the full five days, and average quiz scores went from 72% to 91.5%.", project: "savingsooner", projectLabel: "See SavingSooner" },
    { when: "Ongoing", kind: "Hackathons", what: "Build apps with friends at online hackathons", where: "So far: WARP for Hackstead: Winterfest, Vouch for ConstructEd", more: "I was a developer on both. We’re pretty much always in the next one, so more are coming.", project: "warp", projectLabel: "See WARP" },
    { when: "", kind: "Freelance", what: "Built websites for 8+ local businesses and restaurants", where: "Founder, Sourish Web Design", more: "I handle the scope, the build, the changes and the messages in between. I don’t put my name on client sites, so I show similar practice ones instead.", project: "built-sites", projectLabel: "See my practice sites" },
    { when: "", kind: "Job", what: "Keep the books for American Technology Labs", where: "Accounting and finance assistant", more: "I started as an intern. I do 200+ invoices a year and the cash flow reports, and I’ve cut errors by 16%." },
    { when: "", kind: "My business", what: "Run an online resale business", where: "Founder", more: "150+ sales. I find the items, price them, list them and ship them." },
    { when: "", kind: "School", what: "Plan pep rallies, Homecoming and prom", where: "Events Committee co-chair, Student Leadership Council", more: "I was treasurer before this. Ticket sales are up 8 to 10%, and the budget surplus grew by $30K+. I’m also in Key Club." },
  ],

  /* ---------- About ---------- */
  about: {
    text: [
      "I like taking something from a rough idea to a link I can send people. Mostly that means websites: designing them, building them and getting them online.",
      "I love business, and microeconomics is my favorite part of it. Reselling is where I get to try it out: what to buy, what to charge, and when to drop the price.",
      "I use TypeScript, JavaScript, PHP and SQL, plus HTML and CSS. For Roblox I write Luau and animate in Blender. I’ve also used Python and Java.",
      "I build with AI too: ChatGPT, Claude, Gemini and Cursor.",
    ],
    photo: "",     // TO ADD: put a photo in assets/img and write its file name here, like "me.webp"
    photoAlt: "",
    obsession: {
      title: "Current obsession: making a punch look heavy",
      text: "Two friends and I are making a Roblox game, and I’ve been deep in fight scenes. Three things I keep coming back to:",
      rules: [
        "Freeze both fighters for less than a tenth of a second when the hit lands.",
        "Keep the camera moving during the freeze, or it looks like lag.",
        "Don’t trust the average. Our dragon froze the game for 123 ms and the average still said 59.7 fps.",
      ],
    },
  },
};
