# THE PANTHEON FILES
## The Asterion Incident — Master Interactive Game Design Blueprint

**Revision:** 2.0 — Ten Invitations Edition  
**Status:** AUTHOR-REVIEW DESIGN DOCUMENT; not published, not implemented, not a revision to the original novel  
**Genre:** Adult Gothic psychological horror · supernatural mystery · investigation adventure  
**Experience:** Cinematic, explorable scenes + dynamic in-character dialogue + evidence deduction  
**Primary target:** Browser-first, mobile-responsive; consider desktop/Steam adaptation after a validated pilot  
**Source baseline:** `Pantheon_Files_Game_Blueprint(1).md`; author-confirmed conversation decisions through November 2026; user-supplied seven dossier images; Cinematic World Director v2; Interactive Story Architect v1.0  
**Creative authority:** The creator retains sole authority over canon, character identities, the murderer, the inviter, the exact ten crimes, the death order, the player's identity, and publication.

> **Premise:** Ten prominent creators, influencers, and hosts receive personalized invitations to the isolated Aegean island of Asterion. Each has committed a grave wrongdoing. Each invitation contains a riddle hinting at a private truth and a terrifying fate. The inviter does not reveal themselves. When the butler is found impaled and the maid is found hanged using the butler's intestines, the guests seek escape—only to learn their phones do not work and the boat that brought them has mysteriously sunk. The ten invited guests die violently, one by one. The player must actively investigate the crimes, decode the riddles, confront living characters, and navigate the human consequences of knowing what may come next. **Who invited them—and why—is not to be resolved in this document.**

**Emotional promise:** *You may know what someone did and still dread what happens to them.*  
**Working positioning line (PROPOSED):** *Ten invitations. Ten secrets. One island. Every warning has consequences.*  
**Non-negotiable content boundary:** No erotic or sexual content. Nonsexual love, devotion, grief, affection, conflict, and meaningful relationships may enrich character histories; assignments remain open.

---

## 1. THE AUTHORITY MAP: CANON, LEGACY, PROPOSAL, OPEN

Use status labels on every significant addition. Do not use a creative proposal as established truth when writing dialogue or building game logic.

### 1.1 CREATOR CANON — confirmed in current development conversation

| ID | Established fact | Production implication |
|---|---|---|
| C01 | Exactly **ten** invited influential public figures: creators, influencers and hosts, not 32 creators. | Ten guest dossiers, ten personal invitation assets, ten distinct arcs and eventual deaths. |
| C02 | The invited guests have individually committed extremely serious wrongdoings; that is connected to why they were invited. | Each guest needs a specific crime, historical evidence and affected people; details currently open. |
| C03 | **Who invited them is the central mystery.** | Protect identity, method, motive and any ultimate answer; never hint past approved evidence. |
| C04 | A maid and a butler are present; the **butler is impaled**. | Two distinct staff character histories and first-wave investigation. |
| C05 | The **maid is hanged using the butler's intestines**. | The murders are directly connected in-world; staging can use restrained visual disclosure while preserving facts. |
| C06 | Guest phones do not work on Asterion. | No ordinary remote messaging, calling or outside signal. Written warnings require physical or independently justified in-world delivery. |
| C07 | The boat that brought the guests mysteriously **sinks**. | Island isolation is real; no returning-vessel scene carried over from the old blueprint. |
| C08 | The ten invited guests die **violently, one by one**, not merely vanish. | Avoid misleading claims of open survival outcomes; preserve consequential branches in evidence, interactions, disclosure, order if later approved, and aftermath. |
| C09 | Invitations are **individualized riddles** pointing to crimes and/or symbolic fates. | Build an invitation-decoding and hypothesis-testing gameplay system. |
| C10 | One intended illustrative death involves a woman being **boiled alive in a large pot of water**. | Character, exact crime, placement and confirmed inclusion remain **OPEN** until approved. |
| C11 | Players may write their **own warning messages** and receive context-sensitive helpful, hostile or deceptive responses. | Integrate free-text input, character context, persistent consequences and physical delivery. |
| C12 | Characters deliver **spoken, expressive, startlingly specific** responses to what the player did or wrote. | Character voice/performance engine with knowledge-grounded triggers and animation cues. |
| C13 | In-game decisions and discovered facts can influence later scenes; character reactions should feel personally attentive. | Witness Pattern Engine tracks in-game actions only, with transparent privacy protections. |
| C14 | **No sex or erotica** in this game. Some characters may love someone; relationships are not assigned. | Explicit project firewall against importing erotica/romance mechanics from other works. |
| C15 | Seven supplied Gothic dossier/cover images establish a strong visual direction. | Treat as art-direction reference, not automatically final copy or definitive canon. |
| C16 | Ten invited guests are to be fitted, where appropriate, to eight creator-provided emotional archetypes. | Use Character Psychology module; do not infer guilt or character identity from archetype. |

