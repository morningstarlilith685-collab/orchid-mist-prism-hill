import { evidenceOf, endingCopy } from "@/game/logic";
import { DECISION_LABEL } from "@/game/present";
import { useGame } from "@/game/store";
import { ActionButton, Kicker, Margin } from "./ui";

export function Ending() {
  const { state, dispatch } = useGame();
  const copy = endingCopy(state);
  const evidence = evidenceOf(state);

  return (
    <div className="mx-auto w-full max-w-xl">
      <Kicker>{copy.kicker}</Kicker>
      <h1 className="mt-3 font-display text-5xl leading-none text-cream">{copy.title}</h1>
      <p className="mt-4 font-display text-2xl text-gold italic">{copy.epitaph}</p>
      <Margin />
      {state.decision ? (
        <p className="mt-4 text-sm tracking-wide text-mist uppercase">{DECISION_LABEL[state.decision]}</p>
      ) : null}
      <div className="mt-6 flex flex-col gap-4">
        {copy.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-cream">
            {paragraph}
          </p>
        ))}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <section className="border border-line px-4 py-4">
          <h2 className="text-xs tracking-[0.16em] text-gold uppercase">Will carry</h2>
          {copy.carried.length === 0 ? (
            <p className="mt-2 text-sm text-mist">Nothing you logged will carry as a finding.</p>
          ) : (
            <ul className="mt-2 flex flex-col gap-2 text-sm text-cream">
              {copy.carried.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}
        </section>
        <section className="border border-line px-4 py-4">
          <h2 className="text-xs tracking-[0.16em] text-mist uppercase">Will not carry</h2>
          <ul className="mt-2 flex flex-col gap-2 text-sm text-mist">
            {copy.withheld.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      </div>
      <p className="mt-6 text-sm text-mist">
        Evidence in the drawer: {evidence.length}. Cases 002 through 012 stay sealed. They would have to answer
        to this filing.
      </p>
      <div className="mt-6 flex flex-col gap-3">
        <ActionButton tone="paper" onClick={() => dispatch({ type: "reopen" })}>
          Reopen the drawer
        </ActionButton>
        <ActionButton tone="quiet" onClick={() => dispatch({ type: "reset" })}>
          Begin again from the seal
        </ActionButton>
      </div>
    </div>
  );
}
