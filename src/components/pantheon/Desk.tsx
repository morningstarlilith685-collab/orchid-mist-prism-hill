import { trustLabel } from "@/game/copy";
import { hasFlag } from "@/game/logic";
import { boothStatus, driveStatus, invitationStatus, theoryCounts } from "@/game/present";
import { useGame } from "@/game/store";
import type { Scene } from "@/game/types";
import { ChargeBanner, FileHead, Margin } from "./ui";

export function Desk() {
  const { state, dispatch } = useGame();
  const theories = theoryCounts(state);
  const met = hasFlag(state, "met-nia") || state.trust > 0 || state.niaNode !== "start" || hasFlag(state, "nia-closed");
  const nia = hasFlag(state, "nia-closed")
    ? "Will not continue"
    : met
      ? trustLabel(state.trust, false)
      : "Not yet questioned";

  const rows: { index: string; title: string; body: string; status: string; scene: Scene; flag?: string }[] = [
    {
      index: "01",
      title: "Exhibit 1-A · The invitation",
      body: "Card, badge, and two photographs that name no one.",
      status: invitationStatus(state),
      scene: "invitation",
    },
    {
      index: "02",
      title: "Exhibit 1-B · East booth",
      body: "What the terrace called weather, and what the booth wrote down.",
      status: boothStatus(state),
      scene: "booth",
    },
    {
      index: "03",
      title: "Exhibit 1-C · Unlabeled drive",
      body: "No label. Left where an investigator would look first.",
      status: driveStatus(state),
      scene: "drive",
    },
    {
      index: "04",
      title: "Nia Cross",
      body: "The editor who will still speak. She answers what you can point to.",
      status: nia,
      scene: "nia",
      flag: "met-nia",
    },
    {
      index: "05",
      title: "Deduction board",
      body: "Set two records side by side. Unsupported theories stay open.",
      status: theories.visible === 0 ? "Waiting on records" : `${theories.correct} proved · ${theories.open} open`,
      scene: "board",
    },
    {
      index: "06",
      title: "Close the file",
      body: "Sign only the sentences you are willing to defend.",
      status: state.ending ? "A filing exists" : "Unfiled",
      scene: "file",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-xl">
      <FileHead file="001" title="The Invitation" theme="Access. Influence. Obligation." />
      <p className="mt-4 text-mist">
        A post-incident desk. The estate above you is marble, smoked glass, and camera rails set over older
        stone. Public rooms were watched. The service routes go down, toward an archive that predates AUREUS.
        The temple ruin was there before the company. Start with what constrained people. Do not start with a god.
      </p>
      <Margin />
      {hasFlag(state, "second-strike") ? (
        <p className="mt-4 border-l-2 border-gold-dim pl-4 text-sm text-cream">
          Something struck the east terrace that the cue sheet did not call. The file does not have a name for
          it. Do not borrow one.
        </p>
      ) : null}
      <ChargeBanner />
      <div className="mt-6 border-t border-line">
        {rows.map((row) => (
          <button
            key={row.index}
            type="button"
            onClick={() => {
              if (row.flag && !hasFlag(state, row.flag)) {
                dispatch({ type: "add", flags: [row.flag] });
              }
              dispatch({ type: "goto", scene: row.scene });
            }}
            className="flex w-full flex-col gap-1 border-b border-line py-4 text-left transition-colors duration-200 hover:bg-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span className="flex items-baseline justify-between gap-3">
              <span className="font-display text-3xl text-cream">{row.title}</span>
              <span className="text-xs tracking-[0.18em] text-gold uppercase">{row.index}</span>
            </span>
            <span className="text-sm text-mist">{row.body}</span>
            <span className="text-sm text-gold">{row.status}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