### 1.2 LEGACY MATERIAL — retained only where compatible

The uploaded earlier blueprint contains valuable mechanics: an AUREUS-linked island, evidence authentication, an evidence board, inspection, interview systems, varied visual environments, audio direction, accessibility, a twelve-file investigative structure and the local offline vertical-slice notes. It also depicts a **32-creator summit**, a **boat returning**, a **post-incident-only archivist**, and five **proposed endings** built around publishing an archive. Those elements conflict with or require reconciliation against the ten-guest, live-warning murder mystery. They are **not imported as current canon** by default.

The novel *The Thunder Algorithm* remains a separate source work. Whether the revised game is an adaptation with altered continuity, a separate continuity, or a companion reinterpretation needs creator approval. Named legacy characters—including Nia Cross, Mara Voss, Jaxon Storm, Tomas Reyes, Darius Moss, Mercury Vale, Celeste Vane, Orion King, Seraphine Saint and Lucien Gold—are **not automatically assigned** to the ten invited guest slots.

Greek myth imagery, AUREUS, Zeus, false-thunder technology and @OLYMPUS messaging remain **legacy motifs for review**, not proven answers to the murderer's identity. The imagery may be metaphorical, technological, mythic or misleading. Do not identify Zeus, AUREUS, the maid, the butler or any particular guest as the inviter/killer without author approval.

### 1.3 OPEN — do not invent as fact

1. The inviter's identity, organization, means, motive and intended endgame.
2. Whether the inviter and murderer are the same person or agent.
3. The ten guest identities, professions, specific wrongdoings, relationships, personal histories and precise fates.
4. The butler and maid's names, backgrounds, motives, relationships and timing of their deaths.
5. Exact guest death order, methods, locations and clues; the boiling scene's eventual assignment.
6. Whether any crime victims from the guests' pasts are physically present on Asterion.
7. The playable character's identity and whether the player occupies the island during murders or a controlled alternate timeline.
8. Whether the original novel and game share continuity; whether specific legacy figures are present.
9. The canonical resolution and any allowed alternatives in the finale.
10. Whether specific survivors beyond the ten guests (if any) exist and what they know.

**Gate rule:** A scene may be prototyped with `GUEST_XX` placeholders and explicitly labeled proposals, but may never silently answer an OPEN mystery.

---

## 2. EXPERIENCE PILLARS

**Pillar A — Explore, don't just read.** Scenes are playable spaces with navigation, inspectable objects, multi-step puzzles, environmental reactions and evidence reconstruction. Dialogue is one mechanic, not the game itself.

**Pillar B — Ten full human beings, not ten disposable targets.** Every invited guest has a public career, distinct private life, believable contradictory virtues, severe wrongdoing, victims with dignity, and capacity for fear. The guest's humanity does not excuse their actions.

**Pillar C — The invitation is a playable crime puzzle.** A personalized riddle is simultaneously a warning, symbolic map, possible misdirection and evidence artifact. Fair clues let players make deductions before and after events.

**Pillar D — Characters listen, notice and react.** A named detail in a player's handwritten warning, a previously opened drawer, or a specific accusation can provoke a distinct spoken reaction. Information must have a plausible route into the character's knowledge.

**Pillar E — Consequences without false salvation.** All ten guest deaths are established. Player decisions affect access, discovery, trust, confessions, warnings, individual agency, time available and what is preserved—not an unapproved rescue ending.

**Pillar F — Cinematic craftsmanship, selective production.** Search and inspect fitting images; rights-check assets; generate original visual material as needed; animate only chosen peaks. Coordinate camera, environment, voices, silence, music and UI handoffs to gameplay.

**Pillar G — Respect the player.** Never covertly collect personal information or turn emotionally vulnerable behavior into a monetization signal. Offer accessible settings, warnings, non-graphic alternatives and a complete paid game without selling the 'correct' answer.

---

## 3. STORY ARCHITECTURE AND PLAYER ROLE

### 3.1 High-level progression (architectural proposal; NOT a fixed death schedule)

| Phase | Narrative function | Active gameplay | Deliverable revelation |
|---|---|---|---|
| **I. Invitation** | Luxury and unease; ten distinct sealed invitations; absent host. | Study invitation objects, explore arrivals area, meet contrasting personalities, test a first riddle. | Every envelope was individually composed; someone knows private details. |
| **II. First rupture** | Butler and maid are killed, panic fractures social hierarchy. | Examine physical crime scenes, recover conflicting timelines, question witnesses, investigate staff routes. | Deaths are linked; at least one witness is unreliable or incomplete. |
| **III. No passage** | Failed phones and sunken arrival boat lock the group on Asterion. | Inspect signals, route maps, harbor traces and mechanical inconsistencies. | Escape assumptions collapse; source of isolation remains ambiguous. |
| **IV. Fatal pattern** | Invited guests die in a sequence that fits their invitation riddles. | Compare invitations, reconstruct past wrongdoing, deliver warnings, move between explorable locations. | Pattern may be recognized before characters do; guessing is not proof. |
| **V. Reckoning** | Private histories and relationships collide with collected evidence. | Present accusations, protect testimonies, identify discrepancies, test competing theories. | The player's interpretation and relationships diverge. |
| **VI. Resolution / archive** | The final inquiry tests all evidence, memory and unresolved explanations. | Reconstruct the strongest defensible account; choose how to preserve/disclose truth. | Only author-approved revelations; unresolved mystery remains unresolved if canon demands it. |

