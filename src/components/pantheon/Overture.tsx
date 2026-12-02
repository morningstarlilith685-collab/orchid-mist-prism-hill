import { OVERTURE } from "@/game/copy";
import { useGame } from "@/game/store";
import { ActionButton, Kicker } from "./ui";

export function Overture() {
  const { state, dispatch } = useGame();
  const beat = OVERTURE[Math.min(state.overture, OVERTURE.length - 1)] ?? OVERTURE[0];
  const last = state.overture >= OVERTURE.length - 1;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col justify-center py-16">
      <Kicker>
        {beat.kicker} · {Math.min(state.overture + 1, OVERTURE.length)} / {OVERTURE.length}
      </Kicker>
      <p className="mt-6 font-display text-3xl leading-snug font-medium text-cream sm:text-4xl">
        {beat.text}
      </p>
      {last ? (
        <p className="mt-6 text-xs tracking-[0.2em] text-gold uppercase">Nia Cross · Crosscheck archive note</p>
      ) : null}
      <div className="mt-10 max-w-xs">
        <ActionButton tone="paper" onClick={() => dispatch({ type: "overture" })}>
          {last ? "Open Case File 001" : "Continue"}
        </ActionButton>
      </div>
    </div>
  );
}
