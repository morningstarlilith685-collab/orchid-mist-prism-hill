export type Scene =
  | "seal"
  | "overture"
  | "desk"
  | "invitation"
  | "booth"
  | "nia"
  | "drive"
  | "board"
  | "file"
  | "ending";

export type Relation = "contradicts" | "supports" | "insufficient";

export type LinkId = "cue-press" | "count" | "clause-nia" | "minute" | "mercury";

export type Decision = "name-aureus" | "publish-all" | "seal" | "witness" | "limited";

export type EndingId =
  | "verified"
  | "spectacle"
  | "sealed"
  | "witnesses"
  | "unanswered"
  | "refused";

export type Rank = "verified" | "corroborated" | "disputed" | "unverified";

export interface LinkAttempt {
  id: LinkId;
  relation: Relation;
  correct: boolean;
}

export interface GameState {
  version: 1;
  scene: Scene;
  overture: number;
  hints: boolean;
  trust: number;
  niaNode: string;
  flags: string[];
  links: LinkAttempt[];
  decision: Decision | null;
  ending: EndingId | null;
}

export const initialState: GameState = {
  version: 1,
  scene: "seal",
  overture: 0,
  hints: false,
  trust: 0,
  niaNode: "start",
  flags: [],
  links: [],
  decision: null,
  ending: null,
};