### 3.2 Player presence — CRITICAL AUTHOR DECISION

The old document identifies a **post-incident archivist**. The new request requires **real-time warning and actual spoken replies from guests before they die**. Those cannot both be literal in one unqualified chronology.

- **Option A (recommended for strongest interactivity, pending approval): Live on-island player viewpoint.** The player can walk, investigate and physically deliver warnings while the guests are alive. Their role, relationship to the ten, arrival and ultimate fate must be designed and approved. This must not silently add an eleventh invited guest.
- **Option B: Explicit dual timeline.** Play living events in an explicitly labeled interactive reconstruction while separately investigating authenticated evidence afterward. Warnings in reconstructed scenes change the simulation unless the author establishes how they affect historical reality; do not imply they rewrite fixed events.
- **Option C: Fully archival detective game.** Dialogue takes place with surviving witnesses or records, and warnings to guests are retrospective reconstructions—not genuine live warnings. This would not fulfill the user's preferred character responsiveness as directly.

**Implementation default until approved:** Build a standalone **noncanonical live-scene vertical slice** with no named guest or final-mystery answer, demonstrating warnings, voices, clues and reactions. Do not claim the player is canonically on Asterion.

### 3.3 Failure, suspense and pacing

Open with player agency, not a minutes-long passive film. A preview scene must offer an inspectable object and consequential choice inside the first two minutes. Each major case should include: `hook → investigate → compare/contradict → human complication → choice → discovery payoff → new uncertainty`. A cliffhanger is earned by what the player has done; it is not simply a black screen. Alternate dread with intimate, nonsexual human moments, deduction and relief. Let characters act when the player is elsewhere.

---

## 4. CAST DESIGN: THE TEN GUEST DOSSIERS

### 4.1 Ten slots without prematurely inventing canon

| Guest slot | Name / public role | Archetype | Past wrongdoing | Invitation riddle | Death / timing | Status |
|---|---|---|---|---|---|---|
| G01 | OPEN | OPEN | OPEN | OPEN | OPEN | Unassigned |
| G02 | OPEN | OPEN | OPEN | OPEN | OPEN | Unassigned |
| G03 | OPEN | OPEN | OPEN | OPEN | OPEN | Unassigned |
| G04 | OPEN | OPEN | OPEN | OPEN | OPEN | Unassigned |
| G05 | OPEN | OPEN | OPEN | OPEN | OPEN | Unassigned |
| G06 | OPEN | OPEN | OPEN | OPEN | OPEN | Unassigned |
| G07 | OPEN | OPEN | OPEN | OPEN | OPEN | Unassigned |
| G08 | OPEN | OPEN | OPEN | OPEN | OPEN | Unassigned |
| G09 | OPEN | OPEN | OPEN | OPEN | OPEN | Unassigned |
| G10 | OPEN | OPEN | OPEN | OPEN | OPEN | Unassigned |

Assign professions for contrast rather than filling ten stereotypes; permitted categories include a television/talk-show host, livestream host, podcaster, influencer, creator and other public personality. Any exact quota or celebrity status remains open. Maintain an independent dossier for each guest and each person they harmed.

### 4.2 Required character intelligence card

For every guest: `guest_id; public name; private identity; profession; career history; family and relationships; public mask; primary/secondary archetype; what they desire; what they fear losing; personal contradiction; precise wrongdoing; intent/knowledge of harm; original victims as whole people; known evidence; concealed evidence; guilt/denial/remorse; personal riddle; death symbolism and constraints; distinctive speech patterns; voice ID and rights; gestures/expressions; what they know at each scene; what they want from the player; triggers and de-escalators; hostility/trust branches; status flags; relationships with other guests; what they do when not observed; forbidden spoilers; approved status`.

### 4.3 The eight archetypes — emotional needs, not diagnoses

