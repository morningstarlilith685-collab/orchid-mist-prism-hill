import type { GameState, LinkId, Relation } from "./types";

export const CASES: {
  id: string;
  numeral: string;
  title: string;
  theme: string;
  open: boolean;
}[] = [
  { id: "001", numeral: "II", title: "The Invitation", theme: "Access. Influence. Obligation.", open: true },
  { id: "002", numeral: "III", title: "False Thunder", theme: "The programmed cue, then the strike that was not.", open: false },
  { id: "003", numeral: "IV", title: "The Boat That Came Back", theme: "Harbor. Headings. A vessel that returned.", open: false },
  { id: "004", numeral: "V", title: "The Mirror Keeps the Face", theme: "Identity. Performance. Consequence.", open: false },
  { id: "005", numeral: "VI", title: "The Leaking Count", theme: "Numbers. Reach. Who the count is hiding.", open: false },
  { id: "006", numeral: "VII", title: "The House Remembers", theme: "The archive under the estate.", open: false },
  { id: "007", numeral: "VIII", title: "Nia Cross, Verified", theme: "Custody. Testimony. Her own corrections.", open: false },
  { id: "008", numeral: "IX", title: "The Trickster's Defense", theme: "Leads. Consent. What was left out.", open: false },
  { id: "009", numeral: "X", title: "The God in the Algorithm", theme: "Attention. Worship. A bounded hypothesis.", open: false },
  { id: "010", numeral: "XI", title: "The Judgment of the Creators", theme: "Harms. Repair. A scapegoat is not a finding.", open: false },
  { id: "011", numeral: "XII", title: "Aftermath", theme: "Custody after the island.", open: false },
  { id: "012", numeral: "XIII", title: "The Unsent Message", theme: "What the archive still withholds.", open: false },
];

export const OVERTURE: { kicker: string; text: string }[] = [
  {
    kicker: "Foreword",
    text: "The Pantheon summit was marketed as a celebration of creativity, freedom, and human potential. What happened on Asterion cannot be reduced to a single explanation.",
  },
  {
    kicker: "What remains",
    text: "This volume holds documents, messages, testimony, and recovered records from before the summit, during it, and after. Some are verified. Some are disputed. Some should not exist.",
  },
  {
    kicker: "Nia Cross",
    text: "They are presented without a final interpretation, so you can see what was found, what was claimed, and what still does not make sense. Evidence does not speak for itself. People do.",
  },
];

export const CUE_LINES: { id: string; text: string }[] = [
  { id: "a", text: "CUE 4 — FALSE THUNDER — array east — manual confirm." },
  { id: "b", text: "Operator initials: K. Fired 19:41." },
  { id: "c", text: "Atmosphere rider: Mercury Vale, on site, not assigned to the switch. No cue authority." },
];

export const PRESS_LINES: { id: string; text: string }[] = [
  { id: "1", text: "Unforecast electrical activity over the east terrace." },
  { id: "2", text: "No injuries. The show continues." },
  { id: "3", text: "Weather was not part of the rehearsed program." },
];

export function pairFeedback(cueId: string, pressId: string): { ok: boolean; text: string } {
  if (cueId === "a" && (pressId === "1" || pressId === "3")) {
    return {
      ok: true,
      text: "Those cannot both be true. The slate schedules the thunder. The release says it was unforecast and unrehearsed. The contradiction is defensible. Who confirmed the cue is not.",
    };
  }
  if (cueId === "c") {
    return {
      ok: false,
      text: "The rider places Mercury Vale in the building and takes them off the switch. Curiosity is not authorship. The line does not name a hand.",
    };
  }
  if (pressId === "2") {
    return {
      ok: false,
      text: "Injuries are a separate claim. Both pages can be true about harm and still disagree about cause. Look for the sentence that says the thunder was never planned.",
    };
  }
  if (cueId === "b") {
    return {
      ok: false,
      text: "A clock time and an initial do not contradict a forecast. The line that admits a cue is the one that begins FALSE THUNDER.",
    };
  }
  return { ok: false, text: "Those two can stand together. A contradiction has to make one of them false." };
}

export type LinkSpec = {
  id: LinkId;
  correct: Relation;
  title: string;
  left: string;
  right: string;
  success: string;
  failure: string;
  available: (flags: string[]) => boolean;
};

function has(flags: string[], id: string) {
  return flags.includes(id);
}

