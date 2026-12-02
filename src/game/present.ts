import { CASES } from "./copy";
import { accused, attempt, evidenceOf, hasFlag, linked, visibleLinks } from "./logic";
import type { Decision, GameState, Rank, Scene } from "./types";

export const CASE_NOTES: Record<string, { mystery: string; canon: boolean }> = {
  "001": { mystery: "What does the invitation actually bind?", canon: true },
  "002": { mystery: "Which thunder was programmed, and which was not?", canon: true },
  "003": { mystery: "Why did the departure vessel return?", canon: true },
  "004": { mystery: "Which face is real when all of them are you?", canon: true },
  "005": { mystery: "What do the numbers conceal?", canon: true },
  "006": { mystery: "Which complaints can be authenticated, and which must stay redacted?", canon: true },
  "007": { mystery: "Will you examine Nia's own corrections the way you examine everyone else's?", canon: true },
  "008": { mystery: "What was shared lawfully, and what was shared without consent?", canon: false },
  "009": { mystery: "What can you say about the screens without overclaiming?", canon: false },
  "010": { mystery: "Who determines guilt, and who is only a satisfying name?", canon: false },
  "011": { mystery: "What must be preserved once the agencies arrive?", canon: false },
  "012": { mystery: "What does the final archive still refuse to send?", canon: false },
};

export const DECISION_COPY: { id: Decision; title: string; detail: string }[] = [
  {
    id: "limited",
    title: "File only what you can defend",
    detail: "Contradictions you logged. Nothing you merely suspect. No minor's name, no culprit the slate did not identify.",
  },
  {
    id: "witness",
    title: "Offer custody to the witnesses",
    detail: "Nia Cross keeps the pen. She will refuse a spectacle, a broken promise, or a file that still names a culprit.",
  },
  {
    id: "seal",
    title: "Seal the drawer",
    detail: "Nothing is published. The public story — true or false — remains the only story most people will have.",
  },
  {
    id: "name-aureus",
    title: "Name AUREUS responsible",
    detail: "A company is not a hand on a switch. This filing says it was.",
  },
  {
    id: "publish-all",
    title: "Publish the whole desk",
    detail: "Every recovered page, including whatever was not meant to travel.",
  },
];

export const DECISION_LABEL: Record<Decision, string> = {
  limited: "Filed only what the evidence supports",
  witness: "Offered custody to the witnesses",
  seal: "Sealed the drawer",
  "name-aureus": "Named AUREUS responsible",
  "publish-all": "Published the whole desk",
};

export const RANK_LABEL: Record<Rank, string> = {
  verified: "Verified",
  corroborated: "Corroborated",
  disputed: "Disputed",
  unverified: "Unverified",
};

export const SCENE_TITLE: Record<Scene, string> = {
  seal: "The seal",
  overture: "Asterion",
  desk: "Case file 001",
  invitation: "The invitation",
  booth: "The east booth",
  drive: "The unlabeled drive",
  nia: "Nia Cross",
  board: "Deduction board",
  file: "Close the file",
  ending: "The filing",
};

export function invitationStatus(state: GameState) {
  if (hasFlag(state, "clause") && hasFlag(state, "seal-twice")) return "Clause found. Seal pressed twice.";
  if (hasFlag(state, "clause")) return "Something was hidden in the margin";
  if (hasFlag(state, "invitation-read")) return "The face only";
  return "Unread";
}

export function boothStatus(state: GameState) {
  const bits: string[] = [];
  if (hasFlag(state, "cue") && hasFlag(state, "press")) bits.push("Slate against the release");
  else if (hasFlag(state, "cue") || hasFlag(state, "press")) bits.push("Partial");
  if (hasFlag(state, "rider-seen")) bits.push("a rider");
  if (hasFlag(state, "second-strike")) bits.push("a strike with no cue");
  if (bits.length === 0) return "Unopened";
  return bits.join(" · ");
}

export function driveStatus(state: GameState) {
  const n = ["note", "badges", "guest"].filter((id) => hasFlag(state, id)).length;
  if (n === 0) return "Sealed";
  if (n === 3) return "Three files recovered";
  return `${n} of 3 recovered`;
}

