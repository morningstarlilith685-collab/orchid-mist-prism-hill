import { useState } from "react";
import { evidenceOf, hasFlag } from "@/game/logic";
import { trustLabel } from "@/game/copy";
import {
  archiveCases,
  obligations,
  theoryCounts,
} from "@/game/present";
import { useGame } from "@/game/store";
import { RankMark } from "./ui";

export function Casebook({ onNavigate }: { onNavigate?: () => void }) {
  const { state, dispatch } = useGame();
  const evidence = evidenceOf(state);
  const theories = theoryCounts(state);
  const duties = obligations(state);
  const [confirm, setConfirm] = useState(false);
  const met = hasFlag(state, "met-nia") || hasFlag(state, "nia-closed") || state.trust > 0 || state.niaNode !== "start";
  const closed = hasFlag(state, "nia-closed");

  return (
    <div className="flex flex-col gap-6 pb-8 text-sm">
      <div>
        <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">Contents</p>
        <h2 className="mt-1 font-display text-3xl leading-none text-cream">The volume</h2>
        <p className="mt-3 font-display text-lg text-mist italic">
          Some evidence was never meant to survive the storm.
        </p>
      </div>

      <dl className="grid grid-cols-3 gap-2 text-center">
        <div className="border border-line px-2 py-3">
          <dt className="text-xs tracking-wide text-mist uppercase">Evidence</dt>
          <dd className="font-display text-2xl text-cream">{evidence.length}</dd>
        </div>
        <div className="border border-line px-2 py-3">
          <dt className="text-xs tracking-wide text-mist uppercase">Proved</dt>
          <dd className="font-display text-2xl text-cream">{theories.correct}</dd>
        </div>
        <div className="border border-line px-2 py-3">
          <dt className="text-xs tracking-wide text-mist uppercase">Open</dt>
          <dd className="font-display text-2xl text-cream">{theories.open}</dd>
        </div>
      </dl>

      <section>
        <h3 className="text-xs font-medium tracking-[0.18em] text-mist uppercase">Evidence</h3>
        {evidence.length === 0 ? (
          <p className="mt-2 text-mist">Nothing entered. A dialogue choice will not invent a record.</p>
        ) : (
          <ul className="mt-3 flex flex-col gap-3">
            {evidence.map((item) => (
              <li key={item.id} className="border-b border-line pb-3">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium text-cream">{item.title}</p>
                  <RankMark rank={item.rank} />
                </div>
                <p className="mt-1 text-mist">{item.detail}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h3 className="text-xs font-medium tracking-[0.18em] text-mist uppercase">Witness</h3>
        <p className="mt-2 text-cream">Nia Cross</p>
        <p className="text-mist">
          {met ? trustLabel(state.trust, closed) : "Not yet questioned"}
        </p>
      </section>

      {duties.length > 0 ? (
        <section>
          <h3 className="text-xs font-medium tracking-[0.18em] text-mist uppercase">What you owe</h3>
          <ul className="mt-2 flex flex-col gap-2">
            {duties.map((line) => (
              <li key={line} className="text-cream">
                {line}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section>
        <h3 className="text-xs font-medium tracking-[0.18em] text-mist uppercase">Case files</h3>
        <ol className="mt-3 flex flex-col">
          <li className="border-b border-line py-2.5 text-mist">
            <span className="mr-2 text-gold">I</span>
            Foreword — What Remains
          </li>
          {archiveCases().map((item) => (
            <li key={item.id} className="border-b border-line py-2.5">
              <div className="flex items-baseline justify-between gap-3">
                <p className={item.open ? "text-cream" : "text-mist"}>
                  <span className="mr-2 text-gold">{item.numeral}</span>
                  {item.id} — {item.title}
                </p>
                <span className="shrink-0 text-xs tracking-wide text-mist uppercase">
                  {item.open ? "Open" : "Sealed"}
                </span>
              </div>
              <p className="mt-0.5 text-mist">{item.theme}</p>
              <p className="text-mist">{item.mystery}</p>
              {!item.canon ? (
                <p className="mt-1 text-xs text-mist">Companion proposal. Not yet cleared against the novel.</p>
              ) : null}
            </li>
          ))}
          <li className="border-b border-line py-2.5 text-mist">
            <span className="mr-2 text-gold">XIV</span>
            Appendix — Fragments
            <span className="mt-0.5 block">Sealed with the later files.</span>
          </li>
        </ol>
      </section>

      <div>
        {confirm ? (
          <div className="flex flex-col gap-2">
            <p className="text-mist">Begin again clears this desk, including the filing.</p>
            <button
              type="button"
              className="min-h-11 border border-wine bg-wine px-3 text-cream"
              onClick={() => {
                dispatch({ type: "reset" });
                setConfirm(false);
                onNavigate?.();
              }}
            >
              Clear the archive
            </button>
            <button type="button" className="min-h-11 text-mist" onClick={() => setConfirm(false)}>
              Keep working
            </button>
          </div>
        ) : (
          <button type="button" className="min-h-11 text-mist" onClick={() => setConfirm(true)}>
            Begin again
          </button>
        )}
      </div>
    </div>
  );
}