| Archetype | Underlying longing | Useful contradictory dimension | Possible interaction sensitivity |
|---|---|---|---|
| **Betrayed** | Justice / loyalty | May betray others while insisting betrayal is unforgivable. | Disloyalty, broken promises, accusations of hypocrisy. |
| **Silent** | Voice / recognition | May deliberately silence others to protect their own voice. | Interruptions, names spoken aloud, being ignored. |
| **Angry** | Discipline / control | May demand control over everyone but themselves. | Defiance, composure, loss of authority. |
| **Dreamless** | Meaning / purpose | May justify exploitation in service of a grand vision. | Failure, emptiness, purposeless sacrifice. |
| **Hated** | Dignity / respect | May humiliate others to avoid humiliation. | Public shaming, status threats, insult. |
| **Broken** | Restoration / healing | May claim they can repair others while damaging them. | Reminders of irreversible harm, false cures. |
| **Forgotten** | Proof they matter | May erase another person's work or memory. | Being dismissed, credit, recognition. |
| **Lost** | Direction / belonging | May control others by pretending to possess certainty. | Abandonment, independence, questions of leadership. |

These archetypes are dramaturgical tools only. Past trauma, marginalization, grief, disability, identity or being unloved does **not** make anyone evil. Two guest slots may share one archetype while expressing it differently. Full method is in `skills/character-psychology/SKILL.md`.

### 4.4 People harmed by the guests

Give each past victim an independent name when approved, wishes, relationships, choices, chronology and evidentiary perspective. Their suffering must not exist solely to redeem a guilty guest or justify the murderer. Distinguish **victims of past crimes**, **staff murder victims** and **invited guests who are later murder victims** in UI and writing to avoid moral confusion.

### 4.5 Staff — protected roles, open psychology

**Butler:** staff member, impaled. **Maid:** staff member, hanged with the butler's intestines. Unknown: names, histories, personal agency, relationship, what each knew and exact discovery conditions. They are people, not merely shock props. Give each ordinary life details and relevant evidence. Display violence with purposeful, opt-adjustable intensity; retain offscreen options for players who need them.

---

## 5. THE PERSONALIZED INVITATION & RIDDLE SYSTEM

### 5.1 Invitation structure (per guest)

1. **External layer:** physical object, unique seals, paper, handwriting, visible title, delivery history. One clue may be material rather than textual.
2. **Literal reading:** a plausible innocuous or flattering surface meaning.
3. **Buried connection:** a detail associated with the guest's past wrong and the people harmed.
4. **Fate language:** an ambiguous metaphor that later fits their symbolic death without explicitly giving away the method.
5. **Cross-case residue:** a subtle repeated signature, fabrication, manufacturing detail or contradiction that supports multiple theories rather than instantly revealing the inviter.
6. **Player interpretive actions:** annotate, compare, look for substitutions, inspect physical evidence and propose hypotheses.
7. **Reveal audit:** at least two independent clues back any major inference; the player's wrong theory should elicit informative reactions instead of arbitrary punishment.

### 5.2 Invitation puzzle contract

For each riddle record `intended reading`, `alternate plausible reading`, `supporting evidence`, `what the player knows at each stage`, `character interpretation`, `death association`, `how puzzle becomes solvable`, `fairness test`, `forbidden spoiler`, and `confirmation status`. Never generate a crime or death simply because a metaphor is aesthetically pleasing. Work from creator-approved truths outward.

**Illustrative placeholder ONLY (not guest canon):** A kitchen-associated warning might contain images of water and heat. If a future approved character is the proposed woman boiled in a large pot, players should encounter evidence connecting the imagery to her wrongdoing, not merely guess an apparatus. The crime, any harmed person's story and physical execution remain unassigned.

---

## 6. CORE GAMEPLAY: REAL SCENES AND INVESTIGATION

**Core loop:** `Move → Observe → Interact → Collect → Authenticate → Question → Connect evidence → Write/Choose → Witness response → Preserve consequence`.

**Environment rules:** Each primary location must contain (a) navigable positions or hotspots, (b) at least three manipulable investigation objects, (c) a clue requiring synthesis instead of a single tap, (d) at least one character action or timed change, (e) a route-dependent detail, and (f) a non-dialogue gameplay action. Locations may include the arrivals terrace, dining hall, guest corridor, service corridor, harbor, kitchen, private suites, archive/study and a mythic architectural space if approved. These are scene candidates, not a canonical map.

**Evidence quality:** Record `observed`, `reported`, `reconstructed`, `authenticated`, `corroborated`, `disputed`, `inconclusive`, provenance and chain of custody. An accusation must distinguish *someone claims X* from *X is established*. False evidence, staged scenes and unreliable speakers are available thriller mechanisms but not proof of any specific theory.

**Choice contract:** For each consequential action record player knowledge, selectable options, immediate reaction, later scene impact, knowledge gained/lost, change in credibility/trust, visible feedback, and the opportunity to revise a theory. Don't charge for a correct choice; don't hide a mandatory clue behind paid content.

### 6.1 Example playable vertical slice — `PF_PROTOTYPE_01`, NOT CANON

