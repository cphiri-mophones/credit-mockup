import { useMemo } from 'react';
import { MoosShell } from '../components/MoosShell';
import { APPLICANTS, FELIX, FELIX_START } from './design/cases';
import { activationListVals } from './design/activationListVals';
import { ActivationListView } from './design/ActivationListView';
import { creditCallVals } from './design/creditCallVals';
import { CreditCallView } from './design/CreditCallView';
import { customerVals } from './design/customerVals';
import { CustomerView } from './design/CustomerView';
import { decisionListVals } from './design/decisionListVals';
import { DecisionListView } from './design/DecisionListView';
import { useDC } from './design/useDC';
import { useV3 } from './state';

export function CustomerPage({ variant }: { variant: string }) {
  const { resetCount } = useV3();
  // `variant` is an application reference or customer ID from a list row, or
  // one of the design's own Felix variants (call, act, actpop).
  const applicant = APPLICANTS[variant] ?? FELIX;
  const start = APPLICANTS[variant]?.start ?? FELIX_START[variant] ?? FELIX.start;
  const props = useMemo(() => ({ c: applicant }), [applicant]);
  const v = useDC(customerVals, start, `${variant}:${resetCount}`, props);
  return (
    <MoosShell>
      <CustomerView v={v} />
    </MoosShell>
  );
}

const NONE = {};

export function DecisionList() {
  const { resetCount } = useV3();
  const v = useDC(decisionListVals, NONE, String(resetCount));
  return (
    <MoosShell>
      <DecisionListView v={v} />
    </MoosShell>
  );
}

export function ActivationList() {
  const { resetCount } = useV3();
  const v = useDC(activationListVals, NONE, String(resetCount));
  return (
    <MoosShell>
      <ActivationListView v={v} />
    </MoosShell>
  );
}

export function CreditCallPage() {
  const { resetCount } = useV3();
  const v = useDC(creditCallVals, NONE, String(resetCount));
  return (
    <MoosShell>
      <CreditCallView v={v} />
    </MoosShell>
  );
}
