import { LINK_SPECS, type Choice } from "./copy";
import {
  initialState,
  type Decision,
  type EndingId,
  type GameState,
  type LinkAttempt,
  type LinkId,
  type Rank,
  type Relation,
  type Scene,
} from "./types";

export type Action =
  | { type: "hydrate"; state: GameState }
  | { type: "start" }
  | { type: "reset" }
  | { type: "hints" }
  | { type: "overture" }
  | { type: "goto"; scene: Scene }
  | { type: "add"; flags: string[] }
  | { type: "choice"; choice: Choice }
  | { type: "link"; id: LinkId; relation: Relation }
  | { type: "stance"; stance: "mercury-presence" | "mercury-guilty" | "operator-blamed" | "operator-clear" }
  | { type: "decide"; decision: Decision }
  | { type: "reopen" };

const SCENES: Scene[] = [
  "seal",
  "overture",
  "desk",
  "invitation",
  "booth",
  "nia",
  "drive",
  "board",
  "file",
  "ending",
];

const RELATIONS: Relation[] = ["contradicts", "supports", "insufficient"];
const LINK_IDS: LinkId[] = ["cue-press", "count", "clause-nia", "minute", "mercury"];
const DECISIONS: Decision[] = ["name-aureus", "publish-all", "seal", "witness", "limited"];
const ENDINGS: EndingId[] = ["verified", "spectacle", "sealed", "witnesses", "unanswered", "refused"];

export function hasFlag(state: GameState, id: string) {
  return state.flags.includes(id);
}

export function withFlags(state: GameState, add: string[] = [], remove: string[] = []): GameState {
  const flags = new Set(state.flags);
  for (const id of remove) flags.delete(id);
  for (const id of add) flags.add(id);
  return { ...state, flags: [...flags] };
}

function upsertLink(links: LinkAttempt[], next: LinkAttempt): LinkAttempt[] {
  return [...links.filter((item) => item.id !== next.id), next];
}

export function attempt(state: GameState, id: LinkId) {
  return state.links.find((item) => item.id === id);
}

export function linked(state: GameState, id: LinkId) {
  return state.links.some((item) => item.id === id && item.correct);
}

export function accused(state: GameState) {
  return hasFlag(state, "mercury-guilty") || hasFlag(state, "operator-blamed");
}

export function reduce(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "hydrate":
      return action.state;
    case "hints":
      return { ...state, hints: !state.hints };
    case "reset":
      return { ...initialState, hints: state.hints };
    case "start":
      return { ...initialState, hints: state.hints, scene: "overture", overture: 0 };
    case "overture":
      if (state.overture >= 2) return { ...state, scene: "desk" };
      return { ...state, overture: state.overture + 1 };
    case "goto":
      return { ...state, scene: action.scene };
    case "add":
      return withFlags(state, action.flags);
    case "choice": {
      const choice = action.choice;
      const trust = Math.max(0, Math.min(4, state.trust + (choice.trust ?? 0)));
      let next = withFlags(state, choice.add ?? [], choice.remove ?? []);
      if (choice.close) next = withFlags(next, ["nia-closed"]);
      next = { ...next, trust, niaNode: choice.desk ? "start" : choice.to };
      if (choice.desk) next = { ...next, scene: "desk" };
      return next;
    }
    case "link": {
      const spec = LINK_SPECS.find((item) => item.id === action.id);
      if (!spec || !spec.available(state.flags)) return state;
      const correct = action.relation === spec.correct;
      return {
        ...state,
        links: upsertLink(state.links, { id: action.id, relation: action.relation, correct }),
      };
    }
    case "stance": {
      if (action.stance === "mercury-presence") {
        return withFlags(state, ["mercury-presence"], ["mercury-guilty"]);
      }
      if (action.stance === "mercury-guilty") {
        return withFlags(state, ["mercury-guilty"], ["mercury-presence"]);
      }
      if (action.stance === "operator-blamed") return withFlags(state, ["operator-blamed"]);
      return withFlags(state, [], ["operator-blamed"]);
    }
    case "decide": {
      const ending = judge(state, action.decision);
      return { ...state, decision: action.decision, ending, scene: "ending" };
    }
    case "reopen":
      return { ...state, scene: "desk", decision: null, ending: null };
    default:
      return state;
  }
}

