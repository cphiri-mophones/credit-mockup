import { useEffect, useState, type ReactNode } from 'react';
import { initialV3State, loadV3State, saveV3State, V3Context, type V3State } from './state';

export function V3Provider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<V3State>(loadV3State);
  const creating = state.activation.creating;

  useEffect(() => saveV3State(state), [state]);

  // Stand-in for the background sale and loan creation after activation.
  useEffect(() => {
    if (!creating) return;
    const timer = setTimeout(() => {
      setState((s) => (s.activation.creating ? { ...s, phase: 'activated', activation: { ...s.activation, creating: false } } : s));
    }, 3000);
    return () => clearTimeout(timer);
  }, [creating]);

  return <V3Context.Provider value={{ state, update: setState, reset: () => setState(initialV3State) }}>{children}</V3Context.Provider>;
}
