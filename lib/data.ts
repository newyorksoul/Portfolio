import type { Experience, Project } from "./types";
import partycideIcon from "@/public/images/partycide/icon.webp";
import clockedImage from "@/public/images/clocked.webp";
import pocketwatchHome from "@/public/images/pocketwatch/home.webp";
import pocketwatchResults from "@/public/images/pocketwatch/results.webp";
import pocketwatchRecord from "@/public/images/pocketwatch/record.webp";
import teamOrangeImage from "@/public/images/teamOrange.webp";
import ingressCreate from "@/public/images/ingress/create.webp";
import ingressExplore from "@/public/images/ingress/explore.webp";
import ingressEvent from "@/public/images/ingress/event.webp";

export const site = {
  name: "Kristoff Borrell",
  shortName: "Kristoff",
  role: "Software engineer",
  location: "New York City",
  url: "https://kristoff.nyc",
  email: "hello@kristoff.nyc",
  resume: "/KristoffBorrell_Resume.pdf",
  linkedin: "https://linkedin.com/in/kborrel",
  github: "https://github.com/newyorksoul",
} as const;

export const links = [
  { name: "Work", hash: "#work" },
  { name: "About", hash: "#about" },
  { name: "Experience", hash: "#experience" },
  { name: "Contact", hash: "#contact" },
] as const;

export const projects: Project[] = [
  {
    slug: "partycide",
    title: "Partycide",
    year: "2026",
    role: "Founder & engineer",
    tagline: "Live murder mysteries. Everyone’s a suspect. Someone’s a killer.",
    description:
      "A live murder-mystery party game. The host sends a Killvite, friends join with a QR or room code, and everyone gets a secret character on their own phone. Clues arrive in real time over several rounds, and the killer is drawn when the game starts, so not even the host knows. Play around one table, or online with voice and video.",
    tags: ["Expo", "React Native", "Firebase", "LiveKit", "Reanimated", "Skia"],
    image: partycideIcon,
    imageAlt: "Partycide app icon: a white chalk body outline on black",
    frame: "none",
    palette: { bg: "#0a0a0b", fg: "#efe9dd", muted: "#a39d92", accent: "#f4c329" },
    links: [
      { kind: "web", label: "Play in browser", href: "https://play.partycide.com" },
      {
        kind: "appStore",
        href: "https://apps.apple.com/us/app/partycide-live-murder-mystery/id6837963328",
      },
      { kind: "googlePlay", status: "soon" },
      { kind: "web", label: "partycide.com", href: "https://partycide.com" },
    ],
    featured: true,
    caseStudy: true,
  },
  {
    slug: "clocked",
    title: "Clocked",
    year: "2026",
    role: "Mobile engineer",
    tagline: "Clock in anywhere. Even with no signal.",
    description:
      "An internal time clock for the staff of a fitness and wellness company. Employees join by invite, and each clock-in is stamped with their location. With no signal, punches wait on the device and sync once it’s back online. Managers see who’s on the clock on a live map.",
    tags: ["React Native", "Expo", "TypeScript", "Firebase", "NativeWind"],
    image: clockedImage,
    imageAlt:
      "Clocked illustration: “Clocked in, 8:59 AM” framed by viewfinder corner brackets, with chips for location stamps, offline mode, invites and the admin map",
    frame: "card",
    palette: { bg: "#dcefed", fg: "#0e1b1d", muted: "#3d5457", accent: "#0a6670" },
    links: [],
  },
  {
    slug: "pocketwatch",
    title: "PocketWatch",
    year: "2023",
    role: "Mobile engineer",
    tagline: "Public salaries, in your pocket.",
    description:
      "PocketWatch makes public employee salaries easy to look up. I built the mobile app with React Native and Firebase, with real-time data and fast search filters. It’s live on both app stores and used by over 500 people a month.",
    tags: ["React Native", "React", "Next.js", "Tailwind", "Firebase"],
    image: pocketwatchHome,
    screens: [pocketwatchResults, pocketwatchRecord],
    imageAlt:
      "Three PocketWatch screens: the search home, a list of salary records for Eric Adams, and the mayor’s full 2025 pay breakdown",
    frame: "phones",
    palette: { bg: "#1b1b1d", fg: "#f2f0ea", muted: "#a8a59d", accent: "#42ffff" },
    links: [
      {
        kind: "appStore",
        href: "https://apps.apple.com/us/app/pocketwatch-salary-tracker/id6467176746",
      },
      {
        kind: "googlePlay",
        status: "live",
        href: "https://play.google.com/store/apps/details?id=com.newyorksoul.pocketwatch",
      },
      { kind: "web", label: "pocketwatch.ing", href: "https://pocketwatch.ing" },
    ],
  },
  {
    slug: "teamorange",
    title: "TeamORANGE",
    year: "2025",
    role: "Full-stack engineer",
    tagline: "Organizing tools for NYC’s lifeguard union.",
    description:
      "A petition platform for organizing members of New York City’s lifeguard union. Members create, sign and share petitions from any device. Built with Next.js and Firebase, with a focus on clear design and fast pages.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind", "Firebase"],
    image: teamOrangeImage,
    imageAlt: "TeamORANGE petitions page with a signed meeting petition",
    frame: "browser",
    palette: { bg: "#f6c56b", fg: "#2b1405", muted: "#6b3d12", accent: "#9c3407" },
    links: [{ kind: "web", label: "teamorange.app", href: "https://teamorange.app" }],
  },
  {
    slug: "ingress",
    title: "Ingress",
    year: "2025",
    role: "Founder & engineer",
    tagline: "Built for the midnight set.",
    description:
      "A ticketing app for nightlife and carnival promoters. Promoters design an event page around their flyer and set up ticket tiers and costume sections. Fans find events and buy tickets in the app. It started in 2021 as Feteland, a soca fete listing app, and is now in early access.",
    tags: ["React Native", "Expo", "TypeScript", "Firebase", "Stripe"],
    image: ingressCreate,
    screens: [ingressExplore, ingressEvent],
    imageAlt:
      "Three Ingress screens: the event page designer with flyer, font and color tools; the Explore feed showing a carnival event; and that event’s page with its costume sections",
    frame: "phones",
    palette: { bg: "#2a1036", fg: "#fbeefe", muted: "#cdb0d8", accent: "#ff5fa2" },
    links: [],
  },
];

