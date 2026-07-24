import type { ModuleId } from "./types";

/*
  ─────────────────────────────────────────────
  PEACH OS — content
  All copy lives here so it's easy to edit later
  without touching component logic.
  ─────────────────────────────────────────────
*/

export interface DashboardModuleMeta {
  id: ModuleId;
  title: string;
  description: string;
}

export const dashboardModules: DashboardModuleMeta[] = [
  {
    id: "heart-settings",
    title: "Heart Settings",
    description: "What actually matters to Peach, in percentages.",
  },
  {
    id: "flower-protocol",
    title: "Flower Protocol",
    description: "An interactive guide to a very small, very powerful gesture.",
  },
  {
    id: "date-planner",
    title: "Date Planner",
    description: "For when you want to plan something instead of just suggesting it.",
  },
  {
    id: "favorites",
    title: "Peach's Favorites",
    description: "A shelf of small facts that will make you look very attentive.",
  },
  {
    id: "communication",
    title: "Communication Guide",
    description: "Practice conversations. No wrong answers, just better ones.",
  },
  {
    id: "troubleshooting",
    title: "Emergency Troubleshooting",
    description: "For when the system throws a quiet, confusing, or upset error.",
  },
  {
    id: "weekly-quests",
    title: "Weekly Quests",
    description: "A playful checklist. Not a scoreboard. Mostly.",
  },
  {
    id: "achievements",
    title: "Achievements",
    description: "A record of everything you've already been getting right.",
  },
];

/* ---------- Heart Settings ---------- */

export interface HeartMeter {
  label: string;
  value: number;
  tone: "good" | "neutral";
}

export const heartMeters: HeartMeter[] = [
  { label: "Consistency", value: 100, tone: "good" },
  { label: "Thoughtfulness", value: 100, tone: "good" },
  { label: "Quality time", value: 95, tone: "good" },
  { label: "Emotional honesty", value: 95, tone: "good" },
  { label: "Effort", value: 100, tone: "good" },
  { label: "Expensive gifts", value: 30, tone: "neutral" },
  { label: "Disappearing without explanation", value: 0, tone: "neutral" },
];

export const heartSettingsMessage =
  "Peach does not need constant attention. She needs consistent intention.";
export const heartSettingsNote =
  "Grand gestures are optional. Following through is mandatory.";

/* ---------- Flower Protocol ---------- */

export const flowerMessages: string[] = [
  "Flowers are not only decoration. They show that you thought about me when I was not standing in front of you.",
  "You do not need a special occasion.",
  "One thoughtful flower can mean more than an expensive gift with no emotional meaning.",
  "Monthly flowers are highly recommended.",
  "Flowers after an argument do not replace communication.",
];

/* ---------- Date Planner ---------- */

export interface DateIdea {
  id: string;
  title: string;
  blurb: string;
}

export const dateIdeas: DateIdea[] = [
  { id: "jazz-bar", title: "Jazz bar with cocktails", blurb: "Low light, good music, better conversation." },
  { id: "izakaya", title: "Japanese izakaya and shared plates", blurb: "Order too much. That's correct." },
  { id: "coffee-walk", title: "Coffee and a long walk", blurb: "Low effort to plan, high effort to end." },
  { id: "live-music", title: "Live music", blurb: "Any genre. Just be present, not on your phone." },
  { id: "flower-market", title: "Flower market", blurb: "Let her pick one. Then buy her a second one." },
  { id: "art-exhibition", title: "Art exhibition", blurb: "You don't need opinions. You need questions." },
  { id: "painting-workshop", title: "Painting workshop", blurb: "Being bad at something together is bonding." },
  { id: "bookstore-coffee", title: "Bookstore and coffee", blurb: "Quiet, cozy, and easy to extend by an hour." },
  { id: "romantic-dinner", title: "Romantic dinner", blurb: "Make the reservation yourself. That's the whole trick." },
  { id: "road-trip", title: "Weekend road trip", blurb: "Requires planning. That's exactly the point." },
  { id: "movie-night", title: "Movie night", blurb: "In or out. Just pick the movie for once." },
  { id: "hidden-bar", title: "Hidden cocktail bar", blurb: "Extra points if you found it, not her." },
  { id: "try-new-things", title: "Try new things together", blurb: "The activity matters less than doing it together." },
];

