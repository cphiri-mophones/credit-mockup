import { createContext, useContext } from 'react';

// The V3 screens keep their own state (see useDC). "Reset mockup" bumps this
// counter, which restarts every V3 screen from its design starting point.
export interface V3ContextValue {
  resetCount: number;
  reset: () => void;
}

export const V3Context = createContext<V3ContextValue | null>(null);

export function useV3(): V3ContextValue {
  const ctx = useContext(V3Context);
  if (!ctx) throw new Error('useV3 must be used inside V3Provider');
  return ctx;
}
