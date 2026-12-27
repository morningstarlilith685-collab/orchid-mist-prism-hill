export type Choice = {
  label: string;
  to: string;
  flag?: string;
};

export type Scene = {
  id: string;
  kicker: string;
  title?: string;
  body: string[];
  choices: Choice[];
  freeText?: boolean;
  inspect?: { id: string; label: string; found: string }[];
};

export const SCENES: Record<string, Scene> = {
  trailer: {
    id: "trailer",
    kicker: "The Asterion Incident",
    title: "Who is the eleventh place for?",
    body: [
      "A bell rings. The table holds eleven plates. Ten guests sit. One place is empty.",
      "We counted ten invitations. Who is the eleventh place for?",
      "A sealed envelope lies on the vacant plate. Nobody wants to open it.",
      "Then someone screams from the corridor.",
      "The eleventh place is not an eleventh guest. The inviter is not named.",
    ],
    choices: [
      { label: "Look at the empty plate", to: "hall", flag: "approach-inspect" },
      { label: "Follow the scream", to: "corridor", flag: "approach-question" },
      { label: "Ask who is missing", to: "hall", flag: "approach-warn" },
    ],
  },
  hall: {
    id: "hall",
    kicker: "The Hall of Invitations",
    title: "The tenth chair",
    body: [
      "Ten black envelopes. Ten places. Candles that do not flicker. Outside, the Aegean throws white water against the cliff.",
      "Eight guests sit. A ninth stands too still. The tenth arrives last, already apologizing to a room that did not ask.",
      "No one sits at the head of the table. The butler looks at the empty chair, then at the envelope nearest your hand.",
      "“The house has provided precisely what was requested,” he says. “I am not authorized to explain more.”",
      "A small metallic click sounds beneath the empty chair. No one touched it.",
    ],
    inspect: [
      { id: "exhibit-seal", label: "Inspect the ten invitations", found: "Nine seals are individual. The tenth wax has a second impression under the ornament. Double Impression. No conclusion yet." },
      { id: "exhibit-bell", label: "Look closer at the empty chair", found: "A bell-wire runs under the chair into the floor. Pulling it makes no noise, but the surf cuts out. Silent Bell. A mechanism, not proof." },
      { id: "exhibit-staff", label: "Question the butler", found: "“The place was set on instruction. I never saw the person who issued it.” Staff Statement A. He will not name anyone." },
    ],
    choices: [
      { label: "Ask the butler privately for the service records", to: "corridor", flag: "asked-butler" },
      { label: "Question Guest 04 in front of everyone", to: "corridor", flag: "challenged-04" },
      { label: "Inspect the envelope by the empty chair", to: "corridor", flag: "retouched-edge" },
    ],
  },
  corridor: {
    id: "corridor",
    kicker: "The Service Corridor",
    title: "They were speaking ten minutes ago",
    body: [
      "The warm gold of the hall gives way to pale blue lamps and damp stone. The butler’s gloves lie folded on the landing. Something dark has soaked through the lower cuff.",
      "At the end of the corridor a door stands open. You do not have to go closer to know the butler is dead. He has been impaled.",
      "Someone upstairs shouts for the maid. You follow only as far as the service arch. She is hanging. The display was made with the butler’s intestines. The camera holds on faces and abandoned trays. You do not have to look longer.",
      "Guest 04 whispers, “They were speaking to us ten minutes ago.” Guest 09 asks, “You counted?” Guest 04 does not answer.",
      "On the table, a ledger. The last entry was written before the dinner began: TEN PLACE SETTINGS · PRIVATE SUPPER · HOST NOT TO BE NAMED. A brass key stamped H rests beside the glove. Under a tray, an unfinished note: I was told not to answer if anyone asks about the names.",
    ],
    inspect: [
      { id: "exhibit-ledger", label: "Inspect the service ledger", found: "The bell line was filled in before dinner. Premarked Bell. This proves planning. It does not prove who killed anyone." },
      { id: "exhibit-key", label: "Take the brass key", found: "Stamped H. It opens the Harbor Gallery chart drawer. You may leave it. The night will not lock you out." },
      { id: "exhibit-note", label: "Read the maid’s note", found: "I was told not to answer if anyone asks about the names. The last word is blotted out. The paper is real. The writer is not yet verified." },
    ],
    choices: [
      { label: "Cover the arch and ask the others to step away", to: "harbor", flag: "covered" },
      { label: "Photograph the ledger before anyone moves it", to: "harbor", flag: "photographed" },
      { label: "Follow the note into the kitchen", to: "harbor", flag: "place-card" },
    ],
  },
  harbor: {
    id: "harbor",
    kicker: "The Harbor Gallery",
    title: "No passage",
    body: [
      "The gallery is a room built for admiring isolation. The wall is one long window. Below, the dock sits in the rain. The arrival boat is gone. Only a piece of broken railing rises and falls in the water.",
      "Someone has already tried the harbor radio. The handset lies on its side, repeating a dry electrical tick.",
      "“It sank,” Guest 09 says. “I watched the last light go under.”",
      "“Boats sink,” Guest 04 answers from the doorway.",
      "“Not while tied to a pier in water this calm,” says Guest 09. The water is not calm. Neither of them has established when it happened.",
      "Your phone is a black rectangle. So is every other phone on the island. There is no signal.",
      "With the butler’s key you open the chart drawer. A manifest: ten passenger entries. Crew: separate. On the reverse of a discarded envelope, a five-line riddle:",
      "You closed a door against the rain. You called the silence mercy. A witness counted every knock. The house remembers who stayed dry. When you hear the bell, who waits outside?",
    ],
    inspect: [
      { id: "exhibit-manifest", label: "Open the chart drawer", found: "Ten passenger entries. Crew: separate. Nothing names the inviter. Manifest." },
      { id: "exhibit-harbor", label: "Observe the broken railing", found: "Rope is still on the mooring ring. One end goes under. Cut or broken cannot be told from here. Harbor Observation." },
      { id: "exhibit-invitation", label: "Read Guest 04’s discarded envelope", found: "The same retouched edge as supper. The riddle is a demo only. It does not assign a crime or a death." },
    ],
    choices: [
      { label: "Connect two exhibits", to: "puzzle" },
    ],
  },
  warning: {
    id: "warning",
    kicker: "Guest 04’s sitting room",
    title: "Write the warning",
    body: [
      "You knock. “If you’re going to ask me whether I’m frightened, spare us both the theater,” Guest 04 says through the door.",
      "“I found a message that may be about you.”",
      "The bolt draws back. The room smells of extinguished candles and expensive soap. Guest 04 stands with their back to the fire, holding the invitation at arm’s length.",
      "“So,” they say. “Which one of my admirers decided I should die on an island?”",
      "Phones do not work. There is only paper. Write what you want them to know. They will answer only what a person in this room could know.",
    ],
    choices: [],
    freeText: true,
  },
  guest: {
    id: "guest",
    kicker: "Guest 04",
    title: "They read it twice",
    body: [
      "They do not thank you. They do not pretend to be your friend. They read what you wrote as if the paper already knows them.",
      "A distant metallic strike passes through the floor. Their hand tightens around the note.",
    ],
    choices: [{ label: "Return to the hall", to: "cliff" }],
  },
  cliff: {
    id: "cliff",
    kicker: "What the house heard",
    title: "You warned the wrong person first",
    body: [
      "You return to the Hall of Invitations. The fire is dying. Nine envelopes remain. One is missing from the place where Guest 04 had been seated.",
      "Beneath the grand chair, the wire draws taut. Not pulled by any visible hand.",
      "The bell rings.",
      "A card slides from beneath a plate where you are certain there was nothing. On its reverse, in the same careful lettering as the invitations, are six words:",
      "YOU WARNED THE WRONG PERSON FIRST.",
      "Footsteps start somewhere above the hall. Someone shouts Guest 04’s name. The night does not tell you who is on the stairs.",
    ],
    choices: [{ label: "Begin the night again", to: "title" }],
  },
};
