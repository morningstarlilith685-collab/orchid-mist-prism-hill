import { hasFlag } from "@/game/logic";
import { useGame } from "@/game/store";
import { BackToDesk, Kicker, Laurel, Margin, Paper } from "./ui";

export function Invitation() {
  const { state, dispatch } = useGame();
  const face = hasFlag(state, "invitation-read");
  const clause = hasFlag(state, "clause");
  const seal = hasFlag(state, "seal-twice");
  const ink = hasFlag(state, "ink-wrong");
  const badge = hasFlag(state, "vip-badge");
  const index = hasFlag(state, "index-32");

  return (
    <div className="mx-auto w-full max-w-xl">
      <BackToDesk />
      <Kicker>Exhibit 1-A · Invitation package</Kicker>
      <p className="mt-2 text-xs tracking-[0.16em] text-gold uppercase">Recovered record</p>
      <h1 className="mt-2 font-display text-4xl leading-none text-cream">The invitation</h1>
      <p className="mt-3 text-xs tracking-[0.18em] text-mist uppercase">Access. Influence. Obligation.</p>
      <p className="mt-3 text-mist">
        A physical card, a badge, and two photographs that name no one. The package also holds a license set
        where a guest would not look. Touch what was meant to pass for ornament.
      </p>
      <Margin />

      <Paper className="relative mt-6">
        <button
          type="button"
          aria-pressed={seal}
          onClick={() => dispatch({ type: "add", flags: ["seal-twice"] })}
          className="absolute top-4 right-4 flex size-14 items-center justify-center rounded-full border border-gold-dim text-xs tracking-widest text-ink-on-paper uppercase"
        >
          Wax
        </button>
        <Laurel className="mx-auto size-16 text-ink-on-paper" />
        <p className="text-center text-xs tracking-[0.42em] text-ink-on-paper uppercase">Pantheon</p>
        <p className="mt-3 text-center text-xs tracking-[0.18em] text-ink-on-paper uppercase">
          An exclusive summit for a select few
        </p>
        <button
          type="button"
          onClick={() => dispatch({ type: "add", flags: ["invitation-read"] })}
          className="mt-5 block w-full text-center font-display text-3xl leading-tight text-ink-on-paper italic"
        >
          You are invited to Asterion.
        </button>
        <p className="mt-3 text-center font-display text-xl text-ink-on-paper">Twelve seats are set.</p>
        <button
          type="button"
          onClick={() => dispatch({ type: "add", flags: ["index-32", "invitation-read"] })}
          className="mt-3 block w-full text-center text-sm text-ink-on-paper/80"
        >
          {index ? "Pencil, in another hand: index 32." : "A pencil mark in the corner. Too small to read at a glance."}
        </button>
        <button
          type="button"
          onClick={() => dispatch({ type: "add", flags: ["invitation-read", "ink-wrong"] })}
          className={
            "mt-4 block w-full text-center font-display text-lg italic " +
            (ink ? "text-ink-on-paper underline decoration-gold-dim" : "text-ink-on-paper/80")
          }
        >
          The storm is part of the program.
        </button>
        <p className="mx-auto mt-4 max-w-sm text-center text-sm leading-relaxed">
          Departure, if you are permitted one, is assigned to Harbor Control. The lights will not blink.
        </p>
        <button
          type="button"
          aria-label={clause ? "Hidden clause" : "Inspect the margin"}
          onClick={() => dispatch({ type: "add", flags: ["clause", "invitation-read"] })}
          className="mt-6 w-full border-t border-gold-dim pt-4 text-left"
        >
          {clause ? (
            <>
              <span className="text-xs tracking-[0.16em] uppercase">Non-disclosure, set in the margin</span>
              <span className="mt-2 block text-sm leading-relaxed">
                Perpetual license to mirror a likeness. No recording except on AUREUS devices. Departure is not
                the guest’s to choose.
              </span>
            </>
          ) : (
            <span className="block text-center tracking-[0.45em] text-ink-on-paper/45">· · · · · · · ·</span>
          )}
        </button>
      </Paper>

      <div className="mt-4 grid grid-cols-[7.5rem_1fr] gap-3">
        <button
          type="button"
          aria-pressed={badge}
          onClick={() => dispatch({ type: "add", flags: ["vip-badge"] })}
          className="flex min-h-36 flex-col items-center justify-center border border-gold bg-[#1a120c] px-3 py-4 text-gold"
        >
          <Laurel className="size-8" />
          <span className="mt-2 text-xs tracking-[0.28em] uppercase">Pantheon</span>
          <span className="font-display text-2xl">VIP</span>
          <span className="text-xs tracking-[0.22em] uppercase">Aureus</span>
        </button>
        <div className="flex flex-col justify-center gap-2 border border-line px-4 py-3 text-sm text-mist">
          <p>Photograph, undated. A palace on a cliff. No caption on the back.</p>
          <p>Photograph, undated. An aircraft on a private strip. No passenger list.</p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 text-sm" role="status">
        {face ? (
          <p className="text-gold">The face is in the archive. An invitation. Twelve seats. Not a name for the chair.</p>
        ) : null}
        {index ? (
          <p className="text-cream">
            The packet’s pencil count is thirty-two. The card still sets twelve seats. Both can be true. They are
            not the same claim, and neither is the badge batch.
          </p>
        ) : null}
        {ink ? (
          <p className="text-cream">
            The storm line is a second ink. It was not printed with the card. That is not yet a hand you can name.
          </p>
        ) : null}
        {seal ? (
          <p className="text-cream">
            The wax is a trident, struck twice. A symbol will want to become Mercury Vale. The seal does not say who held it.
          </p>
        ) : null}
        {badge ? (
          <p className="text-gold">
            The badge names AUREUS. Mara Voss founded the company. The badge is not her signature, and it is not
            a reason to treat the company as a hand on a switch.
          </p>
        ) : null}
        {clause ? (
          <p className="text-gold">The margin is a license, not consent, and not proof any guest read it.</p>
        ) : null}
      </div>
    </div>
  );
}