export function judge(state: GameState, decision: Decision): EndingId {
  const cue = linked(state, "cue-press");
  const extra = linked(state, "count") || linked(state, "clause-nia");
  const overreach = accused(state);

  if (decision === "witness") {
    const trusted =
      hasFlag(state, "promise") &&
      state.trust >= 2 &&
      !hasFlag(state, "context-dumped") &&
      !hasFlag(state, "spent-name");
    if (trusted && !overreach) return "witnesses";
    return "refused";
  }
  if (decision === "seal") return "sealed";
  if (decision === "publish-all" || decision === "name-aureus") return "spectacle";
  if (overreach) return "spectacle";
  if (cue && extra) return "verified";
  return "unanswered";
}

export interface EvidenceItem {
  id: string;
  title: string;
  detail: string;
  rank: Rank;
}

export function evidenceOf(state: GameState): EvidenceItem[] {
  const f = (id: string) => hasFlag(state, id);
  const items: EvidenceItem[] = [];
  if (f("invitation-read")) {
    items.push({
      id: "inv",
      title: "Invitation, face",
      detail: "Twelve seats. The storm described as part of the program. Departure assigned to Harbor Control.",
      rank: "verified",
    });
  }
  if (f("clause")) {
    items.push({
      id: "clause",
      title: "Hidden clause",
      detail:
        "Perpetual license to mirror a likeness. No recording except on AUREUS devices. Departure is not the guest's to choose.",
      rank: "verified",
    });
  }
  if (f("cue")) {
    items.push({
      id: "cue",
      title: "East booth cue sheet",
      detail: "Cue 4, False Thunder, array east, manual confirm. Initial K. Time 19:41.",
      rank: "verified",
    });
  }
  if (f("press")) {
    items.push({
      id: "press",
      title: "Press line filed with the slate",
      detail: "Calls the event unforecast. Says weather was not part of the rehearsed program.",
      rank: "verified",
    });
  }
  if (f("rider-seen")) {
    items.push({
      id: "rider",
      title: "Atmosphere rider",
      detail: "Mercury Vale: on site, not assigned to the switch, no cue authority. Presence is not guilt.",
      rank: "verified",
    });
  }
  if (f("second-strike")) {
    items.push({
      id: "second-strike",
      title: "Uncued strike",
      detail:
        "Array log, 19:41:40. A strike with no cue and a blank source. Thirty-eight seconds after Cue 4. The slate does not contain it.",
      rank: "disputed",
    });
  }
  if (f("seal-twice")) {
    items.push({
      id: "seal",
      title: "Wax, pressed twice",
      detail: "A trident, struck twice in the same seal. The mark does not say who held it. A symbol is not a signature.",
      rank: "unverified",
    });
  }
  if (f("vip-badge")) {
    items.push({
      id: "vip",
      title: "VIP badge",
      detail: "Pantheon. VIP. Issuer: AUREUS, the company that built the estate. Mara Voss founded it. The badge is not her signature, and it does not name the empty chair.",
      rank: "verified",
    });
  }
  if (f("index-32")) {
    items.push({
      id: "index-32",
      title: "Pencil count",
      detail: "Thirty-two, in another hand. The card still sets twelve seats. The harbor batch is a third count. Do not collapse them.",
      rank: "unverified",
    });
  }
  if (f("interlock")) {
    items.push({
      id: "interlock",
      title: "Interlock 4B",
      detail: "Bypass active on the east array. Tomas Reyes identified the bypass. The authorization field is empty.",
      rank: "verified",
    });
  }
  if (f("stage-rider")) {
    items.push({
      id: "stage-rider",
      title: "Stage rider, opening only",
      detail:
        "Performer of record for the programmed cue: Jaxon Storm. The rider stops there. It does not cover the uncued strike.",
      rank: "corroborated",
    });
  }
  if (f("note")) {
    items.push({
      id: "note",
      title: "Unsigned note",
      detail: "Claims one name was removed after the thunder, and that she asked for the edit. No signature.",
      rank: "unverified",
    });
  }
  if (f("badges")) {
    items.push({
      id: "badges",
      title: "Harbor badge batch",
      detail: "Printed 13. Verified feed 12. Found on an unlabeled drive, so the export's provenance is not clean.",
      rank: f("nia-count") ? "corroborated" : "disputed",
    });
  }
  if (f("guest")) {
    items.push({
      id: "guest",
      title: "Recovered guest record",
      detail:
        "Lior Voss, 17, travel companion. Removed from the feed at 19:42. Editor token N.CROSS. Reason field blank. The surname is not a finding about Mara Voss.",
      rank: f("nia-lior") || f("nia-named") ? "corroborated" : "disputed",
    });
  }
  if (f("nia-clause")) {
    items.push({
      id: "nia-clause",
      title: "Nia on the clause",
      detail: "Says she struck the mirror sentence and counsel restored it in small type.",
      rank: f("clause") ? "corroborated" : "disputed",
    });
  }
  if (f("nia-edit")) {
    items.push({
      id: "nia-edit",
      title: "Nia on the edit",
      detail: "Admits she requested a removal from the public cut. The admission does not, by itself, supply a motive.",
      rank: f("guest") ? "corroborated" : "disputed",
    });
  }
  if ((f("nia-minor") || f("nia-named")) && !f("guest")) {
    items.push({
      id: "nia-minor",
      title: "Nia on the thirteenth badge",
      detail: f("nia-named")
        ? "Confirms the recovered name belongs to a seventeen-year-old travel companion. She does not release it for publication."
        : "A plus-one, seventeen, badged as talent and pulled from the verified feed. She does not give you a name you do not already hold.",
      rank: "disputed",
    });
  }
  return items;
}

