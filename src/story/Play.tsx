import { useEffect, useRef, useState, type ReactNode } from "react";
import { Score } from "./score";
import { SCENES } from "./script";
import { TEN } from "./dossiers";
import { READINGS, readingById } from "./reading";

const FILMS = [
  { src: "/videos/hall.mp4", title: "The eleventh plate moves", who: "The empty chair" },
  { src: "/videos/ink.mp4", title: "The invitation rewrites itself", who: "The woman who stopped reading" },
  { src: "/videos/mirror.mp4", title: "The glass smiles first", who: "The man in the corridor" },
  { src: "/videos/corridor.mp4", title: "The corridor lengthens", who: "The service door" },
  { src: "/videos/harbor.mp4", title: "The sea moves wrong", who: "The woman at the window" },
  { src: "/videos/cliff.mp4", title: "The chairs turn. A card slides out.", who: "The hall" },
  { src: "/reading/chair.mp4", title: "The empty child’s chair", who: "First Reading A" },
  { src: "/reading/mirror.mp4", title: "The smiling double", who: "First Reading B" },
  { src: "/reading/hands.mp4", title: "The bound hands", who: "First Reading C" },
  { src: "/reading/doll.mp4", title: "The stained doll", who: "First Reading D" },
  { src: "/reading/embrace.mp4", title: "The unwanted embrace", who: "First Reading E" },
  { src: "/reading/door.mp4", title: "The wrong door", who: "First Reading F" },
];

const MOTION: Record<string, string> = {
  title: "/videos/hall.mp4",
  trailer: "/videos/hall.mp4",
  hall: "/videos/hall.mp4",
  corridor: "/videos/corridor.mp4",
  harbor: "/videos/harbor.mp4",
  warning: "/videos/ink.mp4",
  guest: "/videos/mirror.mp4",
  cliff: "/videos/cliff.mp4",
};

