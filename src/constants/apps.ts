import { Brain, Zap, Flower2, Moon, Music2, Flame, Atom, type LucideIcon } from "lucide-react";
import brainAssistantLogo from "@/assets/logos/brainassistant-logo.png";

export interface App {
  slug: string;
  name: string;
  description: string;
  tagline: string;
  /** Real logo image, when one exists yet. */
  logo?: string;
  /** Fallback icon used to render a styled badge when no logo image exists yet. */
  icon?: LucideIcon;
  type: "mobile" | "web";
  /** Honest, pre-launch status label — nothing here is live yet. */
  status: string;
  features: string[];
  iosLink?: string;
  androidLink?: string;
  webLink?: string;
  color: string;
}

export const APPS: App[] = [
  // ---- Mobile apps ----
  {
    slug: "brainassistant-plus",
    name: "BrainAssistant Plus",
    tagline: "AI-Powered Memory & Learning Enhancement",
    description:
      "AI-powered memory and learning assistant for better brain health. Enhance cognitive performance with personalized training exercises and real-time brain optimization.",
    logo: brainAssistantLogo,
    type: "mobile",
    status: "In Development",
    features: [
      "AI-driven memory exercises",
      "Cognitive performance tracking",
      "Personalized learning paths",
      "Brain health analytics",
      "Daily mental challenges",
      "Progress visualization",
    ],
    color: "#00d4ff",
  },
  {
    slug: "neuromomentum",
    name: "NeuroMomentum",
    tagline: "Build Momentum For Your Mind",
    description:
      "A focus and motivation trainer that turns small daily wins into lasting cognitive momentum, pairing brain-training drills with habit tracking built for real follow-through.",
    icon: Zap,
    type: "mobile",
    status: "In Development",
    features: [
      "Daily focus & momentum streaks",
      "Adaptive brain-training drills",
      "Habit and follow-through tracking",
      "Motivation-science backed nudges",
      "Progress dashboards",
      "Distraction-resistance training",
    ],
    color: "#00ffff",
  },
  {
    slug: "mindful-moments",
    name: "Mindful Moments",
    tagline: "Guided Presence, One Moment at a Time",
    description:
      "A mindfulness companion built around short, guided moments of presence rather than long sessions — meditation, breathwork, and grounding exercises designed to fit into a busy day.",
    icon: Flower2,
    type: "mobile",
    status: "In Development",
    features: [
      "Guided micro-meditations",
      "Breathwork exercises",
      "Daily mindfulness reminders",
      "Mood & presence check-ins",
      "Grounding techniques library",
      "Progress streaks",
    ],
    color: "#b65cff",
  },
  {
    slug: "sleep-diary-dream-companion",
    name: "Sleep Diary & Dream Companion",
    tagline: "Track Your Nights, Understand Your Dreams",
    description:
      "A sleep and dream journal that helps you track sleep patterns, log dreams while they're fresh, and spot the habits that are actually shaping your rest.",
    icon: Moon,
    type: "mobile",
    status: "In Development",
    features: [
      "Nightly sleep tracking",
      "Quick-capture dream journal",
      "Sleep pattern insights",
      "Bedtime routine reminders",
      "Dream tagging & search",
      "Rest quality trends",
    ],
    color: "#6366f1",
  },

  // ---- Web apps ----
  {
    slug: "sonicrockstar",
    name: "SonicRockstar",
    tagline: "Songwriting & Production, Streamlined",
    description:
      "A web-based songwriting and production companion for musicians — organize lyrics, demos, and session notes in one place, built by a songwriter for songwriters.",
    icon: Music2,
    type: "web",
    status: "In Development",
    features: [
      "Lyric & songwriting workspace",
      "Demo and session organization",
      "Catalog management",
      "Collaboration notes",
      "Version history for drafts",
      "Export for production handoff",
    ],
    color: "#ff006e",
  },
  {
    slug: "mysaunaos",
    name: "MySaunaOS",
    tagline: "The Operating System for Contrast Therapy",
    description:
      "A control and scheduling hub for sauna and contrast-therapy setups — plan sessions, track heat/cold cycles, and log how each session felt so you can dial in a routine that works.",
    icon: Flame,
    type: "web",
    status: "In Development",
    features: [
      "Session scheduling & reminders",
      "Heat/cold cycle tracking",
      "Session history & notes",
      "Routine templates",
      "Recovery tracking",
      "Multi-session analytics",
    ],
    color: "#f97316",
  },
  {
    slug: "brainassistant-plus-web",
    name: "BrainAssistantPlus",
    tagline: "Your Cognitive Dashboard, On the Web",
    description:
      "The web companion to BrainAssistant Plus — review your cognitive training history, dig into deeper analytics, and manage your brain-health program from any browser.",
    logo: brainAssistantLogo,
    type: "web",
    status: "In Development",
    features: [
      "Full training history",
      "Deep-dive analytics dashboard",
      "Cross-device sync with mobile",
      "Program management",
      "Exportable progress reports",
      "Account & preferences management",
    ],
    color: "#00d4ff",
  },
  {
    slug: "quantumpsychedelica",
    name: "QuantumPsychedelica",
    tagline: "Exploratory Tools for Altered States",
    description:
      "An educational and journaling web app for exploring consciousness and altered states responsibly — structured journaling, integration prompts, and research-backed context.",
    icon: Atom,
    type: "web",
    status: "In Development",
    features: [
      "Structured experience journaling",
      "Integration prompts",
      "Research-backed educational context",
      "Pattern tracking over time",
      "Private, exportable entries",
      "Safety & harm-reduction resources",
    ],
    color: "#c084fc",
  },
];

export const getAppBySlug = (slug: string): App | undefined => {
  return APPS.find((app) => app.slug === slug);
};

export const getMobileApps = (): App[] => {
  return APPS.filter((app) => app.type === "mobile");
};

export const getWebApps = (): App[] => {
  return APPS.filter((app) => app.type === "web");
};