export const LINK_SPECS: LinkSpec[] = [
  {
    id: "cue-press",
    correct: "contradicts",
    title: "The cue and the release",
    left: "Cue 4 schedules False Thunder at 19:41, initial K.",
    right: "The release calls the event unforecast, and says weather was not rehearsed.",
    success: "Defensible contradiction. The public story cannot survive the slate. The initial is still only an initial.",
    failure: "Not supported. Leave it as an open theory — it will not carry a careful file. Revise it if the pages disagree with you.",
    available: (f) => has(f, "cue") && has(f, "press"),
  },
  {
    id: "count",
    correct: "contradicts",
    title: "Thirteen badges, twelve names",
    left: "Harbor's batch export: 13 badges printed.",
    right: "The verified feed, and the invitation itself: twelve.",
    success: "Defensible contradiction in the count. You still do not have a public right to the thirteenth name.",
    failure: "Not supported. An open theory about the count will not carry. Revise it, or leave the gap unclaimed.",
    available: (f) => has(f, "badges"),
  },
  {
    id: "clause-nia",
    correct: "supports",
    title: "The clause and the editor",
    left: "The card contains a perpetual license to mirror a likeness.",
    right: "Nia Cross says she struck that sentence and counsel put it back.",
    success: "Her account is corroborated on one point: the clause was contested. That is not proof of anyone's motive, and it is not consent.",
    failure: "Not supported. Her sentence and the card do not fit that relationship. The theory stays open.",
    available: (f) => has(f, "clause") && has(f, "nia-clause"),
  },
  {
    id: "minute",
    correct: "insufficient",
    title: "19:41 and 19:42",
    left: "Cue 4 fired at 19:41.",
    right: "The recovered record times a feed removal at 19:42.",
    success: "Logged as insufficient. Adjacent minutes are not a shared cause. The file is stronger for saying so.",
    failure: "Not supported. You would be writing a cause the timestamps do not state. The theory stays open.",
    available: (f) => has(f, "guest") && has(f, "cue"),
  },
  {
    id: "mercury",
    correct: "insufficient",
    title: "The rider and the switch",
    left: "Mercury is listed on site, with no cue authority.",
    right: "A charge that Mercury threw the thunder.",
    success: "Logged as insufficient. Presence is not authorship. The slate refuses the charge in its own words.",
    failure: "Not supported. The rider will not carry that charge. The theory stays open.",
    available: (f) => has(f, "rider-seen"),
  },
];

export type Choice = {
  label: string;
  to: string;
  requires?: string[];
  unless?: string[];
  minTrust?: number;
  maxTrust?: number;
  trust?: number;
  add?: string[];
  remove?: string[];
  close?: boolean;
  desk?: boolean;
};

export type NiaNode = { id: string; body: string; choices: Choice[] };

