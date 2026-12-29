export const SITE = "https://rishieee.netlify.app";
export const EMAIL = "bhattrishu07@gmail.com";
export const CV = "/RishabCV2026.pdf";
export const GITHUB_USER = "rishibhatt";

export const SOCIALS = [
  { name: "GitHub", url: "https://github.com/rishibhatt" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/rishab-bhatt-7ba7111ab/" },
  { name: "X", url: "https://x.com/Rishi_o07" },
  { name: "Instagram", url: "https://www.instagram.com/rishibhatt.007/" },
  { name: "WhatsApp", url: "https://wa.me/918360558587" },
];

/**
 * live.url is proxied in public/_redirects (production) and vite.config.js (dev).
 * A product without live is still being built, so it gets no visit link and says "In progress".
 */
export const PRODUCTS = [
  {
    id: "dossier",
    name: "Dossier",
    kind: "Resume to website",
    tagline: "Turns the resume you already have into a website.",
    url: "https://dossier-cv.com",
    repo: "https://github.com/rishibhatt/Dossier",
    idea: "The work brings the colour.",
    intro: "Dossier turns a resume into a website. It's mine from the logo to the code, and in December 2026 I replaced its whole identity.",
    facts: [["My part", "Brand, product design, engineering"], ["Team", "Just me"], ["Started", "May 2026"], ["Current identity", "December 2026"]],
    says: "Got a PDF? I'm hungry.",
    live: { url: "/live/dossier" },
    problem:
      "Most people with a resume never get around to making a website. Site builders start them on a blank template, and many of them only have a phone.",
    built:
      "Upload the PDF, pick a look and publish a link. The same details also feed a resume builder with 12 tested templates.",
    decisions: [
      {
        t: "Contrast is checked by code",
        d: "A checker tests the palettes built into every look. Body text has to reach 4.5 to 1 on both page backgrounds, and accents 3 to 1.",
      },
      {
        t: "It still works when the model doesn't",
        d: "Extraction runs on Groq, falls back to OpenRouter, then to an offline parser. A failed AI call doesn't end in an error page.",
      },
      {
        t: "People can take their site with them",
        d: "The export is a ZIP of plain HTML and CSS that runs on any host.",
      },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Typst", "Groq", "OpenRouter"],
  },
  {
    id: "links",
    name: "Links",
    kind: "Link in bio, by Dossier",
    tagline: "Puts everything you make behind one short link.",
    url: "https://dossier-cv.com/links",
    repo: "https://github.com/rishibhatt/Dossier",
    idea: "One link for everything you make.",
    intro: "Links is a link-in-bio page for people who sell, play, draw or write. It shares an account with Dossier and has its own brand, templates and website.",
    facts: [["My part", "Brand, product design, engineering"], ["Team", "Just me"], ["Started", "November 2026"], ["Own identity", "December 2026"]],
    says: "One link. That's the whole bio.",
    live: { url: "/live/dossier" },
    problem:
      "A social bio has room for a line or two, and the shop, the portfolio, the videos and the booking page all have to fit in it. Link pages solve that, but most of them look like a form someone filled in.",
    built:
      "Claim a name, paste your links and pick one of 13 looks. The page lives at one short address and counts its visits and clicks. You can also import a Linktree page or print a QR code.",
    decisions: [
      {
        t: "An edited draft is never thrown away",
        d: "The Studio works before you sign up and keeps the draft in the browser. If the saved page has changed on another device since, it asks which one to keep.",
      },
      {
        t: "Old addresses keep working",
        d: "Pages moved from /l/name to /@name, and names can change later. Links people already shared forward to the new address.",
      },
      {
        t: "The preview is the real page",
        d: "Phones on the site show the same component people publish, so a preview can't promise something the page doesn't do.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Zod"],
  },
  {
    id: "apiforge",
    name: "APIForge",
    kind: "API testing",
    tagline: "Tests and grades an API straight from its Swagger link.",
    url: "https://apiforge.info",
    repo: "https://github.com/rishibhatt/APIForge",
    idea: "A calm place to test an API.",
    intro: "APIForge opens a Swagger link as a workspace. I designed and built all of it, starting with a look I later threw away.",
    facts: [["My part", "Brand, product design, engineering"], ["Team", "Just me"], ["Started", "April 2026"], ["Current identity", "December 2026"]],
    says: "I roast bad APIs.",
    live: { url: "/live/apiforge" },
    problem:
      "Checking an API usually means Swagger UI in one tab and Postman in another, plus a linter and a type generator.",
    built:
      "Paste a Swagger or OpenAPI link. You can send requests, check each response against the schema, get a design score from 0 to 100 and copy the TypeScript types. It needs no account.",
    decisions: [
      {
        t: "Two themes, one set of names",
        d: "Light and dark share every token name and only the values change. The workspace can start dark while the guides start light.",
      },
      {
        t: "CORS doesn't stop a test",
        d: "Requests go from the browser first. If CORS blocks one, a server proxy sends it, with guards against reaching private cloud addresses.",
      },
      {
        t: "The AI has a budget",
        d: "Each visitor gets 40 AI requests every five hours across a chain of free models. Code writes the types, so those don't count.",
      },
    ],
    stack: ["Next.js 14", "TypeScript", "Zustand", "CSS Modules", "Groq", "OpenRouter"],
  },
  {
    id: "velvet",
    name: "Velvet",
    kind: "Collections, on web and mobile",
    tagline: "Keeps everything you save for one plan in one place.",
    repo: "https://github.com/rishibhatt/velvet-app",
    idea: "One place for everything you save.",
    intro: "Velvet is still in progress. I'm building it as a web app and a mobile app at the same time.",
    facts: [["Status", "In progress"], ["Web app", "Next.js"], ["Mobile app", "React Native, for iOS and Android"], ["Started", "May 2026"]],
    says: "Save that. You'll want it later.",
    problem:
      "Plan a trip today and the reels are on Instagram, the videos on YouTube, the places on Google Maps and the rest in screenshots. When it's time to book, you search every app again and try to remember why you saved each thing.",
    why:
      "People save things they plan to do: take the trip, furnish the room, organise the wedding. Every app keeps its own pile, and none of them knows about the plan. Velvet starts from the plan and collects everything for it, whichever app it came from.",
    built:
      "You save links, photos and notes into a collection. Paste a link and Velvet pulls in its title and picture. On the phone, you share a post straight to Velvet from the app you found it in. A collection stays private until you make it public.",
    decisions: [
      {
        t: "One backend for both apps",
        d: "The web app and the mobile app read the same Supabase database, so a collection started on a laptop is there on the phone.",
      },
      {
        t: "Privacy lives in the database",
        d: "Row-level security decides who can see a collection. My first policies for collections and members called each other in a loop, so I moved the checks into database functions.",
      },
      {
        t: "Public collections need no login",
        d: "Every public collection has its own link, and it opens without an account.",
      },
    ],
    stack: ["Next.js 16", "React Native", "Expo", "TypeScript", "Supabase", "Zustand"],
  },
];

export const PROJECTS = [
  { id: "ziosk", name: "Ziosk", at: "Trantor", text: "A support portal showing live data from Resilio monitors.", bg: "#2f6bff" },
  { id: "hcp", name: "DSI HCP", at: "Cignex", text: "Two years of features and support on a live healthcare platform.", bg: "#0f8f83" },
  { id: "rva", name: "RVA IDO", at: "Debut Infotech", text: "Token launch with staged pricing, KYC review and vesting.", bg: "#5a2ee0" },
  { id: "ecash", name: "Encrypted Cash", at: "Debut Infotech", text: "Token sale with wallet login and live balances.", bg: "#0b6b3a", url: "https://encryptedcash.io/" },
  { id: "prc", name: "PRC Coin", at: "Debut Infotech", text: "Private sale flows, coin requests and an admin dashboard.", bg: "#d9480f" },
  { id: "difoi", name: "Difoi", at: "Netsmartz", text: "Die management with separate access for admins and advisors.", bg: "#3d4350" },
  { id: "akaal", name: "Akaal Infotech", at: "Freelance", text: "Website design for a web, mobile and AI agency.", bg: "#26221f", url: "https://akaalinfotech.com" },
];

export const JOBS = [
  { company: "Netsmartz", logo: "netsmartz.webp", h: 34 },
  { company: "Debut Infotech", logo: "debut.svg", h: 30 },
  { company: "Cignex", logo: "cignex.webp", h: 36 },
  { company: "Trantor", logo: "trantor.svg", h: 21 },
  { company: "TCIL-IT", logo: "tcil-it.webp", h: 27 },
];

export const ASKS = [
  { q: "Build me a web app", a: "Sure. I design it, write it in Next.js and TypeScript, and run it after launch. I do the same for three live products of my own, and I'm building a fourth.", link: ["See the products", "/#products"] },
  { q: "Add AI to my product", a: "I've done it in two live products. The model reads and drafts, and plain code makes the decisions, so a bad answer can't break the page.", link: ["Read the Dossier case study", "/work/dossier"] },
  { q: "Fix a slow frontend", a: "I split the code, load less up front and cut wasted renders. It's part of my job at Netsmartz.", link: ["See where I've worked", "/#experience"] },
  { q: "Build an admin dashboard", a: "I've built them with user roles, KYC review, vesting schedules and safe impersonation for support teams.", link: ["See client projects", "/#projects"] },
  { q: "Connect a crypto wallet", a: "Wallet login, staged token sales, staking and live balances. I led the frontend on four platforms that needed them.", link: ["See client projects", "/#projects"] },
  { q: "Join our team", a: "I've worked with backend, QA and product people since 2022. My resume has the details, and I reply to email.", link: ["Open my resume", CV] },
];
