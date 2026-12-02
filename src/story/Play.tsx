import { useEffect, useRef, useState, type ReactNode } from "react";
import { Score } from "./score";
import { SCENES } from "./script";
import { TEN } from "./dossiers";
import { READINGS, readingById } from "./reading";

const FILMS = [
  { src: "/videos/ink.mp4", title: "The invitation rewrites itself", who: "The woman who stopped reading" },
  { src: "/videos/mirror.mp4", title: "The glass smiles first", who: "The man in the corridor" },
  { src: "/videos/chairs.mp4", title: "The chairs turn", who: "The woman in the hall" },
  { src: "/videos/door.mp4", title: "The corridor lengthens", who: "The man at the door" },
  { src: "/videos/sea.mp4", title: "The sea moves wrong", who: "The woman at the window" },
  { src: "/videos/candles.mp4", title: "The flames lean in", who: "The man in the study" },
];

const STILL: Record<string, string> = {
  title: "/scenes/arrival.jpg",
  trailer: "/scenes/arrival.jpg",
  hall: "/scenes/arrival.jpg",
  corridor: "/scenes/corridor.jpg",
  harbor: "/scenes/harbor.jpg",
  warning: "/scenes/guest.jpg",
  guest: "/scenes/guest.jpg",
  cliff: "/scenes/harbor.jpg",
};

function stillFor(scene: string) {
  return STILL[scene] ?? STILL.arrival;
}

function linesFor(scene: string) {
  if (["trailer", "hall", "corridor", "harbor", "guest", "warning"].includes(scene)) {
    return [`/voices/${scene}.mp3`];
  }
  if (scene === "cliff") return ["/voices/guest-reply.mp3"];
  return [];
}

function speakerFor(scene: string) {
  if (scene === "guest" || scene === "warning" || scene === "cliff") return "Guest 04";
  if (scene === "harbor") return "Guest 09";
  return "The night";
}

function Stage({
  still,
  children,
}: {
  still: string;
  children: ReactNode;
}) {
  return (
    <main className="relative min-h-dvh">
      <img src={still} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/20" />
      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-xl flex-col justify-end px-5 pt-24 pb-8">
        {children}
      </div>
    </main>
  );
}

const SAVE_KEY = "pantheon-story-v1";

type Save = {
  scene: string;
  name: string;
  flags: string[];
  muted: boolean;
  ending: null;
};

const empty: Save = { scene: "title", name: "", flags: [], muted: false, ending: null };

function load(): Save {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<Save>;
    if (!parsed || typeof parsed.scene !== "string") return empty;
    return {
      scene: parsed.scene,
      name: typeof parsed.name === "string" ? parsed.name : "",
      flags: Array.isArray(parsed.flags) ? parsed.flags.filter((item) => typeof item === "string") : [],
      muted: Boolean(parsed.muted),
      ending: null,
    };
  } catch {
    return empty;
  }
}

