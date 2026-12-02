import { hasProgress } from "@/game/logic";
import { useGame } from "@/game/store";
import { ActionButton, Laurel, Rule } from "./ui";

export function Seal() {
  const { state, dispatch } = useGame();
  const resume = hasProgress(state);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center px-1 py-16">
      <div className="border border-gold-dim px-6 py-10 sm:px-10">
        <Laurel className="mx-auto mb-6 size-16 text-gold" />
        <p className="text-center text-xs tracking-[0.32em] text-gold uppercase">Evidence · Testimony · Consequences</p>
        <h1 className="mt-4 text-center font-display text-5xl leading-none font-medium text-cream sm:text-6xl">
          The Pantheon Files
        </h1>
        <p className="mt-4 text-center text-sm tracking-wide text-mist">A companion to The Thunder Algorithm</p>
        <Rule />
        <p className="text-xs font-medium tracking-[0.22em] text-gold uppercase">Case file 001</p>
        <h2 className="mt-2 font-display text-4xl text-cream">The Invitation</h2>
        <p className="mt-1 text-xs tracking-[0.18em] text-mist uppercase">Access. Influence. Obligation.</p>
        <p className="mt-4 text-base text-cream">
          You were not on Asterion. You are the archivist of what survived it. Thirty-two creators came to the
          estate. This card sets fewer seats than that. The opening thunder was a program. What followed is not
          yet a verdict.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <ActionButton tone="paper" onClick={() => dispatch({ type: "start" })}>
            {resume ? "Open a new reading" : "Open the volume"}
          </ActionButton>
          {resume ? (
            <ActionButton tone="quiet" onClick={() => dispatch({ type: "goto", scene: state.scene === "seal" ? "desk" : state.scene })}>
              Resume the investigation
            </ActionButton>
          ) : null}
        </div>
        <p className="mt-8 text-center font-display text-lg text-cream italic">
          The island remembers. Can you prove what happened?
        </p>
      </div>
    </div>
  );
}