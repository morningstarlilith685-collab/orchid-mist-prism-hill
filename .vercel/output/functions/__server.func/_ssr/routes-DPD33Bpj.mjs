import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DPD33Bpj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CASES = [
	{
		id: "001",
		numeral: "II",
		title: "The Invitation",
		theme: "Access. Influence. Obligation.",
		open: true
	},
	{
		id: "002",
		numeral: "III",
		title: "False Thunder",
		theme: "The programmed cue, then the strike that was not.",
		open: false
	},
	{
		id: "003",
		numeral: "IV",
		title: "The Boat That Came Back",
		theme: "Harbor. Headings. A vessel that returned.",
		open: false
	},
	{
		id: "004",
		numeral: "V",
		title: "The Mirror Keeps the Face",
		theme: "Identity. Performance. Consequence.",
		open: false
	},
	{
		id: "005",
		numeral: "VI",
		title: "The Leaking Count",
		theme: "Numbers. Reach. Who the count is hiding.",
		open: false
	},
	{
		id: "006",
		numeral: "VII",
		title: "The House Remembers",
		theme: "The archive under the estate.",
		open: false
	},
	{
		id: "007",
		numeral: "VIII",
		title: "Nia Cross, Verified",
		theme: "Custody. Testimony. Her own corrections.",
		open: false
	},
	{
		id: "008",
		numeral: "IX",
		title: "The Trickster's Defense",
		theme: "Leads. Consent. What was left out.",
		open: false
	},
	{
		id: "009",
		numeral: "X",
		title: "The God in the Algorithm",
		theme: "Attention. Worship. A bounded hypothesis.",
		open: false
	},
	{
		id: "010",
		numeral: "XI",
		title: "The Judgment of the Creators",
		theme: "Harms. Repair. A scapegoat is not a finding.",
		open: false
	},
	{
		id: "011",
		numeral: "XII",
		title: "Aftermath",
		theme: "Custody after the island.",
		open: false
	},
	{
		id: "012",
		numeral: "XIII",
		title: "The Unsent Message",
		theme: "What the archive still withholds.",
		open: false
	}
];
var OVERTURE = [
	{
		kicker: "Foreword",
		text: "The Pantheon summit was marketed as a celebration of creativity, freedom, and human potential. What happened on Asterion cannot be reduced to a single explanation."
	},
	{
		kicker: "What remains",
		text: "This volume holds documents, messages, testimony, and recovered records from before the summit, during it, and after. Some are verified. Some are disputed. Some should not exist."
	},
	{
		kicker: "Nia Cross",
		text: "They are presented without a final interpretation, so you can see what was found, what was claimed, and what still does not make sense. Evidence does not speak for itself. People do."
	}
];
var CUE_LINES = [
	{
		id: "a",
		text: "CUE 4 — FALSE THUNDER — array east — manual confirm."
	},
	{
		id: "b",
		text: "Operator initials: K. Fired 19:41."
	},
	{
		id: "c",
		text: "Atmosphere rider: Mercury Vale, on site, not assigned to the switch. No cue authority."
	}
];
var PRESS_LINES = [
	{
		id: "1",
		text: "Unforecast electrical activity over the east terrace."
	},
	{
		id: "2",
		text: "No injuries. The show continues."
	},
	{
		id: "3",
		text: "Weather was not part of the rehearsed program."
	}
];
function pairFeedback(cueId, pressId) {
	if (cueId === "a" && (pressId === "1" || pressId === "3")) return {
		ok: true,
		text: "Those cannot both be true. The slate schedules the thunder. The release says it was unforecast and unrehearsed. The contradiction is defensible. Who confirmed the cue is not."
	};
	if (cueId === "c") return {
		ok: false,
		text: "The rider places Mercury Vale in the building and takes them off the switch. Curiosity is not authorship. The line does not name a hand."
	};
	if (pressId === "2") return {
		ok: false,
		text: "Injuries are a separate claim. Both pages can be true about harm and still disagree about cause. Look for the sentence that says the thunder was never planned."
	};
	if (cueId === "b") return {
		ok: false,
		text: "A clock time and an initial do not contradict a forecast. The line that admits a cue is the one that begins FALSE THUNDER."
	};
	return {
		ok: false,
		text: "Those two can stand together. A contradiction has to make one of them false."
	};
}
function has(flags, id) {
	return flags.includes(id);
}
var LINK_SPECS = [
	{
		id: "cue-press",
		correct: "contradicts",
		title: "The cue and the release",
		left: "Cue 4 schedules False Thunder at 19:41, initial K.",
		right: "The release calls the event unforecast, and says weather was not rehearsed.",
		success: "Defensible contradiction. The public story cannot survive the slate. The initial is still only an initial.",
		failure: "Not supported. Leave it as an open theory — it will not carry a careful file. Revise it if the pages disagree with you.",
		available: (f) => has(f, "cue") && has(f, "press")
	},
	{
		id: "count",
		correct: "contradicts",
		title: "Thirteen badges, twelve names",
		left: "Harbor's batch export: 13 badges printed.",
		right: "The verified feed, and the invitation itself: twelve.",
		success: "Defensible contradiction in the count. You still do not have a public right to the thirteenth name.",
		failure: "Not supported. An open theory about the count will not carry. Revise it, or leave the gap unclaimed.",
		available: (f) => has(f, "badges")
	},
	{
		id: "clause-nia",
		correct: "supports",
		title: "The clause and the editor",
		left: "The card contains a perpetual license to mirror a likeness.",
		right: "Nia Cross says she struck that sentence and counsel put it back.",
		success: "Her account is corroborated on one point: the clause was contested. That is not proof of anyone's motive, and it is not consent.",
		failure: "Not supported. Her sentence and the card do not fit that relationship. The theory stays open.",
		available: (f) => has(f, "clause") && has(f, "nia-clause")
	},
	{
		id: "minute",
		correct: "insufficient",
		title: "19:41 and 19:42",
		left: "Cue 4 fired at 19:41.",
		right: "The recovered record times a feed removal at 19:42.",
		success: "Logged as insufficient. Adjacent minutes are not a shared cause. The file is stronger for saying so.",
		failure: "Not supported. You would be writing a cause the timestamps do not state. The theory stays open.",
		available: (f) => has(f, "guest") && has(f, "cue")
	},
	{
		id: "mercury",
		correct: "insufficient",
		title: "The rider and the switch",
		left: "Mercury is listed on site, with no cue authority.",
		right: "A charge that Mercury threw the thunder.",
		success: "Logged as insufficient. Presence is not authorship. The slate refuses the charge in its own words.",
		failure: "Not supported. The rider will not carry that charge. The theory stays open.",
		available: (f) => has(f, "rider-seen")
	}
];
var NIA = {
	start: {
		id: "start",
		body: "You opened a file that was not addressed to you. If you are going to make that my problem, show me what you actually hold. I will not fill gaps so the night has a villain.",
		choices: [
			{
				label: "Who selected the guests?",
				to: "guests"
			},
			{
				label: "The invitation hides a clause about mirroring a likeness.",
				to: "mirror",
				requires: ["clause"],
				add: ["nia-clause"],
				trust: 0
			},
			{
				label: "Harbor printed thirteen badges. The feed says twelve.",
				to: "badges",
				requires: ["badges"],
				add: ["nia-count"]
			},
			{
				label: "An unsigned note says you edited the feed after the thunder.",
				to: "note",
				requires: ["note"],
				unless: ["guest"],
				add: ["nia-edit"]
			},
			{
				label: "I recovered a name from the drive. I won't spend it if you tell me it's real.",
				to: "lior-careful",
				requires: ["guest", "promise"],
				add: [
					"nia-named",
					"nia-minor",
					"nia-lior"
				]
			},
			{
				label: "I recovered a name from the drive. I won't spend it if you tell me it's real.",
				to: "lior-careful",
				requires: ["guest"],
				unless: ["promise"],
				minTrust: 2,
				add: [
					"nia-named",
					"nia-minor",
					"nia-lior"
				]
			},
			{
				label: "I have the deleted name. Lior Voss. Explain it.",
				to: "lior-harsh",
				requires: ["guest"],
				unless: ["promise"],
				maxTrust: 1,
				add: ["spent-name"],
				trust: -1
			},
			{
				label: "The east booth schedules the thunder. Initial K.",
				to: "thunder",
				requires: ["cue"]
			},
			{
				label: "I don't have a record yet. I wanted your version first.",
				to: "empty",
				unless: [
					"clause",
					"badges",
					"note",
					"guest",
					"cue",
					"invitation-read"
				]
			},
			{
				label: "That's all for now.",
				to: "leave"
			}
		]
	},
	guests: {
		id: "guests",
		body: "AUREUS built the room for contrast. People whose audiences will not forgive each other, set at one table, under lights that do not blink. I verified the public cut. I did not choose the names. I do not have the mirror ledger.",
		choices: [
			{
				label: "What is the mirror ledger?",
				to: "mirror",
				requires: ["clause"],
				add: ["nia-clause"]
			},
			{
				label: "Did you remove anyone from that cut?",
				to: "remove-open",
				requires: ["promise"],
				add: [
					"nia-minor",
					"nia-lior",
					"nia-edit"
				],
				trust: 1
			},
			{
				label: "Did you remove anyone from that cut?",
				to: "remove-open",
				unless: ["promise"],
				minTrust: 2,
				add: [
					"nia-minor",
					"nia-lior",
					"nia-edit"
				],
				trust: 1
			},
			{
				label: "Did you remove anyone from that cut?",
				to: "remove-shut",
				unless: ["promise"],
				maxTrust: 1
			},
			{
				label: "All right. Something else.",
				to: "start"
			}
		]
	},
	mirror: {
		id: "mirror",
		body: "A license to copy a face and keep the copy after the person has left the island. I struck the sentence. Counsel set it back in type so small it looks like ornament. The guests did not negotiate it. Most of them never saw it. If you print the clause alone, you will make it look like consent.",
		choices: [
			{
				label: "I won't print the clause without that context.",
				to: "kept",
				add: ["context-kept"],
				trust: 1
			},
			{
				label: "The clause is the story. Context can follow.",
				to: "dumped",
				add: ["context-dumped"],
				trust: -1,
				close: true
			},
			{
				label: "Did that ledger include someone who should not have been badged?",
				to: "ask-minor"
			}
		]
	},
	kept: {
		id: "kept",
		body: "Then write it that way, or do not write it. If a sentence of mine leaves your desk, I see it first. That is the condition.",
		choices: [{
			label: "You review anything I file about you, the clause, or the redaction.",
			to: "promised",
			add: ["promise"],
			trust: 1
		}, {
			label: "I'll be accurate. I won't give you a veto.",
			to: "noveto",
			trust: -1
		}]
	},
	promised: {
		id: "promised",
		body: "All right. Ask the rest. Do not make me regret the courtesy. A review is not a favor you spend later on a headline.",
		choices: [{
			label: "Ask the rest.",
			to: "start"
		}]
	},
	noveto: {
		id: "noveto",
		body: "Then be accurate. Accuracy without care is only a cleaner way to do harm. I will answer what the records force me to answer. I will not help you aim.",
		choices: [{
			label: "Continue.",
			to: "start"
		}]
	},
	dumped: {
		id: "dumped",
		body: "Then we are done. You want a sentence with a villain in it. I am not going to hand you someone else's face to finish the rhythm.",
		choices: [{
			label: "Leave her.",
			to: "desk",
			desk: true
		}]
	},
	"ask-minor": {
		id: "ask-minor",
		body: "Ask that properly, and be ready to keep the answer. I don't discuss a badge I pulled for sport.",
		choices: [
			{
				label: "I'll keep it. Did you remove someone who could not consent to the room?",
				to: "remove-open",
				requires: ["promise"],
				add: [
					"nia-minor",
					"nia-lior",
					"nia-edit"
				],
				trust: 1
			},
			{
				label: "I'll keep it. Did you remove someone who could not consent to the room?",
				to: "remove-open",
				unless: ["promise"],
				minTrust: 2,
				add: [
					"nia-minor",
					"nia-lior",
					"nia-edit"
				],
				trust: 1
			},
			{
				label: "I'll keep it. Did you remove someone who could not consent to the room?",
				to: "remove-shut",
				unless: ["promise"],
				maxTrust: 1
			},
			{
				label: "Another question.",
				to: "start"
			}
		]
	},
	"remove-open": {
		id: "remove-open",
		body: "One person. Seventeen. Brought as a plus-one and badged like talent because a manager did not want to look small. I pulled them off the verified feed. Harbor had already printed the badge. I could not unprint a badge. I am not giving you a name you do not already have, and I am not giving you permission to use one if you do.",
		choices: [{
			label: "The name stays out of anything public.",
			to: "start",
			add: ["name-held"],
			trust: 1
		}, {
			label: "I needed the reason, not a headline.",
			to: "start"
		}]
	},
	"remove-shut": {
		id: "remove-shut",
		body: "Not on a first meeting. Not to someone still deciding whether I am useful or guilty. Bring me a reason to trust your desk, or bring me a record and hold it carefully.",
		choices: [{
			label: "All right.",
			to: "start"
		}]
	},
	badges: {
		id: "badges",
		body: "So you can count. Good. Counting is not the same as knowing who the thirteenth was, or why a feed and a harbor disagree. I know the counts do not match. I will not pretend they do.",
		choices: [
			{
				label: "Was the thirteenth someone who should not have been listed?",
				to: "remove-open",
				requires: ["promise"],
				add: [
					"nia-minor",
					"nia-lior",
					"nia-edit"
				],
				trust: 1
			},
			{
				label: "Was the thirteenth someone who should not have been listed?",
				to: "remove-open",
				unless: ["promise"],
				minTrust: 2,
				add: [
					"nia-minor",
					"nia-lior",
					"nia-edit"
				],
				trust: 1
			},
			{
				label: "Was the thirteenth someone who should not have been listed?",
				to: "remove-shut",
				unless: ["promise"],
				maxTrust: 1
			},
			{
				label: "I'll hold the count and not go hunting for a name.",
				to: "start",
				add: ["held-count"],
				trust: 1
			}
		]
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
				trust: 1
			},
			{
				label: "Then tell me why, and I'll keep what should be kept.",
				to: "remove-open",
				unless: ["promise"],
				minTrust: 2,
				add: ["nia-minor", "nia-lior"],
				trust: 1
			},
			{
				label: "Then tell me why, and I'll keep what should be kept.",
				to: "remove-shut",
				unless: ["promise"],
				maxTrust: 1
			},
			{
				label: "The accusation is enough to print.",
				to: "dumped",
				add: ["context-dumped"],
				trust: -1,
				close: true
			}
		]
	},
	"lior-careful": {
		id: "lior-careful",
		body: "Yes. That record is real enough to hurt. Seventeen. A travel companion, not a performer. Do not put the name in a public file. You have a badge count from a drive and, if you believe me, a reason. That is enough to protect them. It is also enough to ruin them. Corroborated is not a warrant.",
		choices: [{
			label: "The name does not leave this archive.",
			to: "start",
			add: ["name-held"],
			trust: 1
		}, {
			label: "Understood. I have other questions.",
			to: "start"
		}]
	},
	"lior-harsh": {
		id: "lior-harsh",
		body: "You are using a minor's name as a key. Put it back. If the file is real, you already knew it was dangerous before you said it out loud to me.",
		choices: [{
			label: "I won't publish it. I needed to know the drive wasn't a fiction.",
			to: "lior-careful",
			add: [
				"nia-named",
				"nia-minor",
				"nia-lior",
				"name-held"
			],
			trust: 1
		}, {
			label: "The public has a right to every name in the batch.",
			to: "dumped",
			add: ["context-dumped"],
			trust: -1,
			close: true
		}]
	},
	thunder: {
		id: "thunder",
		body: "Then the public line is false, if your slate is the slate. I did not write that release, and I did not stand at the switch. Do not ask me to turn K into a person. I will not invent a body to fit an initial.",
		choices: [{
			label: "I'm not asking you to name K.",
			to: "start",
			add: ["no-name-k"],
			trust: 1
		}, {
			label: "K is enough. I'll print the initial as the operator.",
			to: "blamed",
			add: ["operator-blamed"],
			trust: -1
		}]
	},
	blamed: {
		id: "blamed",
		body: "An initial is not a person. Print it as one and you are writing fiction on a street where my name also lives. Take that stance off your desk before you call the file careful.",
		choices: [{
			label: "Back.",
			to: "start"
		}]
	},
	empty: {
		id: "empty",
		body: "Then you are early, or you are careless. The desk has a card, a booth, and a drive. Come back when one of them has told you something you can point to.",
		choices: [{
			label: "I'll go look.",
			to: "desk",
			desk: true
		}]
	},
	leave: {
		id: "leave",
		body: "Then decide what kind of archive you are building. I will know by what you publish — and by what you had the discipline not to.",
		choices: [{
			label: "Return to the desk.",
			to: "desk",
			desk: true
		}]
	}
};
function choiceVisible(state, choice) {
	const flags = state.flags;
	if (choice.requires && !choice.requires.every((id) => flags.includes(id))) return false;
	if (choice.unless && choice.unless.some((id) => flags.includes(id))) return false;
	if (choice.minTrust != null && state.trust < choice.minTrust) return false;
	if (choice.maxTrust != null && state.trust > choice.maxTrust) return false;
	return true;
}
function trustLabel(trust, closed) {
	if (closed) return "Will not continue";
	if (trust >= 3) return "Willing to be specific";
	if (trust >= 1) return "Listening";
	return "Guarded";
}
var initialState = {
	version: 1,
	scene: "seal",
	overture: 0,
	hints: false,
	trust: 0,
	niaNode: "start",
	flags: [],
	links: [],
	decision: null,
	ending: null
};
var SCENES = [
	"seal",
	"overture",
	"desk",
	"invitation",
	"booth",
	"nia",
	"drive",
	"board",
	"file",
	"ending"
];
var RELATIONS$1 = [
	"contradicts",
	"supports",
	"insufficient"
];
var LINK_IDS = [
	"cue-press",
	"count",
	"clause-nia",
	"minute",
	"mercury"
];
var DECISIONS = [
	"name-aureus",
	"publish-all",
	"seal",
	"witness",
	"limited"
];
var ENDINGS = [
	"verified",
	"spectacle",
	"sealed",
	"witnesses",
	"unanswered",
	"refused"
];
function hasFlag(state, id) {
	return state.flags.includes(id);
}
function withFlags(state, add = [], remove = []) {
	const flags = new Set(state.flags);
	for (const id of remove) flags.delete(id);
	for (const id of add) flags.add(id);
	return {
		...state,
		flags: [...flags]
	};
}
function upsertLink(links, next) {
	return [...links.filter((item) => item.id !== next.id), next];
}
function attempt(state, id) {
	return state.links.find((item) => item.id === id);
}
function linked(state, id) {
	return state.links.some((item) => item.id === id && item.correct);
}
function accused(state) {
	return hasFlag(state, "mercury-guilty") || hasFlag(state, "operator-blamed");
}
function reduce(state, action) {
	switch (action.type) {
		case "hydrate": return action.state;
		case "hints": return {
			...state,
			hints: !state.hints
		};
		case "reset": return {
			...initialState,
			hints: state.hints
		};
		case "start": return {
			...initialState,
			hints: state.hints,
			scene: "overture",
			overture: 0
		};
		case "overture":
			if (state.overture >= 2) return {
				...state,
				scene: "desk"
			};
			return {
				...state,
				overture: state.overture + 1
			};
		case "goto": return {
			...state,
			scene: action.scene
		};
		case "add": return withFlags(state, action.flags);
		case "choice": {
			const choice = action.choice;
			const trust = Math.max(0, Math.min(4, state.trust + (choice.trust ?? 0)));
			let next = withFlags(state, choice.add ?? [], choice.remove ?? []);
			if (choice.close) next = withFlags(next, ["nia-closed"]);
			next = {
				...next,
				trust,
				niaNode: choice.desk ? "start" : choice.to
			};
			if (choice.desk) next = {
				...next,
				scene: "desk"
			};
			return next;
		}
		case "link": {
			const spec = LINK_SPECS.find((item) => item.id === action.id);
			if (!spec || !spec.available(state.flags)) return state;
			const correct = action.relation === spec.correct;
			return {
				...state,
				links: upsertLink(state.links, {
					id: action.id,
					relation: action.relation,
					correct
				})
			};
		}
		case "stance":
			if (action.stance === "mercury-presence") return withFlags(state, ["mercury-presence"], ["mercury-guilty"]);
			if (action.stance === "mercury-guilty") return withFlags(state, ["mercury-guilty"], ["mercury-presence"]);
			if (action.stance === "operator-blamed") return withFlags(state, ["operator-blamed"]);
			return withFlags(state, [], ["operator-blamed"]);
		case "decide": {
			const ending = judge(state, action.decision);
			return {
				...state,
				decision: action.decision,
				ending,
				scene: "ending"
			};
		}
		case "reopen": return {
			...state,
			scene: "desk",
			decision: null,
			ending: null
		};
		default: return state;
	}
}
function judge(state, decision) {
	const cue = linked(state, "cue-press");
	const extra = linked(state, "count") || linked(state, "clause-nia");
	const overreach = accused(state);
	if (decision === "witness") {
		if (hasFlag(state, "promise") && state.trust >= 2 && !hasFlag(state, "context-dumped") && !hasFlag(state, "spent-name") && !overreach) return "witnesses";
		return "refused";
	}
	if (decision === "seal") return "sealed";
	if (decision === "publish-all" || decision === "name-aureus") return "spectacle";
	if (overreach) return "spectacle";
	if (cue && extra) return "verified";
	return "unanswered";
}
function evidenceOf(state) {
	const f = (id) => hasFlag(state, id);
	const items = [];
	if (f("invitation-read")) items.push({
		id: "inv",
		title: "Invitation, face",
		detail: "Twelve seats. The storm described as part of the program. Departure assigned to Harbor Control.",
		rank: "verified"
	});
	if (f("clause")) items.push({
		id: "clause",
		title: "Hidden clause",
		detail: "Perpetual license to mirror a likeness. No recording except on AUREUS devices. Departure is not the guest's to choose.",
		rank: "verified"
	});
	if (f("cue")) items.push({
		id: "cue",
		title: "East booth cue sheet",
		detail: "Cue 4, False Thunder, array east, manual confirm. Initial K. Time 19:41.",
		rank: "verified"
	});
	if (f("press")) items.push({
		id: "press",
		title: "Press line filed with the slate",
		detail: "Calls the event unforecast. Says weather was not part of the rehearsed program.",
		rank: "verified"
	});
	if (f("rider-seen")) items.push({
		id: "rider",
		title: "Atmosphere rider",
		detail: "Mercury Vale: on site, not assigned to the switch, no cue authority. Presence is not guilt.",
		rank: "verified"
	});
	if (f("second-strike")) items.push({
		id: "second-strike",
		title: "Uncued strike",
		detail: "Array log, 19:41:40. A strike with no cue and a blank source. Thirty-eight seconds after Cue 4. The slate does not contain it.",
		rank: "disputed"
	});
	if (f("seal-twice")) items.push({
		id: "seal",
		title: "Wax, pressed twice",
		detail: "A trident, struck twice in the same seal. The mark does not say who held it. A symbol is not a signature.",
		rank: "unverified"
	});
	if (f("vip-badge")) items.push({
		id: "vip",
		title: "VIP badge",
		detail: "Pantheon. VIP. Issuer: AUREUS, the company that built the estate. Mara Voss founded it. The badge is not her signature, and it does not name the empty chair.",
		rank: "verified"
	});
	if (f("index-32")) items.push({
		id: "index-32",
		title: "Pencil count",
		detail: "Thirty-two, in another hand. The card still sets twelve seats. The harbor batch is a third count. Do not collapse them.",
		rank: "unverified"
	});
	if (f("interlock")) items.push({
		id: "interlock",
		title: "Interlock 4B",
		detail: "Bypass active on the east array. Tomas Reyes identified the bypass. The authorization field is empty.",
		rank: "verified"
	});
	if (f("stage-rider")) items.push({
		id: "stage-rider",
		title: "Stage rider, opening only",
		detail: "Performer of record for the programmed cue: Jaxon Storm. The rider stops there. It does not cover the uncued strike.",
		rank: "corroborated"
	});
	if (f("note")) items.push({
		id: "note",
		title: "Unsigned note",
		detail: "Claims one name was removed after the thunder, and that she asked for the edit. No signature.",
		rank: "unverified"
	});
	if (f("badges")) items.push({
		id: "badges",
		title: "Harbor badge batch",
		detail: "Printed 13. Verified feed 12. Found on an unlabeled drive, so the export's provenance is not clean.",
		rank: f("nia-count") ? "corroborated" : "disputed"
	});
	if (f("guest")) items.push({
		id: "guest",
		title: "Recovered guest record",
		detail: "Lior Voss, 17, travel companion. Removed from the feed at 19:42. Editor token N.CROSS. Reason field blank. The surname is not a finding about Mara Voss.",
		rank: f("nia-lior") || f("nia-named") ? "corroborated" : "disputed"
	});
	if (f("nia-clause")) items.push({
		id: "nia-clause",
		title: "Nia on the clause",
		detail: "Says she struck the mirror sentence and counsel restored it in small type.",
		rank: f("clause") ? "corroborated" : "disputed"
	});
	if (f("nia-edit")) items.push({
		id: "nia-edit",
		title: "Nia on the edit",
		detail: "Admits she requested a removal from the public cut. The admission does not, by itself, supply a motive.",
		rank: f("guest") ? "corroborated" : "disputed"
	});
	if ((f("nia-minor") || f("nia-named")) && !f("guest")) items.push({
		id: "nia-minor",
		title: "Nia on the thirteenth badge",
		detail: f("nia-named") ? "Confirms the recovered name belongs to a seventeen-year-old travel companion. She does not release it for publication." : "A plus-one, seventeen, badged as talent and pulled from the verified feed. She does not give you a name you do not already hold.",
		rank: "disputed"
	});
	return items;
}
function hasProgress(state) {
	return state.scene !== "seal" || state.flags.length > 0 || state.links.length > 0 || state.ending != null;
}
function nameKnown(state) {
	return hasFlag(state, "guest") || hasFlag(state, "nia-named");
}
function endingCopy(state) {
	const id = state.ending ?? "unanswered";
	const cue = linked(state, "cue-press");
	const count = linked(state, "count");
	const clause = linked(state, "clause-nia");
	const minute = attempt(state, "minute");
	const mercury = attempt(state, "mercury");
	const carried = [];
	const withheld = [
		"Who confirmed Cue 4. K. is an initial, not a person you identified.",
		"Whether Mercury authored anything. The rider is presence without cue authority.",
		"Whether 19:41 and 19:42 share a cause.",
		"That any guest understood the hidden clause."
	];
	if (hasFlag(state, "second-strike")) withheld.push("What produced the strike at 19:41:40. The array did not call it. Thirty-eight seconds after the cue, the source field is blank.");
	if (hasFlag(state, "stage-rider")) withheld.push("Any link between Jaxon Storm's programmed opening and the strike the array did not call. The rider does not make that link.");
	if (hasFlag(state, "interlock")) withheld.push("Who authorized the bypass of Interlock 4B. Tomas Reyes identified the bypass. He did not name a hand.");
	if (cue) carried.push("The release contradicts the cue sheet. The thunder was scheduled as Cue 4.");
	if (count) carried.push("Harbor printed thirteen badges. The verified feed kept twelve.");
	if (clause) carried.push("Nia's account that the mirror clause was contested matches the card in your hand.");
	if (minute?.correct) carried.push("You refused to treat the adjacent minutes as a single cause.");
	if (mercury?.correct) carried.push("You refused the charge that Mercury threw the switch.");
	if (hasFlag(state, "name-held")) carried.push("You told Nia the minor's name would not travel.");
	if (!cue) withheld.unshift("That the thunder was cued. You never logged the contradiction.");
	const known = nameKnown(state);
	if (id === "verified") return {
		kicker: "Case 001 · Closed",
		title: "The Verified Archive",
		epitaph: "A defensible account. The storm is still unexplained.",
		paragraphs: [
			cue ? "The east booth schedules Cue 4 — False Thunder — at 19:41, under the initial K. The release calls that same event unforecast and unrehearsed. Those sentences cannot both be true. That contradiction is the spine of what you filed." : "You filed a careful page.",
			count ? "Harbor's batch and the verified feed disagree by one badge. You logged the disagreement and did not promote it into a public name. Corroboration is not a warrant, and you treated it that way." : "You did not need the badge count to make the cue stand. The clause, contested on Nia's account and present in the card, went in beside the contradiction — as a document, not as invented consent.",
			"You did not prove who confirmed the cue, whether the island itself added anything to the array, or why a redaction sits one minute from the thunder. The file says so in plain language. Case 002 would have to answer the switch. This one only proves the public story cannot stand."
		],
		carried,
		withheld
	};
	if (id === "unanswered") {
		const thin = !cue;
		return {
			kicker: "Case 001 · Closed",
			title: "The Unanswered Thunder",
			epitaph: thin ? "Nothing false was added. Almost nothing true was nailed down." : "The mystery stays open because the records do.",
			paragraphs: thin ? [
				"You closed without a culprit, and without the contradiction that was sitting in the east booth. Refusing a lie kept the file clean. It did not give you a case.",
				"The invitation's promises, if you read them, are not yet a finding. An unsigned note is not testimony. A company named in a mood is not a hand on a switch.",
				"The summit remains what the cameras made of it. Your archive refuses to improve on them with invention — and also refuses, for now, to correct them."
			] : [
				"You proved the public story fails. The thunder was on a cue sheet. You did not prove a replacement story, and you refused to write one.",
				count ? "You had the badge discrepancy as well, but you did not attach it to a theory of the storm. The count stays a count." : "The guest list is still thinner than the cue. You left it there instead of borrowing certainty from an anonymous drive.",
				minute?.correct ? "You logged 19:41 and 19:42 as neighbors, not as a plot. That restraint is part of the finding." : "The initial K. remains an initial. Mercury's rider remains a rider. Anyone who wants a god or a culprit will have to bring a better page than yours."
			],
			carried,
			withheld
		};
	}
	if (id === "sealed") return {
		kicker: "Case 001 · Closed",
		title: "The Sealed Truth",
		epitaph: cue ? "Sources protected. The false release left as the only public story." : "The drawer closes on an unfinished count.",
		paragraphs: cue ? [
			"You could have shown that the public thunder was cued. You locked the drawer instead. Confidentiality held. The release is still the only account most people will ever have.",
			known ? "You also kept a seventeen-year-old's name off a headline. That part is care. The rest is delay. Care does not erase the decision to leave a false public record standing." : "If you were protecting a witness you had not yet found, say so honestly: you sealed a file that could already wound a press line, and you did it before the people in the records had a copy of their own.",
			"Nothing here is published. Nothing here is repaired. The island does not change because an investigator became careful at the last minute."
		] : [
			"You sealed a thin file. Little was exposed because little was established. That is caution. It is not yet a moral victory, and it is not a cover-up of a case you had actually built.",
			"The invitation can stay in the drawer until you know which sentence of it is the dangerous one. A seal is not a finding.",
			"When you open it again, the thunder will still be on camera, and the cue — if you have not read it — will still be in the booth."
		],
		carried,
		withheld
	};
	if (id === "witnesses") return {
		kicker: "Case 001 · Closed",
		title: "The Witnesses' Archive",
		epitaph: "The witnesses keep the pen.",
		paragraphs: [
			"Nia Cross accepted custody because you offered review before you offered an audience. She will not hold a spectacle. She will hold a record that already knows its own limits.",
			cue ? "What can be handed to the people inside it: the cue contradicts the release. The public thunder was scheduled. The hand on the confirm is not identified." : "You did not bring her the cue contradiction. Custody still holds — of the clause, the count, and her own words — but the false release is not yet in the packet she can use.",
			known ? "Lior Voss does not go out under your name. The badge discrepancy may. A minor's name is not the price of a correct count." : "No minor's name was yours to spend. What leaves, if anything leaves, leaves in the witnesses' phrasing, not in the phrasing that would travel farthest tonight.",
			"You are not the author of the summit. You are done being the only reader of the empty seat."
		],
		carried,
		withheld
	};
	if (id === "refused") {
		const reasons = [];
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
				"Nothing is published. Nothing is repaired. The records sit in your drawer, which is a kind of seal — only you did not choose it as an ethic. You arrived there because trust is not a button at the end."
			],
			carried,
			withheld
		};
	}
	const aureasVerdict = state.decision === "name-aureus";
	const pretendedLimited = state.decision === "limited";
	const paragraphs = [];
	if (pretendedLimited) {
		paragraphs.push("You called the filing limited and left a culprit in the margin. A careful title does not shrink a charge. Mercury, or the initial K., is still written as if the slate had identified a hand.");
		paragraphs.push(cue ? "The contradiction was real. Cue 4 against the release would have carried a limited file. The charge beside it is what readers will repeat." : "There was not even a logged contradiction underneath the charge. The file is a verdict with a modest heading.");
	} else if (aureasVerdict && cue) paragraphs.push("You held a real contradiction. The thunder was cued. You spent it to declare AUREUS guilty, as if a company were a hand on the switch and an initial were a person you had interviewed.");
	else if (aureasVerdict) paragraphs.push("You named a guilty party the booth never gave you. There is no logged contradiction in the file, and there is a verdict anyway. Readers will not know the difference unless they were in the room.");
	else paragraphs.push("You emptied the desk into public. A pile is not a finding. The loudest page will travel, and the caveat will not.");
	if (known && state.decision === "publish-all") paragraphs.push("That release includes Lior Voss, seventeen, a travel companion. The records that mention the name agree on one practical point: it was not meant to travel. You made it travel.");
	else if (hasFlag(state, "nia-minor") && state.decision === "publish-all") paragraphs.push("You told the public there was a seventeen-year-old on the badge list. You did not need the name to do the harm. A category can hunt as well as a headline.");
	if (hasFlag(state, "mercury-guilty")) paragraphs.push("You also named Mercury. The rider says on site, not assigned to the switch, no cue authority. Attention gathered around a charge the slate will not sign.");
	else if (hasFlag(state, "operator-blamed")) paragraphs.push("You printed K. as the operator. You have an initial on a slate and a willingness to stop there. That is a story. It is not an identification.");
	if (hasFlag(state, "context-dumped")) paragraphs.push("Earlier, you were ready to let the clause, or the anonymous accusation, stand as the whole account. The filing kept faith with that impatience.");
	if (paragraphs.length < 3) paragraphs.push("The summit will not correct you. Spectacle is not punished inside the story by a lightning strike. It is punished the quieter way: the archive cannot be shown to anyone who was there.");
	return {
		kicker: "Case 001 · Closed",
		title: "The Spectacle",
		epitaph: "Attention, bought with a sentence the evidence will not sign.",
		paragraphs,
		carried,
		withheld
	};
}
function limitedPreview(state) {
	const bits = [];
	if (linked(state, "cue-press")) bits.push("the release contradicts Cue 4");
	else bits.push("no proved contradiction about the thunder");
	if (linked(state, "count")) bits.push("the badge count disagrees with the feed");
	if (linked(state, "clause-nia")) bits.push("the mirror clause was contested, not consented in any way you can show");
	const tail = accused(state) ? "It cannot be limited while a culprit is still written in the margin." : "It would name no operator, no Mercury, and no minor.";
	return `A limited filing would state: ${bits.join("; ")}. ${tail}`;
}
function visibleLinks(state) {
	return LINK_SPECS.filter((spec) => spec.available(state.flags));
}
function sanitize(raw) {
	if (!raw || typeof raw !== "object") return null;
	const value = raw;
	if (value.version !== 1) return null;
	if (!value.scene || !SCENES.includes(value.scene)) return null;
	const links = Array.isArray(value.links) ? value.links.filter((item) => !!item && LINK_IDS.includes(item.id) && RELATIONS$1.includes(item.relation) && typeof item.correct === "boolean") : [];
	return {
		version: 1,
		scene: value.scene,
		overture: typeof value.overture === "number" ? value.overture : 0,
		hints: Boolean(value.hints),
		trust: typeof value.trust === "number" ? Math.max(0, Math.min(4, value.trust)) : 0,
		niaNode: typeof value.niaNode === "string" ? value.niaNode : "start",
		flags: Array.isArray(value.flags) ? value.flags.filter((item) => typeof item === "string") : [],
		links,
		decision: value.decision && DECISIONS.includes(value.decision) ? value.decision : null,
		ending: value.ending && ENDINGS.includes(value.ending) ? value.ending : null
	};
}
var SAVE_KEY = "pantheon-files-001-v1";
var CASE_NOTES = {
	"001": {
		mystery: "What does the invitation actually bind?",
		canon: true
	},
	"002": {
		mystery: "Which thunder was programmed, and which was not?",
		canon: true
	},
	"003": {
		mystery: "Why did the departure vessel return?",
		canon: true
	},
	"004": {
		mystery: "Which face is real when all of them are you?",
		canon: true
	},
	"005": {
		mystery: "What do the numbers conceal?",
		canon: true
	},
	"006": {
		mystery: "Which complaints can be authenticated, and which must stay redacted?",
		canon: true
	},
	"007": {
		mystery: "Will you examine Nia's own corrections the way you examine everyone else's?",
		canon: true
	},
	"008": {
		mystery: "What was shared lawfully, and what was shared without consent?",
		canon: false
	},
	"009": {
		mystery: "What can you say about the screens without overclaiming?",
		canon: false
	},
	"010": {
		mystery: "Who determines guilt, and who is only a satisfying name?",
		canon: false
	},
	"011": {
		mystery: "What must be preserved once the agencies arrive?",
		canon: false
	},
	"012": {
		mystery: "What does the final archive still refuse to send?",
		canon: false
	}
};
var DECISION_COPY = [
	{
		id: "limited",
		title: "File only what you can defend",
		detail: "Contradictions you logged. Nothing you merely suspect. No minor's name, no culprit the slate did not identify."
	},
	{
		id: "witness",
		title: "Offer custody to the witnesses",
		detail: "Nia Cross keeps the pen. She will refuse a spectacle, a broken promise, or a file that still names a culprit."
	},
	{
		id: "seal",
		title: "Seal the drawer",
		detail: "Nothing is published. The public story — true or false — remains the only story most people will have."
	},
	{
		id: "name-aureus",
		title: "Name AUREUS responsible",
		detail: "A company is not a hand on a switch. This filing says it was."
	},
	{
		id: "publish-all",
		title: "Publish the whole desk",
		detail: "Every recovered page, including whatever was not meant to travel."
	}
];
var DECISION_LABEL = {
	limited: "Filed only what the evidence supports",
	witness: "Offered custody to the witnesses",
	seal: "Sealed the drawer",
	"name-aureus": "Named AUREUS responsible",
	"publish-all": "Published the whole desk"
};
var RANK_LABEL = {
	verified: "Verified",
	corroborated: "Corroborated",
	disputed: "Disputed",
	unverified: "Unverified"
};
var SCENE_TITLE = {
	seal: "The seal",
	overture: "Asterion",
	desk: "Case file 001",
	invitation: "The invitation",
	booth: "The east booth",
	drive: "The unlabeled drive",
	nia: "Nia Cross",
	board: "Deduction board",
	file: "Close the file",
	ending: "The filing"
};
function invitationStatus(state) {
	if (hasFlag(state, "clause") && hasFlag(state, "seal-twice")) return "Clause found. Seal pressed twice.";
	if (hasFlag(state, "clause")) return "Something was hidden in the margin";
	if (hasFlag(state, "invitation-read")) return "The face only";
	return "Unread";
}
function boothStatus(state) {
	const bits = [];
	if (hasFlag(state, "cue") && hasFlag(state, "press")) bits.push("Slate against the release");
	else if (hasFlag(state, "cue") || hasFlag(state, "press")) bits.push("Partial");
	if (hasFlag(state, "rider-seen")) bits.push("a rider");
	if (hasFlag(state, "second-strike")) bits.push("a strike with no cue");
	if (bits.length === 0) return "Unopened";
	return bits.join(" · ");
}
function driveStatus(state) {
	const n = [
		"note",
		"badges",
		"guest"
	].filter((id) => hasFlag(state, id)).length;
	if (n === 0) return "Sealed";
	if (n === 3) return "Three files recovered";
	return `${n} of 3 recovered`;
}
function handList(state) {
	const items = [];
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
function obligations(state) {
	const lines = [];
	if (hasFlag(state, "promise")) lines.push("Nia reviews anything you file about her, the clause, or the redaction.");
	if (hasFlag(state, "name-held")) lines.push("You told her the minor's name would not travel.");
	if (hasFlag(state, "context-kept")) lines.push("The clause will not be printed as if it were consent.");
	if (hasFlag(state, "held-count")) lines.push("You said you would hold the count and not hunt a name.");
	if (hasFlag(state, "no-name-k")) lines.push("You told her you would not turn the initial K. into a person.");
	if (hasFlag(state, "context-dumped")) lines.push("You treated a single sentence as the whole story.");
	if (hasFlag(state, "spent-name")) lines.push("You used a minor's name as a key.");
	return lines;
}
function chargeLines(state) {
	const lines = [];
	if (hasFlag(state, "mercury-guilty")) lines.push("Mercury is charged with the switch.");
	if (hasFlag(state, "operator-blamed")) lines.push("The initial K. is written as the operator.");
	return lines;
}
function theoryCounts(state) {
	const visible = visibleLinks(state);
	const correct = visible.filter((spec) => linked(state, spec.id)).length;
	const open = visible.filter((spec) => {
		const made = attempt(state, spec.id);
		return made && !made.correct;
	}).length;
	return {
		visible: visible.length,
		correct,
		open
	};
}
function marginNote(state) {
	if (!state.hints) return null;
	switch (state.scene) {
		case "desk": return "Three sources sit on this desk: the card, the east booth, and an unlabeled drive. Nia answers what you can point to. She will not invent the rest. The board is where two records become a finding — or fail to.";
		case "invitation": return hasFlag(state, "clause") ? "You have the clause. It is a license, not a confession, and not proof anyone read it. The wax is a symbol. Do not promote it into a name." : "The display line is the promise. Look where a guest would not: the margin, the wax, and any sentence that is not in the same ink.";
		case "booth": return "One line admits a cue. One line in the release says the weather was never rehearsed. What is folded under the slate is not the same as a confession. Read the array log for a time the cue sheet does not have.";
		case "drive": return "Count the badges before you trust the note. On the deleted record, three fragments belong together. One of them is in a different hand. Leave that one out. You do not have to recover a name at all.";
		case "nia": return hasFlag(state, "nia-closed") ? "She has stopped. Custody and further answers are no longer available from her." : "Offer review before you ask for a secret. Bring a record. Do not spend a minor's name to prove you found it. Do not ask her to turn an initial into a body.";
		case "board": return "Mark the relationship the two pages will actually bear. A theory you cannot support stays open — it will not carry a careful file. Adjacent minutes are not a cause. Presence is not a hand on a switch.";
		case "file": return accused(state) ? "A culprit is still in the margin. Calling the file limited will not shrink that charge. Withdraw it, or accept that the filing is a spectacle." : "The careful filing matches what you linked and refuses the rest. Naming AUREUS, or emptying the desk into public, spends the contradiction on a story the records will not sign.";
		case "ending": return "What carries is what you proved. What is withheld is the part a later file would still have to earn.";
		default: return null;
	}
}
function archiveCases() {
	return CASES.map((item) => ({
		...item,
		mystery: CASE_NOTES[item.id]?.mystery ?? "",
		canon: CASE_NOTES[item.id]?.canon ?? false
	}));
}
function nameAtRisk(state) {
	return hasFlag(state, "guest") || hasFlag(state, "nia-minor") || hasFlag(state, "nia-named");
}
function evidenceCount(state) {
	return evidenceOf(state).length;
}
var Ctx = (0, import_react.createContext)(null);
function GameProvider({ children }) {
	const [state, setState] = (0, import_react.useState)(initialState);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(SAVE_KEY);
			if (raw) {
				const parsed = sanitize(JSON.parse(raw));
				if (parsed) setState(parsed);
			}
		} catch {}
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		localStorage.setItem(SAVE_KEY, JSON.stringify(state));
	}, [state, ready]);
	const dispatch = (action) => setState((prev) => reduce(prev, action));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value: {
			state,
			ready,
			dispatch
		},
		children
	});
}
function useGame() {
	const value = (0, import_react.useContext)(Ctx);
	if (!value) throw new Error("useGame must be used inside GameProvider");
	return value;
}
function Laurel({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 64 68",
		className,
		"aria-hidden": "true",
		children: [
			[
				32,
				16,
				-80
			],
			[
				23,
				24,
				-55
			],
			[
				18,
				34,
				-32
			],
			[
				18,
				45,
				-8
			],
			[
				23,
				54,
				18
			],
			[
				32,
				16,
				80
			],
			[
				41,
				24,
				55
			],
			[
				46,
				34,
				32
			],
			[
				46,
				45,
				8
			],
			[
				41,
				54,
				-18
			]
		].map(([x, y, rotate], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
			cx: x,
			cy: y,
			rx: "3.4",
			ry: "8",
			transform: `rotate(${rotate} ${x} ${y})`,
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.1"
		}, index))
	});
}
function FileHead({ file, title, theme }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-xs tracking-[0.28em] text-gold uppercase",
			children: ["Case file ", file]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-display text-5xl leading-none text-cream",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-xs tracking-[0.22em] text-mist uppercase",
			children: theme
		})
	] });
}
function Kicker({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-xs font-medium tracking-[0.22em] text-gold uppercase",
		children
	});
}
function Rule() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "hairline my-6" });
}
function Paper({ children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: clsx("border border-gold-dim/80 bg-paper px-5 py-6 text-ink-on-paper shadow-[0_22px_50px_rgba(0,0,0,0.45)]", className),
		children
	});
}
function ActionButton({ children, onClick, tone = "gold", disabled, pressed, type = "button" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		onClick,
		disabled,
		"aria-pressed": pressed,
		className: clsx("min-h-11 w-full border px-4 py-3 text-left text-sm font-medium transition-colors duration-200", "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold", "disabled:cursor-not-allowed disabled:opacity-40", tone === "gold" && "border-gold-dim text-cream hover:border-gold hover:bg-raised", tone === "quiet" && "border-line text-mist hover:border-gold-dim hover:text-cream", tone === "wine" && "border-wine bg-wine text-cream hover:bg-wine/80", tone === "paper" && "border-ink-on-paper/20 bg-cream text-ink-on-paper hover:bg-paper focus-visible:outline-ink-on-paper", pressed && tone !== "wine" && "border-gold bg-raised text-cream"),
		children
	});
}
function RankMark({ rank }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: clsx("inline-flex shrink-0 items-center px-2 py-1 text-xs font-semibold tracking-[0.14em] uppercase", {
			verified: "border border-gold text-gold",
			corroborated: "border border-cream text-cream",
			disputed: "bg-wine text-cream",
			unverified: "bg-wine text-cream"
		}[rank]),
		children: RANK_LABEL[rank]
	});
}
function Margin() {
	const { state } = useGame();
	const note = marginNote(state);
	if (!note) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "mb-6 border-l-2 border-gold bg-raised px-4 py-3 text-sm text-cream",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-1 text-xs font-medium tracking-[0.18em] text-gold uppercase",
			children: "Margin note"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: note })]
	});
}
function ChargeBanner() {
	const { state, dispatch } = useGame();
	const lines = chargeLines(state);
	if (!accused(state) || lines.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 border border-wine bg-raised px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-cream",
			children: [lines.join(" "), " A careful title will not shrink a charge the records do not identify."]
		}), state.scene !== "file" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => dispatch({
				type: "goto",
				scene: "file"
			}),
			className: "mt-3 min-h-11 text-sm font-medium text-gold",
			children: "Review the charge"
		}) : null]
	});
}
function BackToDesk() {
	const { dispatch } = useGame();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: () => dispatch({
			type: "goto",
			scene: "desk"
		}),
		className: "mb-5 min-h-11 text-sm font-medium tracking-wide text-gold",
		children: "← Return to the desk"
	});
}
function Casebook({ onNavigate }) {
	const { state, dispatch } = useGame();
	const evidence = evidenceOf(state);
	const theories = theoryCounts(state);
	const duties = obligations(state);
	const [confirm, setConfirm] = (0, import_react.useState)(false);
	const met = hasFlag(state, "met-nia") || hasFlag(state, "nia-closed") || state.trust > 0 || state.niaNode !== "start";
	const closed = hasFlag(state, "nia-closed");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6 pb-8 text-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-[0.2em] text-gold uppercase",
					children: "Contents"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 font-display text-3xl leading-none text-cream",
					children: "The volume"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 font-display text-lg text-mist italic",
					children: "Some evidence was never meant to survive the storm."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "grid grid-cols-3 gap-2 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border border-line px-2 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs tracking-wide text-mist uppercase",
							children: "Evidence"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-display text-2xl text-cream",
							children: evidence.length
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border border-line px-2 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs tracking-wide text-mist uppercase",
							children: "Proved"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-display text-2xl text-cream",
							children: theories.correct
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border border-line px-2 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs tracking-wide text-mist uppercase",
							children: "Open"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-display text-2xl text-cream",
							children: theories.open
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-xs font-medium tracking-[0.18em] text-mist uppercase",
				children: "Evidence"
			}), evidence.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-mist",
				children: "Nothing entered. A dialogue choice will not invent a record."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-col gap-3",
				children: evidence.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border-b border-line pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium text-cream",
							children: item.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankMark, { rank: item.rank })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-mist",
						children: item.detail
					})]
				}, item.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs font-medium tracking-[0.18em] text-mist uppercase",
					children: "Witness"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-cream",
					children: "Nia Cross"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-mist",
					children: met ? trustLabel(state.trust, closed) : "Not yet questioned"
				})
			] }),
			duties.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-xs font-medium tracking-[0.18em] text-mist uppercase",
				children: "What you owe"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 flex flex-col gap-2",
				children: duties.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-cream",
					children: line
				}, line))
			})] }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-xs font-medium tracking-[0.18em] text-mist uppercase",
				children: "Case files"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "mt-3 flex flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-b border-line py-2.5 text-mist",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mr-2 text-gold",
							children: "I"
						}), "Foreword — What Remains"]
					}),
					archiveCases().map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-b border-line py-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: item.open ? "text-cream" : "text-mist",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mr-2 text-gold",
											children: item.numeral
										}),
										item.id,
										" — ",
										item.title
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "shrink-0 text-xs tracking-wide text-mist uppercase",
									children: item.open ? "Open" : "Sealed"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-mist",
								children: item.theme
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-mist",
								children: item.mystery
							}),
							!item.canon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-mist",
								children: "Companion proposal. Not yet cleared against the novel."
							}) : null
						]
					}, item.id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-b border-line py-2.5 text-mist",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mr-2 text-gold",
								children: "XIV"
							}),
							"Appendix — Fragments",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 block",
								children: "Sealed with the later files."
							})
						]
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: confirm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-mist",
						children: "Begin again clears this desk, including the filing."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 border border-wine bg-wine px-3 text-cream",
						onClick: () => {
							dispatch({ type: "reset" });
							setConfirm(false);
							onNavigate?.();
						},
						children: "Clear the archive"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 text-mist",
						onClick: () => setConfirm(false),
						children: "Keep working"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 text-mist",
				onClick: () => setConfirm(true),
				children: "Begin again"
			}) })
		]
	});
}
var RELATIONS = [
	{
		id: "contradicts",
		label: "These contradict"
	},
	{
		id: "supports",
		label: "This supports that"
	},
	{
		id: "insufficient",
		label: "Insufficient"
	}
];
function Board() {
	const { state, dispatch } = useGame();
	const specs = visibleLinks(state);
	const hidden = LINK_SPECS.length - specs.length;
	function mark(id, relation) {
		dispatch({
			type: "link",
			id,
			relation
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackToDesk, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Deduction" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl text-cream",
				children: "The board"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-mist",
				children: "A theory becomes a finding only when the two pages will bear it. Otherwise it stays open, and a careful file will not carry it."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Margin, {}),
			specs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 border border-line px-4 py-5 text-sm text-mist",
				children: "Nothing can be set beside anything else yet. Enter at least two records that speak to the same fact."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex flex-col gap-5",
				children: specs.map((spec) => {
					const made = attempt(state, spec.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "border border-line bg-panel px-4 py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl text-cream",
								children: spec.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-cream",
								children: spec.left
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-mist",
								children: spec.right
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex flex-col gap-2",
								children: RELATIONS.map((relation) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
									pressed: made?.relation === relation.id,
									onClick: () => mark(spec.id, relation.id),
									children: relation.label
								}, relation.id))
							}),
							made ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm " + (made.correct ? "text-gold" : "text-cream"),
								role: "status",
								children: made.correct ? spec.success : spec.failure
							}) : null
						]
					}, spec.id);
				})
			}),
			state.hints && hidden > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-mist",
				children: [
					hidden,
					" ",
					hidden === 1 ? "pairing stays" : "pairings stay",
					" unavailable until the records exist."
				]
			}) : null
		]
	});
}
var LOG = [
	{
		id: "lamps",
		text: "18:02 — lamp check, east terrace, clear."
	},
	{
		id: "house",
		text: "19:40 — house lights, hold."
	},
	{
		id: "called",
		text: "19:41:02 — CUE 4 — confirm — K."
	},
	{
		id: "ghost",
		text: "19:41:40 — STRIKE — no cue — source ____"
	}
];
function Booth() {
	const { state, dispatch } = useGame();
	const [cueId, setCueId] = (0, import_react.useState)(null);
	const [pressId, setPressId] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)(null);
	const [held, setHeld] = (0, import_react.useState)(false);
	const [slip, setSlip] = (0, import_react.useState)(hasFlag(state, "rider-seen"));
	const [logNote, setLogNote] = (0, import_react.useState)(null);
	const lines = slip ? CUE_LINES : CUE_LINES.filter((line) => line.id !== "c");
	function compare() {
		if (!cueId || !pressId) return;
		const result = pairFeedback(cueId, pressId);
		setHeld(result.ok);
		setNote(result.text);
		if (result.ok) dispatch({
			type: "add",
			flags: ["cue", "press"]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackToDesk, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Exhibit 1-B · East booth" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs tracking-[0.16em] text-gold uppercase",
				children: "Recovered record"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl text-cream",
				children: "False thunder"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-mist",
				children: "The public saw weather. The booth kept paper. Set one line from the slate against one line from the release. Then look at what the slate did not schedule."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Margin, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-col gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs tracking-[0.18em] text-ink-on-paper uppercase",
							children: "Cue slate · array east"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 flex flex-col gap-2",
							children: lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": cueId === line.id,
								onClick: () => setCueId(line.id),
								className: "min-h-11 w-full border px-3 py-2 text-left text-sm " + (cueId === line.id ? "border-ink-on-paper bg-cream" : "border-ink-on-paper/15 hover:border-ink-on-paper/50"),
								children: line.text
							}) }, line.id))
						}),
						!slip ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSlip(true),
							className: "mt-4 min-h-11 w-full border border-dashed border-ink-on-paper/40 px-3 py-2 text-left text-sm",
							children: "A line is folded under the slate. Lift it."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
								tone: "paper",
								disabled: hasFlag(state, "rider-seen"),
								onClick: () => dispatch({
									type: "add",
									flags: ["rider-seen"]
								}),
								children: hasFlag(state, "rider-seen") ? "Rider entered" : "Enter the folded line"
							})
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs tracking-[0.18em] text-ink-on-paper uppercase",
						children: "What was released"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 flex flex-col gap-2",
						children: PRESS_LINES.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": pressId === line.id,
							onClick: () => setPressId(line.id),
							className: "min-h-11 w-full border px-3 py-2 text-left text-sm " + (pressId === line.id ? "border-ink-on-paper bg-cream" : "border-ink-on-paper/15 hover:border-ink-on-paper/50"),
							children: line.text
						}) }, line.id))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs tracking-[0.18em] text-ink-on-paper uppercase",
							children: "Array log · not for release"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 flex flex-col gap-2",
							children: LOG.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									if (line.id === "ghost") {
										dispatch({
											type: "add",
											flags: ["second-strike"]
										});
										setLogNote("The array recorded a strike it did not fire. Thirty-eight seconds after the programmed cue. The opening can be a stage effect. This line is not that effect. Do not give it the program's author.");
									} else setLogNote("That line is maintenance. It does not argue with the slate, and it does not explain the terrace.");
								},
								className: "min-h-11 w-full border px-3 py-2 text-left text-sm " + (line.id === "ghost" && hasFlag(state, "second-strike") ? "border-ink-on-paper bg-cream" : "border-ink-on-paper/15"),
								children: line.text
							}) }, line.id))
						}),
						logNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm",
							children: logNote
						}) : null
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border border-gold-dim bg-[#100e0c] px-4 py-4 text-gold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-[0.18em] uppercase",
								children: "Safety panel · east array"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => dispatch({
									type: "add",
									flags: ["interlock"]
								}),
								className: "mt-3 min-h-11 w-full border border-gold px-3 py-3 text-left font-display text-xl",
								children: "INTERLOCK 4B — BYPASS ACTIVE"
							}),
							hasFlag(state, "interlock") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-cream",
								children: "Tomas Reyes identified the bypass. He will not supply the authorization. The log’s last field is blank. A safety fact is not a name."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-mist",
								children: "The panel is still lit. Read it before you decide what it proves."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs tracking-[0.18em] uppercase",
							children: "Stage rider · opening only"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => dispatch({
								type: "add",
								flags: ["stage-rider"]
							}),
							className: "mt-3 min-h-11 w-full border border-ink-on-paper/20 px-3 py-2 text-left text-sm",
							children: "Amphitheater program. Performer of record: J. Storm. Covers the programmed cue. Does not cover an uncued strike."
						}),
						hasFlag(state, "stage-rider") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm",
							children: "The record you can defend says Jaxon Storm stages the opening. It does not say he authored what the array did not call. Do not stretch the rider past its last sentence."
						}) : null
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
					tone: "paper",
					disabled: !cueId || !pressId,
					onClick: compare,
					children: "Compare the two lines"
				})
			}),
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm " + (held ? "text-gold" : "text-cream"),
				role: "status",
				children: note
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
					disabled: hasFlag(state, "cue"),
					onClick: () => dispatch({
						type: "add",
						flags: ["cue"]
					}),
					children: hasFlag(state, "cue") ? "Cue sheet entered" : "Enter the cue sheet"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
					disabled: hasFlag(state, "press"),
					onClick: () => dispatch({
						type: "add",
						flags: ["press"]
					}),
					children: hasFlag(state, "press") ? "Release entered" : "Enter the release"
				})]
			})
		]
	});
}
function Desk() {
	const { state, dispatch } = useGame();
	const theories = theoryCounts(state);
	const met = hasFlag(state, "met-nia") || state.trust > 0 || state.niaNode !== "start" || hasFlag(state, "nia-closed");
	const nia = hasFlag(state, "nia-closed") ? "Will not continue" : met ? trustLabel(state.trust, false) : "Not yet questioned";
	const rows = [
		{
			index: "01",
			title: "Exhibit 1-A · The invitation",
			body: "Card, badge, and two photographs that name no one.",
			status: invitationStatus(state),
			scene: "invitation"
		},
		{
			index: "02",
			title: "Exhibit 1-B · East booth",
			body: "What the terrace called weather, and what the booth wrote down.",
			status: boothStatus(state),
			scene: "booth"
		},
		{
			index: "03",
			title: "Exhibit 1-C · Unlabeled drive",
			body: "No label. Left where an investigator would look first.",
			status: driveStatus(state),
			scene: "drive"
		},
		{
			index: "04",
			title: "Nia Cross",
			body: "The editor who will still speak. She answers what you can point to.",
			status: nia,
			scene: "nia",
			flag: "met-nia"
		},
		{
			index: "05",
			title: "Deduction board",
			body: "Set two records side by side. Unsupported theories stay open.",
			status: theories.visible === 0 ? "Waiting on records" : `${theories.correct} proved · ${theories.open} open`,
			scene: "board"
		},
		{
			index: "06",
			title: "Close the file",
			body: "Sign only the sentences you are willing to defend.",
			status: state.ending ? "A filing exists" : "Unfiled",
			scene: "file"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileHead, {
				file: "001",
				title: "The Invitation",
				theme: "Access. Influence. Obligation."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-mist",
				children: "A post-incident desk. The estate above you is marble, smoked glass, and camera rails set over older stone. Public rooms were watched. The service routes go down, toward an archive that predates AUREUS. The temple ruin was there before the company. Start with what constrained people. Do not start with a god."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Margin, {}),
			hasFlag(state, "second-strike") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 border-l-2 border-gold-dim pl-4 text-sm text-cream",
				children: "Something struck the east terrace that the cue sheet did not call. The file does not have a name for it. Do not borrow one."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChargeBanner, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 border-t border-line",
				children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						if (row.flag && !hasFlag(state, row.flag)) dispatch({
							type: "add",
							flags: [row.flag]
						});
						dispatch({
							type: "goto",
							scene: row.scene
						});
					},
					className: "flex w-full flex-col gap-1 border-b border-line py-4 text-left transition-colors duration-200 hover:bg-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-baseline justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-3xl text-cream",
								children: row.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs tracking-[0.18em] text-gold uppercase",
								children: row.index
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-mist",
							children: row.body
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-gold",
							children: row.status
						})
					]
				}, row.index))
			})
		]
	});
}
var FEED = [
	"A.V.",
	"D.M.",
	"—",
	"N.C.",
	"S.Q.",
	"R.L.",
	"P.O.",
	"J.H.",
	"C.E.",
	"T.I.",
	"Y.K.",
	"F.N."
];
var SHARDS = [
	{
		id: "name",
		text: "LIOR VOSS · travel companion · not talent"
	},
	{
		id: "age",
		text: "17 · taken off the verified feed at 19:42"
	},
	{
		id: "token",
		text: "editor token N.CROSS · reason field blank"
	},
	{
		id: "plant",
		text: "MERCURY VALE ordered the deletion"
	}
];
var TRUE_SET = [
	"name",
	"age",
	"token"
];
function Drive() {
	const { state, dispatch } = useGame();
	const [openNote, setOpenNote] = (0, import_react.useState)(hasFlag(state, "note"));
	const [openBatch, setOpenBatch] = (0, import_react.useState)(hasFlag(state, "badges"));
	const [picked, setPicked] = (0, import_react.useState)([]);
	const [rebuild, setRebuild] = (0, import_react.useState)(null);
	const note = hasFlag(state, "note");
	const badges = hasFlag(state, "badges");
	const guest = hasFlag(state, "guest");
	function toggle(id) {
		setPicked((current) => {
			if (current.includes(id)) return current.filter((item) => item !== id);
			if (current.length >= 3) return current;
			return [...current, id];
		});
		setRebuild(null);
	}
	function closeRecord() {
		if (picked.length !== 3) {
			setRebuild("Three fragments close a record. Fewer than that is still a ruin.");
			return;
		}
		const planted = picked.includes("plant");
		const match = TRUE_SET.every((id) => picked.includes(id));
		if (planted) {
			setRebuild("That sentence is not in the same hand as the others. The drive will not corroborate it. Someone wanted Mercury Vale in the blank.");
			return;
		}
		if (!match) {
			setRebuild("These three do not close. A piece is missing, or one of them does not belong to the deletion.");
			return;
		}
		dispatch({
			type: "add",
			flags: ["guest"]
		});
		setRebuild(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackToDesk, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Exhibit 1-C · Unlabeled drive" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs tracking-[0.16em] text-gold uppercase",
				children: "Recovered, then reconstructed where the file was broken"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl text-cream",
				children: "Left where you would look"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-mist",
				children: "No owner. The note is newer than the export. That is not the same as true. The deleted record is in pieces, and one of the pieces was added later."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Margin, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-col gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "w-full text-left",
							onClick: () => setOpenNote(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xs tracking-[0.16em] uppercase",
								children: "NOTE_UNSIGNED.txt"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-ink-on-paper/70",
								children: openNote ? "Modified after the export. No author field." : "A file sitting on top of the others."
							})]
						}),
						openNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed",
							children: "One name came off the feed after the thunder. She asked for the edit. I’m not signing this."
						}) : null,
						openNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
								tone: "paper",
								disabled: note,
								onClick: () => dispatch({
									type: "add",
									flags: ["note"]
								}),
								children: note ? "Entered as unverified" : "Enter the note, unsigned"
							})
						}) : null
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "w-full text-left",
							onClick: () => setOpenBatch(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xs tracking-[0.16em] uppercase",
								children: "Harbor print · verified feed"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-ink-on-paper/70",
								children: openBatch ? "Two lists. They are not the same length." : "A spreadsheet. No owner."
							})]
						}),
						openBatch ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-xs tracking-[0.14em] uppercase",
								children: "Badges printed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
								className: "mt-2 grid grid-cols-4 gap-2 text-sm",
								children: [FEED.map((mark, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "border border-ink-on-paper/20 px-2 py-1",
									children: [
										String(index + 1).padStart(2, "0"),
										" ",
										mark
									]
								}, mark + index)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "border border-ink-on-paper px-2 py-1",
									children: "13 blank"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-xs tracking-[0.14em] uppercase",
								children: "Verified feed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm",
								children: "Twelve rows. The blank badge is not among them."
							})
						] }) : null,
						openBatch ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
								tone: "paper",
								disabled: badges,
								onClick: () => dispatch({
									type: "add",
									flags: ["badges"]
								}),
								children: badges ? "The disagreement is entered" : "Enter the disagreement in the count"
							})
						}) : null
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs tracking-[0.16em] uppercase",
						children: "Guest record · deleted"
					}), guest ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed",
						children: "Lior Voss, 17, travel companion. Removed from the feed at 19:42. Editor token N.CROSS. Reason field blank. Mara Voss founded AUREUS. This record does not say the surname is the same fact. The fragment that named Mercury Vale would not sit in the file."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-ink-on-paper/70",
							children: "Choose the three fragments that were written together. Recovering a name puts it in your archive. It does not give you permission to spend it."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 flex flex-col gap-2",
							children: SHARDS.map((shard) => {
								const on = picked.includes(shard.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": on,
									onClick: () => toggle(shard.id),
									className: "min-h-11 w-full border px-3 py-2 text-left text-sm " + (on ? "border-ink-on-paper bg-cream" : "border-ink-on-paper/20"),
									children: shard.text
								}) }, shard.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
								tone: "paper",
								onClick: closeRecord,
								children: "Close the record"
							})
						}),
						rebuild ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm",
							children: rebuild
						}) : null
					] })] })
				]
			})
		]
	});
}
function Ending() {
	const { state, dispatch } = useGame();
	const copy = endingCopy(state);
	const evidence = evidenceOf(state);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: copy.kicker }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-5xl leading-none text-cream",
				children: copy.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 font-display text-2xl text-gold italic",
				children: copy.epitaph
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Margin, {}),
			state.decision ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm tracking-wide text-mist uppercase",
				children: DECISION_LABEL[state.decision]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex flex-col gap-4",
				children: copy.paragraphs.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-cream",
					children: paragraph
				}, paragraph))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "border border-line px-4 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs tracking-[0.16em] text-gold uppercase",
						children: "Will carry"
					}), copy.carried.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-mist",
						children: "Nothing you logged will carry as a finding."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 flex flex-col gap-2 text-sm text-cream",
						children: copy.carried.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, line))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "border border-line px-4 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs tracking-[0.16em] text-mist uppercase",
						children: "Will not carry"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 flex flex-col gap-2 text-sm text-mist",
						children: copy.withheld.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, line))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-sm text-mist",
				children: [
					"Evidence in the drawer: ",
					evidence.length,
					". Cases 002 through 012 stay sealed. They would have to answer to this filing."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
					tone: "paper",
					onClick: () => dispatch({ type: "reopen" }),
					children: "Reopen the drawer"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
					tone: "quiet",
					onClick: () => dispatch({ type: "reset" }),
					children: "Begin again from the seal"
				})]
			})
		]
	});
}
function FileScene() {
	const { state, dispatch } = useGame();
	const [pending, setPending] = (0, import_react.useState)(null);
	const theories = theoryCounts(state);
	const count = evidenceCount(state);
	const rider = hasFlag(state, "rider-seen");
	const cue = hasFlag(state, "cue");
	const choice = DECISION_COPY.find((item) => item.id === pending);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackToDesk, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "The filing" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl text-cream",
				children: "What you will sign"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-mist",
				children: [
					count,
					" records entered. ",
					theories.correct,
					" theories will carry. ",
					theories.open,
					" remain open and will not."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Margin, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChargeBanner, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
				className: "mt-2 border-l-2 border-gold-dim pl-4 text-sm text-cream",
				children: limitedPreview(state)
			}),
			rider ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-xs font-medium tracking-[0.16em] text-mist uppercase",
					children: "Mercury"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
						pressed: hasFlag(state, "mercury-presence"),
						onClick: () => dispatch({
							type: "stance",
							stance: "mercury-presence"
						}),
						children: "Presence only. The rider refuses authorship."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
						pressed: hasFlag(state, "mercury-guilty"),
						onClick: () => dispatch({
							type: "stance",
							stance: "mercury-guilty"
						}),
						children: "Charge Mercury with the switch."
					})]
				})]
			}) : null,
			cue ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-xs font-medium tracking-[0.16em] text-mist uppercase",
					children: "The initial K."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
						pressed: !hasFlag(state, "operator-blamed"),
						onClick: () => dispatch({
							type: "stance",
							stance: "operator-clear"
						}),
						children: "An initial. Not an identification."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
						pressed: hasFlag(state, "operator-blamed"),
						onClick: () => dispatch({
							type: "stance",
							stance: "operator-blamed"
						}),
						children: "Print K. as the operator."
					})]
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex flex-col gap-3",
				children: DECISION_COPY.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-pressed": pending === item.id,
					onClick: () => setPending(item.id),
					className: "min-h-11 border px-4 py-3 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold " + (pending === item.id ? "border-gold bg-raised" : "border-line hover:border-gold-dim"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-medium text-cream",
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-mist",
						children: item.detail
					})]
				}, item.id))
			}),
			choice ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 border border-gold-dim bg-panel px-4 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-cream",
						children: [
							"You are about to sign: ",
							choice.title,
							". This filing can be reopened, but the record of it remains what you were willing to say."
						]
					}),
					choice.id === "publish-all" && nameAtRisk(state) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-cream",
						children: "The desk knows a seventeen-year-old was on that island. Publishing everything lets that travel."
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
							tone: "wine",
							onClick: () => dispatch({
								type: "decide",
								decision: choice.id
							}),
							children: "Sign and close the file"
						})
					})
				]
			}) : null
		]
	});
}
function Invitation() {
	const { state, dispatch } = useGame();
	const face = hasFlag(state, "invitation-read");
	const clause = hasFlag(state, "clause");
	const seal = hasFlag(state, "seal-twice");
	const ink = hasFlag(state, "ink-wrong");
	const badge = hasFlag(state, "vip-badge");
	const index = hasFlag(state, "index-32");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackToDesk, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Exhibit 1-A · Invitation package" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs tracking-[0.16em] text-gold uppercase",
				children: "Recovered record"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl leading-none text-cream",
				children: "The invitation"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs tracking-[0.18em] text-mist uppercase",
				children: "Access. Influence. Obligation."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-mist",
				children: "A physical card, a badge, and two photographs that name no one. The package also holds a license set where a guest would not look. Touch what was meant to pass for ornament."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Margin, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				className: "relative mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": seal,
						onClick: () => dispatch({
							type: "add",
							flags: ["seal-twice"]
						}),
						className: "absolute top-4 right-4 flex size-14 items-center justify-center rounded-full border border-gold-dim text-xs tracking-widest text-ink-on-paper uppercase",
						children: "Wax"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Laurel, { className: "mx-auto size-16 text-ink-on-paper" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-xs tracking-[0.42em] text-ink-on-paper uppercase",
						children: "Pantheon"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-center text-xs tracking-[0.18em] text-ink-on-paper uppercase",
						children: "An exclusive summit for a select few"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => dispatch({
							type: "add",
							flags: ["invitation-read"]
						}),
						className: "mt-5 block w-full text-center font-display text-3xl leading-tight text-ink-on-paper italic",
						children: "You are invited to Asterion."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-center font-display text-xl text-ink-on-paper",
						children: "Twelve seats are set."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => dispatch({
							type: "add",
							flags: ["index-32", "invitation-read"]
						}),
						className: "mt-3 block w-full text-center text-sm text-ink-on-paper/80",
						children: index ? "Pencil, in another hand: index 32." : "A pencil mark in the corner. Too small to read at a glance."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => dispatch({
							type: "add",
							flags: ["invitation-read", "ink-wrong"]
						}),
						className: "mt-4 block w-full text-center font-display text-lg italic " + (ink ? "text-ink-on-paper underline decoration-gold-dim" : "text-ink-on-paper/80"),
						children: "The storm is part of the program."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-4 max-w-sm text-center text-sm leading-relaxed",
						children: "Departure, if you are permitted one, is assigned to Harbor Control. The lights will not blink."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": clause ? "Hidden clause" : "Inspect the margin",
						onClick: () => dispatch({
							type: "add",
							flags: ["clause", "invitation-read"]
						}),
						className: "mt-6 w-full border-t border-gold-dim pt-4 text-left",
						children: clause ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs tracking-[0.16em] uppercase",
							children: "Non-disclosure, set in the margin"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-2 block text-sm leading-relaxed",
							children: "Perpetual license to mirror a likeness. No recording except on AUREUS devices. Departure is not the guest’s to choose."
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-center tracking-[0.45em] text-ink-on-paper/45",
							children: "· · · · · · · ·"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid grid-cols-[7.5rem_1fr] gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-pressed": badge,
					onClick: () => dispatch({
						type: "add",
						flags: ["vip-badge"]
					}),
					className: "flex min-h-36 flex-col items-center justify-center border border-gold bg-[#1a120c] px-3 py-4 text-gold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Laurel, { className: "size-8" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-2 text-xs tracking-[0.28em] uppercase",
							children: "Pantheon"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-2xl",
							children: "VIP"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs tracking-[0.22em] uppercase",
							children: "Aureus"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col justify-center gap-2 border border-line px-4 py-3 text-sm text-mist",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Photograph, undated. A palace on a cliff. No caption on the back." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Photograph, undated. An aircraft on a private strip. No passenger list." })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-col gap-2 text-sm",
				role: "status",
				children: [
					face ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-gold",
						children: "The face is in the archive. An invitation. Twelve seats. Not a name for the chair."
					}) : null,
					index ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-cream",
						children: "The packet’s pencil count is thirty-two. The card still sets twelve seats. Both can be true. They are not the same claim, and neither is the badge batch."
					}) : null,
					ink ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-cream",
						children: "The storm line is a second ink. It was not printed with the card. That is not yet a hand you can name."
					}) : null,
					seal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-cream",
						children: "The wax is a trident, struck twice. A symbol will want to become Mercury Vale. The seal does not say who held it."
					}) : null,
					badge ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-gold",
						children: "The badge names AUREUS. Mara Voss founded the company. The badge is not her signature, and it is not a reason to treat the company as a hand on a switch."
					}) : null,
					clause ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-gold",
						children: "The margin is a license, not consent, and not proof any guest read it."
					}) : null
				]
			})
		]
	});
}
function Nia() {
	const { state, dispatch } = useGame();
	const top = (0, import_react.useRef)(null);
	const closed = hasFlag(state, "nia-closed");
	const node = NIA[state.niaNode] ?? NIA.start;
	const choices = node.choices.filter((choice) => choiceVisible(state, choice));
	const hand = handList(state);
	(0, import_react.useEffect)(() => {
		top.current?.scrollIntoView({ block: "start" });
	}, [state.niaNode]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: top,
		className: "mx-auto w-full max-w-xl scroll-mt-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackToDesk, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Witness" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl text-cream",
				children: "Nia Cross"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-gold",
				children: closed ? "Will not continue" : trustLabel(state.trust, false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Margin, {}),
			hand.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-mist",
				children: ["In hand: ", hand.join(" · ")]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-mist",
				children: "In hand: nothing you can point to."
			}),
			closed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 border border-line bg-panel px-5 py-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl text-cream italic",
					children: "She will not sit down again. You treated a sentence as the whole story, or you spent a name to force the rest."
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
					className: "border-l-2 border-gold pl-4 font-display text-2xl leading-snug text-cream italic",
					children: node.body
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-col gap-3",
					children: [choices.map((choice) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
						onClick: () => dispatch({
							type: "choice",
							choice
						}),
						children: choice.label
					}, `${choice.to}-${choice.label}`)), choices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
						onClick: () => dispatch({
							type: "goto",
							scene: "desk"
						}),
						children: "Return to the desk"
					}) : null]
				})]
			})
		]
	});
}
function Overture() {
	const { state, dispatch } = useGame();
	const beat = OVERTURE[Math.min(state.overture, OVERTURE.length - 1)] ?? OVERTURE[0];
	const last = state.overture >= OVERTURE.length - 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex min-h-dvh w-full max-w-xl flex-col justify-center py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Kicker, { children: [
				beat.kicker,
				" · ",
				Math.min(state.overture + 1, OVERTURE.length),
				" / ",
				OVERTURE.length
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 font-display text-3xl leading-snug font-medium text-cream sm:text-4xl",
				children: beat.text
			}),
			last ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-xs tracking-[0.2em] text-gold uppercase",
				children: "Nia Cross · Crosscheck archive note"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 max-w-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
					tone: "paper",
					onClick: () => dispatch({ type: "overture" }),
					children: last ? "Open Case File 001" : "Continue"
				})
			})
		]
	});
}
function Seal() {
	const { state, dispatch } = useGame();
	const resume = hasProgress(state);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center px-1 py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border border-gold-dim px-6 py-10 sm:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Laurel, { className: "mx-auto mb-6 size-16 text-gold" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-xs tracking-[0.32em] text-gold uppercase",
					children: "Evidence · Testimony · Consequences"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 text-center font-display text-5xl leading-none font-medium text-cream sm:text-6xl",
					children: "The Pantheon Files"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-sm tracking-wide text-mist",
					children: "A companion to The Thunder Algorithm"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rule, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-[0.22em] text-gold uppercase",
					children: "Case file 001"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-4xl text-cream",
					children: "The Invitation"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs tracking-[0.18em] text-mist uppercase",
					children: "Access. Influence. Obligation."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-base text-cream",
					children: "You were not on Asterion. You are the archivist of what survived it. Thirty-two creators came to the estate. This card sets fewer seats than that. The opening thunder was a program. What followed is not yet a verdict."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
						tone: "paper",
						onClick: () => dispatch({ type: "start" }),
						children: resume ? "Open a new reading" : "Open the volume"
					}), resume ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
						tone: "quiet",
						onClick: () => dispatch({
							type: "goto",
							scene: state.scene === "seal" ? "desk" : state.scene
						}),
						children: "Resume the investigation"
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-center font-display text-lg text-cream italic",
					children: "The island remembers. Can you prove what happened?"
				})
			]
		})
	});
}
function Opening() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-dvh items-center justify-center px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.22em] text-gold uppercase",
					children: "Confidential archive"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-4xl text-cream",
					children: "The Pantheon Files"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-mist",
					children: "Opening the volume…"
				})
			]
		})
	});
}
function Game() {
	const { state, ready, dispatch } = useGame();
	const [sheet, setSheet] = (0, import_react.useState)(false);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Opening, {});
	const cinematic = state.scene === "seal" || state.scene === "overture";
	const evidence = evidenceOf(state).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "volume min-h-dvh text-cream",
		children: cinematic ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "px-5 pb-24",
			children: state.scene === "seal" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Seal, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overture, {})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 border-b border-line bg-ink/95 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [state.scene !== "desk" && state.scene !== "ending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => dispatch({
								type: "goto",
								scene: "desk"
							}),
							className: "min-h-11 text-sm text-gold",
							children: "← Desk"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-[0.18em] text-gold uppercase",
							children: "The Pantheon Files"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate font-display text-xl text-cream",
							children: SCENE_TITLE[state.scene]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": state.hints,
							onClick: () => dispatch({ type: "hints" }),
							className: "min-h-11 border border-line px-3 text-sm text-cream",
							children: state.hints ? "Notes on" : "Margin notes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "min-h-11 border border-gold-dim px-3 text-sm text-gold lg:hidden",
							onClick: () => setSheet(true),
							children: ["Casebook ", evidence]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid w-full max-w-6xl lg:grid-cols-[minmax(0,1fr)_20rem]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "min-w-0 px-4 py-6 pb-24 sm:px-6",
					children: [
						state.scene === "desk" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Desk, {}),
						state.scene === "invitation" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Invitation, {}),
						state.scene === "booth" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Booth, {}),
						state.scene === "drive" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drive, {}),
						state.scene === "nia" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nia, {}),
						state.scene === "board" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Board, {}),
						state.scene === "file" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileScene, {}),
						state.scene === "ending" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ending, {})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
					className: "sticky top-16 hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-l border-line px-4 py-6 lg:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Casebook, {})
				})]
			}),
			sheet ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-40 lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "absolute inset-0 bg-ink/80",
					"aria-label": "Close casebook",
					onClick: () => setSheet(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto border-t border-gold-dim bg-panel px-4 pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-2 flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 px-2 text-sm text-gold",
							onClick: () => setSheet(false),
							children: "Close"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Casebook, { onNavigate: () => setSheet(false) })]
				})]
			}) : null
		] })
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Game, {}) });
}
//#endregion
export { Home as component };