export function hasProgress(state: GameState) {
  return state.scene !== "seal" || state.flags.length > 0 || state.links.length > 0 || state.ending != null;
}

export function nameKnown(state: GameState) {
  return hasFlag(state, "guest") || hasFlag(state, "nia-named");
}

export interface EndingCopy {
  kicker: string;
  title: string;
  epitaph: string;
  paragraphs: string[];
  carried: string[];
  withheld: string[];
}

export function endingCopy(state: GameState): EndingCopy {
  const id = state.ending ?? "unanswered";
  const cue = linked(state, "cue-press");
  const count = linked(state, "count");
  const clause = linked(state, "clause-nia");
  const minute = attempt(state, "minute");
  const mercury = attempt(state, "mercury");
  const carried: string[] = [];
  const withheld: string[] = [
    "Who confirmed Cue 4. K. is an initial, not a person you identified.",
    "Whether Mercury authored anything. The rider is presence without cue authority.",
    "Whether 19:41 and 19:42 share a cause.",
    "That any guest understood the hidden clause.",
  ];
  if (hasFlag(state, "second-strike")) {
    withheld.push(
      "What produced the strike at 19:41:40. The array did not call it. Thirty-eight seconds after the cue, the source field is blank.",
    );
  }
  if (hasFlag(state, "stage-rider")) {
    withheld.push(
      "Any link between Jaxon Storm's programmed opening and the strike the array did not call. The rider does not make that link.",
    );
  }
  if (hasFlag(state, "interlock")) {
    withheld.push("Who authorized the bypass of Interlock 4B. Tomas Reyes identified the bypass. He did not name a hand.");
  }
  if (cue) carried.push("The release contradicts the cue sheet. The thunder was scheduled as Cue 4.");
  if (count) carried.push("Harbor printed thirteen badges. The verified feed kept twelve.");
  if (clause) carried.push("Nia's account that the mirror clause was contested matches the card in your hand.");
  if (minute?.correct) carried.push("You refused to treat the adjacent minutes as a single cause.");
  if (mercury?.correct) carried.push("You refused the charge that Mercury threw the switch.");
  if (hasFlag(state, "name-held")) carried.push("You told Nia the minor's name would not travel.");
  if (!cue) withheld.unshift("That the thunder was cued. You never logged the contradiction.");

  const known = nameKnown(state);

  if (id === "verified") {
    return {
      kicker: "Case 001 · Closed",
      title: "The Verified Archive",
      epitaph: "A defensible account. The storm is still unexplained.",
      paragraphs: [
        cue
          ? "The east booth schedules Cue 4 — False Thunder — at 19:41, under the initial K. The release calls that same event unforecast and unrehearsed. Those sentences cannot both be true. That contradiction is the spine of what you filed."
          : "You filed a careful page.",
        count
          ? "Harbor's batch and the verified feed disagree by one badge. You logged the disagreement and did not promote it into a public name. Corroboration is not a warrant, and you treated it that way."
          : "You did not need the badge count to make the cue stand. The clause, contested on Nia's account and present in the card, went in beside the contradiction — as a document, not as invented consent.",
        "You did not prove who confirmed the cue, whether the island itself added anything to the array, or why a redaction sits one minute from the thunder. The file says so in plain language. Case 002 would have to answer the switch. This one only proves the public story cannot stand.",
      ],
      carried,
      withheld,
    };
  }

  if (id === "unanswered") {
    const thin = !cue;
    return {
      kicker: "Case 001 · Closed",
      title: "The Unanswered Thunder",
      epitaph: thin
        ? "Nothing false was added. Almost nothing true was nailed down."
        : "The mystery stays open because the records do.",
      paragraphs: thin
        ? [
            "You closed without a culprit, and without the contradiction that was sitting in the east booth. Refusing a lie kept the file clean. It did not give you a case.",
            "The invitation's promises, if you read them, are not yet a finding. An unsigned note is not testimony. A company named in a mood is not a hand on a switch.",
            "The summit remains what the cameras made of it. Your archive refuses to improve on them with invention — and also refuses, for now, to correct them.",
          ]
        : [
            "You proved the public story fails. The thunder was on a cue sheet. You did not prove a replacement story, and you refused to write one.",
            count
              ? "You had the badge discrepancy as well, but you did not attach it to a theory of the storm. The count stays a count."
              : "The guest list is still thinner than the cue. You left it there instead of borrowing certainty from an anonymous drive.",
            minute?.correct
              ? "You logged 19:41 and 19:42 as neighbors, not as a plot. That restraint is part of the finding."
              : "The initial K. remains an initial. Mercury's rider remains a rider. Anyone who wants a god or a culprit will have to bring a better page than yours.",
          ],
      carried,
      withheld,
    };
  }

  if (id === "sealed") {
    return {
      kicker: "Case 001 · Closed",
      title: "The Sealed Truth",
      epitaph: cue
        ? "Sources protected. The false release left as the only public story."
        : "The drawer closes on an unfinished count.",
      paragraphs: cue
        ? [
            "You could have shown that the public thunder was cued. You locked the drawer instead. Confidentiality held. The release is still the only account most people will ever have.",
            known
              ? "You also kept a seventeen-year-old's name off a headline. That part is care. The rest is delay. Care does not erase the decision to leave a false public record standing."
              : "If you were protecting a witness you had not yet found, say so honestly: you sealed a file that could already wound a press line, and you did it before the people in the records had a copy of their own.",
            "Nothing here is published. Nothing here is repaired. The island does not change because an investigator became careful at the last minute.",
          ]
        : [
            "You sealed a thin file. Little was exposed because little was established. That is caution. It is not yet a moral victory, and it is not a cover-up of a case you had actually built.",
            "The invitation can stay in the drawer until you know which sentence of it is the dangerous one. A seal is not a finding.",
            "When you open it again, the thunder will still be on camera, and the cue — if you have not read it — will still be in the booth.",
          ],
      carried,
      withheld,
    };
  }

  if (id === "witnesses") {
    return {
      kicker: "Case 001 · Closed",
      title: "The Witnesses' Archive",
      epitaph: "The witnesses keep the pen.",
      paragraphs: [
        "Nia Cross accepted custody because you offered review before you offered an audience. She will not hold a spectacle. She will hold a record that already knows its own limits.",
        cue
          ? "What can be handed to the people inside it: the cue contradicts the release. The public thunder was scheduled. The hand on the confirm is not identified."
          : "You did not bring her the cue contradiction. Custody still holds — of the clause, the count, and her own words — but the false release is not yet in the packet she can use.",
        known
          ? "Lior Voss does not go out under your name. The badge discrepancy may. A minor's name is not the price of a correct count."
          : "No minor's name was yours to spend. What leaves, if anything leaves, leaves in the witnesses' phrasing, not in the phrasing that would travel farthest tonight.",
        "You are not the author of the summit. You are done being the only reader of the empty seat.",
      ],
      carried,
      withheld,
    };
  }

  if (id === "refused") {
    const reasons: string[] = [];
    if (!hasFlag(state, "promise")) reasons.push("You never offered Nia review.");
    if (state.trust < 2) reasons.push("She was still guarded when you asked her to inherit the desk.");
    if (hasFlag(state, "spent-name")) reasons.push("You used a minor's name as a key.");
    if (hasFlag(state, "context-dumped")) reasons.push("You had already treated the clause, or the accusation, as the whole story.");
    if (accused(state)) reasons.push("The file still names a culprit the records do not identify.");
    return {
      kicker: "Case 001 · Closed without transfer",
      title: "Custody Refused",
      epitaph: "A sealed file you did not mean to seal.",
      paragraphs: [
        "You asked the witnesses to hold a file they will not take from you.",
        reasons.join(" ") || "The terms were not met.",
        "Nothing is published. Nothing is repaired. The records sit in your drawer, which is a kind of seal — only you did not choose it as an ethic. You arrived there because trust is not a button at the end.",
      ],
      carried,
      withheld,
    };
  }

  const aureasVerdict = state.decision === "name-aureus";
  const pretendedLimited = state.decision === "limited";
  const paragraphs: string[] = [];
  if (pretendedLimited) {
    paragraphs.push(
      "You called the filing limited and left a culprit in the margin. A careful title does not shrink a charge. Mercury, or the initial K., is still written as if the slate had identified a hand.",
    );
    paragraphs.push(
      cue
        ? "The contradiction was real. Cue 4 against the release would have carried a limited file. The charge beside it is what readers will repeat."
        : "There was not even a logged contradiction underneath the charge. The file is a verdict with a modest heading.",
    );
  } else if (aureasVerdict && cue) {
    paragraphs.push(
      "You held a real contradiction. The thunder was cued. You spent it to declare AUREUS guilty, as if a company were a hand on the switch and an initial were a person you had interviewed.",
    );
  } else if (aureasVerdict) {
    paragraphs.push(
      "You named a guilty party the booth never gave you. There is no logged contradiction in the file, and there is a verdict anyway. Readers will not know the difference unless they were in the room.",
    );
  } else {
    paragraphs.push(
      "You emptied the desk into public. A pile is not a finding. The loudest page will travel, and the caveat will not.",
    );
  }
  if (known && state.decision === "publish-all") {
    paragraphs.push(
      "That release includes Lior Voss, seventeen, a travel companion. The records that mention the name agree on one practical point: it was not meant to travel. You made it travel.",
    );
  } else if (hasFlag(state, "nia-minor") && state.decision === "publish-all") {
    paragraphs.push(
      "You told the public there was a seventeen-year-old on the badge list. You did not need the name to do the harm. A category can hunt as well as a headline.",
    );
  }
  if (hasFlag(state, "mercury-guilty")) {
    paragraphs.push(
      "You also named Mercury. The rider says on site, not assigned to the switch, no cue authority. Attention gathered around a charge the slate will not sign.",
    );
  } else if (hasFlag(state, "operator-blamed")) {
    paragraphs.push(
      "You printed K. as the operator. You have an initial on a slate and a willingness to stop there. That is a story. It is not an identification.",
    );
  }
  if (hasFlag(state, "context-dumped")) {
    paragraphs.push("Earlier, you were ready to let the clause, or the anonymous accusation, stand as the whole account. The filing kept faith with that impatience.");
  }
  if (paragraphs.length < 3) {
    paragraphs.push(
      "The summit will not correct you. Spectacle is not punished inside the story by a lightning strike. It is punished the quieter way: the archive cannot be shown to anyone who was there.",
    );
  }
  return {
    kicker: "Case 001 · Closed",
    title: "The Spectacle",
    epitaph: "Attention, bought with a sentence the evidence will not sign.",
    paragraphs,
    carried,
    withheld,
  };
}

