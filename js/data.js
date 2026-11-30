// All site content lives here, in English (en) and Norwegian (no).
// Edit this file to change text, projects or the timeline. No network requests needed.

const I18N = {
  en: {
    skip: "Skip to content",
    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_journey: "Journey",
    nav_contact: "Contact",
    hero_eyebrow: "Fullstack developer · Bergen, Norway",
    hero_tagline: "I build web apps end to end, from the Next.js interface to the SQL Server database behind it.",
    hero_avail: "Open to full-time work · remote or Norway",
    cta_cv: "Download CV",
    cta_contact: "Get in touch",
    about_h: "About me",
    about_p1: "I'm a fullstack developer from Bergen who passed the IT developer trade exam (fagprøve) in November 2026. I work most with Next.js, React and TypeScript, and I enjoy owning the whole chain: interface, API and database.",
    about_p2: "Right now I build frontend at a small startup, Nordev, and mentor aspiring developers at Jobloop, where I help people debug, learn and land their first developer job. I also sit on the board of Opplæringskontoret for IT-lærlinger as the apprentice representative.",
    about_p3: "Off screen you'll find me playing D&D, gaming or building PCs.",
    stat1: "years in professional development",
    stat2: "IT developer trade exam passed",
    stat3: "fluent in both",
    skills_h: "Skills",
    projects_h: "Projects",
    projects_lead: "My trade-exam project, APIs and front ends. Live demos and source where available.",
    journey_h: "Journey",
    certs_h: "Courses and certifications",
    contact_h: "Let's talk",
    contact_p: "I'm looking for a full-time fullstack, backend or frontend role, remote (international) or in Norway. The fastest way to reach me is email.",
    footer: "Built with HTML, CSS and JavaScript",
    live: "Live demo",
    source: "Source",
    soon: "Repository coming soon",
    private: "Internal tool, source is private",
    featured: "Featured",
    stack: "Stack",
  },
  no: {
    skip: "Hopp til innhold",
    nav_about: "Om meg",
    nav_skills: "Ferdigheter",
    nav_projects: "Prosjekter",
    nav_journey: "Reisen min",
    nav_contact: "Kontakt",
    hero_eyebrow: "Fullstack-utvikler · Bergen, Norge",
    hero_tagline: "Jeg bygger webapper fra start til slutt, fra Next.js-grensesnittet til SQL Server-databasen bak.",
    hero_avail: "Åpen for fulltidsjobb · remote eller Norge",
    cta_cv: "Last ned CV",
    cta_contact: "Ta kontakt",
    about_h: "Om meg",
    about_p1: "Jeg er fullstack-utvikler fra Bergen og besto fagprøven i IT-utvikling i november 2026. Jeg jobber mest med Next.js, React og TypeScript, og liker å eie hele kjeden: grensesnitt, API og database.",
    about_p2: "Akkurat nå bygger jeg frontend i oppstartsbedriften Nordev, og er mentor for kommende utviklere hos Jobloop, der jeg hjelper folk med feilsøking, læring og å komme seg inn i sin første utviklerjobb. Jeg sitter også i styret i Opplæringskontoret for IT-lærlinger som lærlingrepresentant.",
    about_p3: "Utenom skjermen spiller jeg D&D, gamer og bygger PC-er.",
    stat1: "år i profesjonell utvikling",
    stat2: "fagprøve i IT-utvikling bestått",
    stat3: "flytende i begge",
    skills_h: "Ferdigheter",
    projects_h: "Prosjekter",
    projects_lead: "Fagprøveprosjektet mitt, API-er og frontend-prosjekter. Live-demo og kildekode der det finnes.",
    journey_h: "Reisen min",
    certs_h: "Kurs og sertifiseringer",
    contact_h: "La oss snakke",
    contact_p: "Jeg søker fulltidsstilling som fullstack-, backend- eller frontend-utvikler, remote (også utenlands) eller i Norge. Enklest å nå meg på e-post.",
    footer: "Laget med HTML, CSS og JavaScript",
    live: "Live-demo",
    source: "Kildekode",
    soon: "Repo kommer snart",
    private: "Internt verktøy, kildekoden er privat",
    featured: "Utvalgt",
    stack: "Teknologi",
  },
};

