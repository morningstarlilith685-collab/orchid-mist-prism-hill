export type Reading = {
  id: string;
  src: string;
  title: string;
  letter: string;
  line: string;
  theme: string;
  analysis: string;
  why: { id: string; label: string; note: string }[];
  story: string;
};

export const READINGS: Reading[] = [
  {
    id: "abandonment",
    src: "/reading/chair.mp4",
    title: "The empty child’s chair",
    letter: "A",
    line: "The chair is empty. Someone was just there.",
    theme: "Abandonment",
    analysis:
      "Response logged. You are not most disturbed by what is present. You are disturbed by what is missing. By the chair that was just left. By the possibility of being forgotten, replaced, or no longer looked for.",
    why: [
      { id: "left", label: "The chair looks like someone just left it.", note: "Absence is the wound." },
      { id: "forgotten", label: "No one is looking for whoever was there.", note: "Being unseen is the fear." },
      { id: "replaced", label: "The place was taken and then abandoned.", note: "Replacement is the threat." },
      { id: "unexplained", label: "I can’t explain it. Something simply feels wrong.", note: "The missing has no clean cause." },
      { id: "other", label: "Something else entirely.", note: "The file stays open." },
    ],
    story: "The night will test you with silence, with a missing person, and with being ignored by someone whose attention you wanted.",
  },
  {
    id: "identity",
    src: "/reading/mirror.mp4",
    title: "The smiling double",
    letter: "B",
    line: "The reflection smiles. The person does not.",
    theme: "Identity fracture",
    analysis:
      "Response logged. You are not most disturbed by pain. You are disturbed by contradiction. By the moment a familiar face stops being trustworthy. By the possibility that a person can remain present while becoming unreachable. You do not fear monsters first. You fear recognition turning false.",
    why: [
      { id: "smile", label: "The reflection is smiling when the person isn’t.", note: "The familiar behaving wrong." },
      { id: "identity", label: "The possibility of someone having another identity.", note: "A second self." },
      { id: "mind", label: "The reflection seems to have a mind of its own.", note: "It is aware. It is not you." },
      { id: "unexplained", label: "I can’t explain it. Something simply feels wrong.", note: "Susceptibility to the uncanny." },
      { id: "other", label: "Something else entirely.", note: "The file stays open." },
    ],
    story: "The night will give you mirrors, doubles, and a guest who speaks in a rhythm too close to yours.",
  },
  {
    id: "control",
    src: "/reading/hands.mp4",
    title: "The bound hands",
    letter: "C",
    line: "The hands are still. They cannot leave.",
    theme: "Loss of control",
    analysis:
      "Response logged. You are not most disturbed by the wound. You are disturbed by the inability to act. By calm restraint. By the moment a choice is delayed, obstructed, or taken out of your hands.",
    why: [
      { id: "helpless", label: "They cannot move.", note: "Helplessness is the fear." },
      { id: "watched", label: "Someone is standing behind them.", note: "Being watched while trapped." },
      { id: "coming", label: "They cannot stop what is coming.", note: "Foreknowledge without agency." },
      { id: "unexplained", label: "I can’t explain it. Something simply feels wrong.", note: "Restraint that does not fight back." },
      { id: "other", label: "Something else entirely.", note: "The file stays open." },
    ],
    story: "The night will press you with commands, delayed choices, and authority that does not explain itself.",
  },
  {
    id: "innocence",
    src: "/reading/doll.mp4",
    title: "The stained doll",
    letter: "D",
    line: "It was made to be kept. Something has already touched it.",
    theme: "Corruption of innocence",
    analysis:
      "Response logged. You are not most disturbed by the monster. You are disturbed when something gentle becomes wrong. When a safe shape carries a stain. When protection and damage share a face.",
    why: [
      { id: "pure", label: "It used to be pure.", note: "The loss of the safe thing." },
      { id: "protect", label: "Someone should have protected it.", note: "Failed protection." },
      { id: "wrong", label: "The wrongness is small.", note: "The detail that should not be there." },
      { id: "unexplained", label: "I can’t explain it. Something simply feels wrong.", note: "Contamination without a clear cause." },
      { id: "other", label: "Something else entirely.", note: "The file stays open." },
    ],
    story: "The night will put you near someone who looks vulnerable and is not only that. Saving them will not be clean.",
  },
  {
    id: "intimacy",
    src: "/reading/embrace.mp4",
    title: "The unwanted embrace",
    letter: "E",
    line: "One of them is being held. One of them is afraid.",
    theme: "Intimacy violation",
    analysis:
      "Response logged. You are not most disturbed by distance. You are disturbed by closeness that erases a boundary. By affection that holds too long. By devotion that becomes a cage.",
    why: [
      { id: "possessive", label: "The hold is possessive.", note: "Enmeshment. Obsession." },
      { id: "fear", label: "One of them is afraid.", note: "Love that is not mutual." },
      { id: "invasive", label: "It feels invasive.", note: "Closeness without consent." },
      { id: "unexplained", label: "I can’t explain it. Something simply feels wrong.", note: "Affection as disguise." },
      { id: "other", label: "Something else entirely.", note: "The file stays open." },
    ],
    story: "The night will offer an ally who is too close. Trust will be the risk. Affection will not be safe.",
  },
  {
    id: "unreality",
    src: "/reading/door.mp4",
    title: "The wrong door",
    letter: "F",
    line: "The door is open. What is beyond it should not fit.",
    theme: "Existential unreality",
    analysis:
      "Response logged. You are not most disturbed by a person. You are disturbed when the room stops obeying. When a door opens onto a place that cannot be there. When truth will not hold still.",
    why: [
      { id: "impossible", label: "The space beyond the door is impossible.", note: "Logic has failed." },
      { id: "loop", label: "It might loop.", note: "Certainty cannot be kept." },
      { id: "wrong", label: "The wrongness is quiet.", note: "The uncanny without a scream." },
      { id: "unexplained", label: "I can’t explain it. Something simply feels wrong.", note: "Reality will not stay mapped." },
      { id: "other", label: "Something else entirely.", note: "The file stays open." },
    ],
    story: "The night will bend rooms, contradict evidence, and leave a door open onto something that should not fit.",
  },
];

export function readingById(id: string) {
  return READINGS.find((item) => item.id === id) ?? READINGS[0];
}