export const NIA: Record<string, NiaNode> = {
  start: {
    id: "start",
    body: "You opened a file that was not addressed to you. If you are going to make that my problem, show me what you actually hold. I will not fill gaps so the night has a villain.",
    choices: [
      { label: "Who selected the guests?", to: "guests" },
      {
        label: "The invitation hides a clause about mirroring a likeness.",
        to: "mirror",
        requires: ["clause"],
        add: ["nia-clause"],
        trust: 0,
      },
      {
        label: "Harbor printed thirteen badges. The feed says twelve.",
        to: "badges",
        requires: ["badges"],
        add: ["nia-count"],
      },
      {
        label: "An unsigned note says you edited the feed after the thunder.",
        to: "note",
        requires: ["note"],
        unless: ["guest"],
        add: ["nia-edit"],
      },
      {
        label: "I recovered a name from the drive. I won't spend it if you tell me it's real.",
        to: "lior-careful",
        requires: ["guest", "promise"],
        add: ["nia-named", "nia-minor", "nia-lior"],
      },
      {
        label: "I recovered a name from the drive. I won't spend it if you tell me it's real.",
        to: "lior-careful",
        requires: ["guest"],
        unless: ["promise"],
        minTrust: 2,
        add: ["nia-named", "nia-minor", "nia-lior"],
      },
      {
        label: "I have the deleted name. Lior Voss. Explain it.",
        to: "lior-harsh",
        requires: ["guest"],
        unless: ["promise"],
        maxTrust: 1,
        add: ["spent-name"],
        trust: -1,
      },
      {
        label: "The east booth schedules the thunder. Initial K.",
        to: "thunder",
        requires: ["cue"],
      },
      {
        label: "I don't have a record yet. I wanted your version first.",
        to: "empty",
        unless: ["clause", "badges", "note", "guest", "cue", "invitation-read"],
      },
      { label: "That's all for now.", to: "leave" },
    ],
  },
  guests: {
    id: "guests",
    body: "AUREUS built the room for contrast. People whose audiences will not forgive each other, set at one table, under lights that do not blink. I verified the public cut. I did not choose the names. I do not have the mirror ledger.",
    choices: [
      {
        label: "What is the mirror ledger?",
        to: "mirror",
        requires: ["clause"],
        add: ["nia-clause"],
      },
      {
        label: "Did you remove anyone from that cut?",
        to: "remove-open",
        requires: ["promise"],
        add: ["nia-minor", "nia-lior", "nia-edit"],
        trust: 1,
      },
      {
        label: "Did you remove anyone from that cut?",
        to: "remove-open",
        unless: ["promise"],
        minTrust: 2,
        add: ["nia-minor", "nia-lior", "nia-edit"],
        trust: 1,
      },
      {
        label: "Did you remove anyone from that cut?",
        to: "remove-shut",
        unless: ["promise"],
        maxTrust: 1,
      },
      { label: "All right. Something else.", to: "start" },
    ],
  },
  mirror: {
    id: "mirror",
    body: "A license to copy a face and keep the copy after the person has left the island. I struck the sentence. Counsel set it back in type so small it looks like ornament. The guests did not negotiate it. Most of them never saw it. If you print the clause alone, you will make it look like consent.",
    choices: [
      {
        label: "I won't print the clause without that context.",
        to: "kept",
        add: ["context-kept"],
        trust: 1,
      },
      {
        label: "The clause is the story. Context can follow.",
        to: "dumped",
        add: ["context-dumped"],
        trust: -1,
        close: true,
      },
      { label: "Did that ledger include someone who should not have been badged?", to: "ask-minor" },
    ],
  },
  kept: {
    id: "kept",
    body: "Then write it that way, or do not write it. If a sentence of mine leaves your desk, I see it first. That is the condition.",
    choices: [
      {
        label: "You review anything I file about you, the clause, or the redaction.",
        to: "promised",
        add: ["promise"],
        trust: 1,
      },
      {
        label: "I'll be accurate. I won't give you a veto.",
        to: "noveto",
        trust: -1,
      },
    ],
  },
  promised: {
    id: "promised",
    body: "All right. Ask the rest. Do not make me regret the courtesy. A review is not a favor you spend later on a headline.",
    choices: [{ label: "Ask the rest.", to: "start" }],
  },
  noveto: {
    id: "noveto",
    body: "Then be accurate. Accuracy without care is only a cleaner way to do harm. I will answer what the records force me to answer. I will not help you aim.",
    choices: [{ label: "Continue.", to: "start" }],
  },
  dumped: {
    id: "dumped",
    body: "Then we are done. You want a sentence with a villain in it. I am not going to hand you someone else's face to finish the rhythm.",
    choices: [{ label: "Leave her.", to: "desk", desk: true }],
  },
  "ask-minor": {
    id: "ask-minor",
    body: "Ask that properly, and be ready to keep the answer. I don't discuss a badge I pulled for sport.",
    choices: [
      {
        label: "I'll keep it. Did you remove someone who could not consent to the room?",
        to: "remove-open",
        requires: ["promise"],
        add: ["nia-minor", "nia-lior", "nia-edit"],
        trust: 1,
      },
      {
        label: "I'll keep it. Did you remove someone who could not consent to the room?",
        to: "remove-open",
        unless: ["promise"],
        minTrust: 2,
        add: ["nia-minor", "nia-lior", "nia-edit"],
        trust: 1,
      },
      {
        label: "I'll keep it. Did you remove someone who could not consent to the room?",
        to: "remove-shut",
        unless: ["promise"],
        maxTrust: 1,
      },
      { label: "Another question.", to: "start" },
    ],
  },
  "remove-open": {
    id: "remove-open",
    body: "One person. Seventeen. Brought as a plus-one and badged like talent because a manager did not want to look small. I pulled them off the verified feed. Harbor had already printed the badge. I could not unprint a badge. I am not giving you a name you do not already have, and I am not giving you permission to use one if you do.",
    choices: [
      { label: "The name stays out of anything public.", to: "start", add: ["name-held"], trust: 1 },
      { label: "I needed the reason, not a headline.", to: "start" },
    ],
  },
  "remove-shut": {
    id: "remove-shut",
    body: "Not on a first meeting. Not to someone still deciding whether I am useful or guilty. Bring me a reason to trust your desk, or bring me a record and hold it carefully.",
    choices: [{ label: "All right.", to: "start" }],
  },
  badges: {
    id: "badges",
    body: "So you can count. Good. Counting is not the same as knowing who the thirteenth was, or why a feed and a harbor disagree. I know the counts do not match. I will not pretend they do.",
    choices: [
      {
        label: "Was the thirteenth someone who should not have been listed?",
        to: "remove-open",
        requires: ["promise"],
        add: ["nia-minor", "nia-lior", "nia-edit"],
        trust: 1,
      },
      {
        label: "Was the thirteenth someone who should not have been listed?",
        to: "remove-open",
        unless: ["promise"],
        minTrust: 2,
        add: ["nia-minor", "nia-lior", "nia-edit"],
        trust: 1,
      },
      {
        label: "Was the thirteenth someone who should not have been listed?",
        to: "remove-shut",
        unless: ["promise"],
        maxTrust: 1,
      },
      {
        label: "I'll hold the count and not go hunting for a name.",
        to: "start",
        add: ["held-count"],
        trust: 1,
      },
    ],
  },
  note: {
    id: "note",
    body: "An anonymous drive is a voice with nothing to lose. Yes — I asked for an edit. I have not told you why. Print the accusation before the reason and you are not investigating. You are auditioning.",
    choices: [
      {
        label: "Then tell me why, and I'll keep what should be kept.",
        to: "remove-open",
        requires: ["promise"],
        add: ["nia-minor", "nia-lior"],
        trust: 1,
      },
      {
        label: "Then tell me why, and I'll keep what should be kept.",
        to: "remove-open",
        unless: ["promise"],
        minTrust: 2,
        add: ["nia-minor", "nia-lior"],
        trust: 1,
      },
      {
        label: "Then tell me why, and I'll keep what should be kept.",
        to: "remove-shut",
        unless: ["promise"],
        maxTrust: 1,
      },
      {
        label: "The accusation is enough to print.",
        to: "dumped",
        add: ["context-dumped"],
        trust: -1,
        close: true,
      },
    ],
  },
  "lior-careful": {
    id: "lior-careful",
    body: "Yes. That record is real enough to hurt. Seventeen. A travel companion, not a performer. Do not put the name in a public file. You have a badge count from a drive and, if you believe me, a reason. That is enough to protect them. It is also enough to ruin them. Corroborated is not a warrant.",
    choices: [
      { label: "The name does not leave this archive.", to: "start", add: ["name-held"], trust: 1 },
      { label: "Understood. I have other questions.", to: "start" },
    ],
  },
  "lior-harsh": {
    id: "lior-harsh",
    body: "You are using a minor's name as a key. Put it back. If the file is real, you already knew it was dangerous before you said it out loud to me.",
    choices: [
      {
        label: "I won't publish it. I needed to know the drive wasn't a fiction.",
        to: "lior-careful",
        add: ["nia-named", "nia-minor", "nia-lior", "name-held"],
        trust: 1,
      },
      {
        label: "The public has a right to every name in the batch.",
        to: "dumped",
        add: ["context-dumped"],
        trust: -1,
        close: true,
      },
    ],
  },
  thunder: {
    id: "thunder",
    body: "Then the public line is false, if your slate is the slate. I did not write that release, and I did not stand at the switch. Do not ask me to turn K into a person. I will not invent a body to fit an initial.",
    choices: [
      { label: "I'm not asking you to name K.", to: "start", add: ["no-name-k"], trust: 1 },
      {
        label: "K is enough. I'll print the initial as the operator.",
        to: "blamed",
        add: ["operator-blamed"],
        trust: -1,
      },
    ],
  },
  blamed: {
    id: "blamed",
    body: "An initial is not a person. Print it as one and you are writing fiction on a street where my name also lives. Take that stance off your desk before you call the file careful.",
    choices: [{ label: "Back.", to: "start" }],
  },
  empty: {
    id: "empty",
    body: "Then you are early, or you are careless. The desk has a card, a booth, and a drive. Come back when one of them has told you something you can point to.",
    choices: [{ label: "I'll go look.", to: "desk", desk: true }],
  },
  leave: {
    id: "leave",
    body: "Then decide what kind of archive you are building. I will know by what you publish — and by what you had the discipline not to.",
    choices: [{ label: "Return to the desk.", to: "desk", desk: true }],
  },
};

export function choiceVisible(state: GameState, choice: Choice): boolean {
  const flags = state.flags;
  if (choice.requires && !choice.requires.every((id) => flags.includes(id))) return false;
  if (choice.unless && choice.unless.some((id) => flags.includes(id))) return false;
  if (choice.minTrust != null && state.trust < choice.minTrust) return false;
  if (choice.maxTrust != null && state.trust > choice.maxTrust) return false;
  return true;
}

export function trustLabel(trust: number, closed: boolean): string {
  if (closed) return "Will not continue";
  if (trust >= 3) return "Willing to be specific";
  if (trust >= 1) return "Listening";
  return "Guarded";
}
