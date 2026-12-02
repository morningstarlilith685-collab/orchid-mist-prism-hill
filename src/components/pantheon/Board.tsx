import { LINK_SPECS } from "@/game/copy";
import { attempt, visibleLinks } from "@/game/logic";
import { useGame } from "@/game/store";
import type { LinkId, Relation } from "@/game/types";
import { ActionButton, BackToDesk, Kicker, Margin } from "./ui";

const RELATIONS: { id: Relation; label: string }[] = [
  { id: "contradicts", label: "These contradict" },
  { id: "supports", label: "This supports that" },
  { id: "insufficient", label: "Insufficient" },
];

export function Board() {
  const { state, dispatch } = useGame();
  const specs = visibleLinks(state);
  const hidden = LINK_SPECS.length - specs.length;

  function mark(id: LinkId, relation: Relation) {
    dispatch({ type: "link", id, relation });
  }

  return (
    <div className="mx-auto w-full max-w-xl">
      <BackToDesk />
      <Kicker>Deduction</Kicker>
      <h1 className="mt-2 font-display text-4xl text-cream">The board</h1>
      <p className="mt-3 text-mist">
        A theory becomes a finding only when the two pages will bear it. Otherwise it stays open, and a careful
        file will not carry it.
      </p>
      <Margin />
      {specs.length === 0 ? (
        <p className="mt-6 border border-line px-4 py-5 text-sm text-mist">
          Nothing can be set beside anything else yet. Enter at least two records that speak to the same fact.
        </p>
      ) : (
        <div className="mt-6 flex flex-col gap-5">
          {specs.map((spec) => {
            const made = attempt(state, spec.id);
            return (
              <section key={spec.id} className="border border-line bg-panel px-4 py-4">
                <h2 className="font-display text-2xl text-cream">{spec.title}</h2>
                <p className="mt-3 text-sm text-cream">{spec.left}</p>
                <p className="mt-2 text-sm text-mist">{spec.right}</p>
                <div className="mt-4 flex flex-col gap-2">
                  {RELATIONS.map((relation) => (
                    <ActionButton
                      key={relation.id}
                      pressed={made?.relation === relation.id}
                      onClick={() => mark(spec.id, relation.id)}
                    >
                      {relation.label}
                    </ActionButton>
                  ))}
                </div>
                {made ? (
                  <p className={"mt-3 text-sm " + (made.correct ? "text-gold" : "text-cream")} role="status">
                    {made.correct ? spec.success : spec.failure}
                  </p>
                ) : null}
              </section>
            );
          })}
        </div>
      )}
      {state.hints && hidden > 0 ? (
        <p className="mt-4 text-sm text-mist">
          {hidden} {hidden === 1 ? "pairing stays" : "pairings stay"} unavailable until the records exist.
        </p>
      ) : null}
    </div>
  );
}