export const datePlanTimes = ["7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "6:00 PM", "1:00 PM"];
export const datePlanDressVibes = [
  "elegant but relaxed",
  "smart casual, slightly extra",
  "cozy layers, good shoes",
  "black, always black",
  "linen and no socks energy",
  "dressed like you tried without looking like you tried",
];
export const datePlanDrinks = [
  "Negroni or gin and tonic",
  "A bottle of something you picked, not the house red",
  "Whatever's on the specials board, chosen with confidence",
  "Coffee first, wine later",
  "Two Asahis and a shared appetizer",
  "Champagne, no reason needed",
];
export const datePlanDetails = [
  "arrive with one flower",
  "have the reservation already made before you tell her about it",
  "remember to put your phone away first",
  "bring up something she mentioned in passing weeks ago",
  "plan one small surprise she doesn't see coming",
  "let her choose nothing and just enjoy being taken care of",
];

export function generateDatePlan(idea: DateIdea) {
  return {
    idea: idea.title,
    time: datePlanTimes[Math.floor(Math.random() * datePlanTimes.length)],
    dressVibe: datePlanDressVibes[Math.floor(Math.random() * datePlanDressVibes.length)],
    drink: datePlanDrinks[Math.floor(Math.random() * datePlanDrinks.length)],
    detail: datePlanDetails[Math.floor(Math.random() * datePlanDetails.length)],
  };
}

/* ---------- Favorites ---------- */

export interface FavoriteItem {
  id: string;
  title: string;
  note: string;
  category: "drink" | "food" | "music" | "activity" | "vibe";
}

export const favorites: FavoriteItem[] = [
  { id: "negroni", title: "Negroni", category: "drink", note: "Strong, slightly bitter, beautifully balanced. Interpret that however you like." },
  { id: "gin-tonic", title: "Gin and tonic", category: "drink", note: "For evenings when she wants something lighter but still sophisticated." },
  { id: "guinness", title: "Guinness", category: "drink", note: "Yes, really. Order it with confidence, not surprise." },
  { id: "asahi", title: "Asahi", category: "drink", note: "The correct answer at any izakaya. Do not overthink it." },
  { id: "jazz-bars", title: "Jazz bars", category: "music", note: "Low lighting, good music, cocktails, and conversation. Nearly impossible to get wrong." },
  { id: "live-music", title: "Live music", category: "music", note: "Any venue, any size. Presence is the whole gift." },
  { id: "flowers", title: "Flowers", category: "vibe", note: "See: the entire Flower Protocol module. This is not a coincidence." },
  { id: "japanese-food", title: "Japanese food", category: "food", note: "Shared plates create connection. Also, she will probably want to taste what you ordered." },
  { id: "italian-food", title: "Italian food", category: "food", note: "Simple ingredients, done properly. A metaphor, if you're looking for one." },
  { id: "korean-bbq", title: "Korean Barbeque", category: "food", note: "Interactive, social, and an excuse to sit close together over smoke." },
  { id: "sharing-plates", title: "Small sharing plates", category: "food", note: "More plates, more conversation, more reasons to stay at the table." },
  { id: "coffee", title: "Coffee", category: "drink", note: "The most reliable excuse for a date that exists. Use it liberally." },
  { id: "art", title: "Art", category: "activity", note: "You don't need to know the history. You need to stand next to her and look." },
  { id: "painting", title: "Painting", category: "activity", note: "Being visibly bad at something is, unexpectedly, very charming." },
  { id: "guitar", title: "Guitar", category: "music", note: "You don't have to play it. You just have to know it means something to her." },
  { id: "piano", title: "Piano", category: "music", note: "Same rule as guitar. Attention is the instrument that matters." },
  { id: "camping", title: "Camping", category: "activity", note: "No signal, no notifications, no excuses not to talk." },
  { id: "ocean-trips", title: "Ocean trips", category: "activity", note: "Salt air fixes roughly 60% of bad moods. Bring her anyway." },
  { id: "deep-conversations", title: "Deep conversations", category: "vibe", note: "Ask a real question. Then actually wait for the real answer." },
  { id: "little-adventures", title: "Little adventures", category: "activity", note: "Doesn't need to be big. It needs to be unplanned and together." },
];

/* ---------- Communication Guide ---------- */

export interface DialogueChoiceOption {
  key: "A" | "B" | "C";
  label: string;
  feedback: string;
  tag: string;
}

export interface DialogueSituation {
  id: string;
  prompt: string;
  speaker: string;
  best: "A" | "B" | "C";
  choices: DialogueChoiceOption[];
}

export const dialogueSituations: DialogueSituation[] = [
  {
    id: "situation-1",
    speaker: "Peach says:",
    prompt: "“I have had a very long day.”",
    best: "C",
    choices: [
      {
        key: "A",
        label: "“That sucks.”",
        tag: "System correction recommended",
        feedback: "Technically true. Emotionally, a bit of a shrug. She wanted a conversation, not a weather report.",
      },
      {
        key: "B",
        label: "“Tell me what happened.”",
        tag: "Communication software requires update",
        feedback: "A solid start — you're listening. Just one step away from making it feel truly resolved.",
      },
      {
        key: "C",
        label: "“Tell me everything. I will listen, and then we can plan something nice.”",
        tag: "Excellent response",
        feedback: "Listening plus follow-through. This is the whole manual in one sentence.",
      },
    ],
  },
  {
    id: "situation-2",
    speaker: "Peach says:",
    prompt: "“I feel confused about where I stand.”",
    best: "C",
    choices: [
      {
        key: "A",
        label: "Avoid the conversation",
        tag: "System correction recommended",
        feedback: "Silence doesn't answer the question. It just adds a second one.",
      },
      {
        key: "B",
        label: "Tell her she is overthinking",
        tag: "Communication software requires update",
        feedback: "This turns her clarity request into a character flaw. It isn't one.",
      },
      {
        key: "C",
        label: "Respond clearly and honestly, even when the answer is uncomfortable",
        tag: "Emotional intelligence bonus unlocked",
        feedback: "Clarity, even imperfect clarity, is kinder than a comfortable vague non-answer.",
      },
    ],
  },
  {
    id: "situation-3",
    speaker: "Context:",
    prompt: "You are extremely busy.",
    best: "B",
    choices: [
      {
        key: "A",
        label: "Disappear for three days",
        tag: "System correction recommended",
        feedback: "Busy is understandable. Unexplained silence reads as something else entirely.",
      },
      {
        key: "B",
        label: "Send: “Busy today, but I did not want you to think I had forgotten you.”",
        tag: "Excellent response",
        feedback: "Ten seconds of effort. Disproportionate amount of reassurance produced.",
      },
      {
        key: "C",
        label: "Return later and act as though nothing happened",
        tag: "Communication software requires update",
        feedback: "This resolves it for you, not for her. The gap still needs a word or two.",
      },
    ],
  },
];

/* ---------- Emergency Troubleshooting ---------- */

export interface TroubleshootingSection {
  id: string;
  title: string;
  body: TroubleshootingBlock[];
}

export type TroubleshootingBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; heading: string; items: string[] }
  | { type: "steps"; heading: string; items: string[] }
  | { type: "warning"; text: string };