const SKILLS = [
  {
    title: { en: "Frontend", no: "Frontend" },
    items: ["Next.js", "React", "React Native", "TypeScript", "JavaScript", "HTML5", "CSS3", "Figma"],
  },
  {
    title: { en: "Backend", no: "Backend" },
    items: ["Node.js", "Express", "REST APIs", "C#", ".NET", "Blazor", "Python", "Kotlin"],
  },
  {
    title: { en: "Data and security", no: "Data og sikkerhet" },
    items: ["SQL Server", "T-SQL", "Stored procedures", "MySQL", "Argon2", "Token auth", "GDPR"],
  },
  {
    title: { en: "Tools and workflow", no: "Verktøy og arbeidsmåte" },
    items: ["Git", "GitHub", "Docker", "Jest", "Supertest", "Vercel", "PowerShell", "VS Code"],
  },
];

// featured: true renders as the large card on top
const PROJECTS = [
  {
    featured: true,
    title: "Fjord Teknikk AS",
    tags: ["Next.js 16", "React 19", "Express 5", "SQL Server", "Argon2", "Jest"],
    desc: {
      en: "Equipment loan system built for my trade exam. Users reserve and return IT equipment, admins see who has what and the full history. Token-based login with refresh, Argon2 password hashing, role-based access and automated API tests.",
      no: "Utlånssystem for IT-utstyr, laget til fagprøven. Brukere reserverer og leverer tilbake utstyr, og admin ser hvem som har hva og full historikk. Token-basert innlogging med refresh, Argon2-hashing, rollestyring og automatiserte API-tester.",
    },
    img: null,
    code: [
      "Browser  ─▶  Next.js 16 (React 19)",
      "              │  cookies: session + refresh",
      "              ▼",
      "          Express 5 API  ─▶  Jest tests",
      "              │  Argon2 · roles",
      "              ▼",
      "      SQL Server · stored procedures",
      "      history trigger · token table",
    ],
    links: [], // add { type: "source", url } when the repo is public
  },
  {
    title: "MikuApi",
    tags: ["Node.js", "Express", "Vercel"],
    desc: {
      en: "A public REST API I built and deployed to practise API design.",
      no: "Et offentlig REST API jeg bygde og publiserte for å øve på API-design.",
    },
    img: null,
    code: [
      "GET /mikuFacts",
      "GET /MikuTimeLine",
      "",
      "→ JSON · 250+ facts",
      "Node.js · Express",
      "deployed on Vercel",
    ],
    links: [
      { type: "live", url: "https://miku-api.vercel.app" },
      { type: "source", url: "https://github.com/LeahJKH/MikuApi" },
    ],
  },
  {
    title: "Spider Solitaire",
    tags: ["JavaScript", "CSS"],
    desc: {
      en: "The card game, playable in the browser.",
      no: "Kortspillet, spillbart i nettleseren.",
    },
    img: "images/projects/SpiderSolitaire.jpg",
    links: [
      { type: "live", url: "https://leahjkh.github.io/spider-solitare/" },
      { type: "source", url: "https://github.com/LeahJKH/spider-solitare" },
    ],
  },
  {
    title: "JobScraper",
    tags: ["Python", "Next.js", "SQL"],
    desc: {
      en: "Internal tool for Jobloop's marketing team that finds job listings with minimal effort. Has its own front end and talks to Jobloop's SQL Server.",
      no: "Internt verktøy for Jobloops markedsteam som finner jobbannonser med minimal innsats. Har egen frontend og kobler til Jobloops SQL Server.",
    },
    img: "images/projects/JobScraper.webp",
    links: [],
    note: "private",
  },
  {
    title: "Miku Blog",
    tags: ["TypeScript"],
    desc: {
      en: "A blog site written in TypeScript.",
      no: "En bloggside skrevet i TypeScript.",
    },
    img: "images/projects/MikuBlog.jpg",
    links: [
      { type: "live", url: "https://keen-churros-447906.netlify.app/" },
      { type: "source", url: "https://github.com/LeahJKH/Miku-Blog" },
    ],
  },
  {
    title: "My hometown",
    tags: ["HTML", "CSS", "JavaScript"],
    desc: {
      en: "Photos of my hometown, Telavåg. My first Kodehode assignment, built from scratch.",
      no: "Bilder fra hjembyen min, Telavåg. Min første oppgave på Kodehode, laget fra bunnen av.",
    },
    img: "images/projects/Hometown.webp",
    links: [
      { type: "live", url: "https://leahjkh.github.io/my-hometown/" },
      { type: "source", url: "https://github.com/LeahJKH/my-hometown" },
    ],
  },
  {
    title: "Go-Calc",
    tags: ["Go", "Fyne"],
    desc: {
      en: "A simple dark calculator, made to try Go and the Fyne GUI library.",
      no: "En enkel mørk kalkulator, laget for å prøve Go og GUI-biblioteket Fyne.",
    },
    img: "images/projects/Go-Calc.webp",
    links: [{ type: "source", url: "https://github.com/LeahJKH/Go-calc" }],
  },
  {
    title: "Coding Cheatsheet",
    tags: ["HTML", "CSS", "JavaScript"],
    desc: {
      en: "My own take on JavaScript documentation, for when other docs explain things the hard way.",
      no: "Min egen versjon av JavaScript-dokumentasjon, til når andre docs forklarer ting vanskeligere enn nødvendig.",
    },
    img: "images/projects/CheatSheet.webp",
    links: [
      { type: "live", url: "https://leahjkh.github.io/Coding-Cheatsheet/" },
      { type: "source", url: "https://github.com/LeahJKH/Coding-Cheatsheet" },
    ],
  },
];

