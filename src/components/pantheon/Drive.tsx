import { useState } from "react";
import { hasFlag } from "@/game/logic";
import { useGame } from "@/game/store";
import { ActionButton, BackToDesk, Kicker, Margin, Paper } from "./ui";

const FEED = ["A.V.", "D.M.", "—", "N.C.", "S.Q.", "R.L.", "P.O.", "J.H.", "C.E.", "T.I.", "Y.K.", "F.N."];

const SHARDS = [
  { id: "name", text: "LIOR VOSS · travel companion · not talent" },
  { id: "age", text: "17 · taken off the verified feed at 19:42" },
  { id: "token", text: "editor token N.CROSS · reason field blank" },
  { id: "plant", text: "MERCURY VALE ordered the deletion" },
];

const TRUE_SET = ["name", "age", "token"];

export function Drive() {
  const { state, dispatch } = useGame();
  const [openNote, setOpenNote] = useState(hasFlag(state, "note"));
  const [openBatch, setOpenBatch] = useState(hasFlag(state, "badges"));
  const [picked, setPicked] = useState<string[]>([]);
  const [rebuild, setRebuild] = useState<string | null>(null);
  const note = hasFlag(state, "note");
  const badges = hasFlag(state, "badges");
  const guest = hasFlag(state, "guest");

  function toggle(id: string) {
    setPicked((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= 3) return current;
      return [...current, id];
    });
    setRebuild(null);
  }

  function closeRecord() {
    if (picked.length !== 3) {
      setRebuild("Three fragments close a record. Fewer than that is still a ruin.");
      return;
    }
    const planted = picked.includes("plant");
    const match = TRUE_SET.every((id) => picked.includes(id));
    if (planted) {
      setRebuild(
        "That sentence is not in the same hand as the others. The drive will not corroborate it. Someone wanted Mercury Vale in the blank.",
      );
      return;
    }
    if (!match) {
      setRebuild("These three do not close. A piece is missing, or one of them does not belong to the deletion.");
      return;
    }
    dispatch({ type: "add", flags: ["guest"] });
    setRebuild(null);
  }

  return (
    <div className="mx-auto w-full max-w-xl">
      <BackToDesk />
      <Kicker>Exhibit 1-C · Unlabeled drive</Kicker>
      <p className="mt-2 text-xs tracking-[0.16em] text-gold uppercase">Recovered, then reconstructed where the file was broken</p>
      <h1 className="mt-2 font-display text-4xl text-cream">Left where you would look</h1>
      <p className="mt-3 text-mist">
        No owner. The note is newer than the export. That is not the same as true. The deleted record is in
        pieces, and one of the pieces was added later.
      </p>
      <Margin />
      <div className="mt-6 flex flex-col gap-4">
        <Paper>
          <button type="button" className="w-full text-left" onClick={() => setOpenNote(true)}>
            <h2 className="text-xs tracking-[0.16em] uppercase">NOTE_UNSIGNED.txt</h2>
            <p className="mt-2 text-sm text-ink-on-paper/70">
              {openNote ? "Modified after the export. No author field." : "A file sitting on top of the others."}
            </p>
          </button>
          {openNote ? (
            <p className="mt-3 text-sm leading-relaxed">
              One name came off the feed after the thunder. She asked for the edit. I’m not signing this.
            </p>
          ) : null}
          {openNote ? (
            <div className="mt-4">
              <ActionButton tone="paper" disabled={note} onClick={() => dispatch({ type: "add", flags: ["note"] })}>
                {note ? "Entered as unverified" : "Enter the note, unsigned"}
              </ActionButton>
            </div>
          ) : null}
        </Paper>

        <Paper>
          <button type="button" className="w-full text-left" onClick={() => setOpenBatch(true)}>
            <h2 className="text-xs tracking-[0.16em] uppercase">Harbor print · verified feed</h2>
            <p className="mt-2 text-sm text-ink-on-paper/70">
              {openBatch ? "Two lists. They are not the same length." : "A spreadsheet. No owner."}
            </p>
          </button>
          {openBatch ? (
            <>
              <p className="mt-4 text-xs tracking-[0.14em] uppercase">Badges printed</p>
              <ol className="mt-2 grid grid-cols-4 gap-2 text-sm">
                {FEED.map((mark, index) => (
                  <li key={mark + index} className="border border-ink-on-paper/20 px-2 py-1">
                    {String(index + 1).padStart(2, "0")} {mark}
                  </li>
                ))}
                <li className="border border-ink-on-paper px-2 py-1">13 blank</li>
              </ol>
              <p className="mt-4 text-xs tracking-[0.14em] uppercase">Verified feed</p>
              <p className="mt-2 text-sm">Twelve rows. The blank badge is not among them.</p>
            </>
          ) : null}
          {openBatch ? (
            <div className="mt-4">
              <ActionButton
                tone="paper"
                disabled={badges}
                onClick={() => dispatch({ type: "add", flags: ["badges"] })}
              >
                {badges ? "The disagreement is entered" : "Enter the disagreement in the count"}
              </ActionButton>
            </div>
          ) : null}
        </Paper>

        <Paper>
          <h2 className="text-xs tracking-[0.16em] uppercase">Guest record · deleted</h2>
          {guest ? (
            <p className="mt-3 text-sm leading-relaxed">
              Lior Voss, 17, travel companion. Removed from the feed at 19:42. Editor token N.CROSS. Reason
              field blank. Mara Voss founded AUREUS. This record does not say the surname is the same fact.
              The fragment that named Mercury Vale would not sit in the file.
            </p>
          ) : (
            <>
              <p className="mt-3 text-sm text-ink-on-paper/70">
                Choose the three fragments that were written together. Recovering a name puts it in your
                archive. It does not give you permission to spend it.
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                {SHARDS.map((shard) => {
                  const on = picked.includes(shard.id);
                  return (
                    <li key={shard.id}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(shard.id)}
                        className={
                          "min-h-11 w-full border px-3 py-2 text-left text-sm " +
                          (on ? "border-ink-on-paper bg-cream" : "border-ink-on-paper/20")
                        }
                      >
                        {shard.text}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4">
                <ActionButton tone="paper" onClick={closeRecord}>
                  Close the record
                </ActionButton>
              </div>
              {rebuild ? <p className="mt-3 text-sm">{rebuild}</p> : null}
            </>
          )}
        </Paper>
      </div>
    </div>
  );
}
