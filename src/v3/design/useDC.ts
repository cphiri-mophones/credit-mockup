/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useRef, useState } from 'react';

type State = Record<string, any>;

// Stand-in for the design canvas runtime: the board scripts read `this.state`
// and call `this.setState(partial)`. A new `resetKey` (e.g. arriving from a list
// row that links to a different stage) starts again from `initial`.
export function useDC(renderVals: (this: { state: State; setState: (p: State) => void }) => Record<string, any>, initial: State, resetKey: string) {
  const [state, setState] = useState<State>(initial);
  const lastKey = useRef(resetKey);
  useEffect(() => {
    if (lastKey.current !== resetKey) {
      lastKey.current = resetKey;
      setState(initial);
    }
  }, [resetKey, initial]);
  return useMemo(() => {
    const self = { state, setState: (p: State) => setState((s) => ({ ...s, ...p })) };
    return renderVals.call(self);
  }, [state, renderVals]);
}