const TIMELINE = [
  {
    date: { en: "Oct 2024 – now", no: "okt 2024 – nå" },
    place: "Nordev AS",
    role: { en: "Frontend developer and mentor", no: "Frontend-utvikler og mentor" },
    text: {
      en: "Frontend work in Next.js and TypeScript at a small startup.",
      no: "Frontend-arbeid i Next.js og TypeScript i en liten oppstartsbedrift.",
    },
  },
  {
    date: { en: "Aug 2024 – now", no: "aug 2024 – nå" },
    place: "Jobloop AS",
    role: { en: "Apprentice and mentor", no: "Lærling og mentor" },
    text: {
      en: "Mentor Kodehode participants, built an internal job scraper and tested vulnerabilities in subcontractors and cloud services. Passed the IT developer trade exam in November 2026.",
      no: "Mentor for Kodehode-deltakere, bygde en intern jobbscraper og testet sårbarheter hos underleverandører og skytjenester. Besto fagprøven i IT-utvikling i november 2026.",
    },
  },
  {
    date: { en: "Ongoing", no: "Pågående" },
    place: "Opplæringskontoret for IT-lærlinger AS",
    role: { en: "Board member, apprentice representative", no: "Styremedlem, lærlingrepresentant" },
    text: {
      en: "Represent IT developer apprentices on the board.",
      no: "Representerer IT-utviklingslærlinger i styret.",
    },
  },
  {
    date: { en: "Aug 2023 – Jul 2024", no: "aug 2023 – jul 2024" },
    place: "Kodehode (AMO IT Developer), Jobloop",
    role: { en: "Participant and intern", no: "Deltaker og praktikant" },
    text: {
      en: "One-year course: six months of theory and six months of practice. HTML, CSS, JavaScript, Figma, C#, .NET, MS SQL, Node.js and React.",
      no: "Ettårig kurs: seks måneder teori og seks måneder praksis. HTML, CSS, JavaScript, Figma, C#, .NET, MS SQL, Node.js og React.",
    },
  },
  {
    date: { en: "2019 – 2021", no: "2019 – 2021" },
    place: "Sund videregående skole",
    role: { en: "Vocational studies", no: "Yrkesfag" },
    text: {
      en: "Health and social care, then child and youth development.",
      no: "Helse og oppvekst, deretter Barn og ungdom.",
    },
  },
];

const CERTS = [
  { title: "Foundational C# with Microsoft", org: "freeCodeCamp × Microsoft", date: "02.2025", url: "https://www.freecodecamp.org/certification/cyberyoi/foundational-c-sharp-with-microsoft" },
  { title: "Learn JavaScript", org: "Scrimba", date: "11.2025" },
  { title: { en: "Web design and usability", no: "Webdesign og brukervennlighet" }, org: "Akademiet Videreutdanning", date: "05.2026" },
  { title: { en: "Adult pedagogy", no: "Voksenpedagogikk" }, org: "Akademiet Videreutdanning", date: "01.2026" },
  { title: "AMO IT Developer (Kodehode)", org: "Jobloop AS", date: "07.2024" },
];

// tech logos that twinkle around the moon (the original star idea, now loaded locally)
const STAR_ICONS = [
  { img: "images/icons/React.svg", alt: "React" },
  { img: "images/icons/TS.svg", alt: "TypeScript" },
  { img: "images/icons/nodeicon.svg", alt: "Node.js" },
  { img: "images/icons/CSharp.svg", alt: "C#" },
  { img: "images/icons/Python.svg", alt: "Python" },
  { img: "images/icons/htmlCssJs.svg", alt: "HTML, CSS and JavaScript" },
  { img: "images/icons/cPlusPlus.svg", alt: "C++" },
];