export function Play() {
  const [save, setSave] = useState<Save>(empty);
  const [ready, setReady] = useState(false);
  const [draft, setDraft] = useState("");
  const score = useRef<Score | null>(null);
  const voice = useRef<HTMLAudioElement | null>(null);
  if (!score.current) score.current = new Score();

  useEffect(() => {
    const stored = load();
    setSave(stored);
    setDraft(stored.name);
    if (stored.muted) score.current!.muted = true;
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  }, [save, ready]);

  useEffect(() => {
    const music = score.current;
    if (!music?.alive) return;
    if (save.scene === "show") music.staged();
    if (save.scene === "shock") music.shock();
  }, [save.scene]);

  function stopVoice() {
    if (!voice.current) return;
    voice.current.pause();
    voice.current = null;
  }

  function speak(scene: string, muted: boolean) {
    stopVoice();
    if (muted) return;
    const urls = linesFor(scene);
    if (!urls.length) return;
    const playAt = (index: number) => {
      const audio = new Audio(urls[index]);
      voice.current = audio;
      audio.onended = () => {
        if (voice.current === audio && index + 1 < urls.length) playAt(index + 1);
      };
      void audio.play().catch(() => {});
    };
    playAt(0);
  }

  function begin(scene: string, fresh: boolean) {
    void score.current?.start().catch(() => {});
    const next = {
      scene,
      name: draft.trim() || save.name,
      flags: fresh ? [] : save.flags,
      muted: save.muted,
      ending: null,
    };
    setSave(next);
    speak(scene, next.muted);
  }

  function choose(to: string, flag?: string) {
    const flags = flag && !save.flags.includes(flag) ? [...save.flags, flag] : save.flags;
    if (to === "title") {
      reset();
      return;
    }
    speak(to, save.muted);
    setSave({ ...save, scene: to, ending: null, flags });
  }

  function reset() {
    stopVoice();
    const next = { ...empty, muted: save.muted };
    setDraft("");
    setSave(next);
    localStorage.setItem(SAVE_KEY, JSON.stringify(next));
  }

  function toggleSound() {
    const music = score.current;
    if (!music) return;
    const apply = (muted: boolean) => {
      if (muted) stopVoice();
      setSave((prev) => ({ ...prev, muted }));
    };
    if (!music.alive) {
      void music.start().then(() => apply(music.toggleMute()));
      return;
    }
    apply(music.toggleMute());
  }

  if (!ready) {
    return (
      <div className="volume flex min-h-dvh items-center justify-center">
        <p className="text-xs tracking-[0.22em] text-gold uppercase">The island is listening</p>
      </div>
    );
  }

  return (
    <div className="volume min-h-dvh text-cream">
      <button
        type="button"
        onClick={toggleSound}
        className="fixed top-4 right-4 z-20 min-h-11 border border-gold-dim bg-ink/80 px-3 text-sm text-gold"
      >
        {save.muted ? "Sound off" : "Sound on"}
      </button>

      {save.scene === "title" ? (
        <Title
          draft={draft}
          setDraft={setDraft}
          resumed={load().scene !== "title" && load().scene !== "ending"}
          onStart={() => {
            void score.current?.start().catch(() => {});
            speak("hall", save.muted);
          }}
          onBegin={() => begin("reading", true)}
          onResume={() => begin(load().scene, false)}
          onWatch={() => setSave((prev) => ({ ...prev, scene: "films" }))}
          onTen={() => setSave((prev) => ({ ...prev, scene: "ten" }))}
        />
      ) : null}

      {save.scene === "films" ? <HouseFilms onBack={() => setSave((prev) => ({ ...prev, scene: "title" }))} /> : null}

      {save.scene === "ten" ? <TenBoard onBack={() => setSave((prev) => ({ ...prev, scene: "title" }))} /> : null}

      {save.scene === "reading" ? (
        <FirstReading
          onDone={(theme, why) => {
            const flags = [`reading-${theme}`, `why-${why}`];
            setSave((prev) => ({ ...prev, scene: "trailer", flags: [...prev.flags, ...flags] }));
            speak("trailer", save.muted);
          }}
        />
      ) : null}

      {save.scene !== "title" && save.scene !== "films" && save.scene !== "ten" && save.scene !== "reading" ? (
        <SceneView
          id={save.scene}
          flags={save.flags}
          onChoose={choose}
          onHear={() => speak(save.scene, save.muted)}
          onWrite={(text) => {
            const lower = text.toLowerCase();
            const flag = lower.includes("bell") || lower.includes("ledger") || lower.includes("counted")
              ? "warned-evidence"
              : lower.includes("did") || lower.includes("guilty") || lower.includes("confess")
                ? "warned-accuse"
                : lower.includes("don't know") || lower.includes("not sure") || lower.includes("afraid")
                  ? "warned-careful"
                  : "warned-other";
            choose("guest", flag);
          }}
        />
      ) : null}
    </div>
  );
}

