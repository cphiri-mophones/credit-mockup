import { createContext, useContext } from 'react';
import type { DecisionId, DocKey, OutcomeId, PlanKey } from './data';

// One application moves through these phases on the customer page.
// 'scoring-ended' and 'closed' are dead ends: no call, or not approved.
export type Phase = 'scoring' | 'call' | 'decision' | 'closed' | 'scoring-ended' | 'activation' | 'activated';

export type DocStatus = 'valid' | 'invalid' | null;
export type Grade = 'correct' | 'wrong' | '';

export interface Note {
  at: string;
  by: string;
  kind: string;
  text: string;
  flag?: string;
}

export interface V3State {
  phase: Phase;
  kycDone: boolean;
  docs: Record<DocKey, DocStatus>;
  scoring: { planKey: PlanKey; deposit: '' | 'Normal' | 'High'; firstPaymentWeeks: number; outcome: OutcomeId | ''; kycTags: string[] };
  call: {
    started: boolean;
    status: string;
    answers: Record<string, string>;
    mpesaAsked: string[];
    mpesaGrades: Record<string, Grade>;
    // Plan picked in "Products and plans"; saved only when the agent confirms.
    pendingPlan: PlanKey | null;
    planSaved: boolean;
    savedAt: string;
  };
  decision: { choice: DecisionId | ''; comment: string };
  activation: { method: '' | 'y_loan' | 'y_cash'; creating: boolean; imei: string };
  notes: Note[];
  claimed: string[];
  rules: Record<string, boolean>;
}

export const initialV3State: V3State = {
  phase: 'scoring',
  kycDone: false,
  docs: { front: null, back: null, selfie: null, mpesa: null },
  scoring: { planKey: 'cur_st25', deposit: 'Normal', firstPaymentWeeks: 1, outcome: '', kycTags: ['Customer face in selfie image unclear'] },
  call: { started: false, status: '', answers: {}, mpesaAsked: [], mpesaGrades: {}, pendingPlan: null, planSaved: false, savedAt: '' },
  decision: { choice: '', comment: '' },
  activation: { method: '', creating: false, imei: '358732094518627' },
  notes: [
    { at: 'Wed 9 Dec, 10:14', by: '412_Mary', kind: 'Sales agent', text: 'Customer works at a hardware shop in Kawangware. Prefers to pay on Fridays.' },
    { at: 'Thu 10 Dec, 16:40', by: '412_Mary', kind: 'Resubmission', text: 'Uploaded a new photo of the ID front.' },
  ],
  claimed: [],
  rules: { overdue: true, callbacks: true, corrections: true, oldest: true },
};

// The design's preset states, so a reviewer can open any stage directly.
export const PRESETS: { id: string; label: string; apply: (s: V3State) => V3State }[] = [
  { id: 'start', label: 'Start of scoring', apply: () => initialV3State },
  {
    id: 'call',
    label: 'Screening call open',
    apply: (s) => ({ ...s, phase: 'call', kycDone: true, docs: allValid(), scoring: { ...s.scoring, outcome: 'ploan' } }),
  },
  {
    id: 'activation',
    label: 'Approved, ready to activate',
    apply: (s) => ({
      ...s,
      phase: 'activation',
      kycDone: true,
      docs: allValid(),
      scoring: { ...s.scoring, outcome: 'ploan' },
      call: { ...s.call, started: true, status: 'OK reached' },
      decision: { choice: 'approve', comment: 'All checks passed. Customer understood the terms.' },
    }),
  },
];

function allValid(): Record<DocKey, DocStatus> {
  return { front: 'valid', back: 'valid', selfie: 'valid', mpesa: 'valid' };
}

const STORAGE_KEY = 'credit-review-mockup:v3';

export function loadV3State(): V3State {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...initialV3State, ...(JSON.parse(raw) as Partial<V3State>) } : initialV3State;
  } catch {
    return initialV3State;
  }
}

export function saveV3State(state: V3State) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable: the mockup still works for this session.
  }
}

export function stamp(): string {
  return `Today, ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
}

export function withNote(s: V3State, note: Omit<Note, 'at' | 'by'> & { by?: string }): V3State {
  return { ...s, notes: [...s.notes, { at: stamp(), by: note.by ?? 'You', ...note }] };
}

export interface V3ContextValue {
  state: V3State;
  update: (fn: (s: V3State) => V3State) => void;
  reset: () => void;
}

export const V3Context = createContext<V3ContextValue | null>(null);

export function useV3(): V3ContextValue {
  const ctx = useContext(V3Context);
  if (!ctx) throw new Error('useV3 must be used inside V3Provider');
  return ctx;
}
