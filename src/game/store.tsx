import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { reduce, sanitize, SAVE_KEY, type Action } from "./logic";
import { initialState, type GameState } from "./types";

type Api = {
  state: GameState;
  ready: boolean;
  dispatch: (action: Action) => void;
};

const Ctx = createContext<Api | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(initialState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = sanitize(JSON.parse(raw));
        if (parsed) setState(parsed);
      }
    } catch {
      /* a broken save should not block a new file */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  }, [state, ready]);

  const dispatch = (action: Action) => setState((prev) => reduce(prev, action));

  return <Ctx.Provider value={{ state, ready, dispatch }}>{children}</Ctx.Provider>;
}

export function useGame() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useGame must be used inside GameProvider");
  return value;
}