function Title({
  draft,
  setDraft,
  resumed,
  onStart,
  onBegin,
  onResume,
  onWatch,
  onTen,
}: {
  draft: string;
  setDraft: (value: string) => void;
  resumed: boolean;
  onStart: () => void;
  onBegin: () => void;
  onResume: () => void;
  onWatch: () => void;
  onTen: () => void;
}) {
  const [started, setStarted] = useState(false);

  function start() {
    setStarted(true);
    onStart();
  }

  return (
    <Stage still={STILL.title}>
      <p className="text-xs tracking-[0.28em] text-gold uppercase">A supernatural mystery</p>
      <h1 className="mt-3 font-display text-5xl leading-none text-cream sm:text-6xl">The Pantheon Files</h1>
      <p className="mt-3 font-display text-2xl text-cream italic">Who is the eleventh place for?</p>
      {!started ? (
        <>
          <p className="mt-6 text-base text-mist">Eleven plates. Ten guests. A sealed envelope on the empty setting. Tap to begin.</p>
          <button
            type="button"
            onClick={start}
            className="mt-6 min-h-14 border border-gold bg-cream px-5 py-4 text-left text-lg font-medium text-ink"
          >
            Begin the night
          </button>
          <button
            type="button"
            onClick={onWatch}
            className="mt-3 min-h-11 border border-gold-dim bg-black/55 px-4 py-3 text-left text-base text-cream"
          >
            Watch the house
          </button>
          <button
            type="button"
            onClick={onTen}
            className="mt-3 min-h-11 border border-gold-dim bg-black/55 px-4 py-3 text-left text-base text-cream"
          >
            The ten invited
          </button>
          {resumed ? (
            <button type="button" onClick={onResume} className="mt-3 min-h-11 text-left text-sm text-gold">
              Resume where the night left you
            </button>
          ) : null}
        </>
      ) : (
        <>
          <p className="mt-6 text-base text-cream">Listen. Then tell it what to call you.</p>
          <label className="mt-4 block text-sm text-mist" htmlFor="reader-name">
            What should the night call you
          </label>
          <input
            id="reader-name"
            value={draft}
            maxLength={32}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="A name"
            className="mt-2 min-h-11 border border-gold-dim bg-black/60 px-3 text-lg text-cream outline-none focus:border-gold"
            autoComplete="nickname"
          />
          <button
            type="button"
            onClick={onBegin}
            className="mt-4 min-h-11 border border-gold bg-cream px-4 text-left text-base font-medium text-ink"
          >
            Come ashore
          </button>
        </>
      )}
    </Stage>
  );
}

function FirstReading({ onDone }: { onDone: (theme: string, why: string) => void }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [why, setWhy] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [hovered, setHovered] = useState<Record<string, number>>({});
  const enterAt = useRef<Record<string, number>>({});
  const selected = READINGS.find((item) => item.id === picked);
  const reason = selected?.why.find((item) => item.id === why);
  const longest = Object.entries(hovered).sort((a, b) => b[1] - a[1])[0];

  function markEnter(id: string) {
    enterAt.current[id] = Date.now();
  }
  function markLeave(id: string) {
    const start = enterAt.current[id];
    if (!start) return;
    setHovered((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + (Date.now() - start) }));
  }

  return (
    <main className="min-h-dvh bg-black px-5 pt-16 pb-10 text-cream">
      <p className="text-xs tracking-[0.22em] text-gold uppercase">Pantheon Files · The First Reading</p>
      {!selected ? (
        <>
          <h1 className="mt-2 font-display text-4xl leading-none">The First Reading</h1>
          <p className="mt-3 text-sm text-mist">Do not choose the one you think is the scariest. Choose the one that disturbs you the most — the one that feels the most wrong, unsettling, or hard to shake.</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {READINGS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPicked(item.id)}
                onPointerEnter={() => markEnter(item.id)}
                onPointerLeave={() => markLeave(item.id)}
                className="overflow-hidden border border-gold-dim text-left"
              >
                <img src={item.src} alt={item.title} className="aspect-square w-full object-cover" />
                <span className="block px-2 py-2 text-xs tracking-[0.12em] text-gold uppercase">{item.letter}. {item.title}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-2">
          <p className="text-xs tracking-[0.18em] text-gold uppercase">{selected.letter} — {selected.title}</p>
          <h1 className="mt-2 font-display text-3xl leading-tight">{selected.line}</h1>
          <img src={selected.src} alt={selected.title} className="mt-4 aspect-square w-full max-w-sm object-cover" />
          <p className="mt-4 text-sm text-mist">Your selection has been recorded.</p>
          <p className="mt-2 text-base">You chose the image where something familiar behaves in a way it shouldn’t.</p>
          {!why ? (
            <>
              <p className="mt-4 text-sm text-mist">Before the reading is revealed, what bothered you most about Image {selected.letter}?</p>
              <div className="mt-3 flex flex-col gap-2">
                {selected.why.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setWhy(item.id)}
                    className="min-h-11 border border-gold-dim bg-black/55 px-4 py-3 text-left text-base text-cream"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </>
          ) : !revealed ? (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="mt-5 min-h-12 border border-gold bg-cream px-4 py-3 text-left text-base font-medium text-ink"
            >
              Reveal my reading
            </button>
          ) : (
            <article className="mt-5 border border-gold-dim bg-black/60 p-4">
              <p className="text-base leading-relaxed">{selected.analysis}</p>
              {reason ? <p className="mt-3 text-sm text-gold italic">{reason.note}</p> : null}
              <p className="mt-3 text-sm text-mist">{selected.story}</p>
              {longest && longest[0] !== selected.id ? (
                <p className="mt-3 text-sm text-gold italic">You looked at {readingById(longest[0]).title.toLowerCase()} longer before choosing this. That matters.</p>
              ) : null}
              <button
                type="button"
                onClick={() => onDone(selected.id, why)}
                className="mt-5 min-h-12 border border-gold bg-cream px-4 py-3 text-left text-base font-medium text-ink"
              >
                Open the night
              </button>
            </article>
          )}
          <p className="mt-6 text-xs text-mist">This is an atmospheric reading for the game, not a scientific assessment.</p>
        </div>
      )}
    </main>
  );
}

