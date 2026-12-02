/** PROPOSED only. Not canon. Names, crimes, and fates await author approval. */

export type Dossier = {
  id: string;
  role: string;
  publicFace: string;
  history: string;
  wrong: string;
  victim: string;
  evidence: string;
  awareness: string;
  riddle: string;
};

export const TEN: Dossier[] = [
  {
    id: "G01",
    role: "Talk-show host",
    publicFace: "The one who makes people cry on camera and calls it healing.",
    history: "Raised in a house that performed kindness for guests and withheld it from the children.",
    wrong: "Destroyed a whistleblower’s family to protect a sponsor. Called it protecting the show.",
    victim: "A woman who lost her job, her home, and the child she was trying to keep.",
    evidence: "A sealed letter from the network’s lawyer, dated before the on-air apology.",
    awareness: "Knows. Rewrites it as a hard decision someone else would have made worse.",
    riddle: "You closed a door against the rain. You called the silence mercy.",
  },
  {
    id: "G02",
    role: "Livestream host",
    publicFace: "The one who turns strangers into content before they can leave the frame.",
    history: "Grew up unnoticed. Learned that attention is a thing you can take.",
    wrong: "Orchestrated a pile-on that ended in a death. Kept the stream running.",
    victim: "A young man who was only there because the host named him.",
    evidence: "A recovered chat log the host swore was deleted.",
    awareness: "Justifies it. Says the audience did the rest.",
    riddle: "A witness counted every knock. The house remembers who stayed dry.",
  },
  {
    id: "G03",
    role: "Podcaster",
    publicFace: "The one who tells other people’s stories better than they can.",
    history: "A careful listener who learned early that listening can be a theft.",
    wrong: "Stole a victim’s account, monetized it, then paid to have the original silenced.",
    victim: "The person whose life became an episode, then a brand, then nothing they owned.",
    evidence: "An unedited recording that does not match the published cut.",
    awareness: "Knows. Calls it collaboration. The victim did not agree.",
    riddle: "You called the silence mercy. A witness counted every knock.",
  },
  {
    id: "G04",
    role: "Wellness influencer",
    publicFace: "The one who sells calm. The one whose followers stop their medicine.",
    history: "Lost someone to a system that failed them. Built a smaller system that failed others.",
    wrong: "Sold a cure that was not a cure. People stopped treatment. Some did not come back.",
    victim: "A mother who trusted the posts more than the doctor.",
    evidence: "A private message admitting the numbers were invented, sent the week before the launch.",
    awareness: "Half-believes it. The other half is terrified of the ledger.",
    riddle: "When you hear the bell, who waits outside?",
  },
  {
    id: "G05",
    role: "Creator",
    publicFace: "The one who builds worlds and never names the hands that built them.",
    history: "Came up with a collaborator. The collaborator is no longer credited anywhere.",
    wrong: "Erased a partner’s work, took the credit, then had them blacklisted.",
    victim: "The collaborator, who now works under another name and cannot prove the first one.",
    evidence: "A photograph of two people who insist they have never met.",
    awareness: "Has rewritten the memory. Believes the work was always theirs.",
    riddle: "The house remembers who stayed dry.",
  },
  {
    id: "G06",
    role: "Television host",
    publicFace: "The one who asks hard questions and never answers them.",
    history: "Protected a circle that protected them. The circle is the career.",
    wrong: "Covered up an assault by someone in the circle. The ratings stayed.",
    victim: "The person who was told the story would ruin them more than the one who did it.",
    evidence: "A recording of a meeting where the host said the quiet part.",
    awareness: "Knows. Calls it loyalty.",
    riddle: "You closed a door against the rain.",
  },
  {
    id: "G07",
    role: "Influencer",
    publicFace: "The one whose brand is built on other people’s unpaid hours.",
    history: "Started with nothing. Learned that other people’s nothing could be rented.",
    wrong: "Ran a labor scheme on young followers. Promised exposure. Delivered debt.",
    victim: "Three former assistants who cannot get work because the host still owns the narrative.",
    evidence: "Contracts that were never meant to be read in full.",
    awareness: "Justifies it. Says they were lucky to be close.",
    riddle: "A witness counted every knock.",
  },
  {
    id: "G08",
    role: "Podcaster",
    publicFace: "The one who gets people to confess on air and calls it intimacy.",
    history: "Learned early that private pain is a kind of currency.",
    wrong: "Leaked a guest’s private medical information for a viral episode.",
    victim: "The guest, who lost work and privacy and was never told the source.",
    evidence: "A file that should not have left the producer’s desk.",
    awareness: "Knows. Has already prepared the apology that is not an apology.",
    riddle: "You called the silence mercy.",
  },
  {
    id: "G09",
    role: "Creator",
    publicFace: "The one who tells fans they are family, then sells them the house.",
    history: "Grew up in a house that was always about to be taken. Decided never to be the one left outside.",
    wrong: "Engineered a financial scheme that took savings from people who trusted the face.",
    victim: "Dozens of fans, including one who was paying for a parent’s care.",
    evidence: "An internal spreadsheet labeled “loyalty tiers.”",
    awareness: "Knows. Says the fans understood the risk.",
    riddle: "When you hear the bell, who waits outside?",
  },
  {
    id: "G10",
    role: "Host",
    publicFace: "The one who is always the calmest person in the room.",
    history: "The calm was learned. It is not the same as innocence.",
    wrong: "Framed an employee for a crime the host committed. The employee is still paying.",
    victim: "The employee, who has a record and no one who will hear the other version.",
    evidence: "A timeline that does not match the public account, written in the host’s own hand.",
    awareness: "Knows. Has convinced almost everyone, including themselves, that it was necessary.",
    riddle: "The house remembers who stayed dry.",
  },
];
