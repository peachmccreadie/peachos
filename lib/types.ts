export type ModuleId =
  | "heart-settings"
  | "flower-protocol"
  | "date-planner"
  | "favorites"
  | "communication"
  | "troubleshooting"
  | "weekly-quests"
  | "achievements"
  | "final-unlock";

export type DialogueChoice = "A" | "B" | "C";

export interface EasterEggState {
  peachLogoClicks: number;
  flowerClicksTotal: number;
  secretFactSeen: boolean;
  emergencyFloristUnlocked: boolean;
  missedYouTriggered: boolean;
  vinylPlayed: boolean;
  doNotPressClicked: boolean;
}

export interface ProgressState {
  exploredModules: ModuleId[];
  flowerMessagesOpened: number[];
  flowerUnderstood: boolean;
  datesPlanned: string[];
  favoritesViewed: string[];
  dialogueAnswers: Partial<Record<string, DialogueChoice>>;
  quests: Partial<Record<string, boolean>>;
  achievementsUnlocked: string[];
  easterEggs: EasterEggState;
  missionAccepted: boolean;
}

export const STORAGE_KEY = "peach-os-progress-v1";

export const defaultEasterEggs: EasterEggState = {
  peachLogoClicks: 0,
  flowerClicksTotal: 0,
  secretFactSeen: false,
  emergencyFloristUnlocked: false,
  missedYouTriggered: false,
  vinylPlayed: false,
  doNotPressClicked: false,
};

export const defaultProgress: ProgressState = {
  exploredModules: [],
  flowerMessagesOpened: [],
  flowerUnderstood: false,
  datesPlanned: [],
  favoritesViewed: [],
  dialogueAnswers: {},
  quests: {},
  achievementsUnlocked: [],
  easterEggs: defaultEasterEggs,
  missionAccepted: false,
};

export const CONTENT_MODULE_IDS: ModuleId[] = [
  "heart-settings",
  "flower-protocol",
  "date-planner",
  "favorites",
  "communication",
  "troubleshooting",
  "weekly-quests",
  "achievements",
];