function TenBoard({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const selected = TEN.find((item) => item.id === open);
  return (
    <Stage still={STILL.title}>
      <p className="text-xs tracking-[0.22em] text-gold uppercase">Proposed · not canon</p>
      <h1 className="mt-2 font-display text-4xl leading-none text-cream">The ten invited</h1>
      <p className="mt-2 text-sm text-mist">Ten different wrongs. Ten different masks. The inviter is not named.</p>
      {selected ? (
        <article className="mt-4 max-h-[50dvh] overflow-y-auto border border-gold-dim bg-black/60 p-4 text-cream">
          <p className="text-xs tracking-[0.18em] text-gold uppercase">{selected.id} · {selected.role}</p>
          <h2 className="mt-2 font-display text-2xl">{selected.publicFace}</h2>
          <p className="mt-3 text-sm text-mist">{selected.history}</p>
          <p className="mt-3 text-base">{selected.wrong}</p>
          <p className="mt-3 text-sm text-gold">{selected.victim}</p>
          <p className="mt-3 text-sm">{selected.evidence}</p>
          <p className="mt-3 text-sm italic">{selected.awareness}</p>
          <p className="mt-3 border-t border-gold-dim pt-3 font-display text-lg italic">{selected.riddle}</p>
          <button type="button" onClick={() => setOpen(null)} className="mt-4 min-h-11 text-left text-sm text-gold">
            Close the file
          </button>
        </article>
      ) : (
        <div className="mt-4 flex max-h-[50dvh] flex-col gap-2 overflow-y-auto">
          {TEN.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOpen(item.id)}
              className="min-h-11 border border-gold-dim bg-black/55 px-4 py-3 text-left text-base text-cream"
            >
              <span className="text-gold">{item.id}</span> · {item.role}
            </button>
          ))}
        </div>
      )}
      <button type="button" onClick={onBack} className="mt-4 min-h-11 text-left text-sm text-gold">
        Back to the cover
      </button>
    </Stage>
  );
}

