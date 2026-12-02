import type { ReactNode } from "react";
import { clsx } from "clsx";
import { accused } from "@/game/logic";
import { chargeLines, marginNote, RANK_LABEL } from "@/game/present";
import { useGame } from "@/game/store";
import type { Rank } from "@/game/types";

export function Laurel({ className }: { className?: string }) {
  const leaves: [number, number, number][] = [
    [32, 16, -80],
    [23, 24, -55],
    [18, 34, -32],
    [18, 45, -8],
    [23, 54, 18],
    [32, 16, 80],
    [41, 24, 55],
    [46, 34, 32],
    [46, 45, 8],
    [41, 54, -18],
  ];
  return (
    <svg viewBox="0 0 64 68" className={className} aria-hidden="true">
      {leaves.map(([x, y, rotate], index) => (
        <ellipse
          key={index}
          cx={x}
          cy={y}
          rx="3.4"
          ry="8"
          transform={`rotate(${rotate} ${x} ${y})`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
        />
      ))}
    </svg>
  );
}

export function FileHead({ file, title, theme }: { file: string; title: string; theme: string }) {
  return (
    <header>
      <p className="text-xs tracking-[0.28em] text-gold uppercase">Case file {file}</p>
      <h1 className="mt-2 font-display text-5xl leading-none text-cream">{title}</h1>
      <p className="mt-3 text-xs tracking-[0.22em] text-mist uppercase">{theme}</p>
    </header>
  );
}
export function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-medium tracking-[0.22em] text-gold uppercase">{children}</p>
  );
}

export function Rule() {
  return <hr className="hairline my-6" />;
}

export function Paper({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <article
      className={clsx(
        "border border-gold-dim/80 bg-paper px-5 py-6 text-ink-on-paper shadow-[0_22px_50px_rgba(0,0,0,0.45)]",
        className,
      )}
    >
      {children}
    </article>
  );
}

type Tone = "gold" | "quiet" | "wine" | "paper";

export function ActionButton({
  children,
  onClick,
  tone = "gold",
  disabled,
  pressed,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  tone?: Tone;
  disabled?: boolean;
  pressed?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={pressed}
      className={clsx(
        "min-h-11 w-full border px-4 py-3 text-left text-sm font-medium transition-colors duration-200",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        "disabled:cursor-not-allowed disabled:opacity-40",
        tone === "gold" && "border-gold-dim text-cream hover:border-gold hover:bg-raised",
        tone === "quiet" && "border-line text-mist hover:border-gold-dim hover:text-cream",
        tone === "wine" && "border-wine bg-wine text-cream hover:bg-wine/80",
        tone === "paper" &&
          "border-ink-on-paper/20 bg-cream text-ink-on-paper hover:bg-paper focus-visible:outline-ink-on-paper",
        pressed && tone !== "wine" && "border-gold bg-raised text-cream",
      )}
    >
      {children}
    </button>
  );
}

export function RankMark({ rank }: { rank: Rank }) {
  const styles: Record<Rank, string> = {
    verified: "border border-gold text-gold",
    corroborated: "border border-cream text-cream",
    disputed: "bg-wine text-cream",
    unverified: "bg-wine text-cream",
  };
  return (
    <span
      className={clsx(
        "inline-flex shrink-0 items-center px-2 py-1 text-xs font-semibold tracking-[0.14em] uppercase",
        styles[rank],
      )}
    >
      {RANK_LABEL[rank]}
    </span>
  );
}

export function Margin() {
  const { state } = useGame();
  const note = marginNote(state);
  if (!note) return null;
  return (
    <aside className="mb-6 border-l-2 border-gold bg-raised px-4 py-3 text-sm text-cream">
      <p className="mb-1 text-xs font-medium tracking-[0.18em] text-gold uppercase">Margin note</p>
      <p>{note}</p>
    </aside>
  );
}

export function ChargeBanner() {
  const { state, dispatch } = useGame();
  const lines = chargeLines(state);
  if (!accused(state) || lines.length === 0) return null;
  return (
    <div className="mb-6 border border-wine bg-raised px-4 py-3">
      <p className="text-sm text-cream">
        {lines.join(" ")} A careful title will not shrink a charge the records do not identify.
      </p>
      {state.scene !== "file" ? (
        <button
          type="button"
          onClick={() => dispatch({ type: "goto", scene: "file" })}
          className="mt-3 min-h-11 text-sm font-medium text-gold"
        >
          Review the charge
        </button>
      ) : null}
    </div>
  );
}

export function BackToDesk() {
  const { dispatch } = useGame();
  return (
    <button
      type="button"
      onClick={() => dispatch({ type: "goto", scene: "desk" })}
      className="mb-5 min-h-11 text-sm font-medium tracking-wide text-gold"
    >
      ← Return to the desk
    </button>
  );
}