**Scene:** The Servants' Corridor, after discovery of the staff murders. **Purpose:** Demonstrate real exploration and a dynamic warning without assigning identities or revealing an ultimate culprit. **Entry state:** `staff_crimes_discovered=true; boat_sunk=true; phone_signal=false`; a placeholder living guest exists in the prototype only. **Player objective:** Determine how an invitation fragment reached the staff passage and whether a living guest is in immediate danger.

**Interactable environment:**
- **Door latch:** Inspect scratches and test whether door was forced; results vary with prior observations.
- **Service ledger:** Turn pages, compare last staff access times, detect an edited entry; player can preserve or disturb a trace.
- **Wax fragment:** Rotate/zoom; matches an invitation material only if the corresponding envelope has been inspected.
- **Footprints:** Compare soles and dampness; affordance is analysis, not an automatic culprit reveal.
- **A folded physical warning:** Write or choose what to convey; deliver or keep it. There is no functional phone network.

**Living guest (placeholder GXX):** The character's response depends on whether the player mentions a corroborated fact, repeats a rumor, references a previously concealed name, threatens them, or shows concern. The guest may trust, refuse, lie, or manipulate. Their permitted knowledge and speech style come from a locked character card. Any non-canon placeholder disclosure must be tagged `SIMULATED`.

**Choice examples:**
- Preserve the intact ledger → `evidence_integrity +1`, slower access, higher later credibility.
- Tear out and confront someone with a page → faster confrontation, compromised provenance.
- Warn GXX privately with a precise clue → possible disclosure; the player gains a new investigative thread.
- Accuse GXX publicly without corroboration → a hostile response and altered group suspicion.

**Payoff:** The player can prove a physical connection between a guest envelope and the staff corridor, but not determine why it exists. **Exit hook:** A new inscription or mark contradicts the player's first interpretation. **Accessibility:** readable transcript, inspectable still frames, captions, optional non-graphic crime-scene description.

---

## 7. THE LIVING WARNING SYSTEM (FREE-TEXT, CONSEQUENCES, DELIVERY)

### 7.1 Design contract

A player may write their own message—warning, question, accusation, plea or refusal—using natural language. A game character responds **in character, with individualized voice and gesture**, based on *only information available in that scene*. Messages are not restricted to keywords. The player can choose how to deliver a physical note (hand it over, slide under a door, leave for discovery) or speak face-to-face where possible. Communications must obey `phone_signal=false` unless a distinctly approved mechanism is introduced.

**Structured interpretation** rather than one opaque prompt:
1. Sanitize input and enforce length/abuse limits without altering the player's essential meaning.
2. Interpret intent, named people, evidence claims, threats, compassion, specificity, requested actions and uncertainty.
3. Validate which claims the player could reasonably know.
4. Consult the guest's knowledge graph, archetype, personal contradictions, emotional state, memories, and constraints.
5. Choose a permitted dramatic reaction (`cooperate`, `refuse`, `challenge`, `fear`, `deflect`, `manipulate`, `deceptive_agreement` etc.).
6. Generate concise speech + nonverbal performance cues; require evidence-bound claims and no forbidden revelation.
7. Validate against canon and safety constraints; if invalid, fall back to authored response.
8. Play approved voice performance and update stable state flags and event log.

**Good response:** It refers to a *specific* phrase or discovered clue, emotionally and logically reacts, and opens a new possibility. **Bad response:** generic thanks, always-unlocked secrets, unearned hostility, telepathy about offscreen actions, or a random jump scare.

### 7.2 Negative and deceptive consequences

Character cooperation is not a positive-score reward and hostility is not a punishment for choosing the 'wrong' dialogue. A character may insult the player because the player supplied credible evidence they fear. A friendly reply may mask a private intent. If deception occurs, the author supplies the hidden motivation and later evidence that makes it fair to uncover.

### 7.3 Fixed deaths, meaningful agency

Player messages can change when someone becomes afraid, whom they warn, which truth emerges, whether an apology is offered, who records testimony, and what evidence survives. **Do not promise that writing the right warning will save any of the ten** unless the creator later changes death canon. Show understandable stakes and useful branches rather than repeated fake rescue prompts.

---

## 8. CHARACTER VOICE, PERFORMANCE & SPECIFIC SHOCK REACTIONS

**Voice identity:** Approved voice actor or appropriately licensed synthetic voice; consistent timbre, pronunciation, range, rhythm, accent only where character-supported, and non-sensational performance. Do not imitate real people without consent. Give major authored revelations rehearsed/recorded lines and use dynamic TTS for free-text-specific reaction lines only when needed.

**Performance payload:** `line_text`, `emotion`, `intensity`, `subtext`, `pace`, `pause_ms`, `breath`, `gesture_id`, `facial_state`, `gaze_target`, `camera_cue`, `sound_stinger`, `interruptibility`, `subtitle_text`, `state_effects`.

