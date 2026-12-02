import { useState } from "react";
import { hasFlag, limitedPreview } from "@/game/logic";
import { DECISION_COPY, evidenceCount, nameAtRisk, theoryCounts } from "@/game/present";
import { useGame } from "@/game/store";
import type { Decision } from "@/game/types";
import { ActionButton, BackToDesk, ChargeBanner, Kicker, Margin } from "./ui";

export function FileScene() {
  const { state, dispatch } = useGame();
  const [pending, setPending] = useState<Decision | null>(null);
  const theories = theoryCounts(state);
  const count = evidenceCount(state);
  const rider = hasFlag(state, "rider-seen");
  const cue = hasFlag(state, "cue");
  const choice = DECISION_COPY.find((item) => item.id === pending);

  return (
    <div className="mx-auto w-full max-w-xl">
      <BackToDesk />
      <Kicker>The filing</Kicker>
      <h1 className="mt-2 font-display text-4xl text-cream">What you will sign</h1>
      <p className="mt-3 text-mist">
        {count} records entered. {theories.correct} theories will carry. {theories.open} remain open and will
        not.
      </p>
      <Margin />
      <ChargeBanner />
      <blockquote className="mt-2 border-l-2 border-gold-dim pl-4 text-sm text-cream">
        {limitedPreview(state)}
      </blockquote>

      {rider ? (
        <fieldset className="mt-6">
          <legend className="text-xs font-medium tracking-[0.16em] text-mist uppercase">Mercury</legend>
          <div className="mt-3 flex flex-col gap-2">
            <ActionButton
              pressed={hasFlag(state, "mercury-presence")}
              onClick={() => dispatch({ type: "stance", stance: "mercury-presence" })}
            >
              Presence only. The rider refuses authorship.
            </ActionButton>
            <ActionButton
              pressed={hasFlag(state, "mercury-guilty")}
              onClick={() => dispatch({ type: "stance", stance: "mercury-guilty" })}
            >
              Charge Mercury with the switch.
            </ActionButton>
          </div>
        </fieldset>
      ) : null}

      {cue ? (
        <fieldset className="mt-6">
          <legend className="text-xs font-medium tracking-[0.16em] text-mist uppercase">The initial K.</legend>
          <div className="mt-3 flex flex-col gap-2">
            <ActionButton
              pressed={!hasFlag(state, "operator-blamed")}
              onClick={() => dispatch({ type: "stance", stance: "operator-clear" })}
            >
              An initial. Not an identification.
            </ActionButton>
            <ActionButton
              pressed={hasFlag(state, "operator-blamed")}
              onClick={() => dispatch({ type: "stance", stance: "operator-blamed" })}
            >
              Print K. as the operator.
            </ActionButton>
          </div>
        </fieldset>
      ) : null}

      <div className="mt-8 flex flex-col gap-3">
        {DECISION_COPY.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={pending === item.id}
            onClick={() => setPending(item.id)}
            className={
              "min-h-11 border px-4 py-3 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold " +
              (pending === item.id ? "border-gold bg-raised" : "border-line hover:border-gold-dim")
            }
          >
            <span className="block font-medium text-cream">{item.title}</span>
            <span className="mt-1 block text-sm text-mist">{item.detail}</span>
          </button>
        ))}
      </div>

      {choice ? (
        <div className="mt-6 border border-gold-dim bg-panel px-4 py-4">
          <p className="text-sm text-cream">
            You are about to sign: {choice.title}. This filing can be reopened, but the record of it remains
            what you were willing to say.
          </p>
          {choice.id === "publish-all" && nameAtRisk(state) ? (
            <p className="mt-2 text-sm text-cream">
              The desk knows a seventeen-year-old was on that island. Publishing everything lets that travel.
            </p>
          ) : null}
          <div className="mt-4">
            <ActionButton tone="wine" onClick={() => dispatch({ type: "decide", decision: choice.id })}>
              Sign and close the file
            </ActionButton>
          </div>
        </div>
      ) : null}
    </div>
  );
}
