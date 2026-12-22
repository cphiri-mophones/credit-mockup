import { useState, type ReactNode } from 'react';
import { V3Context } from './state';

export function V3Provider({ children }: { children: ReactNode }) {
  const [resetCount, setResetCount] = useState(0);
  return <V3Context.Provider value={{ resetCount, reset: () => setResetCount((n) => n + 1) }}>{children}</V3Context.Provider>;
}
