// Ported from the design canvas board's script; keep it close to the original so the
// mockup behaves like the design. `this` is the useDC stand-in for the canvas runtime.
/* eslint-disable */
// @ts-nocheck
export function activationListVals() {
const tab = (this.state && this.state.tab) || 'all';
return { tabAll: tab === 'all', tabOfd: tab === 'ofd', tabAct: tab === 'act', showAll: () => this.setState({ tab: 'all' }), showOfd: () => this.setState({ tab: 'ofd' }), showAct: () => this.setState({ tab: 'act' }), copy: (e) => { const v = e.currentTarget.getAttribute("data-v"); try { navigator.clipboard.writeText(v); } catch (err) {} } };
}