export const troubleshootingSections: TroubleshootingSection[] = [
  {
    id: "quiet",
    title: "Peach becomes quiet",
    body: [
      {
        type: "list",
        heading: "Possible causes",
        items: [
          "emotionally tired",
          "overwhelmed",
          "processing her feelings",
          "unsure whether she is safe to speak honestly",
        ],
      },
      {
        type: "list",
        heading: "Recommended response",
        items: [
          "check in gently",
          "listen without becoming defensive",
          "reassure her through actions",
          "do not pressure her to respond immediately",
        ],
      },
    ],
  },
  {
    id: "confused",
    title: "Peach says she is confused",
    body: [
      { type: "paragraph", text: "Meaning: she probably needs clarity, not vague reassurance." },
      {
        type: "paragraph",
        text: "Recommended response: clearly explain what you feel, what you want, and what you are realistically able to offer.",
      },
    ],
  },
  {
    id: "upset",
    title: "Peach is upset",
    body: [
      {
        type: "steps",
        heading: "Recommended protocol",
        items: [
          "Listen",
          "Acknowledge what happened",
          "Validate the feeling",
          "Explain without dismissing",
          "Discuss what can change",
          "Follow through",
        ],
      },
      {
        type: "list",
        heading: "Avoid",
        items: [
          "disappearing",
          "calling her dramatic",
          "telling her she is overthinking",
          "giving affection without addressing the actual issue",
          "making promises you cannot keep",
        ],
      },
    ],
  },
  {
    id: "im-fine",
    title: "Peach says, “I'm fine.”",
    body: [
      { type: "warning", text: "Possible system inaccuracy detected." },
      {
        type: "paragraph",
        text: "Recommended response: “You do not have to talk immediately, but I am here when you are ready.”",
      },
    ],
  },
];