function motionFor(scene: string) {
  return MOTION[scene] ?? MOTION.hall;
}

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
  motion,
  children,
}: {
  still: string;
  motion?: string;
  children: ReactNode;
}) {
  return (
    <main className="relative min-h-dvh">
      {motion ? (
        <video
          key={motion}
          src={motion}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        <img src={still} alt="" className="absolute inset-0 h-full w-full object-cover" />
      )}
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
          onCut={() => setSave((prev) => ({ ...prev, scene: "cut" }))}
          onTen={() => setSave((prev) => ({ ...prev, scene: "ten" }))}
        />
      ) : null}

      {save.scene === "films" ? <HouseFilms onBack={() => setSave((prev) => ({ ...prev, scene: "title" }))} /> : null}

      {save.scene === "cut" ? (
        <AsterionCut
          onChoose={choose}
          onBack={() => setSave((prev) => ({ ...prev, scene: "title" }))}
        />
      ) : null}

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

      {save.scene === "puzzle" ? (
        <EvidencePuzzle flags={save.flags} onDone={(theory) => choose("warning", theory)} />
      ) : null}

      {save.scene !== "title" && save.scene !== "films" && save.scene !== "ten" && save.scene !== "reading" && save.scene !== "cut" && save.scene !== "puzzle" ? (
        <SceneView
          id={save.scene}
          flags={save.flags}
          onChoose={choose}
          onInspect={(id) => {
            setSave((prev) => (prev.flags.includes(id) ? prev : { ...prev, flags: [...prev.flags, id] }));
          }}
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
  onCut,
  onTen,
}: {
  draft: string;
  setDraft: (value: string) => void;
  resumed: boolean;
  onStart: () => void;
  onBegin: () => void;
  onResume: () => void;
  onWatch: () => void;
  onCut: () => void;
  onTen: () => void;
}) {
  const [started, setStarted] = useState(false);

  function start() {
    setStarted(true);
    onStart();
  }

  return (
    <Stage still={STILL.title} motion={MOTION.title}>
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
            onClick={onCut}
            className="mt-3 min-h-11 border border-gold bg-black/55 px-4 py-3 text-left text-base text-cream"
          >
            Play the cut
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
                <video src={item.src} className="aspect-square w-full object-cover" autoPlay muted loop playsInline />
                <span className="block px-2 py-2 text-xs tracking-[0.12em] text-gold uppercase">{item.letter}. {item.title}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-2">
          <p className="text-xs tracking-[0.18em] text-gold uppercase">{selected.letter} — {selected.title}</p>
          <h1 className="mt-2 font-display text-3xl leading-tight">{selected.line}</h1>
          <video src={selected.src} className="mt-4 aspect-square w-full max-w-sm object-cover" autoPlay muted loop playsInline />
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
    <Stage still={STILL.title} motion={MOTION.title}>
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

const CUT_LINES = [
  { at: 0, text: "We counted ten invitations. No one signed them." },
  { at: 7.5, text: "The sea brought us here. The boat never came back." },
  { at: 15, text: "Every envelope has a riddle." },
  { at: 22.5, text: "We can warn them. Some will lie to our faces." },
  { at: 30, text: "We heard a scream. No one would explain it." },
  { at: 37.5, text: "Who invited us?" },
];

function AsterionCut({
  onChoose,
  onBack,
}: {
  onChoose: (to: string, flag?: string) => void;
  onBack: () => void;
}) {
  const [line, setLine] = useState(CUT_LINES[0].text);
  const [ready, setReady] = useState(false);
  const video = useRef<HTMLVideoElement | null>(null);

  function onTime() {
    const t = video.current?.currentTime ?? 0;
    const current = [...CUT_LINES].reverse().find((item) => t >= item.at);
    if (current) setLine(current.text);
    if (t >= 22) setReady(true);
  }

  return (
    <main className="relative min-h-dvh bg-black text-cream">
      <video
        ref={video}
        src="/videos/asterion-cut.mp4"
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        playsInline
        controls
        onTimeUpdate={onTime}
        onEnded={() => setReady(true)}
      />
      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black via-black/85 to-transparent px-5 pt-20 pb-8">
        <p className="text-xs tracking-[0.22em] text-gold uppercase">The Asterion Incident · 45s</p>
        <h1 className="mt-2 font-display text-3xl leading-tight">{line}</h1>
        {ready ? (
          <div className="mt-4 flex flex-col gap-3">
            <button type="button" onClick={() => onChoose("hall", "approach-question")} className="min-h-11 border border-gold bg-cream px-4 py-3 text-left text-base font-medium text-ink">
              Question
            </button>
            <button type="button" onClick={() => onChoose("warning", "approach-warn")} className="min-h-11 border border-gold-dim bg-black/55 px-4 py-3 text-left text-base text-cream">
              Warn
            </button>
            <button type="button" onClick={() => onChoose("corridor", "approach-inspect")} className="min-h-11 border border-gold-dim bg-black/55 px-4 py-3 text-left text-base text-cream">
              Inspect
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setReady(true)} className="mt-4 min-h-11 text-left text-sm text-gold">
            Choose now
          </button>
        )}
        <button type="button" onClick={onBack} className="mt-3 min-h-11 text-left text-sm text-mist">
          Back to the cover
        </button>
      </div>
    </main>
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

function EvidencePuzzle({ flags, onDone }: { flags: string[]; onDone: (theory: string) => void }) {
  const catalog = [
    { id: "exhibit-invitation", label: "Invitation riddle" },
    { id: "exhibit-ledger", label: "Premarked bell" },
    { id: "exhibit-staff", label: "Staff statement" },
    { id: "exhibit-manifest", label: "Boat manifest" },
    { id: "exhibit-seal", label: "Double impression" },
    { id: "place-card", label: "Missing place card" },
    { id: "exhibit-bell", label: "Silent bell" },
    { id: "exhibit-harbor", label: "Harbor observation" },
    { id: "exhibit-note", label: "The maid’s note" },
    { id: "exhibit-key", label: "Harbor key" },
  ].filter((item) => flags.includes(item.id));
  const [picked, setPicked] = useState<string[]>([]);
  const [result, setResult] = useState<{ text: string; theory: string } | null>(null);

  function toggle(id: string) {
    setResult(null);
    setPicked((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  }

  function judge() {
    const has = (a: string, b: string) => picked.includes(a) && picked.includes(b);
    if (has("exhibit-invitation", "exhibit-ledger")) {
      setResult({
        theory: "theory-knowledge",
        text: "Supported. Someone anticipated the bell and wrote a personal line about it. This does not name a murderer, an inviter, or say the bell causes death.",
      });
      return;
    }
    if (has("exhibit-invitation", "exhibit-staff")) {
      setResult({
        theory: "theory-open",
        text: "Supported. The butler never met the host and was not free to explain the instructions. This does not say who wrote the invitation.",
      });
      return;
    }
    if (has("exhibit-invitation", "exhibit-manifest")) {
      setResult({
        theory: "theory-staged",
        text: "Supported. Guest 04 arrived on the same boat as the other nine. This does not say they knew what the island would do.",
      });
      return;
    }
    if (has("exhibit-seal", "place-card")) {
      setResult({
        theory: "theory-staged",
        text: "Tentative. The invitation or the seating may have been altered after it was prepared. Handwriting is still untested.",
      });
      return;
    }
    setResult({
      theory: "theory-open",
      text: "You have two objects, but not a reason to believe they explain each other. Name the fact both actually support, or carry the uncertainty forward.",
    });
  }

  return (
    <Stage still={STILL.harbor} motion={MOTION.harbor}>
      <p className="text-xs tracking-[0.22em] text-gold uppercase">The one who counted</p>
      <h1 className="mt-2 font-display text-4xl leading-none">Choose two exhibits</h1>
      <p className="mt-3 text-sm text-mist">A fact is not a killer. An unsupported pair stays a pair.</p>
      {catalog.length === 0 ? (
        <p className="mt-4 text-base">You filed nothing. Go back and inspect the rooms, or carry the uncertainty anyway.</p>
      ) : (
        <div className="mt-4 flex max-h-[34dvh] flex-col gap-2 overflow-y-auto">
          {catalog.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className={`min-h-11 border px-4 py-3 text-left text-base ${picked.includes(item.id) ? "border-gold bg-cream text-ink" : "border-gold-dim bg-black/55 text-cream"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={judge}
        disabled={picked.length < 2 && catalog.length > 0}
        className="mt-4 min-h-11 border border-gold bg-cream px-4 py-3 text-left text-base font-medium text-ink disabled:opacity-40"
      >
        Test the pair
      </button>
      {result ? <p className="mt-4 border-l-2 border-gold pl-4 text-cream">{result.text}</p> : null}
      <button
        type="button"
        onClick={() => onDone(result?.theory ?? "theory-open")}
        className="mt-3 min-h-11 text-left text-sm text-gold"
      >
        Carry this to Guest 04
      </button>
    </Stage>
  );
}

function SceneView({
  id,
  flags,
  onChoose,
  onInspect,
  onHear,
  onWrite,
}: {
  id: string;
  flags: string[];
  onChoose: (to: string, flag?: string) => void;
  onInspect: (id: string) => void;
  onHear: () => void;
  onWrite: (text: string) => void;
}) {
  const scene = SCENES[id] ?? SCENES.arrival;
  const [note, setNote] = useState("");
  return (
    <Stage still={stillFor(id)} motion={motionFor(id)}>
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
      {scene.inspect?.map((item) => (
        <div key={item.id} className="mt-3">
          <button
            type="button"
            onClick={() => onInspect(item.id)}
            className="min-h-11 border border-gold-dim bg-black/55 px-4 py-3 text-left text-base text-cream"
          >
            {flags.includes(item.id) ? "Filed · " : ""}
            {item.label}
          </button>
          {flags.includes(item.id) ? <p className="mt-2 text-sm text-gold">{item.found}</p> : null}
        </div>
      ))}
      {scene.freeText ? (
        <div className="mt-4 flex flex-col gap-3">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write what you want them to know…"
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
      {id === "cliff" && flags.includes("warned-careful") ? (
        <p className="mt-4 text-sm text-mist">Trust route. A note waits by the casebook: “You were right to be afraid. I should have answered sooner.” The earlier ledger page is still ahead. The inviter is not named.</p>
      ) : null}
      {id === "cliff" && flags.includes("warned-accuse") ? (
        <p className="mt-4 text-sm text-mist">Hostile route. Guest 09, from the doorway: “They say you’re making things worse.” Your evidence stands. Your credibility does not, yet.</p>
      ) : null}
      {id === "cliff" && !flags.includes("warned-careful") && !flags.includes("warned-accuse") && !flags.includes("warned-evidence") ? (
        <p className="mt-4 text-sm text-mist">Uncertain route. The evidence is preserved. No one in the room trusts you. The fragment stays unreadable. The inviter is not named.</p>
      ) : null}
    </Stage>
  );
}
