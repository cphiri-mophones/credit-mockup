/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useRef, useState } from 'react';

type State = Record<string, any>;

const NO_PROPS: State = {};

// Stand-in for the design canvas runtime: the board scripts read `this.state`
// and call `this.setState(partial)`. A new `resetKey` (e.g. arriving from a list
// row that links to a different stage) starts again from `initial`. `props`
// carries mockup data into the script as `this.props`.
export function useDC(
  renderVals: (this: { state: State; setState: (p: State) => void; props: State }) => Record<string, any>,
  initial: State,
  resetKey: string,
  props: State = NO_PROPS,
) {
  const [state, setState] = useState<State>(initial);
  const lastKey = useRef(resetKey);
  useEffect(() => {
    if (lastKey.current !== resetKey) {
      lastKey.current = resetKey;
      setState(initial);
    }
  }, [resetKey, initial]);
  return useMemo(() => {
    const self = { state, props, setState: (p: State) => setState((s) => ({ ...s, ...p })) };
    return renderVals.call(self);
  }, [state, renderVals, props]);
}