export const experience: Experience[] = [
  {
    title: "Founder & software engineer",
    org: "Isle Byte LLC",
    description:
      "Designing, building and shipping Partycide across iOS, Android and the web. Open to full-time opportunities.",
    date: "Now",
  },
  {
    title: "React Native developer",
    org: "Freelance",
    description:
      "Built mobile apps with clients, and grew from front-end work into full-stack engineering along the way.",
    date: "2021 — now",
  },
  {
    title: "Web developer",
    org: "Freelance",
    description:
      "Taught myself with online resources and took front-end contract work while I studied.",
    date: "2019",
  },
];

export const skills = [
  "React Native",
  "Expo",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Firebase",
  "GraphQL",
  "Reanimated",
  "LiveKit",
  "Stripe",
  "Tailwind",
  "GCP",
  "SQL",
  "Python",
  "Jest",
  "CI/CD",
  "Git",
  "HTML",
  "CSS",
] as const;

/** Partycide case-study content. */
export const partycide = {
  tagline: "Everyone’s invited. Not everyone’s leaving.",
  pitch:
    "Partycide turns a group chat into a crime scene. One person hosts, everyone else steps into character, and the table pieces together the truth through clues, accusations and a lot of bluffing. I designed and built it end to end, from the story engine and real-time game state to the store listings.",
  why: [
    {
      title: "Nobody sees the whole picture",
      body: "Every character holds a different slice of the truth, so the group has to talk to solve it.",
    },
    {
      title: "Pressure in real time",
      body: "Players have to explain suspicious behaviour out loud, while the clock keeps moving.",
    },
    {
      title: "Roles worth playing",
      body: "Each character has a voice, secrets, motives and something to protect.",
    },
    {
      title: "The host sets the pace",
      body: "Rounds, clues and voting run from the host’s phone, so energy never stalls.",
    },
  ],
  steps: [
    {
      image: "killvite",
      title: "Send a Killvite",
      body: "The host picks a mystery and shares a link, a QR code or a six-character room code.",
    },
    {
      image: "scan",
      title: "Join in seconds",
      body: "Guests scan the code or type it in, and land in the lobby on their own phone.",
    },
    {
      image: "role",
      title: "Become your character",
      body: "Everyone gets a role with a backstory and secrets. The killer is drawn when the game starts.",
    },
    {
      image: "clues",
      title: "Clues arrive live",
      body: "Each round pushes new evidence to every phone, and no two players see the same thing.",
    },
    {
      image: "accuse",
      title: "Make the accusation",
      body: "The table votes on the killer, then on Best Performance and Best Dressed.",
    },
  ],
  mysteries: [
    { slug: "blackthorn-seance", title: "The Blackthorn Seance", setting: "Gothic, 1926", players: "4–13", rounds: 6, difficulty: "Hard" },
    { slug: "the-last-pour", title: "The Last Pour", setting: "Vineyard, present day", players: "6–14", rounds: 5, difficulty: "Hard" },
    { slug: "the-stream", title: "The Stream", setting: "Creator house", players: "6–20", rounds: 5, difficulty: "Hard" },
    { slug: "haunted-manor", title: "The Haunted Manor Mystery", setting: "Victorian", players: "6–20", rounds: 5, difficulty: "Medium" },
    { slug: "deck-the-halls", title: "Deck the Halls… With Murder", setting: "Christmas", players: "6–20", rounds: 5, difficulty: "Hard" },
  ],
  engineering: [
    {
      title: "One codebase, three platforms",
      body: "Expo and React Native ship the same app to iOS, Android and the browser, with Expo Router handling navigation everywhere.",
    },
    {
      title: "Server-authoritative game state",
      body: "Firestore streams the table in real time while Cloud Functions own the rules: filling empty seats with computer players, counting votes and evidence, and handing off the host role.",
    },
    {
      title: "Voice and video for online play",
      body: "LiveKit powers group calls and private side rooms, so remote games feel like the same table.",
    },
    {
      title: "Payments on every store",
      body: "In-app purchases are verified on the server with Apple and Google Play, and website purchases run through Stripe, so every title is tied to the player’s account.",
    },
    {
      title: "Motion that sells the drama",
      body: "Reanimated, Skia and Lottie drive the reveals and transitions, alongside narrated, illustrated openings and endings.",
    },
    {
      title: "Built for real groups",
      body: "Five languages, age-aware accounts, and blocking, reporting and moderation for public games.",
    },
  ],
  stack: [
    "Expo",
    "React Native",
    "Expo Router",
    "TypeScript",
    "Firebase",
    "Cloud Functions",
    "LiveKit",
    "Reanimated",
    "Skia",
    "Lottie",
    "Zustand",
    "i18next",
    "Stripe",
    "Sentry",
    "EAS",
  ],
} as const;