**Specificity test:** If a player opened a locked drawer, a character cannot later say “You went through my things” unless a witness reported it, the character noticed physical disturbance, or that knowledge was established through a permissible in-world mechanism. If a player quotes a private name on an invitation, a character who recognizes it may undergo an immediate vocal shift: hesitation → sharp denial → involuntary admission. This is *earned* because the character knows the name, not because the system pretends to spy on the real player.

**Reaction spectrum:** warmth that is genuine; protective fear; public rage covering private shame; polite deception; unnerving calm; trembling, faltering speech; refusal; physical distancing; silence. Character reactions must remain coherent with their approved histories, not all scream on command.

**Accessibility:** captions every voiced line including dynamic speech; visual cues for audio information; independent voice/music/SFX volume; sound-off playability; reduce-motion and low-flash settings. Test speech generation latency and budget; no infinite unpriced text-to-speech calls.

---

## 9. THE WITNESS PATTERN ENGINE — IN-GAME MEMORY ONLY

Track explicit game-state signals such as inspected evidence, routes visited, warnings delivered, hypotheses tested, promises broken and conversational tactics. Use this to reference earlier actions, present optional leads, and vary character expectations without changing the killer or secretly determining a player's real-world personality.

**Suggested state dimensions:** `investigation_thoroughness`, `trust_by_character`, `risk_taking_in_game`, `care_for_harmed_people_in_game`, `hypothesis_revision`, `evidence_handling`, `warning_history`; store as explanation-friendly events, not psychological labels. Inferred traits are gameplay-only inferences with uncertainty. Do not infer health status, trauma, sexuality, politics, morality or actual personality.

**Respectful data handling:** local-first save by default; explicit consent for cloud sync/analytics; aggregate performance data; data minimization, export and reset; avoid storing raw free-text warnings on a server unless necessary and clearly disclosed; never sell conversation logs or use vulnerability triggers to increase spending.

**Continuity:** Guest decisions remain autonomous. If two players make the same warning in different contexts, responses may differ, but only due to discoverable past events, established dispositions or character knowledge.

---

## 10. CINEMATIC WORLD DIRECTOR INTEGRATION

**Source skill:** Cinematic World Director, master skill v2.0, with mandatory image discovery. It is a production method—not a guarantee of access to an image database, video model or commercial license.

### 10.1 Visual DNA derived from the seven supplied references

**Core:** obsidian/black marble; antique gold; ivory parchment; hairline engraved frames; fine serif uppercase typography; mysterious handwritten marginalia; Greek-statue and storm imagery; rich but controlled amber candlelight; wine-purple lightning. **Contrast environments:** pale Aegean stone, slate-blue water and sky, warm wood kitchens, stark service corridors, realistic steel mechanisms. Avoid an endless flat black-and-gold menu. These are references, not proof that any text embedded in the plates is current.

**Reference plates in the supplied seven-image set:** (a) *The Pantheon Files* title cover; (b) Foreword / What Remains; (c) Contents; (d) Case 004 / Mirror Keeps the Face; (e) Case 006 / Person Who Cannot Help You; (f) Case 009 / God in the Algorithm; (g) Case 012 / Unsent Message. The older 12-case index and @PANTHEON_LIVE global-feed imagery **conflict or require explanation** under broken-phone canon and revised plot. The photographed manuscript elements are mood references pending exact copy-edit and continuity pass.

### 10.2 Image Scout: per-shot mandatory steps

1. Define `shot_id, subject, era, setting, composition, lens, pose, emotion, palette, continuity requirements, negatives`.
2. Search for **accurate candidate imagery** among creator-owned art, licensed libraries, authorized stock and reference material. Inspect actual sources—not merely search thumbnails.
3. Score **subject accuracy, design coherence, composition/crop, resolution, continuity and production usability**. Record creator, link, intended use, rights, credits, modification permission and expiry. **Unverified rights = reference only**.
4. Prefer approved owned source when it fulfills the brief. If a specific composition or legal right is unavailable, produce original art rather than pretending web results are licensed.
5. Generate/animate shots with model sheets and location identity sheets to prevent changes in faces, hair, wardrobe, geometry and props across cuts.
6. Inspect output for visual errors, timing, flicker, lip-sync problems, readable in-world props and genre consistency.

### 10.3 Scene packages and shot grammar

For each production scene deliver `scene_id; visual breakdown; image/footage shortlist and rights manifest; art source decision; background plates; animated layers; character model references; camera plan; voice/performance sheet; music and ambience cues; hotspots; evidence props; UI overlays; transition into player control; static/reduced-motion fallback; technical acceptance test`.

Use continuous motion where meaningfully cinematic, not cheap slideshow pan/zoom substituted for living scenes. Provide playable gameplay controls after cutscenes; no unskippable extended passive scenes. Major scene transitions should consider reduced bandwidth and mobile asset budgets.

### 10.4 Audio and editorial direction

