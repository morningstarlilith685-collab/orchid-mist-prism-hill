import { useEffect, useRef } from "react";
import { NIA, choiceVisible, trustLabel } from "@/game/copy";
import { hasFlag } from "@/game/logic";
import { handList } from "@/game/present";
import { useGame } from "@/game/store";
import { ActionButton, BackToDesk, Kicker, Margin } from "./ui";

export function Nia() {
  const { state, dispatch } = useGame();
  const top = useRef<HTMLDivElement>(null);
  const closed = hasFlag(state, "nia-closed");
  const node = NIA[state.niaNode] ?? NIA.start;
  const choices = node.choices.filter((choice) => choiceVisible(state, choice));
  const hand = handList(state);

  useEffect(() => {
    top.current?.scrollIntoView({ block: "start" });
  }, [state.niaNode]);

  return (
    <div ref={top} className="mx-auto w-full max-w-xl scroll-mt-20">
      <BackToDesk />
      <Kicker>Witness</Kicker>
      <h1 className="mt-2 font-display text-4xl text-cream">Nia Cross</h1>
      <p className="mt-2 text-sm text-gold">{closed ? "Will not continue" : trustLabel(state.trust, false)}</p>
      <Margin />
      {hand.length > 0 ? (
        <p className="mt-4 text-sm text-mist">
          In hand: {hand.join(" · ")}
        </p>
      ) : (
        <p className="mt-4 text-sm text-mist">In hand: nothing you can point to.</p>
      )}

      {closed ? (
        <div className="mt-6 border border-line bg-panel px-5 py-6">
          <p className="font-display text-2xl text-cream italic">
            She will not sit down again. You treated a sentence as the whole story, or you spent a name to
            force the rest.
          </p>
        </div>
      ) : (
        <div className="mt-6">
          <blockquote className="border-l-2 border-gold pl-4 font-display text-2xl leading-snug text-cream italic">
            {node.body}
          </blockquote>
          <div className="mt-6 flex flex-col gap-3">
            {choices.map((choice) => (
              <ActionButton
                key={`${choice.to}-${choice.label}`}
                onClick={() => dispatch({ type: "choice", choice })}
              >
                {choice.label}
              </ActionButton>
            ))}
            {choices.length === 0 ? (
              <ActionButton onClick={() => dispatch({ type: "goto", scene: "desk" })}>
                Return to the desk
              </ActionButton>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
