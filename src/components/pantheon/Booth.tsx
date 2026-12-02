import { useState } from "react";
import { CUE_LINES, PRESS_LINES, pairFeedback } from "@/game/copy";
import { hasFlag } from "@/game/logic";
import { useGame } from "@/game/store";
import { ActionButton, BackToDesk, Kicker, Margin, Paper } from "./ui";

const LOG = [
  { id: "lamps", text: "18:02 — lamp check, east terrace, clear." },
  { id: "house", text: "19:40 — house lights, hold." },
  { id: "called", text: "19:41:02 — CUE 4 — confirm — K." },
  { id: "ghost", text: "19:41:40 — STRIKE — no cue — source ____" },
];

export function Booth() {
  const { state, dispatch } = useGame();
  const [cueId, setCueId] = useState<string | null>(null);
  const [pressId, setPressId] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [held, setHeld] = useState(false);
  const [slip, setSlip] = useState(hasFlag(state, "rider-seen"));
  const [logNote, setLogNote] = useState<string | null>(null);

  const lines = slip ? CUE_LINES : CUE_LINES.filter((line) => line.id !== "c");

  function compare() {
    if (!cueId || !pressId) return;
    const result = pairFeedback(cueId, pressId);
    setHeld(result.ok);
    setNote(result.text);
    if (result.ok) dispatch({ type: "add", flags: ["cue", "press"] });
  }

  return (
    <div className="mx-auto w-full max-w-xl">
      <BackToDesk />
      <Kicker>Exhibit 1-B · East booth</Kicker>
      <p className="mt-2 text-xs tracking-[0.16em] text-gold uppercase">Recovered record</p>
      <h1 className="mt-2 font-display text-4xl text-cream">False thunder</h1>
      <p className="mt-3 text-mist">
        The public saw weather. The booth kept paper. Set one line from the slate against one line from the
        release. Then look at what the slate did not schedule.
      </p>
      <Margin />
      <div className="mt-6 flex flex-col gap-4">
        <Paper>
          <h2 className="text-xs tracking-[0.18em] text-ink-on-paper uppercase">Cue slate · array east</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {lines.map((line) => (
              <li key={line.id}>
                <button
                  type="button"
                  aria-pressed={cueId === line.id}
                  onClick={() => setCueId(line.id)}
                  className={
                    "min-h-11 w-full border px-3 py-2 text-left text-sm " +
                    (cueId === line.id
                      ? "border-ink-on-paper bg-cream"
                      : "border-ink-on-paper/15 hover:border-ink-on-paper/50")
                  }
                >
                  {line.text}
                </button>
              </li>
            ))}
          </ul>
          {!slip ? (
            <button
              type="button"
              onClick={() => setSlip(true)}
              className="mt-4 min-h-11 w-full border border-dashed border-ink-on-paper/40 px-3 py-2 text-left text-sm"
            >
              A line is folded under the slate. Lift it.
            </button>
          ) : (
            <div className="mt-4">
              <ActionButton
                tone="paper"
                disabled={hasFlag(state, "rider-seen")}
                onClick={() => dispatch({ type: "add", flags: ["rider-seen"] })}
              >
                {hasFlag(state, "rider-seen") ? "Rider entered" : "Enter the folded line"}
              </ActionButton>
            </div>
          )}
        </Paper>
        <Paper>
          <h2 className="text-xs tracking-[0.18em] text-ink-on-paper uppercase">What was released</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {PRESS_LINES.map((line) => (
              <li key={line.id}>
                <button
                  type="button"
                  aria-pressed={pressId === line.id}
                  onClick={() => setPressId(line.id)}
                  className={
                    "min-h-11 w-full border px-3 py-2 text-left text-sm " +
                    (pressId === line.id
                      ? "border-ink-on-paper bg-cream"
                      : "border-ink-on-paper/15 hover:border-ink-on-paper/50")
                  }
                >
                  {line.text}
                </button>
              </li>
            ))}
          </ul>
        </Paper>
        <Paper>
          <h2 className="text-xs tracking-[0.18em] text-ink-on-paper uppercase">Array log · not for release</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {LOG.map((line) => (
              <li key={line.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (line.id === "ghost") {
                      dispatch({ type: "add", flags: ["second-strike"] });
                      setLogNote(
                        "The array recorded a strike it did not fire. Thirty-eight seconds after the programmed cue. The opening can be a stage effect. This line is not that effect. Do not give it the program's author.",
                      );
                    } else {
                      setLogNote("That line is maintenance. It does not argue with the slate, and it does not explain the terrace.");
                    }
                  }}
                  className={
                    "min-h-11 w-full border px-3 py-2 text-left text-sm " +
                    (line.id === "ghost" && hasFlag(state, "second-strike")
                      ? "border-ink-on-paper bg-cream"
                      : "border-ink-on-paper/15")
                  }
                >
                  {line.text}
                </button>
              </li>
            ))}
          </ul>
          {logNote ? <p className="mt-3 text-sm">{logNote}</p> : null}
        </Paper>
        <div className="border border-gold-dim bg-[#100e0c] px-4 py-4 text-gold">
          <p className="text-xs tracking-[0.18em] uppercase">Safety panel · east array</p>
          <button
            type="button"
            onClick={() => dispatch({ type: "add", flags: ["interlock"] })}
            className="mt-3 min-h-11 w-full border border-gold px-3 py-3 text-left font-display text-xl"
          >
            INTERLOCK 4B — BYPASS ACTIVE
          </button>
          {hasFlag(state, "interlock") ? (
            <p className="mt-3 text-sm text-cream">
              Tomas Reyes identified the bypass. He will not supply the authorization. The log’s last field is
              blank. A safety fact is not a name.
            </p>
          ) : (
            <p className="mt-3 text-sm text-mist">The panel is still lit. Read it before you decide what it proves.</p>
          )}
        </div>
        <Paper>
          <h2 className="text-xs tracking-[0.18em] uppercase">Stage rider · opening only</h2>
          <button
            type="button"
            onClick={() => dispatch({ type: "add", flags: ["stage-rider"] })}
            className="mt-3 min-h-11 w-full border border-ink-on-paper/20 px-3 py-2 text-left text-sm"
          >
            Amphitheater program. Performer of record: J. Storm. Covers the programmed cue. Does not cover an
            uncued strike.
          </button>
          {hasFlag(state, "stage-rider") ? (
            <p className="mt-3 text-sm">
              The record you can defend says Jaxon Storm stages the opening. It does not say he authored what the
              array did not call. Do not stretch the rider past its last sentence.
            </p>
          ) : null}
        </Paper>
      </div>
      <div className="mt-4">
        <ActionButton tone="paper" disabled={!cueId || !pressId} onClick={compare}>
          Compare the two lines
        </ActionButton>
      </div>
      {note ? (
        <p className={"mt-4 text-sm " + (held ? "text-gold" : "text-cream")} role="status">
          {note}
        </p>
      ) : null}
      <div className="mt-6 flex flex-col gap-3">
        <ActionButton disabled={hasFlag(state, "cue")} onClick={() => dispatch({ type: "add", flags: ["cue"] })}>
          {hasFlag(state, "cue") ? "Cue sheet entered" : "Enter the cue sheet"}
        </ActionButton>
        <ActionButton
          disabled={hasFlag(state, "press")}
          onClick={() => dispatch({ type: "add", flags: ["press"] })}
        >
          {hasFlag(state, "press") ? "Release entered" : "Enter the release"}
        </ActionButton>
      </div>
    </div>
  );
}