Use original or properly licensed music and sound effects. Ambient motifs: distant surf, wind in columns, marble footsteps, metal latch, subdued bass pulse, close breaths, deliberate silence before a revealed truth. The graphic killings should be terrifying through staging, reactions, aftermath, and contrast—not be required to be shown in exhaustive detail. Offer content warnings and low-intensity presentation modes that do not alter crime evidence.

---

## 11. INVESTIGATION EPISODES AND CASE FILE PLAN

The earlier blueprint lists twelve cases built for an archival evidence mystery. **Those are not automatically twelve guest murders.** To preserve its useful design while respecting ten victims and the new core, use a **proposed episode structure** with flexible dossier ordering:

| Episode family | Purpose | Candidate clue/puzzle |
|---|---|---|
| 00 — The Invitation | Learn interface, introduction, one real choice. | Inspect paper, mark first riddle anomaly. |
| 01 — Two Staff Members | Discover first atrocities and establish trust fractures. | Service access records; crime scene spatial contradiction. |
| 02 — No Signal / No Passage | Discover the failed communications and sunken boat. | Harbor trace and phone anomaly reconstruction. |
| 03–12 — Ten Guest Dossiers | One arc for each invited person; case overlap allowed. | Personal riddle, past harm, warnings, scene-specific puzzles, evidence synthesis. |
| 13 — The Last Interpretation | Confront what can truly be established. | Cross-dossier contradiction and culprit/inviter hypotheses. |
| 14 — What Remains | Resolve author-approved truth, human consequences and evidence stewardship. | Final record, scope of disclosure, ending replay audit. |

**These are planning bins, not final chapter numbers, exact death order or spoiler assignments.** Cross-guest episodes may be combined or reordered to avoid repetitive 10× identical structure. A precise chapter graph will be generated after guest histories and player identity are approved.

**Legacy preservation table:**
- *The Invitation* → retain as personalized package investigation; replace 32-person premise.
- *False Thunder* → optional legacy spectacle/technology, only if approved for revised game.
- *The Boat That Came Back* → **retire as stated**; convert investigation to boat-sinking mystery if the author accepts the name/rewrite.
- *The Mirror Keeps the Face* → candidate identity-deception puzzle; guest assignment OPEN.
- *The Leaking Count* → optional manipulative-audience evidence, not obligatory.
- *The House Remembers* and *The Person Who Cannot Help You* → candidate archival/staff story threads; avoid presenting old exhibit text as finalized.
- *Nia Cross, Verified*, *The Trickster's Defense*, *The God in the Algorithm*, *The Judgment of the Creators*, *Aftermath*, *The Unsent Message* → reference concepts pending role, game/novel continuity and murderer-story alignment.

---

## 12. STATE, SCENE DATA, AUTHORING & VALIDATION

### 12.1 State model

Core types: `guest[]`, `guest_life_status`, `guest_scene_position`, `guest_knowledge`, `guest_trust`, `invitation_clues`, `evidence[]`, `evidence_status`, `case_hypotheses`, `past_victim_testimony`, `warning_events`, `player_reputation_in_world`, `world_access`, `locks`, `death_event_author_approved`, `chapter`, `save_version`.

The engine must separate **truth** (author-only) from **player belief** (hypotheses), **guest belief** (sometimes wrong), and **public narrative** (rumors). Avoid a single global trust variable for all guests.

### 12.2 Event-sourcing rule

Log actions as interpretable immutable events (`evidence_inspected`, `door_opened`, `invitation_compared`, `warning_delivered`, `character_refused`, `theory_retracted`), not only opaque score increments. Save event IDs and version, avoid logging more message text than necessary, and derive scene conditions deterministically.

### 12.3 Authoring content schema (see machine-readable example)

```yaml
scene_id: PF_PROTOTYPE_01
status: PROPOSED_NONCANON
location_id: service_corridor
entry_requires: [staff_crimes_discovered, boat_sunk]
objective: "Trace the envelope fragment without losing evidence integrity"
hotspots:
  - id: service_ledger
    actions: [inspect, compare, preserve]
  - id: wax_fragment
    actions: [rotate, collect, match]
character_encounters:
  - character_id: GXX
    possible_actions: [talk, write_warning, show_evidence, leave]
state_effects:
  - trigger: warning_delivered
    append_event: warning_GXX
forbidden_reveals: [inviter_identity, killer_identity, final_guest_crime_list]
accessibility: [captions, non_graphic_mode, reduced_motion, keyboard]
```

### 12.4 Quality tests that must pass

- All ten guest slots have internally consistent archetype, crime, invitation, person harmed and death association **once approved**.
- No character mentions an event or private clue they could not know.
- Every major riddle can be inferred by fair evidence without accidental certainty about the inviter.
- Each case includes non-dialogue gameplay; every significant choice produces an observable consequence.
- All ten eventual guest deaths remain compatible with final approved canon.
- Broken phones stay broken; no unexplained texting or calling.
- The maid and butler remain separate characters with accurate established death events.
- The game does not accidentally claim AUREUS, Zeus or a named legacy character is the culprit.
- Character voice is correctly attributed; subtitles match generated/recorded speech.
- Accessible static/quiet route preserves evidence and game completion.
- Art/music assets have documented production rights; promotional material does not reveal protected mystery answers.
- Saves load, state migrations work, character memories persist after resume, privacy controls operate.

