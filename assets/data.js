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
    "I’m a student. I build websites, an alarm app, and a Roblox game with two friends.",
    "Away from the code I buy and resell things online. 150+ sales so far.",
  ],
  deckNote: "go on, flick it",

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

  /* ---------- The deck. Three to five projects, best one first. ---------- */
  projects: [
    {
      slug: "savingsooner",
      title: "SavingSooner",
      year: "2026",
      line: "A summer economics bootcamp, and the site students use to find it.",
      role: "I designed and built the site.",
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
        role: "Design, writing and code for the site. Built with Next.js and TypeScript, with Cursor as my coding assistant.",
        learned: "Something you can’t see can still break the layout. Now I check a real phone width before I call a page done.",
        shots: [
          { img: "savingsooner-curriculum", alt: "Curriculum section with two cards, Microeconomics and Business models", cap: "The curriculum is long, so each card stays short until you open it." },
          { img: "savingsooner-phone", alt: "SavingSooner on a phone, with the rotating word on its own line", cap: "On a phone the moving word gets its own line. This is the part that used to slide sideways.", tall: true },
        ],
      },
    },
    {
      slug: "ringfall",
      title: "Ringfall",
      year: "2026",
      line: "A 25-second fight between two blocky fighters, animated entirely in code.",
      role: "I directed it: style, timing notes, and what to fix.",
      image: "ringfall",
      alt: "Two blocky fighters clash inside a ruined observatory, sparks flying between a glowing spear and a giant lava fist",
      note: "both of them freeze for a split second here. that’s the trick.",
      stickers: ["burst", "no Blender"],
      live: "",
      code: "",
      story: {
        first: "In an earlier Roblox fight you often couldn’t see who was hitting who. An arm was always in front of the camera.",
        changed: "We moved the cameras, not the animation. Faces on screen went from about 42% of the time to 89%.",
        note: "Most weak fights are just hard to read.",
      },
      page: {
        question: "What makes a punch look heavy?",
        problem: "Blocky Roblox-style characters can’t bend their elbows or knees. If the timing and the camera aren’t right, a fight between them looks like two puppets waving.",
        result: "Ringfall is a 25-second fight with no animation software behind it. Every pose, camera move and hit is a number on a timeline, drawn with three.js.",
        video: { src: "ringfall-clip.mp4", poster: "ringfall", cap: "Ten seconds from the middle, no sound. Watch the bodies stop for a moment when something lands." },
        early: {
          title: "The fight nobody could follow",
          text: "Before this there was a 45-second fight inside a helicopter, in an older Roblox game. The moves were fine but the cameras weren’t. Thirty-five shots got re-aimed and thirteen hits got a short freeze. Not one pose was touched, and faces went from visible about 42% of the time to 89%.",
        },
        tradeoff: {
          title: "Leaving a quarter of it quiet",
          text: "It’s tempting to fill all 25 seconds with hits. About a quarter of Ringfall is calm instead: the wide opening, the landing, one close-up of each face. The big hits only feel big because of the quiet parts.",
        },
        role: "I set the style, wrote timing notes and decided what still looked wrong. Claude wrote the pose, camera and effects code from that. The character body meshes come from dillydog580’s R6 rig.",
        learned: "Freeze the bodies, never the camera. If everything stops at once it looks like lag. That rule carried over to the Roblox game I’m making now.",
        shots: [
          { img: "ringfall-wide", alt: "Wide view of the round stone arena under broken metal rings", cap: "The first shot. The fighters are tiny on purpose, so you learn the place before the fight." },
          { img: "ringfall-face", alt: "Close-up of one fighter with white hair and orange goggles", cap: "One second of calm before the finisher." },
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
      slug: "taco-shop",
      title: "Taco shop, three ways",
      year: "2026",
      line: "Three tries at one homepage for a local taco spot.",
      role: "I designed and built all three.",
      image: "tacos-3",
      alt: "Third taco shop design: headline Big flavor. Clean build. Street tacos done right, beside an ordering panel",
      note: "attempt three. directions are one tap away now.",
      stickers: ["taco", "take 3"],
      live: "projects/index.html",
      code: "https://github.com/sourishwebdev/sourishwebdev.github.io/tree/main/projects",
      story: {
        first: "Take one was a big photo with “It’s Always Taco Tuesday” on top. Nice, but you had to scroll for everything.",
        changed: "Take three puts directions, reviews and pickup hours next to the headline.",
        note: "It never launched. I still use what I learned from it.",
      },
      page: {
        question: "What does a hungry person want from a restaurant site?",
        problem: "Somebody on their phone wants the menu, the hours and how to get there. A lot of restaurant sites give them a big photo and make them hunt for the rest.",
        result: "Three full versions of the same homepage. The last one has the menu in tabs and a panel with directions, reviews and pickup hours right at the top. These are practice designs. The restaurant doesn’t use them.",
        early: {
          title: "Take one: all photo",
          text: "It had a great photo and a fun headline. It also made you scroll past the photo before you learned anything useful.",
          shot: { img: "tacos-1", alt: "First version with a centered headline over a taco photo", cap: "Take one. Two buttons, and everything else is further down." },
        },
        tradeoff: {
          title: "Less photo, more buttons",
          text: "Adding the panel meant giving up the full-width photo and the giant headline. It looks less like a poster. It’s a lot faster to use.",
        },
        role: "Design and code for all three. Plain HTML, CSS and JavaScript.",
        learned: "Redoing one page three times taught me more than making three different pages.",
        shots: [
          { img: "tacos-2", alt: "Second version, dark, with a left-aligned headline", cap: "Take two. Darker, bigger headline, same problem." },
        ],
        links: [
          { label: "Open take one", url: "tacos%20n%20stuff/index.html" },
          { label: "Open take two", url: "files/index.html" },
        ],
      },
    },
    {
      slug: "groundworks",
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
    { title: "Focus check", year: "2026", line: "A quiz that starts over if you switch tabs.", image: "focus", url: "https://siteon-five.vercel.app" },
    { title: "Flavorful Vibez", year: "2026", line: "A soul food menu that opens and closes by category. Practice design.", image: "flavorful", url: "flavorfulvibez/index.html" },
    { title: "Study prompt reader", year: "2026", line: "Searchable, works offline. The 20 prompts are by @k.buildsapps, the reader is mine.", image: "prompts", url: "https://claudeschool-seven.vercel.app" },
  ],

  /* ---------- Experience. Fill in "when" to show dates. ---------- */
  experience: [
    { when: "", kind: "Freelance", what: "Built websites for 8+ local businesses and restaurants", where: "My own client work", more: "I handle the scope, the build, the changes and the messages in between.", project: "taco-shop", projectLabel: "See a restaurant design" },
    { when: "", kind: "Job", what: "Kept the books for a technology company", where: "Accounting and finance assistant, American Technology Labs", more: "500+ hours over about two years. 200+ invoices a year, plus monthly cash flow reports." },
    { when: "", kind: "My business", what: "Ran an online resale business", where: "Founder", more: "150+ sales. I find the items, price them, list them and ship them." },
    { when: "", kind: "School", what: "Keep track of the student council’s money", where: "Student council treasurer", more: "Appointed to go to the regional conference. I’m also in Key Club." },
  ],

  /* ---------- About ---------- */
  about: {
    text: [
      "I like taking something from a rough idea to a link I can send people. Mostly that means websites: designing them, building them and getting them online.",
      "I write HTML, CSS, JavaScript and Lua the most, and I’ve used Python and Java. I use AI coding tools like Cursor and Claude, and I say so on the projects where they did a lot of the work.",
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
      project: "ringfall",
    },
  },
};