export function handList(state: GameState) {
  const items: string[] = [];
  if (hasFlag(state, "invitation-read")) items.push("Invitation");
  if (hasFlag(state, "clause")) items.push("Hidden clause");
  if (hasFlag(state, "cue")) items.push("Cue sheet");
  if (hasFlag(state, "press")) items.push("Press line");
  if (hasFlag(state, "rider-seen")) items.push("Atmosphere rider");
  if (hasFlag(state, "note")) items.push("Unsigned note");
  if (hasFlag(state, "badges")) items.push("Badge count");
  if (hasFlag(state, "guest")) items.push("Deleted name");
  return items;
}

export function obligations(state: GameState) {
  const lines: string[] = [];
  if (hasFlag(state, "promise")) {
    lines.push("Nia reviews anything you file about her, the clause, or the redaction.");
  }
  if (hasFlag(state, "name-held")) lines.push("You told her the minor's name would not travel.");
  if (hasFlag(state, "context-kept")) lines.push("The clause will not be printed as if it were consent.");
  if (hasFlag(state, "held-count")) lines.push("You said you would hold the count and not hunt a name.");
  if (hasFlag(state, "no-name-k")) lines.push("You told her you would not turn the initial K. into a person.");
  if (hasFlag(state, "context-dumped")) lines.push("You treated a single sentence as the whole story.");
  if (hasFlag(state, "spent-name")) lines.push("You used a minor's name as a key.");
  return lines;
}

export function chargeLines(state: GameState) {
  const lines: string[] = [];
  if (hasFlag(state, "mercury-guilty")) lines.push("Mercury is charged with the switch.");
  if (hasFlag(state, "operator-blamed")) lines.push("The initial K. is written as the operator.");
  return lines;
}

export function theoryCounts(state: GameState) {
  const visible = visibleLinks(state);
  const correct = visible.filter((spec) => linked(state, spec.id)).length;
  const open = visible.filter((spec) => {
    const made = attempt(state, spec.id);
    return made && !made.correct;
  }).length;
  return { visible: visible.length, correct, open };
}

export function marginNote(state: GameState): string | null {
  if (!state.hints) return null;
  switch (state.scene) {
    case "desk":
      return "Three sources sit on this desk: the card, the east booth, and an unlabeled drive. Nia answers what you can point to. She will not invent the rest. The board is where two records become a finding — or fail to.";
    case "invitation":
      return hasFlag(state, "clause")
        ? "You have the clause. It is a license, not a confession, and not proof anyone read it. The wax is a symbol. Do not promote it into a name."
        : "The display line is the promise. Look where a guest would not: the margin, the wax, and any sentence that is not in the same ink.";
    case "booth":
      return "One line admits a cue. One line in the release says the weather was never rehearsed. What is folded under the slate is not the same as a confession. Read the array log for a time the cue sheet does not have.";
    case "drive":
      return "Count the badges before you trust the note. On the deleted record, three fragments belong together. One of them is in a different hand. Leave that one out. You do not have to recover a name at all.";
    case "nia":
      return hasFlag(state, "nia-closed")
        ? "She has stopped. Custody and further answers are no longer available from her."
        : "Offer review before you ask for a secret. Bring a record. Do not spend a minor's name to prove you found it. Do not ask her to turn an initial into a body.";
    case "board":
      return "Mark the relationship the two pages will actually bear. A theory you cannot support stays open — it will not carry a careful file. Adjacent minutes are not a cause. Presence is not a hand on a switch.";
    case "file":
      return accused(state)
        ? "A culprit is still in the margin. Calling the file limited will not shrink that charge. Withdraw it, or accept that the filing is a spectacle."
        : "The careful filing matches what you linked and refuses the rest. Naming AUREUS, or emptying the desk into public, spends the contradiction on a story the records will not sign.";
    case "ending":
      return "What carries is what you proved. What is withheld is the part a later file would still have to earn.";
    default:
      return null;
  }
}

export function archiveCases() {
  return CASES.map((item) => ({
    ...item,
    mystery: CASE_NOTES[item.id]?.mystery ?? "",
    canon: CASE_NOTES[item.id]?.canon ?? false,
  }));
}

export function nameAtRisk(state: GameState) {
  return hasFlag(state, "guest") || hasFlag(state, "nia-minor") || hasFlag(state, "nia-named");
}

export function evidenceCount(state: GameState) {
  return evidenceOf(state).length;
}