---

## 13. VERTICAL SLICE, ROADMAP AND PRODUCTION BUDGET

**Playable pilot scope — PROPOSED:** 25–40 minutes of genuinely playable content with one completed mini-investigation; 2–3 explorable environments; 6–10 meaningful environmental interactions; at least one evidence linking puzzle; one personalized invitation; one free-text warning; 2–3 distinct in-character response paths with voice and subtitles; a responsive character performance; one earned cliffhanger; local save; low-intensity horror mode; sound-off option; no canonical guest identity or killer resolution in prototype unless approved.

**Production ladder:**
1. **Design & canon gate:** agree player role/timeline, novel continuity, ten guest roster and the invitation/death dependency logic. Freeze protected spoilers in author-only files.
2. **Proof of interaction:** create one actually explorable room with pointer/touch/keyboard navigation, working object interactions, evidence board and checkpoint.
3. **Proof of living response:** connect one free-text note to structured intent extraction, knowledge validation, voiced output, facial cue and persistent consequence. Measure latency and cost under realistic input.
4. **Cinematic polish:** use Image Scout + creator references, rights log, original backgrounds, 2–4 animated moments and licensed/original sound.
5. **Player tests:** usability, puzzle fairness, shock credibility, performance, content warnings, accessibility, consent and privacy.
6. **Expand only after validation:** author remaining guest dossiers, episode graph, voice pipelines, content management, cinematic scenes, suspense pacing and full QA.

**Costs:** Cinematic video rendering, portrait consistency, dynamic voice and LLM dialogue can become recurring or per-asset expenses. Pre-render stable dramatic scenes and vocal peaks; reserve real-time generation for genuinely unpredictable player input. Set token/audio limits, caching constraints and fallback responses. No claim of a fixed budget or live deployment is made here.

**Monetization — PROPOSED, not implemented:** A worthwhile free pilot, followed by a single paid unlock for a complete game; do not charge per warning, clue, correct answer, rescue attempt or mandatory ending. A prior planning idea was testing approximately $9.99–$14.99 depending on completed length and polish. This is not a validated market price or commitment.

**Marketing — PROPOSED:** Ten invitation riddles as spoiler-safe short videos, actual footage of clickable investigation and spoken reactions, platform-specific mature-content previews, a demo landing page and a wishlist funnel if a PC release proceeds. Avoid revealing explicit murders in broad-audience ads or claiming footage depicts gameplay when it is concept animation.

---

## 14. REVIEW GATES AND NEXT AUTHOR DECISIONS

Before a canonical full build, obtain decisions on: **(1) player role and playable timeline; (2) continuity with *The Thunder Algorithm*; (3) the ten guest identities and who is a host/influencer/creator; (4) the ten approved wrongdoing/victim relationships; (5) riddle/death pairings and their order; (6) how much supernatural evidence is provable versus ambiguous; (7) final ending logic and exactly what must remain unknown until the reveal.**

Do **not** ask all of these as a form before prototype work. They are independent approval gates; proceed with noncanonical placeholder scenes and reversible systems where possible.

### Deliverable readiness definition

A design is **ready to prototype** when its interactions, data fields, state changes, asset list and acceptance tests are specified. It is **ready for canonical production** only when character truths, scene facts and permitted revelations are approved. A packaged skill or blueprint is not itself a running game, live speech engine or completed trailer.

---

## 15. SOURCE AND REVISION REGISTER

| Material | Use | Integrity rule |
|---|---|---|
| Uploaded `Pantheon_Files_Game_Blueprint(1).md` | Investigation methods, atmosphere, tech baseline, authoring references. | Superseded in factual cast size and boat/role chronology unless separately approved. |
| Seven user-supplied Gothic cover/dossier images | Visual DNA, framing, typography, atmosphere and motifs. | Older exhibit copy is design reference, not approved revised content. |
| Interactive Story Architect v1.0 | Scene contracts, player agency, branching, persistence, accessible gameplay. | Integrated via non-destructive Character Psychology extension. |
| Cinematic World Director v2.0 | Image Scout, rights verification, media production and interactive-scene package. | Use actual tools and verify deliverables; no invented media rights. |
| Current creator decisions | Canon lock and project boundaries. | Highest authority; mark unidentified facts OPEN. |

**Revision note:** This V2 master blueprint is a newly authored working document. It does not edit the source file or publish a game. It intentionally separates *The Pantheon Files* from *10 Little Creators — The First Witness* and all other creative worlds.