/* ---------- Weekly Quests ---------- */

export interface WeeklyQuest {
  id: string;
  label: string;
  reward: string;
  xp: number;
}

export const weeklyQuests: WeeklyQuest[] = [
  { id: "plan-date", label: "Plan one date", reward: "Romantic competence increased", xp: 20 },
  { id: "send-flowers", label: "Bring or send flowers", reward: "Soft smile unlocked", xp: 15 },
  { id: "meaningful-question", label: "Ask a meaningful question", reward: "Trust +10", xp: 15 },
  { id: "remember-detail", label: "Remember one small detail", reward: "Peach thought about you afterward", xp: 10 },
  { id: "thoughtful-message", label: "Send one thoughtful message", reward: "Emotional safety bonus", xp: 10 },
  { id: "shared-memory", label: "Create one shared memory", reward: "Legendary effort detected", xp: 20 },
  { id: "check-in-honestly", label: "Check in honestly", reward: "Trust +10", xp: 10 },
];

export const weeklyQuestsNote =
  "Relationships are not earned through points. The XP is only here because Peach enjoys making everything unnecessarily dramatic.";

/* ---------- Achievements ---------- */

export interface Achievement {
  id: string;
  title: string;
  description: string;
  hint: string;
}

export const achievements: Achievement[] = [
  { id: "first-flower", title: "First Flower", description: "Opened your first flower message.", hint: "Visit the Flower Protocol and click the flower." },
  { id: "planned-date", title: "Planned the Date Himself", description: "Generated a full date plan without being asked twice.", hint: "Plan any date in the Date Planner." },
  { id: "remembered-cocktail", title: "Remembered Her Cocktail", description: "Learned what she actually drinks.", hint: "Open the Negroni and Gin and Tonic cards in Favorites." },
  { id: "jazz-night", title: "Jazz Night", description: "Planned a night with low light and good music.", hint: "Plan the Jazz bar date." },
  { id: "real-question", title: "Asked a Real Question", description: "Chose honesty over comfort in a hard conversation.", hint: "Answer situation 2 in the Communication Guide." },
  { id: "communicated", title: "Communicated Instead of Disappearing", description: "Sent the message instead of going quiet.", hint: "Pick the best response in situation 3." },
  { id: "kept-promise", title: "Kept His Promise", description: "Completed every quest in a single week.", hint: "Finish all seven Weekly Quests." },
  { id: "made-her-chosen", title: "Made Her Feel Chosen", description: "Actually paid attention to what she likes.", hint: "Explore at least ten of Peach's Favorites." },
  { id: "certified-specialist", title: "Certified Peach Specialist", description: "Explored the entire instruction manual.", hint: "Open every module on the dashboard." },
  { id: "legendary-luca", title: "Legendary Luca", description: "Unlocked everything. Genuinely impressive.", hint: "Unlock every other achievement." },
];