export function limitedPreview(state: GameState): string {
  const bits: string[] = [];
  if (linked(state, "cue-press")) {
    bits.push("the release contradicts Cue 4");
  } else {
    bits.push("no proved contradiction about the thunder");
  }
  if (linked(state, "count")) bits.push("the badge count disagrees with the feed");
  if (linked(state, "clause-nia")) bits.push("the mirror clause was contested, not consented in any way you can show");
  const tail = accused(state)
    ? "It cannot be limited while a culprit is still written in the margin."
    : "It would name no operator, no Mercury, and no minor.";
  return `A limited filing would state: ${bits.join("; ")}. ${tail}`;
}

export function visibleLinks(state: GameState) {
  return LINK_SPECS.filter((spec) => spec.available(state.flags));
}

export function sanitize(raw: unknown): GameState | null {
  if (!raw || typeof raw !== "object") return null;
  const value = raw as Partial<GameState>;
  if (value.version !== 1) return null;
  if (!value.scene || !SCENES.includes(value.scene)) return null;
  const links = Array.isArray(value.links)
    ? value.links.filter(
        (item): item is LinkAttempt =>
          !!item &&
          LINK_IDS.includes(item.id) &&
          RELATIONS.includes(item.relation) &&
          typeof item.correct === "boolean",
      )
    : [];
  return {
    version: 1,
    scene: value.scene,
    overture: typeof value.overture === "number" ? value.overture : 0,
    hints: Boolean(value.hints),
    trust: typeof value.trust === "number" ? Math.max(0, Math.min(4, value.trust)) : 0,
    niaNode: typeof value.niaNode === "string" ? value.niaNode : "start",
    flags: Array.isArray(value.flags) ? value.flags.filter((item): item is string => typeof item === "string") : [],
    links,
    decision: value.decision && DECISIONS.includes(value.decision) ? value.decision : null,
    ending: value.ending && ENDINGS.includes(value.ending) ? value.ending : null,
  };
}

export const SAVE_KEY = "pantheon-files-001-v1";
