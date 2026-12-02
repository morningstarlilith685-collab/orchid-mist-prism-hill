import { useState } from "react";
import { evidenceOf } from "@/game/logic";
import { SCENE_TITLE } from "@/game/present";
import { useGame } from "@/game/store";
import { Casebook } from "./Casebook";
import { Board } from "./Board";
import { Booth } from "./Booth";
import { Desk } from "./Desk";
import { Drive } from "./Drive";
import { Ending } from "./Ending";
import { FileScene } from "./FileScene";
import { Invitation } from "./Invitation";
import { Nia } from "./Nia";
import { Overture } from "./Overture";
import { Seal } from "./Seal";

function Opening() {
  return (
    <div className="flex min-h-dvh items-center justify-center px-6">
      <div className="text-center">
        <p className="text-xs tracking-[0.22em] text-gold uppercase">Confidential archive</p>
        <h1 className="mt-3 font-display text-4xl text-cream">The Pantheon Files</h1>
        <p className="mt-2 text-sm text-mist">Opening the volume…</p>
      </div>
    </div>
  );
}

export function Game() {
  const { state, ready, dispatch } = useGame();
  const [sheet, setSheet] = useState(false);

  if (!ready) return <Opening />;

  const cinematic = state.scene === "seal" || state.scene === "overture";
  const evidence = evidenceOf(state).length;

  return (
    <div className="volume min-h-dvh text-cream">
      {cinematic ? (
        <main className="px-5 pb-24">
          {state.scene === "seal" ? <Seal /> : <Overture />}
        </main>
      ) : (
        <>
          <header className="sticky top-0 z-30 border-b border-line bg-ink/95 backdrop-blur-sm">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                {state.scene !== "desk" && state.scene !== "ending" ? (
                  <button
                    type="button"
                    onClick={() => dispatch({ type: "goto", scene: "desk" })}
                    className="min-h-11 text-sm text-gold"
                  >
                    ← Desk
                  </button>
                ) : (
                  <p className="text-xs tracking-[0.18em] text-gold uppercase">The Pantheon Files</p>
                )}
                <p className="truncate font-display text-xl text-cream">{SCENE_TITLE[state.scene]}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  aria-pressed={state.hints}
                  onClick={() => dispatch({ type: "hints" })}
                  className="min-h-11 border border-line px-3 text-sm text-cream"
                >
                  {state.hints ? "Notes on" : "Margin notes"}
                </button>
                <button
                  type="button"
                  className="min-h-11 border border-gold-dim px-3 text-sm text-gold lg:hidden"
                  onClick={() => setSheet(true)}
                >
                  Casebook {evidence}
                </button>
              </div>
            </div>
          </header>
          <div className="mx-auto grid w-full max-w-6xl lg:grid-cols-[minmax(0,1fr)_20rem]">
            <main className="min-w-0 px-4 py-6 pb-24 sm:px-6">
              {state.scene === "desk" && <Desk />}
              {state.scene === "invitation" && <Invitation />}
              {state.scene === "booth" && <Booth />}
              {state.scene === "drive" && <Drive />}
              {state.scene === "nia" && <Nia />}
              {state.scene === "board" && <Board />}
              {state.scene === "file" && <FileScene />}
              {state.scene === "ending" && <Ending />}
            </main>
            <aside className="sticky top-16 hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-l border-line px-4 py-6 lg:block">
              <Casebook />
            </aside>
          </div>
          {sheet ? (
            <div className="fixed inset-0 z-40 lg:hidden">
              <button
                type="button"
                className="absolute inset-0 bg-ink/80"
                aria-label="Close casebook"
                onClick={() => setSheet(false)}
              />
              <div className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto border-t border-gold-dim bg-panel px-4 pt-4">
                <div className="mb-2 flex justify-end">
                  <button type="button" className="min-h-11 px-2 text-sm text-gold" onClick={() => setSheet(false)}>
                    Close
                  </button>
                </div>
                <Casebook onNavigate={() => setSheet(false)} />
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