function HouseFilms({ onBack }: { onBack: () => void }) {
  const [index, setIndex] = useState(0);
  const film = FILMS[index];
  return (
    <main className="relative min-h-dvh bg-black text-cream">
      <video
        key={film.src}
        src={film.src}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        playsInline
        controls
      />
      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black via-black/80 to-transparent px-5 pt-16 pb-8">
        <p className="text-xs tracking-[0.22em] text-gold uppercase">{film.who}</p>
        <h1 className="mt-2 font-display text-3xl leading-tight">{film.title}</h1>
        <p className="mt-2 text-sm text-mist">
          {index + 1} of {FILMS.length}
        </p>
        <div className="mt-4 flex flex-col gap-3">
          {index < FILMS.length - 1 ? (
            <button
              type="button"
              onClick={() => setIndex((n) => n + 1)}
              className="min-h-11 border border-gold bg-cream px-4 py-3 text-left text-base font-medium text-ink"
            >
              Next room
            </button>
          ) : (
            <button
              type="button"
              onClick={onBack}
              className="min-h-11 border border-gold bg-cream px-4 py-3 text-left text-base font-medium text-ink"
            >
              Leave the house
            </button>
          )}
          <button type="button" onClick={onBack} className="min-h-11 text-left text-sm text-gold">
            Back to the cover
          </button>
        </div>
      </div>
    </main>
  );
}

function SceneView({
  id,
  flags,
  onChoose,
  onHear,
  onWrite,
}: {
  id: string;
  flags: string[];
  onChoose: (to: string, flag?: string) => void;
  onHear: () => void;
  onWrite: (text: string) => void;
}) {
  const scene = SCENES[id] ?? SCENES.arrival;
  const [note, setNote] = useState("");
  return (
    <Stage still={stillFor(id)}>
      <p className="text-xs tracking-[0.22em] text-gold uppercase">{speakerFor(id)}</p>
      <p className="mt-1 text-xs tracking-[0.18em] text-mist uppercase">{scene.kicker}</p>
      {scene.title ? <h1 className="mt-2 font-display text-4xl leading-none text-cream sm:text-5xl">{scene.title}</h1> : null}
      <div className="mt-4 flex max-h-[34dvh] flex-col gap-3 overflow-y-auto text-base leading-relaxed text-cream">
        {scene.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <button type="button" onClick={onHear} className="mt-4 min-h-11 border border-gold-dim bg-black/40 px-4 py-2 text-left text-sm text-gold">
        ▶ Hear this scene
      </button>
      {scene.freeText ? (
        <div className="mt-4 flex flex-col gap-3">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write what you want him to know…"
            className="min-h-24 border border-gold-dim bg-black/60 px-3 py-2 text-cream outline-none focus:border-gold"
            maxLength={280}
          />
          <button
            type="button"
            onClick={() => onWrite(note)}
            disabled={!note.trim()}
            className="min-h-11 border border-gold bg-cream px-4 py-3 text-left text-base font-medium text-ink disabled:opacity-40"
          >
            Deliver the note
          </button>
        </div>
      ) : (
        <div className="mt-3 flex flex-col gap-3">
          {scene.choices.map((choice) => (
            <button
              key={choice.label}
              type="button"
              onClick={() => onChoose(choice.to, choice.flag)}
              className="min-h-11 border border-gold-dim bg-black/55 px-4 py-3 text-left text-base text-cream"
            >
              {choice.label}
            </button>
          ))}
        </div>
      )}
      {flags.some((flag) => flag.startsWith("reading-")) && id === "hall" ? (
        <p className="mt-4 border-l-2 border-gold pl-4 text-gold italic">{readingById(flags.find((flag) => flag.startsWith("reading-"))!.replace("reading-", "")).analysis}</p>
      ) : null}
      {flags.includes("warned-careful") && id === "guest" ? (
        <p className="mt-4 border-l-2 border-gold pl-4 text-gold italic">“You wrote ‘I don’t know.’ Everyone else is so certain. Would you believe me if I told you there are things I don’t want anyone here to know?”</p>
      ) : null}
      {flags.includes("warned-accuse") && id === "guest" ? (
        <p className="mt-4 border-l-2 border-gold pl-4 text-gold italic">“You’ve seen two bodies and decided the rest of us should confess to strangers?” Then, quieter: “Where did you hear about the knocks?”</p>
      ) : null}
      {flags.includes("warned-evidence") && id === "guest" ? (
        <p className="mt-4 border-l-2 border-gold pl-4 text-gold italic">Their gaze fixes on one word. “Where did you find a ledger? Did you look at the page before it? Then you haven’t found the beginning.”</p>
      ) : null}
    </Stage>
  );
}
